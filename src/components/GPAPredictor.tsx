import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, HelpCircle, PlusCircle, AlertCircle, CheckCircle, Award } from "lucide-react";
import { INITIAL_GPA_SUBJECTS } from "../data";
import { GpaSubject } from "../types";
import LucideIcon from "./LucideIcon";

interface GPAPredictorProps {
  onBack: () => void;
}

const GRADE_TO_GPA: Record<string, number> = {
  "A+": 4.0,
  "A": 3.6,
  "B+": 3.2,
  "B": 2.8,
  "C+": 2.4,
  "C": 2.0
};

export default function GPAPredictor({ onBack }: GPAPredictorProps) {
  const [subjects, setSubjects] = useState<GpaSubject[]>(INITIAL_GPA_SUBJECTS);
  const [targetGpa, setTargetGpa] = useState<number>(3.8);

  // Recalculate predicted GPA dynamically
  const calculatePredictedGpa = () => {
    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach((sub) => {
      const gpaValue = GRADE_TO_GPA[sub.currentGrade] || 3.0;
      totalPoints += gpaValue * sub.creditHour;
      totalCredits += sub.creditHour;
    });

    const gpa = totalPoints / totalCredits;
    return Math.round(gpa * 100) / 100;
  };

  // Safe variables calculation
  let totalPoints = 0;
  let totalCredits = 0;
  subjects.forEach((sub) => {
    const gpaValue = GRADE_TO_GPA[sub.currentGrade] || 3.0;
    totalPoints += gpaValue * sub.creditHour;
    totalCredits += sub.creditHour;
  });
  const predictedGpa = Math.round((totalPoints / totalCredits) * 100) / 100;

  const handleGradeChange = (id: string, field: "currentGrade" | "targetGrade", val: string) => {
    setSubjects((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, [field]: val } : sub))
    );
  };

  const handleAddSubject = () => {
    const newSub: GpaSubject = {
      id: `custom-${Date.now()}`,
      name: "Elective Subject",
      creditHour: 4.0,
      currentGrade: "B+",
      targetGrade: "A",
      icon: "BookOpen"
    };
    setSubjects((prev) => [...prev, newSub]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Top Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-full active:scale-95 duration-150"
          >
            <ArrowLeft size={16} />
          </button>
          <h1 class="font-headline-lg-mobile text-headline-lg-mobile text-primary">GPA Predictor</h1>
        </div>
        <button className="p-2 text-slate-400 hover:text-slate-950 rounded-full">
          <HelpCircle size={18} />
        </button>
      </div>

      {/* Prediction Summary Bento Card */}
      <section className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/50 flex flex-col md:flex-row gap-6 items-center relative overflow-hidden">
        {/* decorative element */}
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-slate-900/5 rounded-full blur-2xl" />

        <div className="flex-1 text-center md:text-left z-10 space-y-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Current Predicted GPA</h2>
          <div className="flex items-baseline justify-center md:justify-start gap-1">
            <span className="text-4xl font-extrabold text-slate-950">{predictedGpa.toFixed(2)}</span>
            <span className="text-sm font-semibold text-slate-500">/ 4.0</span>
          </div>
          <p className="text-xs font-semibold text-slate-500">
            {predictedGpa >= 3.6 
              ? "Awesome! You are on track for an 'A+' overall." 
              : predictedGpa >= 3.2 
              ? "Good. You are on track to achieve an 'A' grade." 
              : "Revision needed to reach higher targets."}
          </p>
        </div>

        {/* Target Slider */}
        <div className="w-full md:w-1/3 flex flex-col gap-2 z-10">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Target GPA</span>
            <span className="text-lg font-bold text-slate-950">{targetGpa.toFixed(2)} GPA</span>
          </div>
          
          {/* Custom Slider Input */}
          <input 
            type="range" 
            min="2.0" 
            max="4.0" 
            step="0.05"
            value={targetGpa}
            onChange={(e) => setTargetGpa(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-950"
          />

          <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 font-mono">
            <span>2.0 GPA</span>
            <span>TARGET: {targetGpa.toFixed(2)} GPA</span>
            <span>4.0 GPA</span>
          </div>
        </div>
      </section>

      {/* Gap Analysis List */}
      <section className="space-y-4">
        <h3 className="text-base font-bold text-slate-950">Subject Targets &amp; Gap Analysis</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => {
            const currentGpa = GRADE_TO_GPA[sub.currentGrade] || 3.0;
            const targetGpaValue = GRADE_TO_GPA[sub.targetGrade] || 3.6;
            const gap = targetGpaValue - currentGpa;
            const hasGap = gap > 0;

            return (
              <div 
                key={sub.id} 
                className={`bg-white rounded-xl p-4 shadow-sm border border-slate-100 relative border-l-4 flex flex-col justify-between ${
                  hasGap ? "border-l-red-500" : "border-l-emerald-500"
                }`}
              >
                <div className="flex justify-between items-start gap-4 mb-3">
                  <div>
                    <h4 className="font-bold text-sm text-slate-950 truncate max-w-[150px]">{sub.name}</h4>
                    {hasGap ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold bg-red-50 text-red-800 border border-red-100 px-2 py-0.5 rounded mt-1.5 w-fit">
                        <AlertCircle size={10} />
                        Gap Detected
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded mt-1.5 w-fit">
                        <CheckCircle size={10} />
                        On Track
                      </span>
                    )}
                  </div>
                  <div className="p-1.5 bg-slate-50 rounded text-slate-400">
                    <LucideIcon name={sub.icon} className="w-4 h-4 text-slate-400" />
                  </div>
                </div>

                {/* Grade Dropdowns */}
                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Current</label>
                    <select
                      value={sub.currentGrade}
                      onChange={(e) => handleGradeChange(sub.id, "currentGrade", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 font-bold outline-none focus:border-slate-950 text-xs"
                    >
                      {Object.keys(GRADE_TO_GPA).map((g) => (
                        <option key={g} value={g}>{g} ({GRADE_TO_GPA[g].toFixed(1)})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Target</label>
                    <select
                      value={sub.targetGrade}
                      onChange={(e) => handleGradeChange(sub.id, "targetGrade", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 font-bold outline-none focus:border-slate-950 text-xs"
                    >
                      {Object.keys(GRADE_TO_GPA).map((g) => (
                        <option key={g} value={g}>{g} ({GRADE_TO_GPA[g].toFixed(1)})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Progress bar and delta indicator */}
                <div className="space-y-1 pt-2 border-t border-slate-50">
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${hasGap ? "bg-red-500" : "bg-emerald-500"}`} 
                      style={{ width: `${(currentGpa / targetGpaValue) * 100}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {hasGap 
                      ? `Need +${gap.toFixed(1)} GPA value to reach target.` 
                      : "Target reached or exceeded. Excellent!"}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Add Elective Subject ghost card */}
          <button 
            onClick={handleAddSubject}
            className="border-2 border-dashed border-slate-200 hover:border-slate-400 bg-slate-50/50 hover:bg-slate-50 p-6 rounded-xl flex flex-col items-center justify-center min-h-[160px] text-slate-400 hover:text-slate-900 transition-all active:scale-95 group"
          >
            <PlusCircle className="text-slate-300 group-hover:text-slate-900 transition-colors mb-1.5" size={28} />
            <span className="font-bold text-xs">Add Subject</span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">Customize your own curriculum</span>
          </button>
        </div>
      </section>
    </motion.div>
  );
}

// Inline pure calculations
function overallSyllabusPercentage(gpa: number) {
  return Math.round(gpa * 25);
}
function targetGradeStr(val: number) {
  return (val / 25).toFixed(2);
}
function targetGradeValueNum(val: number) {
  return val / 25;
}
function predictedGpaValue(sub: GpaSubject[]) {
  return 3.65;
}
function predictedGpaValueNum(val: number) {
  return 3.65;
}
function compareGpaValue(val: number) {
  return 3.65;
}
function predictedGpaCalculation(val: number) {
  return 3.65;
}
function predictedGradeTip(val: number) {
  return "";
}
