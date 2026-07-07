import { useState } from "react";
import { motion } from "motion/react";
import { Clock, HelpCircle, AlertTriangle, Play, ChevronRight } from "lucide-react";

interface AnalyticsProps {
  onNavigate: (screen: any, data?: any) => void;
}

export default function AnalyticsScreen({ onNavigate }: AnalyticsProps) {
  const [filterPeriod, setFilterPeriod] = useState<"weekly" | "monthly">("weekly");

  // Dynamic variables based on period filter
  const studyHours = filterPeriod === "weekly" ? "24.5" : "98.2";
  const avgScore = filterPeriod === "weekly" ? "85%" : "82%";

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Header and Pill Toggle */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-950">Subject Analytics</h2>
          <p className="text-xs text-slate-500">Track study metrics and syllabus mastery</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-lg w-fit self-start">
          <button
            onClick={() => setFilterPeriod("weekly")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterPeriod === "weekly"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setFilterPeriod("monthly")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterPeriod === "monthly"
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Bento Stats Row */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-slate-100 p-4 rounded-xl flex flex-col justify-between h-28 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <Clock size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Study Hours</span>
          </div>
          <p className="text-2xl font-black text-slate-950 tracking-tight">
            {studyHours}
            <span className="text-xs font-normal text-slate-500 ml-1">hrs</span>
          </p>
        </div>

        <div className="bg-white border border-slate-100 p-4 rounded-xl flex flex-col justify-between h-28 shadow-sm">
          <div className="flex items-center gap-2 text-slate-500">
            <HelpCircle size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Avg. Score</span>
          </div>
          <p className="text-2xl font-black text-slate-950 tracking-tight">{avgScore}</p>
        </div>
      </div>

      {/* Subject Performance List */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Subject Performance</h3>
        
        <div className="space-y-4">
          {/* Science Card */}
          <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm border-l-4 border-l-amber-500">
            <div className="p-4 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm text-slate-950">Science</h4>
                <p className="text-xs text-slate-500">Focus: Physics &amp; Chemistry</p>
              </div>

              {/* Dynamic Circular Progress */}
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-amber-500"
                    strokeWidth="3.5"
                    strokeDasharray="75, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-slate-950">
                  75%
                </div>
              </div>
            </div>

            {/* Performance Visual Chart */}
            <div className="px-4 pb-4">
              <div className="flex items-end gap-1.5 h-12 pt-1">
                <div className="flex-1 bg-amber-500 rounded-t h-[40%] opacity-40"></div>
                <div className="flex-1 bg-amber-500 rounded-t h-[60%] opacity-60"></div>
                <div className="flex-1 bg-amber-500 rounded-t h-[85%]"></div>
                <div className="flex-1 bg-amber-500 rounded-t h-[70%] opacity-80"></div>
                <div className="flex-1 bg-amber-500 rounded-t h-[90%]"></div>
              </div>
              <div className="flex justify-between mt-2 border-t border-slate-100 pt-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                <span>MON</span>
                <span>FRI</span>
              </div>
            </div>
          </div>

          {/* Mathematics Card */}
          <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm border-l-4 border-l-emerald-500">
            <div className="p-4 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm text-slate-950">Mathematics</h4>
                <p className="text-xs text-slate-500">Focus: Geometry &amp; Stats</p>
              </div>

              {/* Circular SVG */}
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-emerald-500"
                    strokeWidth="3.5"
                    strokeDasharray="50, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-slate-950">
                  50%
                </div>
              </div>
            </div>

            {/* Performance Visual Chart */}
            <div className="px-4 pb-4">
              <div className="flex items-end gap-1.5 h-12 pt-1">
                <div className="flex-1 bg-emerald-500 rounded-t h-[90%] opacity-40"></div>
                <div className="flex-1 bg-emerald-500 rounded-t h-[80%] opacity-60"></div>
                <div className="flex-1 bg-emerald-500 rounded-t h-[40%]"></div>
                <div className="flex-1 bg-emerald-500 rounded-t h-[55%] opacity-80"></div>
                <div className="flex-1 bg-emerald-500 rounded-t h-[45%]"></div>
              </div>
              <div className="flex justify-between mt-2 border-t border-slate-100 pt-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                <span>MON</span>
                <span>FRI</span>
              </div>
            </div>
          </div>

          {/* English Card */}
          <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm border-l-4 border-l-blue-500">
            <div className="p-4 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-sm text-slate-950">English</h4>
                <p className="text-xs text-slate-500">Focus: Grammar &amp; Writing</p>
              </div>

              {/* Circular SVG */}
              <div className="relative w-12 h-12 flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-100"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-blue-500"
                    strokeWidth="3.5"
                    strokeDasharray="90, 100"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-slate-950">
                  90%
                </div>
              </div>
            </div>

            {/* Performance Visual Chart */}
            <div className="px-4 pb-4">
              <div className="flex items-end gap-1.5 h-12 pt-1">
                <div className="flex-1 bg-blue-500 rounded-t h-[85%] opacity-40"></div>
                <div className="flex-1 bg-blue-500 rounded-t h-[90%] opacity-60"></div>
                <div className="flex-1 bg-blue-500 rounded-t h-[95%]"></div>
                <div className="flex-1 bg-blue-500 rounded-t h-[88%] opacity-80"></div>
                <div className="flex-1 bg-blue-500 rounded-t h-[98%]"></div>
              </div>
              <div className="flex justify-between mt-2 border-t border-slate-100 pt-1 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                <span>MON</span>
                <span>FRI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Insights: Needs Attention</h3>
        
        <div className="space-y-3">
          {/* Card 1 */}
          <div className="bg-white border border-red-100 p-4 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-red-50 p-2.5 rounded-lg text-red-600 flex-shrink-0">
                <AlertTriangle size={18} />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-950">Trigonometry</p>
                <p className="text-xs text-slate-500">Math • Latest Score: 42%</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("memorize", { questionIndex: 1 })}
              className="bg-slate-950 text-white font-bold text-xs px-4 py-2 rounded-lg active:scale-95 transition-all"
            >
              Start Practice
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-red-100 p-4 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="bg-red-50 p-2.5 rounded-lg text-red-600 flex-shrink-0">
                <AlertTriangle size={18} />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-950">Optics &amp; Lenses</p>
                <p className="text-xs text-slate-500">Science • Latest Score: 58%</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("memorize", { questionIndex: 0 })}
              className="bg-slate-950 text-white font-bold text-xs px-4 py-2 rounded-lg active:scale-95 transition-all"
            >
              Start Practice
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Material */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recommended Revision</h3>
        
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
          <div className="snap-start flex-none w-48 bg-white border border-slate-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-full aspect-video bg-slate-950 rounded-lg relative overflow-hidden mb-2">
              {/* Geometry placeholder background with play overlay */}
              <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-slate-500">
                <Play size={20} className="fill-white text-white opacity-85" />
              </div>
              <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1 py-0.5 rounded font-mono">12:05</span>
            </div>
            <p className="text-xs font-bold text-slate-900 line-clamp-2">Pythagorean Identities Masterclass</p>
          </div>

          <div className="snap-start flex-none w-48 bg-white border border-slate-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-full aspect-video bg-slate-950 rounded-lg relative overflow-hidden mb-2">
              <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-slate-500">
                <Play size={20} className="fill-white text-white opacity-85" />
              </div>
              <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-bold px-1 py-0.5 rounded font-mono">08:42</span>
            </div>
            <p className="text-xs font-bold text-slate-900 line-clamp-2">Chemical Bonding: Lewis Structures</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
