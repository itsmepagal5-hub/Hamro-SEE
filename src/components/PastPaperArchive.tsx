import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Download, Eye, BookOpen, Clock, FileText, CheckCircle } from "lucide-react";
import { PAST_PAPERS_DATA } from "../data";

export default function PastPaperArchive() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleDownload = (id: string, name: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadSuccess(`Downloaded "${name}" successfully to your phone storage!`);
      setTimeout(() => setDownloadSuccess(null), 3500);
    }, 1200);
  };

  const filteredPapers = PAST_PAPERS_DATA.filter((paper) => {
    const matchesSearch = paper.subject.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Subject filter
    let matchesSubject = true;
    if (selectedSubject !== "All") {
      matchesSubject = paper.subject.toLowerCase().includes(selectedSubject.toLowerCase());
    }

    // Year filter
    let matchesYear = true;
    if (selectedYear !== "All") {
      matchesYear = paper.year.toString() === selectedYear;
    }

    // Type filter
    let matchesType = true;
    if (selectedType !== "All") {
      matchesType = paper.type === selectedType;
    }

    return matchesSearch && matchesSubject && matchesYear && matchesType;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
          <FileText className="text-slate-950" />
          Past Paper Archive
        </h2>
        <p className="text-xs text-slate-500 font-medium">Browse and practice actual SEE Board question papers from previous years.</p>
      </div>

      {/* Search and Filters block */}
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search specific board questions or topics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 outline-none focus:border-slate-950 text-xs transition-all"
          />
        </div>

        {/* Filter controls container */}
        <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm space-y-3">
          {/* Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-hide">
            {["All", "Mathematics", "Science", "English"].map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase whitespace-nowrap transition-all border ${
                  selectedSubject === sub
                    ? "bg-slate-950 border-slate-950 text-white"
                    : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
                }`}
              >
                {sub === "All" ? "All Subjects" : sub}
              </button>
            ))}
          </div>

          {/* Custom Selects Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-slate-950 text-xs font-bold text-slate-800"
              >
                <option value="All">All Years</option>
                <option value="2080">2080 (2024)</option>
                <option value="2079">2079 (2023)</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 outline-none focus:border-slate-950 text-xs font-bold text-slate-800"
              >
                <option value="All">All Solutions</option>
                <option value="Solved">Solved</option>
                <option value="Unsolved">Unsolved</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Success notification banner */}
      <AnimatePresence>
        {downloadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle size={14} className="stroke-[3]" />
            <span>{downloadSuccess}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Papers Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPapers.map((paper) => {
          let leftColor = "border-l-slate-950";
          if (paper.subject.includes("Math")) leftColor = "border-l-emerald-500";
          if (paper.subject.includes("Science")) leftColor = "border-l-amber-500";
          if (paper.subject.includes("English")) leftColor = "border-l-blue-500";

          return (
            <motion.div
              key={paper.id}
              whileHover={{ y: -2 }}
              className={`bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden relative border-l-4 ${leftColor}`}
            >
              <div className="p-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="bg-slate-100 text-slate-800 font-extrabold text-[10px] tracking-wider px-2.5 py-0.5 rounded">
                    SEE {paper.year}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                    paper.solved 
                      ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                      : "bg-slate-50 border-slate-200 text-slate-600"
                  }`}>
                    {paper.type}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-950 truncate">{paper.subject}</h3>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1 font-medium">
                    <span className="flex items-center gap-0.5"><FileText size={12} /> FM: {paper.fullMarks}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5"><Clock size={12} /> {paper.time}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-50 flex justify-end">
                  {paper.solved ? (
                    <button
                      onClick={() => handleDownload(paper.id, paper.subject)}
                      disabled={downloadingId !== null}
                      className="text-xs font-bold text-slate-950 hover:text-slate-700 flex items-center gap-1 active:scale-95 transition-all"
                    >
                      {downloadingId === paper.id ? (
                        <span>Downloading solutions...</span>
                      ) : (
                        <>
                          <Download size={13} />
                          Download PDF Solutions
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Opening Question paper of ${paper.subject} in full-screen reader!`)}
                      className="text-xs font-bold text-slate-950 hover:text-slate-700 flex items-center gap-1 active:scale-95 transition-all"
                    >
                      <Eye size={13} />
                      View Unsolved Paper
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

        {filteredPapers.length === 0 && (
          <div className="col-span-full py-12 text-center text-xs text-slate-400 font-medium bg-white rounded-xl border border-dashed border-slate-200">
            No past papers found matching those active filters. Try others!
          </div>
        )}
      </div>
    </motion.div>
  );
}
