import { motion } from "motion/react";
import { BookOpen, Flame, Bell, ChevronRight, GraduationCap } from "lucide-react";
import { Subject } from "../types";
import { SUBJECTS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

interface DashboardProps {
  onNavigate: (screen: any, data?: any) => void;
  completedLessonsCount: number;
  streakCount: number;
}

export default function Dashboard({ onNavigate, completedLessonsCount, streakCount }: DashboardProps) {
  // Hardcoded values from mockup
  const examDaysRemaining = 42;
  const overallSyllabusPercentage = 48;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-xl bg-slate-900 text-white p-6 shadow-sm border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              Namaste, Aryan! 👋
            </h2>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              You're on an incredible streak! You have completed <span className="font-semibold text-amber-400">{completedLessonsCount} sessions</span> today. Keep up the high standard!
            </p>
          </div>
          
          <div className="bg-slate-800/80 backdrop-blur-sm p-4 rounded-lg border-l-4 border-amber-400 max-w-xs self-start md:self-auto">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 block">Daily Motivation</span>
            <p className="text-xs italic text-slate-200 leading-normal">
              "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
            </p>
          </div>
        </div>

        {/* Decorative Background Icon */}
        <div className="absolute -right-8 -bottom-8 text-slate-800/40 pointer-events-none">
          <GraduationCap size={160} />
        </div>
      </section>

      {/* Grid of Subjects */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold tracking-tight text-slate-950">Your Subjects</h3>
          <button 
            onClick={() => onNavigate("subjects")}
            className="text-xs font-semibold text-slate-700 hover:text-slate-950 flex items-center gap-1 hover:underline"
          >
            VIEW ALL <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SUBJECTS_DATA.map((subject) => (
            <motion.div
              key={subject.id}
              whileHover={{ y: -3, transition: { duration: 0.15 } }}
              onClick={() => onNavigate("subject-home", { subjectId: subject.id })}
              className="group relative bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer overflow-hidden transition-all"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-slate-950 group-hover:bg-slate-700 transition-colors" />
              <div className="flex justify-between items-start mb-3">
                <div className={`p-2 rounded-lg ${subject.iconBg}`}>
                  <LucideIcon name={subject.icon} className="text-slate-900" />
                </div>
                <span className="text-xs font-bold text-slate-400">{subject.progress}%</span>
              </div>
              
              <div>
                <h4 className="font-bold text-sm text-slate-900 group-hover:text-slate-700 transition-colors truncate">
                  {subject.name}
                </h4>
                <div className="mt-2 w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-slate-900 rounded-full" 
                    style={{ width: `${subject.progress}%` }} 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Studies and Exam Countdown */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Studies */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold tracking-tight text-slate-950">Recent Studies</h3>
          </div>

          <div className="space-y-3">
            {/* Recent 1 */}
            <div 
              onClick={() => onNavigate("memorize", { questionIndex: 0 })}
              className="bg-white hover:bg-slate-50 border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500 overflow-hidden flex-shrink-0 border border-slate-50">
                  <span className="text-xs font-bold font-mono">CHEM</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded">SCIENCE</span>
                    <span className="text-[11px] text-slate-400">• 2 hours ago</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-slate-950">Ch 4: Heredity & Evolution</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">In this session, explore monohybrid crosses and Mendel's law of segregation.</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>

            {/* Recent 2 */}
            <div 
              onClick={() => onNavigate("analytics")}
              className="bg-white hover:bg-slate-50 border border-slate-100 rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500 overflow-hidden flex-shrink-0 border border-slate-50">
                  <span className="text-xs font-bold font-mono">MATH</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded">MATHEMATICS</span>
                    <span className="text-[11px] text-slate-400">• Yesterday</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 group-hover:text-slate-950">Ch 12: Trigonometry Basics</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">Understanding the formulas and relationships of trigonometric ratios.</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>
          </div>
        </div>

        {/* Side Countdown Card */}
        <div className="bg-slate-950 text-white p-6 rounded-xl flex flex-col justify-between overflow-hidden relative shadow-lg">
          <div className="relative z-10">
            <h3 className="font-semibold text-slate-300 text-xs uppercase tracking-wider mb-2">Exam Countdown</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold text-white">{examDaysRemaining}</span>
              <span className="text-sm font-medium text-slate-300">Days remaining</span>
            </div>
          </div>

          <div className="mt-8 relative z-10 space-y-4">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5 font-medium">
                <span>Overall Syllabus Completion</span>
                <span className="text-white font-bold">{overallSyllabusPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-1000" 
                  style={{ width: `${overallSyllabusPercentage}%` }} 
                />
              </div>
            </div>

            <button 
              onClick={() => onNavigate("subject-home", { subjectId: "science" })}
              className="w-full py-2.5 bg-white text-slate-950 hover:bg-slate-100 active:scale-95 font-semibold text-xs tracking-wide rounded-lg transition-all"
            >
              VIEW FULL SCHEDULE
            </button>
          </div>

          {/* Glowing Accents */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-slate-800/50 blur-3xl rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-slate-800/30 blur-2xl rounded-full" />
        </div>
      </section>
    </motion.div>
  );
}
