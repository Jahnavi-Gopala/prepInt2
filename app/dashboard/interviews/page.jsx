"use client";
import React from "react";
import { Calendar, Clock, Video, MoreVertical, Plus } from "lucide-react";
import { Button } from "../../../components/ui/button";

const interviews = [
    { id: 1, title: "Mock Interview: System Design", date: "Today, 4:00 PM", interviewer: "AI Avatar", status: "Upcoming", type: "AI" },
    { id: 2, title: "Technical Screen: Frontend", date: "Tomorrow, 10:00 AM", interviewer: "Sarah J.", status: "Scheduled", type: "Peer" },
];

const InterviewsPage = () => {
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">My Interviews</h1>
                    <p className="text-slate-500">Manage your schedule and review past performance.</p>
                </div>
                <Button className="bg-primary gap-2"><Plus className="w-4 h-4" /> Schedule New</Button>
            </header>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Upcoming List */}
                <div className="md:col-span-2 space-y-6">
                    <h2 className="text-lg font-bold text-slate-700">Upcoming Sessions</h2>
                    {interviews.map((interview) => (
                        <div key={interview.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6 relative overflow-hidden group">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />

                            <div className="w-16 h-16 bg-slate-50 rounded-xl flex flex-col items-center justify-center text-primary font-bold">
                                <span className="text-xs text-slate-400 uppercase">DEC</span>
                                <span className="text-xl">24</span>
                            </div>

                            <div className="flex-1">
                                <h3 className="font-bold text-slate-800 text-lg mb-1">{interview.title}</h3>
                                <div className="flex gap-4 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {interview.date}</span>
                                    <span className="flex items-center gap-1"><Video className="w-4 h-4" /> {interview.type}</span>
                                </div>
                            </div>

                            <Button className="opacity-0 group-hover:opacity-100 transition-opacity">
                                Join Room
                            </Button>
                            <Button size="icon" variant="ghost">
                                <MoreVertical className="w-4 h-4 text-slate-400" />
                            </Button>
                        </div>
                    ))}
                </div>

                {/* Mini Calendar (Visual Only) */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" /> Calendar
                    </h3>
                    <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2">
                        {["S", "M", "T", "W", "T", "F", "S"].map(d => <span key={d} className="text-slate-400 font-bold">{d}</span>)}
                    </div>
                    <div className="grid grid-cols-7 gap-2 text-center text-sm">
                        {Array.from({ length: 30 }, (_, i) => (
                            <div key={i} className={`h-8 w-8 flex items-center justify-center rounded-full hover:bg-slate-50 cursor-pointer ${i === 23 ? 'bg-primary text-white shadow-md' : 'text-slate-600'}`}>
                                {i + 1}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InterviewsPage;
