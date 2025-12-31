"use client";
import React from "react";
import { motion } from "framer-motion";

const QuestionCard = ({ question, company, difficulty, timer }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 text-center relative overflow-hidden"
        >
            {/* Progress Timer Line */}
            <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 60, ease: "linear" }} // Mock 60s timer
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-green-400 to-primary"
            />

            <div className="flex justify-center items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">
                    {company}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${difficulty === "Easy" ? "bg-green-100 text-green-700" :
                    difficulty === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                    }`}>
                    {difficulty}
                </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight mb-8">
                "{question}"
            </h2>

            <div className="flex justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-200" />
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="w-2 h-2 rounded-full bg-slate-200" />
            </div>
        </motion.div>
    );
};

export default QuestionCard;
