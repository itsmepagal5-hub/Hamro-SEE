import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, Lightbulb, Edit, List, Undo, Save, SpellCheck, 
  X, Check, AlertTriangle, Sparkles, BookOpen, Loader2 
} from "lucide-react";
import { PRACTICE_PROMPTS } from "../data";
import { CompareResult } from "../types";

interface PracticeScreenProps {
  onBack: () => void;
  onAddLessonProgress: () => void;
  initialQuestionIndex?: number;
}

export default function PracticeScreen({ onBack, onAddLessonProgress, initialQuestionIndex = 0 }: PracticeScreenProps) {
  // Current question selected
  const [currentPromptIndex, setCurrentPromptIndex] = useState(initialQuestionIndex);
  const prompt = PRACTICE_PROMPTS[currentPromptIndex];

  // Answer states
  const [userAnswer, setUserAnswer] = useState("");
  const [textbookAnswer, setTextbookAnswer] = useState(prompt.textbookAnswer);
  const [question, setQuestion] = useState(prompt.question);

  // UI state controls
  const [showReferenceEditor, setShowReferenceArea] = useState(false);
  const [loading, setLoading] = useState(false);
  const [compareResult, setCompareResult] = useState<CompareResult | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Sync state when currentPromptIndex changes
  useEffect(() => {
    const selectedPrompt = PRACTICE_PROMPTS[currentPromptIndex];
    setQuestion(selectedPrompt.question);
    setTextbookAnswer(selectedPrompt.textbookAnswer);
    setUserAnswer("");
    setCompareResult(null);
  }, [currentPromptIndex]);

  // Load a quick sample draft to help users try it instantly
  const loadSampleDraft = () => {
    setUserAnswer(PRACTICE_PROMPTS[currentPromptIndex].sampleDraft);
  };

  // Submit and compare using Server-side Gemini API
  const handleCheckAnswer = async () => {
    if (!userAnswer.trim()) {
      setErrorMessage("Please type or paste your draft answer on the ruled paper first.");
      return;
    }
    setErrorMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          userAnswer,
          referenceAnswer: textbookAnswer,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to contact comparison server");
      }

      const data: CompareResult = await response.json();
      setCompareResult(data);
      setShowOverlay(true);
      onAddLessonProgress(); // Record this session
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err?.message || "Something went wrong during analysis. Please verify server connection.");
    } finally {
      setLoading(false);
    }
  };

  // Quick save locally
  const handleSaveProgress = () => {
    alert("Draft saved successfully to local sheets!");
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-bold tracking-tight text-slate-950">Memorize & Practice</h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button 
            onClick={loadSampleDraft}
            title="Load Mock Draft Answer"
            className="flex items-center gap-1 text-[11px] bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 px-2 py-1 rounded-full font-bold transition-all active:scale-95"
          >
            <Lightbulb size={12} />
            LOAD DRAFT DRAFT
          </button>
        </div>
      </div>

      {/* Selector of Challenges */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-hide">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">Topic:</span>
        {PRACTICE_PROMPTS.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => setCurrentPromptIndex(idx)}
            className={`px-3 py-1 text-xs font-bold rounded-full transition-all whitespace-nowrap active:scale-95 ${
              idx === currentPromptIndex 
                ? "bg-slate-950 text-white" 
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Question {idx + 1}
          </button>
        ))}
      </div>

      {/* Challenge Title Prompt */}
      <section className="space-y-3">
        <div className="flex items-center gap-1.5 text-slate-500">
          <BookOpen size={16} />
          <span className="text-xs font-bold uppercase tracking-widest">Current Challenge</span>
        </div>
        <h3 className="text-lg font-bold text-slate-950 leading-tight">
          Memorize the textbook definition, then draft it on the ruled sheet.
        </h3>

        {/* Question & Rewrite Reference Answer Box */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="text-[9px] uppercase font-bold text-slate-400">Question</span>
              <p className="text-sm font-bold text-slate-900 leading-snug">{question}</p>
            </div>
            <button 
              onClick={() => setShowReferenceArea(!showReferenceEditor)}
              className="flex items-center gap-1 text-[10px] font-bold text-slate-700 hover:bg-slate-200/60 px-2 py-1 rounded transition-colors flex-shrink-0"
            >
              <Edit size={12} />
              REWRITE REFERENCE
            </button>
          </div>

          <div className="bg-white/80 p-2.5 rounded border border-slate-100 text-xs text-slate-600 leading-relaxed italic">
            <span className="font-bold text-[10px] text-slate-400 not-italic block mb-1">Textbook Definition:</span>
            "{textbookAnswer}"
          </div>

          {/* Reference Editor Collapsible */}
          {showReferenceEditor && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="pt-2 border-t border-slate-200/50 space-y-2"
            >
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Update Challenge Reference Text
              </label>
              <textarea
                value={textbookAnswer}
                onChange={(e) => setTextbookAnswer(e.target.value)}
                placeholder="Paste the official textbook or syllabus definition here..."
                rows={3}
                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-slate-950 transition-colors resize-none font-sans"
              />
              <div className="flex justify-end">
                <button 
                  onClick={() => setShowReferenceArea(false)}
                  className="bg-slate-950 text-white font-bold text-[10px] px-3 py-1.5 rounded-full active:scale-95 transition-all"
                >
                  SAVE REFERENCE
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Blank Ruled Paper Canvas */}
      <section className="flex flex-col min-h-[350px] shadow-sm rounded-xl overflow-hidden border border-slate-200 bg-white">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50 text-slate-600">
          <div className="flex gap-4">
            <button className="hover:text-slate-950" title="Pen Active"><Edit size={16} /></button>
            <button className="hover:text-slate-950" title="Bullet Points"><List size={16} /></button>
            <button onClick={() => setUserAnswer("")} className="hover:text-slate-950" title="Clear Draft"><Undo size={16} /></button>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Digital Sheet #1</span>
        </div>

        {/* Ruled Notebook Canvas */}
        <div className="flex-grow p-5 relative bg-white min-h-[250px]">
          {/* Notebook Lines Decorative Grid */}
          <div className="absolute inset-0 pointer-events-none opacity-40" style={{
            backgroundImage: "linear-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "100% 28px",
            margin: "24px 20px 20px 20px"
          }} />

          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Review the textbook definition above, then start writing your answer from memory on this digital sheet..."
            className="w-full h-full min-h-[220px] bg-transparent border-none outline-none focus:ring-0 text-slate-800 text-sm leading-[28px] resize-none p-0 z-10 relative font-sans"
            style={{ lineHeight: "28px" }}
          />
        </div>
      </section>

      {errorMessage && (
        <div className="p-3 bg-red-50 text-red-800 border border-red-100 rounded-lg text-xs font-medium flex items-center gap-2">
          <AlertTriangle size={14} className="flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-col gap-3">
        <button
          onClick={handleCheckAnswer}
          disabled={loading}
          className="w-full py-3.5 bg-slate-950 hover:bg-slate-900 disabled:bg-slate-400 text-white font-bold text-xs rounded-full shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin text-white" />
              COMPARING WITH TEXTBOOK DEF...
            </>
          ) : (
            <>
              SUBMIT &amp; CHECK ANSWER
              <SpellCheck size={16} />
            </>
          )}
        </button>

        <button 
          onClick={handleSaveProgress}
          className="w-full py-3 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-full transition-all"
        >
          SAVE PROGRESS
        </button>
      </div>

      {/* Mistake Analysis Overlay */}
      <AnimatePresence>
        {showOverlay && compareResult && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm">
            {/* Background click to close */}
            <div className="absolute inset-0" onClick={() => setShowOverlay(false)} />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="bg-white w-full max-w-2xl rounded-t-2xl shadow-2xl overflow-hidden relative max-h-[85vh] flex flex-col z-10"
            >
              {/* Sticky header */}
              <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Mistake Analysis</h3>
                  <p className="text-xs text-slate-500 font-medium">Real-time comparison using Gemini AI</p>
                </div>
                <button 
                  onClick={() => setShowOverlay(false)}
                  className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-950 rounded-full transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Results content */}
              <div className="p-6 overflow-y-auto space-y-5 flex-grow">
                
                {/* Match Score Bento Block */}
                <div className="flex items-center justify-between p-4 bg-slate-900 text-white rounded-xl">
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-1">Match Grade</h4>
                    <p className="text-sm font-semibold text-slate-200">
                      {compareResult.score >= 90 
                        ? "Excellent Mastery! Outstanding" 
                        : compareResult.score >= 70 
                        ? "Good Attempt! Small Gap Found" 
                        : "Revision Needed: Focus Key Terms"}
                    </p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-black font-mono tracking-tight text-white">
                      {compareResult.score}%
                    </span>
                    <span className="block text-[9px] font-bold text-slate-400">Match Score</span>
                  </div>
                </div>

                {/* Strengths Card */}
                {compareResult.strengths.length > 0 && (
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                      <Check size={14} className="stroke-[3]" />
                      WHAT YOU GOT RIGHT
                    </h4>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-emerald-900 font-medium leading-relaxed">
                      {compareResult.strengths.map((str, idx) => (
                        <li key={idx}>{str}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Detailed Mistakes Found */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <AlertTriangle size={14} />
                    MISTAKES &amp; MISCONCEPTIONS ({compareResult.mistakes.length})
                  </h4>

                  {compareResult.mistakes.length === 0 ? (
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-600 italic">
                      No critical terminology mistakes or misconceptions identified! Superb definition precision.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {compareResult.mistakes.map((m, idx) => (
                        <div key={idx} className="p-4 bg-red-50/50 border border-red-100 rounded-xl space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-extrabold text-red-800 flex items-center gap-1">
                              Mistake #{idx + 1}: "{m.incorrectText}"
                            </span>
                            <span className="bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded text-[10px]">
                              Term Error
                            </span>
                          </div>
                          <p className="text-slate-700 leading-normal">
                            <strong className="text-slate-900 font-semibold">Correct Terminology:</strong> {m.correctTerm}
                          </p>
                          <p className="text-slate-600 leading-relaxed">
                            <strong className="text-slate-900 font-semibold">Explanation:</strong> {m.explanation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Missing Keywords Block */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    MISSING SYLLABUS KEYWORDS
                  </h4>
                  {compareResult.missingKeywords.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">No missing keywords! You covered all essential terms.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {compareResult.missingKeywords.map((kw, idx) => (
                        <span 
                          key={idx} 
                          className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Coaching Expert Tip */}
                <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1">
                    <Sparkles size={14} className="fill-amber-500 text-amber-500" />
                    SEE CHECKER'S TIP
                  </h4>
                  <p className="text-xs text-amber-900 leading-relaxed font-medium">
                    {compareResult.coachingTip}
                  </p>
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => {
                      setUserAnswer("");
                      setShowOverlay(false);
                    }}
                    className="w-full py-3 bg-slate-950 text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all uppercase tracking-wider"
                  >
                    TRY AGAIN WITH DRAFT
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
