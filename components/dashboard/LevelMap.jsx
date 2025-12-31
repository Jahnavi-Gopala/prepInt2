"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check, Star, Lock } from "lucide-react";
import { cn } from "../../lib/utils";

const levels = [
    { id: 1, title: "Arrays & Strings", status: "completed", x: 50 },
    { id: 2, title: "Two Pointers", status: "completed", x: 20 },
    { id: 3, title: "Sliding Window", status: "active", x: 50 },
    { id: 4, title: "Stack & Queue", status: "locked", x: 80 },
    { id: 5, title: "Linked Lists", status: "locked", x: 50 },
    { id: 6, title: "Trees & Graphs", status: "locked", x: 20 },
    { id: 7, title: "DP Basics", status: "locked", x: 50 },
    { id: 8, title: "Final Boss", status: "locked", x: 80, isMega: true },
];

const LevelNode = ({ level, delay }) => {
    const isCompleted = level.status === "completed";
    const isActive = level.status === "active";
    const isLocked = level.status === "locked";

    return (
        <div style={{ left: `${level.x}%` }} className="absolute transform -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer z-10">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay, type: "spring" }}
                className={cn(
                    "relative flex items-center justify-center transition-all duration-300",
                    level.isMega ? "w-24 h-24" : "w-16 h-16",
                    isCompleted && "bg-secondary text-white shadow-lg shadow-secondary/40",
                    isActive && "bg-primary text-white shadow-xl shadow-primary/30 ring-4 ring-primary/20 animate-bounce-slow",
                    isLocked && "bg-slate-200 text-slate-400"
                )}
                style={{ borderRadius: "50%" }}
            >
                {/* Inner Icon */}
                {isCompleted && <Check className="w-8 h-8 stroke-[4px]" />}
                {isActive && <Star className="w-8 h-8 fill-white animate-pulse" />}
                {isLocked && <Lock className="w-6 h-6" />}

                {/* Progress Ring for Active */}
                {isActive && (
                    <svg className="absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] rotate-[-90deg]">
                        <circle cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="100" strokeDashoffset="30" className="text-primary/30" />
                        <circle cx="50%" cy="50%" r="48%" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="100" strokeDashoffset="60" className="text-secondary" />
                    </svg>
                )}
            </motion.div>

            {/* Tooltip-like Label */}
            <div className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-bold text-center transition-all duration-300 shadow-sm border",
                isActive ? "bg-white border-primary/20 text-primary -translate-y-1" : "bg-white border-slate-100 text-slate-500",
                isLocked && "opacity-50"
            )}>
                {level.title}
            </div>
        </div>
    );
};



const LevelMap = () => {
    return (
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative min-h-[1000px] overflow-hidden">
            <h2 className="text-xl font-bold text-slate-800 mb-8 sticky top-0 bg-white/90 backdrop-blur z-20 py-2">Your Learning Path</h2>

            <div className="relative max-w-2xl mx-auto h-[1000px]">
                {/* SVG Path visual connection */}
                <div className="absolute inset-x-0 h-full hidden md:block opacity-50">
                    {/* Simplified connect-the-dots for responsiveness */}
                    <div className="absolute left-[50%] top-[30px] bottom-[50px] w-2 bg-slate-100 -translate-x-1/2 rounded-full" />
                </div>

                {/* Nodes */}
                <div className="relative space-y-24 pt-8">
                    {levels.map((level, idx) => (
                        <div key={level.id} className="relative h-20">
                            <LevelNode level={level} delay={idx * 0.1} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LevelMap;
