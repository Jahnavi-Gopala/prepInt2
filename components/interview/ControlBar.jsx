"use client";
import React from "react";
import { Mic, MessageSquare, Power, Wind } from "lucide-react";
import { Button } from "../../components/ui/button";

const ControlBar = ({ isListening, onToggleMic, onEndSession, onToggleCalm }) => {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-slate-100">
            <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-slate-400 hover:text-primary hover:bg-slate-50"
                onClick={onToggleCalm}
                title="Calming Mode"
            >
                <Wind className="w-5 h-5" />
            </Button>

            <div className="h-8 w-px bg-slate-100 mx-1" />

            <Button
                size="lg"
                className={`w-16 h-16 rounded-full shadow-lg transition-all duration-300 ${isListening ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-primary hover:bg-primary/90"
                    }`}
                onClick={onToggleMic}
            >
                {isListening ? <div className="w-6 h-6 bg-white rounded-sm" /> : <Mic className="w-8 h-8 text-white" />}
            </Button>

            <Button variant="ghost" size="icon" className="rounded-full text-slate-400 hover:text-primary hover:bg-slate-50">
                <MessageSquare className="w-5 h-5" />
            </Button>

            <div className="h-8 w-px bg-slate-100 mx-1" />

            <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-red-400 hover:text-red-600 hover:bg-red-50"
                onClick={onEndSession}
            >
                <Power className="w-5 h-5" />
            </Button>
        </div>
    );
};

export default ControlBar;
