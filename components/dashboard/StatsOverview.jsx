"use client";
import React from "react";
import { Flame, Hexagon, Crown } from "lucide-react";
import { motion } from "framer-motion";

const StatsOverview = () => {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Streak */}
            <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 bg-white rounded-2xl p-4 border border-orange-100 shadow-sm flex items-center justify-between"
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                        <Flame className="w-6 h-6 text-orange-500 fill-orange-500 animate-pulse" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-slate-800">12 Days</p>
                        <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Daily Streak</p>
                    </div>
                </div>
                {/* Week Visualization */}
                <div className="flex gap-1">
                    {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                        <div key={i} className="flex flex-col items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${i < 5 ? "bg-orange-400" : "bg-slate-200"}`} />
                            <span className="text-[10px] text-slate-300">{day}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* XP */}
            <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 bg-white rounded-2xl p-4 border border-blue-100 shadow-sm flex items-center gap-4"
            >
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                    <Hexagon className="w-6 h-6 text-blue-500 fill-blue-500" />
                </div>
                <div>
                    <p className="text-2xl font-bold text-slate-800">2,450 XP</p>
                    <div className="h-1.5 w-32 bg-slate-100 rounded-full mt-1 overflow-hidden">
                        <div className="h-full w-2/3 bg-blue-500 rounded-full" />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">550 XP to Level 10</p>
                </div>
            </motion.div>

            {/* Rank */}
            <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex-1 bg-white rounded-2xl p-4 border border-yellow-100 shadow-sm flex items-center gap-4"
            >
                <div className="w-12 h-12 rounded-full bg-yellow-50 flex items-center justify-center">
                    <Crown className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                </div>
                <div>
                    <p className="text-2xl font-bold text-slate-800">Gold League</p>
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Top 5%</p>
                </div>
            </motion.div>
        </div>
    );
};

export default StatsOverview;
