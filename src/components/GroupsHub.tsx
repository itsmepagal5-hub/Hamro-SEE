import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Users, HelpCircle, PlusCircle, MessageSquare, Check, Plus, AlertCircle } from "lucide-react";
import { STUDY_GROUPS_DATA, DOUBTS_DATA } from "../data";
import { Doubt, StudyGroup } from "../types";

export default function GroupsHub() {
  const [groups, setGroups] = useState<StudyGroup[]>(STUDY_GROUPS_DATA);
  const [doubts, setDoubts] = useState<Doubt[]>(DOUBTS_DATA);

  // New doubt popup controls
  const [showForm, setShowForm] = useState(false);
  const [newDoubtTitle, setNewDoubtTitle] = useState("");
  const [selectedGroup, setSelectedGroup] = useState(groups[0].name);
  const [formError, setFormError] = useState("");

  const handleToggleJoin = (id: string) => {
    setGroups((prev) =>
      prev.map((g) => {
        if (g.id === id) {
          const currentlyJoined = g.joined;
          const countVal = parseFloat(g.membersCount.replace("k Members", ""));
          const newCount = currentlyJoined 
            ? `${(countVal - 0.1).toFixed(1)}k Members` 
            : `${(countVal + 0.1).toFixed(1)}k Members`;
          
          return {
            ...g,
            joined: !currentlyJoined,
            membersCount: newCount
          };
        }
        return g;
      })
    );
  };

  const handleCreateDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDoubtTitle.trim()) {
      setFormError("Please enter your question details or doubt title.");
      return;
    }

    const randomColor = ["#3b82f6", "#10b981", "#ef4444", "#8b5cf6", "#f59e0b"][Math.floor(Math.random() * 5)];
    const newDoubt: Doubt = {
      id: `doubt-${Date.now()}`,
      title: newDoubtTitle,
      replies: 0,
      groupName: selectedGroup,
      color: randomColor
    };

    setDoubts((prev) => [newDoubt, ...prev]);
    setNewDoubtTitle("");
    setShowForm(false);
    setFormError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-950 tracking-tight flex items-center gap-2">
            <Users className="text-slate-950" />
            Study Groups
          </h2>
          <p className="text-xs text-slate-500 font-medium font-sans">Collaborate, join classes, and solve doubts with 10th-graders nationwide.</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs px-3 py-2 rounded-lg transition-all active:scale-95 shadow-sm"
        >
          <Plus size={14} />
          ASK A DOUBT
        </button>
      </div>

      {/* Doubts post drawer */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleCreateDoubt}
            className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 space-y-3 overflow-hidden"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Post a new study doubt</h3>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Question / Doubt Title</label>
              <input
                value={newDoubtTitle}
                onChange={(e) => setNewDoubtTitle(e.target.value)}
                placeholder="e.g., Why is G values high on polar regions vs equatorial?"
                className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-slate-950 transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Study Group</label>
                <select
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 font-bold outline-none text-xs"
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.name}>{g.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {formError && (
              <p className="text-xs text-red-700 font-medium flex items-center gap-1.5 bg-red-50 p-2.5 rounded border border-red-100">
                <AlertCircle size={12} />
                {formError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-slate-300 text-slate-600 px-4 py-2 rounded-lg font-bold"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="bg-slate-950 text-white px-4 py-2 rounded-lg font-bold"
              >
                POST QUESTION
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Available groups list */}
      <section className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Available Groups</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g) => (
            <div
              key={g.id}
              className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative border-l-4 border-l-slate-900"
            >
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-slate-950">{g.name}</h4>
                    <span className="text-[10px] font-bold text-slate-400">{g.membersCount}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed font-sans">{g.description}</p>
                
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {g.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-50 border border-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded text-[9px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleToggleJoin(g.id)}
                className={`w-full py-2.5 rounded-lg font-bold text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-1 border ${
                  g.joined
                    ? "bg-emerald-50 border-emerald-100 text-emerald-800"
                    : "bg-slate-950 hover:bg-slate-900 border-slate-950 text-white shadow-sm"
                }`}
              >
                {g.joined ? (
                  <>
                    <Check size={14} className="stroke-[3]" />
                    JOINED
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    JOIN CLASS GROUP
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Trending doubts discussion board */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Trending Doubts</h3>

        <div className="space-y-3">
          {doubts.map((d) => (
            <div
              key={d.id}
              onClick={() => alert(`Opening discussion threads for "${d.title}"`)}
              className="bg-white hover:bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-center justify-between cursor-pointer transition-colors shadow-sm border-l-4 border-l-slate-950"
            >
              <div className="space-y-1 flex-1 pr-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                  <span>{d.groupName}</span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 leading-snug line-clamp-2">{d.title}</h4>
              </div>

              <div className="flex items-center gap-1 text-slate-400 bg-slate-50 hover:bg-slate-100 p-2 rounded-lg font-bold text-xs flex-shrink-0">
                <MessageSquare size={13} />
                <span>{d.replies} replies</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
