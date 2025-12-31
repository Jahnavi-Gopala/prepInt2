"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AIAvatar from "../../../components/interview/AIAvatar";
import QuestionCard from "../../../components/interview/QuestionCard";
import ControlBar from "../../../components/interview/ControlBar";

const InterviewRoom = () => {
    const [state, setState] = useState("speaking");
    const [calmMode, setCalmMode] = useState(false);

    // Simulation of AI interaction flow
    useEffect(() => {
        const interval = setInterval(() => {
            setState(prev => prev === "speaking" ? "listening" : "speaking");
        }, 5000); // Toggle every 5s for demo
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`min-h-screen relative overflow-hidden transition-colors duration-1000 ${calmMode ? 'bg-[#F0F4F8]' : 'bg-slate-50'}`}>
            {/* Calming Overlay */}
            {calmMode && (
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[100px] animate-pulse-slow" />
                </div>
            )}

            {/* Exit Button */}
            <Link href="/dashboard" className="absolute top-6 left-6 z-20 flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Exit Session</span>
            </Link>

            {/* Main Content */}
            <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">

                {/* AI Visualizer Area */}
                <div className="mb-12">
                    <AIAvatar state={state} />
                    <p className="mt-6 text-center text-slate-400 text-sm font-medium animate-pulse">
                        {state === "speaking" ? "AI is speaking..." : state === "listening" ? "Listening to you..." : "Thinking..."}
                    </p>
                </div>

                {/* Question Area */}
                <div className="w-full max-w-2xl mb-24">
                    <QuestionCard
                        question="Tell me about a time you had a conflict with a coworker and how you resolved it."
                        company="Google"
                        difficulty="Medium"
                        timer={60}
                    />
                </div>
            </main>

            <ControlBar
                isListening={state === "listening"}
                onToggleMic={() => setState(prev => prev === "listening" ? "idle" : "listening")}
                onEndSession={() => window.location.href = '/dashboard'}
                onToggleCalm={() => setCalmMode(!calmMode)}
            />
        </div>
    );
};

export default InterviewRoom;
