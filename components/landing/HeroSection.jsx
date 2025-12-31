"use client";
import React from "react";
import { motion } from "framer-motion";
import { Button } from "../../components/ui/button";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";

const HeroSection = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center justify-center bg-noise">
            {/* Background Blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] opacity-30 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] opacity-30" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-semibold text-secondary tracking-widest uppercase mb-6">
                        <Sparkles className="w-3 h-3" />
                        AI-Powered Success
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight text-primary mb-6 max-w-4xl mx-auto leading-tight"
                >
                    Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-slate-700 to-secondary relative">
                        Interview
                        {/* Underline decoration */}
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>
                    </span> <br />
                    With Confidence.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
                >
                    Elevate your career with our intelligent interview assistant.
                    Real-time analysis, personalized feedback, and industry-standard mock interviews.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                        Get Started Free
                        <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full px-8 h-12 border-slate-200 hover:bg-slate-50 transition-all">
                        <PlayCircle className="mr-2 w-4 h-4 text-secondary" />
                        Watch Demo
                    </Button>
                </motion.div>

                {/* Floating UI Elements / Abstract Representation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-20 relative mx-auto max-w-5xl"
                >
                    {/* Glow Effects */}
                    <div className="absolute -inset-4 bg-secondary/20 blur-[60px] rounded-[3rem] z-0 opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-secondary/10 rounded-2xl blur-xl -z-10" />

                    {/* Window Frame */}
                    <div className="relative z-10 glass rounded-2xl border border-white/50 shadow-2xl overflow-hidden backdrop-blur-xl">
                        {/* Browser/App Header */}
                        <div className="h-10 bg-white/90 border-b border-slate-100 flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400/80" />
                                <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                            </div>
                            <div className="mx-auto w-1/3 h-5 bg-slate-100 rounded-md flex items-center justify-center">
                                <span className="text-[10px] text-slate-400 font-medium">prepint.ai/dashboard</span>
                            </div>
                        </div>

                        {/* App Interface */}
                        <div className="flex h-[400px] md:h-[500px] bg-slate-50/50">
                            {/* Sidebar Mock */}
                            <div className="w-16 md:w-60 bg-white border-r border-slate-100 p-4 flex flex-col gap-4 hidden md:flex">
                                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold mb-4">P</div>
                                <div className="space-y-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className={`h-10 rounded-lg w-full flex items-center px-3 gap-3 ${i === 1 ? 'bg-primary/5 text-primary' : 'text-slate-400'}`}>
                                            <div className="w-5 h-5 rounded bg-current opacity-20" />
                                            <div className={`h-2 rounded-full w-24 bg-current opacity-20`} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Main Content Area */}
                            <div className="flex-1 p-6 md:p-8 overflow-hidden relative">
                                {/* Header Mock */}
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <div className="h-6 w-48 bg-primary/80 rounded-lg mb-2" />
                                        <div className="h-4 w-32 bg-slate-200 rounded-lg" />
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-slate-200" />
                                </div>

                                {/* Dashboard Cards */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* Main Card */}
                                    <div className="col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6 relative overflow-hidden group">
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="h-5 w-32 bg-slate-100 rounded" />
                                            <div className="h-8 w-24 bg-secondary/10 rounded-full" />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="h-3 w-full bg-slate-50 rounded" />
                                            <div className="h-3 w-5/6 bg-slate-50 rounded" />
                                            <div className="h-3 w-4/6 bg-slate-50 rounded" />
                                        </div>
                                        {/* Floating Badge */}
                                        <div className="absolute right-6 bottom-6 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                            <span className="text-xs font-bold">AI Analysis Ready</span>
                                        </div>
                                    </div>

                                    {/* Stat Card */}
                                    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between">
                                        <div className="w-12 h-12 rounded-full bg-secondary/20 mb-4" />
                                        <div className="space-y-2">
                                            <div className="h-8 w-16 bg-slate-800 rounded" />
                                            <div className="h-4 w-24 bg-slate-200 rounded" />
                                        </div>
                                    </div>

                                    {/* Bottom Row */}
                                    <div className="col-span-3 bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-32 flex items-center justify-center">
                                        <div className="flex gap-1 items-end h-full w-full justify-around px-10 pb-2">
                                            {[40, 70, 45, 90, 60, 80, 50].map((h, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ height: 0 }}
                                                    whileInView={{ height: `${h}%` }}
                                                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.5 }}
                                                    className="w-4 bg-primary/20 rounded-t-sm"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
