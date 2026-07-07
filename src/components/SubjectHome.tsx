import { motion } from "motion/react";
import { ChevronRight, ArrowLeft, Bookmark, History, FileText, Sparkles, BookOpen } from "lucide-react";
import { Subject, Chapter } from "../types";
import { SUBJECTS_DATA, CHAPTERS_DATA } from "../data";
import LucideIcon from "./LucideIcon";

interface SubjectHomeProps {
  subjectId: string;
  onNavigate: (screen: any, data?: any) => void;
  onBack: () => void;
}

export default function SubjectHome({ subjectId, onNavigate, onBack }: SubjectHomeProps) {
  // Find subject details
  const subject = SUBJECTS_DATA.find((s) => s.id === subjectId) || SUBJECTS_DATA[0];
  const chapters = CHAPTERS_DATA[subject.id] || [];

  return (
    <motion.div
      initial={{ opacity: 0, x: 15 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -15 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Subject Header */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onBack}
          className="p-1 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-all"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-950 flex items-center gap-2">
            <LucideIcon name={subject.icon} className="text-slate-900" />
            {subject.name}
          </h2>
          <p className="text-xs text-slate-500 font-medium">{subject.details}</p>
        </div>
      </div>

      {/* Countdown Card (Academic Path layout) */}
      <section className="relative overflow-hidden rounded-xl bg-slate-950 text-white p-6 shadow-sm border border-slate-900">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Upcoming SEE Exam</h3>
              <p className="text-xs text-slate-400 font-medium">{subject.details}</p>
            </div>
            <div className="bg-emerald-600 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
              148 DAYS LEFT
            </div>
          </div>

          {/* Time Counter Grid */}
          <div className="grid grid-cols-4 gap-2 mb-5">
            <div className="bg-slate-900/80 rounded-lg p-3 text-center border border-slate-800">
              <span className="block text-xl font-bold text-white font-mono">04</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Months</span>
            </div>
            <div className="bg-slate-900/80 rounded-lg p-3 text-center border border-slate-800">
              <span className="block text-xl font-bold text-white font-mono">22</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Days</span>
            </div>
            <div className="bg-slate-900/80 rounded-lg p-3 text-center border border-slate-800">
              <span className="block text-xl font-bold text-white font-mono">12</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Hrs</span>
            </div>
            <div className="bg-slate-900/80 rounded-lg p-3 text-center border border-slate-800">
              <span className="block text-xl font-bold text-white font-mono">45</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Mins</span>
            </div>
          </div>

          {/* Exam Resources Quick Buttons */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">EXAM RESOURCES</p>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onNavigate("papers")}
                className="flex items-center justify-center gap-1.5 bg-white text-slate-950 font-bold text-xs py-2.5 rounded-lg active:scale-95 transition-all hover:bg-slate-100"
              >
                <History size={14} />
                2079 SOLUTIONS
              </button>
              <button 
                onClick={() => onNavigate("papers")}
                className="flex items-center justify-center gap-1.5 bg-slate-800 text-white font-bold text-xs py-2.5 rounded-lg active:scale-95 transition-all hover:bg-slate-700"
              >
                <FileText size={14} />
                2080 SOLUTIONS
              </button>
            </div>
          </div>
        </div>

        {/* Subtle decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-900 opacity-20 rounded-full -mr-16 -mt-16 blur-3xl" />
      </section>

      {/* Syllabus Progress */}
      <section className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">OVERALL SYLLABUS PROGRESS</h3>
          <span className="text-xs font-extrabold text-slate-950">{subject.progress}%</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-slate-950 rounded-full transition-all duration-1000" 
            style={{ width: `${subject.progress}%` }} 
          />
        </div>
      </section>

      {/* Chapter List */}
      <section className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-base font-bold text-slate-950">Chapters</h3>
          <button 
            onClick={() => onNavigate("subjects")}
            className="text-xs font-semibold text-slate-500 hover:text-slate-950"
          >
            VIEW ALL
          </button>
        </div>

        <div className="space-y-3">
          {chapters.map((chapter) => (
            <motion.div
              key={chapter.id}
              whileTap={{ scale: 0.99 }}
              onClick={() => onNavigate("memorize", { questionIndex: chapter.id === "force" ? 0 : chapter.id === "pressure" ? 1 : 2 })}
              className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between border-l-4 border-l-slate-950"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-[10px] font-bold">
                      {chapter.category}
                    </span>
                    {chapter.important && (
                      <span className="flex items-center gap-0.5 bg-amber-50 text-amber-800 border border-amber-100 px-1.5 py-0.5 rounded text-[10px] font-extrabold">
                        <Sparkles size={10} className="fill-amber-500 text-amber-500" />
                        IMPORTANT
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900">{chapter.name}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xl">{chapter.description}</p>
                </div>
                <ChevronRight size={18} className="text-slate-400 mt-1" />
              </div>

              <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold tracking-tight text-[11px] uppercase">
                  {chapter.questionsCount} QUESTIONS • {chapter.videosCount} VIDEOS
                </span>
                <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden flex-shrink-0">
                  <div 
                    className="h-full bg-slate-900 rounded-full" 
                    style={{ width: `${chapter.progress}%` }} 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Study Grid */}
      <section className="space-y-3">
        <h3 className="text-base font-bold text-slate-950">Study Tools</h3>
        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => onNavigate("papers")}
            className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-2 active:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <FileText size={18} />
            </div>
            <span className="font-bold text-sm text-slate-900">Model Sets</span>
            <span className="text-[11px] text-slate-500">New Grid 2081</span>
          </div>

          <div 
            onClick={() => onNavigate("formulas")}
            className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col items-center text-center space-y-2 active:bg-slate-50 cursor-pointer transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <BookOpen size={18} />
            </div>
            <span className="font-bold text-sm text-slate-900">Formula Book</span>
            <span className="text-[11px] text-slate-500">{subject.name} & related</span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
