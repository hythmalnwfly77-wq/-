
export type Grade = number;

export type Subject = 
  | 'الرياضيات' 
  | 'العلوم' 
  | 'اللغة العربية' 
  | 'الدراسات الاجتماعية' 
  | 'التربية الإسلامية' 
  | 'اللغة الإنجليزية' 
  | 'الكيمياء' 
  | 'الفيزياء' 
  | 'الأحياء';

export interface UserProfile {
  name: string;
  email: string;
  grade: Grade;
  points: number;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface PerformanceStats {
  subject: Subject;
  score: number;
  progress: number;
}
