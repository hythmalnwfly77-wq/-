
import React, { useState } from 'react';
import { UserProfile, Grade } from './types';
import { GRADES, AVATARS } from './constants';
import Layout from './components/Layout';
import StudyRoom from './components/StudyRoom';
import ChatBot from './components/ChatBot';
import PerformanceDashboard from './components/PerformanceDashboard';
import Awards from './components/Awards';
import Settings from './components/Settings';
import { GraduationCap, LogIn } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('study');
  const [user, setUser] = useState<UserProfile>({
    name: 'أحمد العماني',
    email: 'ahmed@example.om',
    grade: 10,
    points: 1250,
    avatar: AVATARS[0]
  });

  const [step, setStep] = useState<'welcome' | 'setup'>('welcome');

  const handleLogin = () => {
    setStep('setup');
  };

  const handleCompleteSetup = () => {
    setIsLoggedIn(true);
  };

  const updateUserProfile = (updatedUser: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updatedUser }));
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-teal-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in duration-500">
          <div className="p-8 text-center space-y-6">
            <div className="w-24 h-24 bg-teal-600 rounded-[32px] mx-auto flex items-center justify-center shadow-xl shadow-teal-100">
              <GraduationCap size={48} className="text-white" />
            </div>
            
            {step === 'welcome' ? (
              <>
                <div>
                  <h1 className="text-4xl font-black text-teal-900 mb-2">معلم المبرد الذكي</h1>
                  <p className="text-teal-600 font-medium text-lg">رفيقك الذكي في المنهج العماني</p>
                </div>
                
                <div className="space-y-3 pt-4">
                  <button 
                    onClick={handleLogin}
                    className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-teal-700 transition-all shadow-lg shadow-teal-100"
                  >
                    <LogIn size={20} />
                    ابدأ الآن
                  </button>
                </div>
                
                <p className="text-xs text-gray-400 mt-6 px-4">
                  بالاستمرار أنت توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بتطبيق معلم المبرد الذكي.
                </p>
              </>
            ) : (
              <div className="space-y-6 animate-in slide-in-from-left-4 duration-300">
                <h2 className="text-2xl font-bold text-teal-900">أهلاً بك! أخبرنا عنك</h2>
                
                <div className="space-y-4 text-right">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 mr-2">اسمك الكامل</label>
                    <input 
                      type="text" 
                      value={user.name}
                      onChange={(e) => updateUserProfile({ name: e.target.value })}
                      className="w-full p-4 rounded-2xl border-2 border-gray-100 focus:border-teal-500 focus:outline-none transition-colors"
                      placeholder="أدخل اسمك هنا..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 mr-2">اختر صفك الدراسي</label>
                    <div className="grid grid-cols-4 gap-2">
                      {GRADES.map(g => (
                        <button 
                          key={g}
                          onClick={() => updateUserProfile({ grade: g })}
                          className={`p-3 rounded-xl font-bold transition-all ${
                            user.grade === g ? 'bg-teal-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleCompleteSetup}
                  className="w-full bg-teal-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition-all"
                >
                  ابدأ رحلة التعلم
                </button>
              </div>
            )}
          </div>
          <div className="h-2 bg-gradient-to-r from-red-500 via-white to-green-600 opacity-20"></div>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      onLogout={() => setIsLoggedIn(false)}
    >
      {activeTab === 'study' && <StudyRoom grade={user.grade} />}
      {activeTab === 'chat' && <ChatBot grade={user.grade} />}
      {activeTab === 'stats' && <PerformanceDashboard />}
      {activeTab === 'awards' && <Awards />}
      {activeTab === 'settings' && <Settings user={user} onUpdate={updateUserProfile} />}
    </Layout>
  );
};

export default App;
