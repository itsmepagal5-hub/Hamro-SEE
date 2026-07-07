import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Bookmark, ArrowLeft, Award, Sparkles, Check, AlertCircle } from "lucide-react";
import { QUIZ_QUESTIONS } from "../data";

interface QuizScreenProps {
  onBack: () => void;
  onAddScore: (points: number) => void;
  streakCount: number;
}

export default function QuizScreen({ onBack, onAddScore, streakCount }: QuizScreenProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(450);
  const [isCorrect, setIsCorrect] = useState(false);
  const [saved, setSaved] = useState(false);
  
  // Results summary state
  const [quizFinished, setQuizFinished] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);

  const question = QUIZ_QUESTIONS[currentIdx];

  const handleSubmitAnswer = () => {
    if (selectedOpt === null) return;
    
    const correct = selectedOpt === question.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);

    if (correct) {
      setScore((prev) => prev + question.points);
      onAddScore(question.points);
      if (question.badge) {
        setEarnedBadges((prev) => [...prev, question.badge!]);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setSubmitted(false);
    } else {
      setQuizFinished(true);
    }
  };

  const handleSkipQuestion = () => {
    handleNextQuestion();
  };

  return (
    <div className="space-y-6">
      {/* Back button and title */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-xl font-bold tracking-tight text-slate-950">Daily Quiz Challenge</h2>
        </div>
        
        {/* Streak indicator badge */}
        <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full gap-1 border border-slate-200/50">
          <Flame size={14} className="text-slate-950 fill-slate-950" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-950">
            {streakCount} DAY STREAK
          </span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Score and Question Counter Progress */}
            <section className="space-y-2">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today's Progress</p>
                  <p className="text-lg font-black text-slate-950">Daily Score: {score}</p>
                </div>
                <p className="text-xs font-bold text-slate-500">
                  Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}
                </p>
              </div>
              
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-slate-950 transition-all duration-300" 
                  style={{ width: `${((currentIdx + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </section>

            {/* Question Card */}
            <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm animate-slide relative border-l-4 border-l-slate-950">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="bg-slate-900 text-white font-bold text-[9px] tracking-wider px-2.5 py-1 rounded">
                    {question.subject}
                  </span>
                  <button 
                    onClick={() => setSaved(!saved)}
                    className={`p-1.5 rounded-full hover:bg-slate-50 transition-colors ${saved ? "text-slate-950" : "text-slate-400"}`}
                  >
                    <Bookmark size={16} className={saved ? "fill-slate-950" : ""} />
                  </button>
                </div>
                
                <h3 className="text-base font-bold text-slate-950 leading-relaxed">
                  {question.text}
                </h3>

                {/* Answer Options */}
                <div className="space-y-2.5 pt-3">
                  {question.options.map((opt, idx) => {
                    let btnStyle = "border-slate-200 hover:border-slate-400 hover:bg-slate-50";
                    let circleStyle = "border-slate-300";
                    let fillStyle = "bg-transparent";

                    if (selectedOpt === idx) {
                      btnStyle = "border-slate-950 bg-slate-50 font-bold";
                      circleStyle = "border-slate-950";
                      fillStyle = "bg-slate-950";
                    }

                    if (submitted) {
                      if (idx === question.correctAnswer) {
                        btnStyle = "border-emerald-500 bg-emerald-50/50 font-bold text-emerald-950";
                        circleStyle = "border-emerald-500 bg-emerald-500";
                      } else if (selectedOpt === idx) {
                        btnStyle = "border-red-500 bg-red-50/30 text-red-950";
                        circleStyle = "border-red-500 bg-red-500";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={submitted}
                        onClick={() => setSelectedOpt(idx)}
                        className={`w-full flex items-center justify-between p-3.5 border rounded-xl text-left text-xs tracking-wide transition-all active:scale-[0.99] ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${circleStyle}`}>
                          {submitted && idx === question.correctAnswer ? (
                            <Check size={10} className="text-white stroke-[3]" />
                          ) : submitted && selectedOpt === idx ? (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          ) : (
                            <div className={`w-2 h-2 rounded-full ${fillStyle}`} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Submission Status Message */}
            {submitted && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl flex items-start gap-3 ${
                  isCorrect ? "bg-emerald-50 text-emerald-800 border border-emerald-100" : "bg-red-50 text-red-800 border border-red-100"
                }`}
              >
                {isCorrect ? (
                  <>
                    <Check className="stroke-[3] text-emerald-600 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="font-extrabold text-xs">Sabbash! Correct Answer (+{question.points} pts)</p>
                      <p className="text-[11px] mt-0.5 text-emerald-900 leading-normal">
                        {question.badgeReason || "You solved it successfully. Ready for the actual SEE!"}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="font-extrabold text-xs">Ah! Incorrect</p>
                      <p className="text-[11px] mt-0.5 text-red-900 leading-normal">
                        The correct answer is: <strong className="font-bold">"{question.options[question.correctAnswer]}"</strong>. Read up the related formulas.
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {/* Action Bar */}
            <div className="flex gap-4">
              {!submitted ? (
                <>
                  <button 
                    onClick={handleSkipQuestion}
                    className="flex-1 border border-slate-300 text-slate-700 font-bold text-xs py-3 rounded-xl hover:bg-slate-50 transition-all active:scale-95"
                  >
                    SKIP QUESTION
                  </button>
                  <button 
                    onClick={handleSubmitAnswer}
                    disabled={selectedOpt === null}
                    className="flex-[2] bg-slate-950 disabled:bg-slate-400 text-white font-bold text-xs py-3 rounded-xl hover:bg-slate-900 transition-all shadow active:scale-95"
                  >
                    SUBMIT ANSWER
                  </button>
                </>
              ) : (
                <button 
                  onClick={handleNextQuestion}
                  className="w-full bg-slate-950 text-white font-bold text-xs py-3 rounded-xl hover:bg-slate-900 transition-all shadow active:scale-95"
                >
                  {currentIdx + 1 === QUIZ_QUESTIONS.length ? "FINISH QUIZ" : "NEXT QUESTION"}
                </button>
              )}
            </div>

            {/* Achievement Badge Hint Card */}
            <div className="bg-amber-50 text-amber-900 border border-amber-100 p-4 rounded-xl flex items-start gap-3 shadow-sm">
              <Award className="text-amber-600 mt-0.5 flex-shrink-0" size={18} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-800">BOOST YOUR RANK</p>
                <p className="text-[11px] leading-relaxed text-amber-950 font-medium">
                  Solve compulsorily and earn high points to claim the prestigious <strong className="font-bold">"Math Whiz"</strong> badge and 50 bonus points today!
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-6 shadow-sm"
          >
            <div className="w-16 h-16 bg-slate-950 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <Award size={32} className="text-white" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-slate-950">Daily Challenge Completed!</h3>
              <p className="text-xs text-slate-500">You did amazing. Here are your rewards for today's effort.</p>
            </div>

            {/* Score Summary */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 max-w-sm mx-auto flex justify-around">
              <div>
                <span className="block text-2xl font-black text-slate-950 tracking-tight font-mono">{score}</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Total Points</span>
              </div>
              <div className="border-r border-slate-200" />
              <div>
                <span className="block text-2xl font-black text-slate-950 tracking-tight font-mono">100%</span>
                <span className="text-[10px] uppercase font-bold text-slate-400">Streak Active</span>
              </div>
            </div>

            {/* Earned Badges block */}
            {earnedBadges.length > 0 && (
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Badges Earned</span>
                <div className="flex justify-center gap-2">
                  {Array.from(new Set(earnedBadges)).map((b, idx) => (
                    <div 
                      key={idx} 
                      className="bg-amber-50 border border-amber-200 text-amber-900 rounded-full px-3 py-1 text-xs font-bold flex items-center gap-1.5 shadow-sm"
                    >
                      <Sparkles size={12} className="text-amber-500 fill-amber-500" />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 max-w-sm mx-auto">
              <button 
                onClick={onBack}
                className="w-full py-3 bg-slate-950 text-white font-bold text-xs rounded-xl shadow-md hover:bg-slate-900 active:scale-95 transition-all"
              >
                RETURN TO DASHBOARD
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
