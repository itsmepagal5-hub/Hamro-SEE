import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, Sparkles, BookOpen, Atom } from "lucide-react";
import { FORMULAS_DATA } from "../data";

export default function FormulaVault() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const handleToggleCard = (id: string) => {
    setExpandedCardId((prev) => (prev === id ? null : id));
  };

  // Filter formulas
  const filteredFormulas = FORMULAS_DATA.filter((formula) => {
    const matchesSearch = 
      formula.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.formulaText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      formula.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedSubject === "All") return matchesSearch;
    if (selectedSubject === "Mathematics") {
      return matchesSearch && formula.subject === "math";
    }
    if (selectedSubject === "Physics") {
      return matchesSearch && formula.category.toLowerCase().includes("physics");
    }
    if (selectedSubject === "Chemistry") {
      return matchesSearch && (formula.category.toLowerCase().includes("chem") || formula.category.toLowerCase().includes("gas"));
    }
    return matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header Info */}
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
          <BookOpen className="text-slate-950" />
          Formula Vault
        </h2>
        <p className="text-xs text-slate-500">Quick-reference handbook for essential theorems and scientific formulas.</p>
      </div>

      {/* Search Input Box */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search equations, laws, or theorems..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-slate-950 text-xs tracking-wide transition-all"
        />
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-hide">
        {["All", "Mathematics", "Physics", "Chemistry"].map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubject(sub)}
            className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase whitespace-nowrap active:scale-95 transition-all border ${
              selectedSubject === sub
                ? "bg-slate-950 border-slate-950 text-white"
                : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
            }`}
          >
            {sub === "All" ? "All Subjects" : sub}
          </button>
        ))}
      </div>

      {/* Formulas Expanding Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {filteredFormulas.map((f) => {
            const isExpanded = expandedCardId === f.id;
            
            // Determine dynamic left accent class
            let accentClass = "border-l-slate-950";
            if (f.subject === "math") accentClass = "border-l-emerald-500";
            if (f.category.toLowerCase().includes("physics")) accentClass = "border-l-amber-500";
            if (f.category.toLowerCase().includes("chem") || f.category.toLowerCase().includes("gas")) {
              accentClass = "border-l-blue-500";
            }

            return (
              <motion.article
                key={f.id}
                layout
                aria-expanded={isExpanded}
                onClick={() => handleToggleCard(f.id)}
                className={`bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col cursor-pointer overflow-hidden transition-all duration-300 border-l-4 ${accentClass} ${
                  isExpanded ? "shadow-md -translate-y-0.5 border-slate-200" : "hover:border-slate-200"
                }`}
              >
                <div className="p-4 flex-1 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] uppercase font-extrabold tracking-widest text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {f.category}
                    </span>
                    <ChevronDown 
                      size={16} 
                      className={`text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180 text-slate-950" : ""}`} 
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-slate-950 mb-1">{f.name}</h3>
                    {/* Math Block */}
                    <div className="bg-slate-50 border border-slate-100 py-3 px-4 rounded-lg font-mono text-center font-bold text-sm tracking-tight text-slate-950 my-1">
                      {f.formulaText}
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {f.description}
                  </p>
                </div>

                {/* Collapsible derivation drawer */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-slate-50 border-t border-slate-100 p-4 text-xs space-y-3"
                  >
                    <div className="space-y-1">
                      <h4 className="text-[10px] uppercase font-bold text-slate-900 flex items-center gap-1">
                        <Atom size={12} className="text-slate-500" />
                        Application in SEE Exam
                      </h4>
                      <p className="text-slate-600 leading-normal font-medium">{f.application}</p>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-[10px] uppercase font-bold text-slate-900 flex items-center gap-1">
                        <Sparkles size={12} className="text-slate-500" />
                        Practical Example
                      </h4>
                      <div className="bg-white p-2.5 rounded border border-slate-200/60 font-mono text-[11px] leading-relaxed text-slate-700 italic">
                        {f.example.split("<br/>").map((line, idx) => (
                          <div key={idx}>{line}</div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filteredFormulas.length === 0 && (
          <div className="col-span-full py-12 text-center text-xs text-slate-400 font-medium bg-white rounded-xl border border-dashed border-slate-200">
            No formulas match your search queries. Try other keywords!
          </div>
        )}
      </div>
    </motion.div>
  );
}
