
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Grade, Subject, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLessonExplanation = async (grade: Grade, subject: Subject, topic: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت "المبرد"، معلم عُماني ذكي وخبير في المنهج التعليمي لسلطنة عمان. 
  وظيفتك شرح الدروس لطلاب الصف ${grade} في مادة ${subject}. 
  استخدم لغة بسيطة، أمثلة من البيئة العمانية، وركز على المفاهيم الأساسية المعتمدة من وزارة التربية والتعليم العمانية.
  تحدث باللغة العربية الفصحى المبسطة.`;

  const response = await ai.models.generateContent({
    model,
    contents: `اشرح لي درس: ${topic}`,
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });

  return response.text;
};

export const generateQuiz = async (grade: Grade, subject: Subject, topic: string): Promise<QuizQuestion[]> => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت خبير في وضع الاختبارات للمنهج العماني وتعمل كجزء من منصة "معلم المبرد الذكي". 
  قم بإنشاء 3 أسئلة اختيار من متعدد حول "${topic}" لطلاب الصف ${grade} في مادة ${subject}. 
  يجب أن تكون الأسئلة مشابهة لنمط اختبارات وزارة التربية والتعليم العمانية.`;

  const response = await ai.models.generateContent({
    model,
    contents: "أنشئ الأسئلة بصيغة JSON",
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            correctAnswer: { type: Type.INTEGER, description: "Index of the correct option starting from 0" },
            explanation: { type: Type.STRING, description: "Detailed explanation of why this answer is correct" }
          },
          required: ["question", "options", "correctAnswer", "explanation"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse quiz JSON", error);
    return [];
  }
};

export const chatWithAssistant = async (grade: Grade, subject: Subject, message: string, history: {role: string, content: string}[]) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `أنت "المبرد"، المساعد الذكي لطلاب سلطنة عمان. 
  أنت لطيف، مشجع، وتعرف المنهج العماني جيداً. 
  الطالب حالياً في الصف ${grade} ويدرس مادة ${subject}. 
  ساعده في حل الواجبات (لا تعطه الإجابة مباشرة بل وجهه)، اشرح له ما يصعب عليه، وحفزه للدراسة. اسم المنصة هو "معلم المبرد الذكي".`;

  const contents = history.map(h => ({
    role: h.role,
    parts: [{ text: h.content }]
  }));
  contents.push({ role: 'user', parts: [{ text: message }] });

  const response = await ai.models.generateContent({
    model,
    contents: contents as any,
    config: { systemInstruction }
  });

  return response.text;
};
