import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { 
  Home, BookOpen, Edit3, TrendingUp, Award, Calculator, 
  Book, FileText, Users, Bell, Flame, Search, ChevronRight, User, Menu, X 
} from "lucide-react";

import { ActiveScreen } from "./types";
import Dashboard from "./components/Dashboard";
import SubjectHome from "./components/SubjectHome";
import PracticeScreen from "./components/PracticeScreen";
import AnalyticsScreen from "./components/AnalyticsScreen";
import QuizScreen from "./components/QuizScreen";
import GPAPredictor from "./components/GPAPredictor";
import FormulaVault from "./components/FormulaVault";
import PastPaperArchive from "./components/PastPaperArchive";
import GroupsHub from "./components/GroupsHub";

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>("home");
  const [screenData, setScreenData] = useState<any>(null);
  
  // Persistent metrics
  const [completedSessions, setCompletedSessions] = useState<number>(() => {
    return Number(localStorage.getItem("completedSessions") || "3");
  });
  const [quizScore, setQuizScore] = useState<number>(() => {
    return Number(localStorage.getItem("quizScore") || "450");
  });
  const [streakCount, setStreakCount] = useState<number>(() => {
    return Number(localStorage.getItem("streakCount") || "12");
  });

  // Sidebar navigation visibility on small screens
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("completedSessions", completedSessions.toString());
  }, [completedSessions]);

  useEffect(() => {
    localStorage.setItem("quizScore", quizScore.toString());
  }, [quizScore]);

  useEffect(() => {
    localStorage.setItem("streakCount", streakCount.toString());
  }, [streakCount]);

  const handleNavigate = (screen: ActiveScreen, data: any = null) => {
    setActiveScreen(screen);
    setScreenData(data);
    setIsSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddSession = () => {
    setCompletedSessions((prev) => prev + 1);
  };

  const handleAddScore = (points: number) => {
    setQuizScore((prev) => prev + points);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans">
      
      {/* Sidebar - Desktop Layout & Mobile Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-950 text-white border-r border-slate-900 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 lg:static lg:flex-shrink-0 ${
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        {/* Top Header */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-950 font-black tracking-tighter">
                H
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-wide text-white uppercase">Hamro SEE</h1>
                <p className="text-[10px] text-slate-400 font-bold tracking-widest">NEPAL'S COMPANION</p>
              </div>
            </div>
            
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-1 text-slate-400 hover:text-white rounded-lg lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1.5 text-xs">
            <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest px-3 mb-2">Core Hub</p>
            
            <button
              onClick={() => handleNavigate("home")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "home" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Home size={15} />
              Dashboard
            </button>

            <button
              onClick={() => handleNavigate("subject-home", { subjectId: "science" })}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "subject-home" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <BookOpen size={15} />
              Science Home
            </button>

            <button
              onClick={() => handleNavigate("memorize")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "memorize" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Edit3 size={15} />
              Practice Sheet
            </button>

            <button
              onClick={() => handleNavigate("analytics")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "analytics" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <TrendingUp size={15} />
              Analytics
            </button>

            <button
              onClick={() => handleNavigate("quiz")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "quiz" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Award size={15} />
              Daily Quiz
            </button>

            <p className="text-[9px] uppercase font-bold text-slate-500 tracking-widest px-3 pt-4 mb-2">Study Suite</p>

            <button
              onClick={() => handleNavigate("gpa")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "gpa" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Calculator size={15} />
              GPA Predictor
            </button>

            <button
              onClick={() => handleNavigate("formulas")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "formulas" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Book size={15} />
              Formula Vault
            </button>

            <button
              onClick={() => handleNavigate("papers")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "papers" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <FileText size={15} />
              Past Papers
            </button>

            <button
              onClick={() => handleNavigate("groups")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-bold transition-all ${
                activeScreen === "groups" ? "bg-white text-slate-950 shadow-sm" : "text-slate-400 hover:text-white hover:bg-slate-900"
              }`}
            >
              <Users size={15} />
              Study Groups
            </button>
          </nav>
        </div>

        {/* User Card */}
        <div className="p-6 border-t border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-200 font-bold border border-slate-700">
              A
            </div>
            <div>
              <p className="font-bold text-sm text-slate-100">Aryan</p>
              <p className="text-[10px] text-slate-400 font-bold">10th Grade SEE</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile drawer */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Main viewport Container */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Navigation Bar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-1.5 hover:bg-slate-50 text-slate-900 rounded-lg lg:hidden"
            >
              <Menu size={20} />
            </button>
            
            {/* Quick search */}
            <div className="relative hidden md:block w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text"
                placeholder="Search topics, questions, theorems..."
                className="w-full bg-slate-50 pl-9 pr-4 py-1.5 border border-slate-100 rounded-full text-xs outline-none focus:bg-white focus:border-slate-300 transition-all"
              />
            </div>
          </div>

          {/* Quick Metrics Header Row */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            {/* Flame/Streak */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full shadow-xs">
              <Flame size={14} className="text-slate-950 fill-slate-950" />
              <span className="font-bold tracking-tight font-mono text-slate-950">{streakCount} DAYS</span>
            </div>

            {/* Score */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full shadow-xs">
              <Award size={14} className="text-slate-950" />
              <span className="font-bold tracking-tight font-mono text-slate-950">{quizScore} PTS</span>
            </div>

            <button className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 rounded-full text-slate-700 relative">
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-slate-950 rounded-full" />
            </button>
          </div>
        </header>

        {/* Route Container View */}
        <main className="flex-grow p-6 max-w-5xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {activeScreen === "home" && (
              <Dashboard 
                onNavigate={handleNavigate} 
                completedLessonsCount={completedSessions}
                streakCount={streakCount}
              />
            )}

            {activeScreen === "subject-home" && (
              <SubjectHome 
                subjectId={screenData?.subjectId || "science"}
                onNavigate={handleNavigate}
                onBack={() => handleNavigate("home")}
              />
            )}

            {activeScreen === "memorize" && (
              <PracticeScreen 
                onBack={() => handleNavigate("home")}
                onAddLessonProgress={handleAddSession}
                initialQuestionIndex={screenData?.questionIndex || 0}
              />
            )}

            {activeScreen === "analytics" && (
              <AnalyticsScreen onNavigate={handleNavigate} />
            )}

            {activeScreen === "quiz" && (
              <QuizScreen 
                onBack={() => handleNavigate("home")}
                onAddScore={handleAddScore}
                streakCount={streakCount}
              />
            )}

            {activeScreen === "gpa" && (
              <GPAPredictor onBack={() => handleNavigate("home")} />
            )}

            {activeScreen === "formulas" && (
              <FormulaVault />
            )}

            {activeScreen === "papers" && (
              <PastPaperArchive />
            )}

            {activeScreen === "groups" && (
              <GroupsHub />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
