"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, Video, Zap, ArrowRight, Target } from "lucide-react";
// import { Progress } from "../../components/ui/progress";

const QuickActionCard = ({ title, subtitle, icon: Icon, color, delay }) => (
    <motion.div
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm cursor-pointer group relative overflow-hidden"
    >
        <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
            <Icon className="w-24 h-24 transform translate-x-4 -translate-y-4 rotate-[-15deg]" />
        </div>

        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color} bg-opacity-10 text-current`}>
            <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
        </div>

        <h3 className="font-bold text-slate-800 mb-1">{title}</h3>
        <p className="text-xs text-slate-400 mb-4">{subtitle}</p>

        <div className="flex items-center text-xs font-bold text-primary group-hover:gap-2 transition-all">
            Start Now <ArrowRight className="w-3 h-3 ml-1" />
        </div>
    </motion.div>
);

const PrepareWidgets = () => {
    return (
        <div className="grid grid-cols-2 gap-4">
            <Link href="/dashboard/resume" className="contents">
                <QuickActionCard
                    title="Resume Builder"
                    subtitle="Analyze & Improve"
                    icon={FileText}
                    color="text-blue-500"
                    delay={0.1}
                />
            </Link>
            <Link href="/dashboard/interview-room" className="contents">
                <QuickActionCard
                    title="Mock Interview"
                    subtitle="AI Simulator"
                    icon={Video}
                    color="text-purple-500"
                    delay={0.2}
                />
            </Link>
            <Link href="/dashboard/challenges" className="contents">
                <QuickActionCard
                    title="Daily Challenge"
                    subtitle="+50 XP Reward"
                    icon={Zap}
                    color="text-yellow-500"
                    delay={0.3}
                />
            </Link>
            <Link href="/dashboard/goals" className="contents">
                <QuickActionCard
                    title="Goal Tracker"
                    subtitle="Set Weekly Targets"
                    icon={Target}
                    color="text-green-500"
                    delay={0.4}
                />
            </Link>
        </div>
    );
};

export const RightPanel = () => {
    return (
        <div className="space-y-6">
            <h3 className="font-bold text-slate-800 px-1">Quick Actions</h3>
            <PrepareWidgets />

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mt-8">
                <h3 className="font-bold text-slate-800 mb-6">Topic Strength</h3>
                <div className="space-y-4">
                    {[
                        { label: "Algorithms", val: 75, color: "bg-blue-500" },
                        { label: "Data Structures", val: 45, color: "bg-yellow-500" },
                        { label: "System Design", val: 20, color: "bg-red-500" }
                    ].map(item => (
                        <div key={item.label}>
                            <div className="flex justify-between text-xs font-medium text-slate-500 mb-1">
                                <span>{item.label}</span>
                                <span>{item.val}%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.val}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PrepareWidgets;
