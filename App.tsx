
import React, { useState, useEffect, useMemo } from 'react';
import { TOPICS } from './constants';
import { Topic, UserProgress } from './types';
import { 
  BookOpen, 
  Dumbbell, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Trophy, 
  Menu, 
  X,
  RotateCcw,
  Star
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string>(TOPICS[0].id);
  const [viewMode, setViewMode] = useState<'theory' | 'quiz'>('theory');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('russian_lang_progress');
    return saved ? JSON.parse(saved) : { completedTopics: [], scores: {} };
  });

  const activeTopic = useMemo(() => 
    TOPICS.find(t => t.id === activeTopicId) || TOPICS[0], 
  [activeTopicId]);

  useEffect(() => {
    localStorage.setItem('russian_lang_progress', JSON.stringify(progress));
  }, [progress]);

  const toggleTopic = (id: string) => {
    setActiveTopicId(id);
    setViewMode('theory');
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const markTopicCompleted = (id: string, score: number) => {
    setProgress(prev => {
      const isNew = !prev.completedTopics.includes(id);
      return {
        ...prev,
        completedTopics: isNew ? [...prev.completedTopics, id] : prev.completedTopics,
        scores: { ...prev.scores, [id]: Math.max(prev.scores[id] || 0, score) }
      };
    });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
          <BookOpen size={24} />
          <span>Русский Язык</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-slate-600">
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 h-screen w-72 bg-white border-r z-50 transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:block border-b">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-2xl">
            <BookOpen size={28} />
            <span>Учебник</span>
          </div>
        </div>

        <nav className="p-4 overflow-y-auto h-[calc(100vh-80px)]">
          <div className="mb-4 flex items-center justify-between px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <span>Прогресс: {Math.round((progress.completedTopics.length / TOPICS.length) * 100)}%</span>
            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-500 transition-all duration-500" 
                style={{ width: `${(progress.completedTopics.length / TOPICS.length) * 100}%` }}
              />
            </div>
          </div>
          
          <div className="space-y-1">
            {TOPICS.map((topic, index) => (
              <button
                key={topic.id}
                onClick={() => toggleTopic(topic.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left group
                  ${activeTopicId === topic.id 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-100' 
                    : 'text-slate-600 hover:bg-slate-50'}
                `}
              >
                <div className={`
                  w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
                  ${activeTopicId === topic.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}
                `}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{topic.title}</p>
                </div>
                {progress.completedTopics.includes(topic.id) && (
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-slate-50 min-h-screen overflow-x-hidden">
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
          {/* Topic Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 font-semibold mb-2">
                <span className="bg-indigo-100 px-3 py-1 rounded-full text-xs uppercase tracking-widest">Тема {TOPICS.findIndex(t => t.id === activeTopicId) + 1}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                {activeTopic.title}
              </h1>
            </div>

            <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-200 shrink-0 self-start md:self-auto">
              <button 
                onClick={() => setViewMode('theory')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${viewMode === 'theory' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <BookOpen size={18} />
                <span className="hidden sm:inline">Учебник</span>
                <span className="sm:hidden">Теория</span>
              </button>
              <button 
                onClick={() => setViewMode('quiz')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${viewMode === 'quiz' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                <Dumbbell size={18} />
                <span className="hidden sm:inline">Тренажер</span>
                <span className="sm:hidden">Тест</span>
              </button>
            </div>
          </div>

          {/* Dynamic Component */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden min-h-[500px]">
            {viewMode === 'theory' ? (
              <TheoryView topic={activeTopic} onStartQuiz={() => setViewMode('quiz')} />
            ) : (
              <QuizView 
                topic={activeTopic} 
                onComplete={(score) => markTopicCompleted(activeTopic.id, score)} 
                savedScore={progress.scores[activeTopic.id]}
              />
            )}
          </div>

          {/* Footer Nav */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {TOPICS.findIndex(t => t.id === activeTopicId) > 0 ? (
              <button 
                onClick={() => toggleTopic(TOPICS[TOPICS.findIndex(t => t.id === activeTopicId) - 1].id)}
                className="flex items-center gap-2 px-6 py-3 bg-white border rounded-2xl text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition-all font-medium"
              >
                <ChevronLeft size={20} />
                Назад
              </button>
            ) : <div />}

            {TOPICS.findIndex(t => t.id === activeTopicId) < TOPICS.length - 1 && (
              <button 
                onClick={() => toggleTopic(TOPICS[TOPICS.findIndex(t => t.id === activeTopicId) + 1].id)}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all font-medium shadow-lg shadow-indigo-200"
              >
                Следующая тема
                <ChevronRight size={20} />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

interface TheoryViewProps {
  topic: Topic;
  onStartQuiz: () => void;
}

const TheoryView: React.FC<TheoryViewProps> = ({ topic, onStartQuiz }) => {
  return (
    <div className="p-6 md:p-10 animate-in fade-in duration-500">
      <div 
        className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-lg
        [&_p]:mb-6 [&_b]:text-indigo-900 [&_ul]:mb-6 [&_li]:mb-2 [&_ol]:mb-6
        [&_div]:rounded-2xl [&_div]:my-8 [&_i]:text-indigo-600 [&_i]:font-medium
        "
        dangerouslySetInnerHTML={{ __html: topic.theory }}
      />
      
      <div className="mt-12 pt-10 border-t border-slate-100 flex justify-center">
        <button 
          onClick={onStartQuiz}
          className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100"
        >
          Закрепить на практике
          <Dumbbell className="ml-2 group-hover:scale-110 transition-transform" size={20} />
        </button>
      </div>
    </div>
  );
};

interface QuizViewProps {
  topic: Topic;
  onComplete: (score: number) => void;
  savedScore?: number;
}

const QuizView: React.FC<QuizViewProps> = ({ topic, onComplete, savedScore }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const questions = topic.questions;
  const currentQuestion = questions[currentStep];

  const handleAnswer = (val: any) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: val }));
  };

  const next = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
      setShowResult(false);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      const userAnswer = answers[q.id];
      if (Array.isArray(q.answer)) {
        const userSet = new Set(userAnswer || []);
        const correctSet = new Set(q.answer);
        if (userSet.size === correctSet.size && [...userSet].every(x => correctSet.has(x))) {
          correct++;
        }
      } else {
        const u = String(userAnswer || '').toLowerCase().trim();
        const a = String(q.answer).toLowerCase().trim();
        if (u === a) correct++;
      }
    });
    
    const finalScore = Math.round((correct / questions.length) * 100);
    onComplete(finalScore);
    setIsFinished(true);
  };

  const reset = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
    setShowResult(false);
  };

  if (isFinished) {
    const score = Math.round((questions.filter(q => {
      const userAnswer = answers[q.id];
      if (Array.isArray(q.answer)) {
        const userSet = new Set(userAnswer || []);
        const correctSet = new Set(q.answer);
        return userSet.size === correctSet.size && [...userSet].every(x => correctSet.has(x));
      }
      return String(userAnswer || '').toLowerCase().trim() === String(q.answer).toLowerCase().trim();
    }).length / questions.length) * 100);

    return (
      <div className="p-10 text-center animate-in zoom-in duration-300">
        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy size={48} className="text-indigo-600" />
        </div>
        <h2 className="text-3xl font-bold mb-2">Отличная работа!</h2>
        <p className="text-slate-500 mb-8 text-lg">Вы завершили тренажер по этой теме.</p>
        
        <div className="max-w-md mx-auto bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-600 font-medium">Ваш результат:</span>
            <span className={`text-2xl font-bold ${score >= 80 ? 'text-green-600' : 'text-indigo-600'}`}>{score}%</span>
          </div>
          <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
            <div className={`h-full transition-all duration-1000 ${score >= 80 ? 'bg-green-500' : 'bg-indigo-500'}`} style={{ width: `${score}%` }} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={reset}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl hover:bg-slate-50 transition-all font-semibold"
          >
            <RotateCcw size={18} />
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  const progressPercent = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="p-6 md:p-10 animate-in slide-in-from-right-4 duration-300">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-100 text-indigo-700 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl">
            {currentStep + 1}
          </div>
          <div>
            <h3 className="font-bold text-slate-800">Задание</h3>
            <p className="text-sm text-slate-400">из {questions.length}</p>
          </div>
        </div>
        <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      <div className="mb-10 min-h-[120px]">
        <h2 className="text-2xl font-semibold text-slate-800 leading-snug whitespace-pre-line">
          {currentQuestion.text}
        </h2>
      </div>

      <div className="space-y-4 mb-10">
        {currentQuestion.type === 'multiple' && currentQuestion.options?.map(opt => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className={`
              w-full text-left px-6 py-4 rounded-2xl border-2 transition-all font-medium flex items-center justify-between group
              ${answers[currentQuestion.id] === opt 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                : 'border-slate-100 hover:border-indigo-200 text-slate-600'}
            `}
          >
            <span>{opt}</span>
            <div className={`
              w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
              ${answers[currentQuestion.id] === opt ? 'border-indigo-600 bg-indigo-600' : 'border-slate-200 group-hover:border-indigo-300'}
            `}>
              {answers[currentQuestion.id] === opt && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>
          </button>
        ))}

        {currentQuestion.type === 'boolean' && currentQuestion.options?.map(opt => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className={`
              w-full text-left px-6 py-4 rounded-2xl border-2 transition-all font-medium
              ${answers[currentQuestion.id] === opt 
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                : 'border-slate-100 hover:border-indigo-200 text-slate-600'}
            `}
          >
            {opt}
          </button>
        ))}

        {currentQuestion.type === 'multi-select' && currentQuestion.options?.map(opt => {
          const isSelected = (answers[currentQuestion.id] || []).includes(opt);
          return (
            <button
              key={opt}
              onClick={() => {
                const current = answers[currentQuestion.id] || [];
                const next = isSelected 
                  ? current.filter((x: string) => x !== opt) 
                  : [...current, opt];
                handleAnswer(next);
              }}
              className={`
                w-full text-left px-6 py-4 rounded-2xl border-2 transition-all font-medium flex items-center gap-4
                ${isSelected 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                  : 'border-slate-100 hover:border-indigo-200 text-slate-600'}
              `}
            >
              <div className={`
                w-6 h-6 rounded-md border-2 flex items-center justify-center
                ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-slate-200'}
              `}>
                {isSelected && <CheckCircle size={14} className="text-white" />}
              </div>
              {opt}
            </button>
          );
        })}

        {currentQuestion.type === 'text' && (
          <div className="relative">
            <input 
              type="text"
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              placeholder={currentQuestion.placeholder || "Напишите ответ..."}
              className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 outline-none transition-all text-lg font-medium"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none">
              <Star size={24} />
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end border-t pt-8">
        <button
          disabled={!answers[currentQuestion.id] || (Array.isArray(answers[currentQuestion.id]) && answers[currentQuestion.id].length === 0)}
          onClick={next}
          className="flex items-center gap-2 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold transition-all hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-100"
        >
          {currentStep === questions.length - 1 ? 'Завершить' : 'Далее'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default App;
