"use client";
import React from "react";
import { Trophy, Star, Zap, Target, Lock } from "lucide-react";
import { motion } from "framer-motion";

const badges = [
    { title: "First Step", desc: "Completed 1st Lesson", icon: Star, unlocked: true, color: "text-yellow-500 bg-yellow-100" },
    { title: "Code Warrior", desc: "Solved 10 Problems", icon: Zap, unlocked: true, color: "text-blue-500 bg-blue-100" },
    { title: "Interview Ready", desc: "Completed Mock Interview", icon: Trophy, unlocked: true, color: "text-purple-500 bg-purple-100" },
    { title: "7 Day Streak", desc: "Logged in 7 days in a row", icon: Target, unlocked: true, color: "text-green-500 bg-green-100" },
    { title: "Algorithm Master", desc: "Complete Algo Course", icon: Lock, unlocked: false, color: "text-slate-400 bg-slate-100" },
    { title: "System Architect", desc: "Complete System Design", icon: Lock, unlocked: false, color: "text-slate-400 bg-slate-100" },
];

const AchievementsPage = () => {
    return (
        <div className="space-y-8">
            <header className="text-center max-w-2xl mx-auto">
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce-slow">
                    <Trophy className="w-10 h-10 text-yellow-500" />
                </div>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">My Achievements</h1>
                <p className="text-slate-500">Unlock badges by learning, practicing, and maintaining your streak.</p>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {badges.map((badge, idx) => (
                    <motion.div
                        key={badge.title}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`bg-white p-6 rounded-2xl border ${badge.unlocked ? 'border-primary/10 shadow-sm' : 'border-slate-100 opacity-70 grayscale'} text-center flex flex-col items-center gap-4 group hover:-translate-y-1 transition-transform`}
                    >
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${badge.color}`}>
                            <badge.icon className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800">{badge.title}</h3>
                            <p className="text-xs text-slate-400">{badge.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AchievementsPage;
