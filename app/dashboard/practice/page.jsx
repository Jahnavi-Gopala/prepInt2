"use client";
import React from "react";
import { CheckCircle2, Circle, Clock, Tag } from "lucide-react";
import { Button } from "../../../components/ui/button";

const problems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", status: "Solved", type: "Array" },
    { id: 2, title: "Add Two Numbers", difficulty: "Medium", status: "Attempted", type: "Linked List" },
    { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", status: "New", type: "String" },
    { id: 4, title: "Median of Two Sorted Arrays", difficulty: "Hard", status: "New", type: "Array" },
    { id: 5, title: "Longest Palindromic Substring", difficulty: "Medium", status: "Solved", type: "DP" },
];

const PracticePage = () => {
    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Practice Problems</h1>
                    <p className="text-slate-500">Sharpen your skills with our curated list of challenges.</p>
                </div>
                <Button className="bg-primary">Random Problem</Button>
            </header>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-50 text-sm font-bold text-slate-500 bg-slate-50/50">
                    <div className="col-span-1 text-center">Status</div>
                    <div className="col-span-6">Title</div>
                    <div className="col-span-2">Difficulty</div>
                    <div className="col-span-2">Type</div>
                    <div className="col-span-1">Action</div>
                </div>

                <div className="divide-y divide-slate-50">
                    {problems.map((problem) => (
                        <div key={problem.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors">
                            <div className="col-span-1 flex justify-center">
                                {problem.status === "Solved" ? <CheckCircle2 className="w-5 h-5 text-green-500" /> :
                                    problem.status === "Attempted" ? <Clock className="w-5 h-5 text-yellow-500" /> :
                                        <Circle className="w-5 h-5 text-slate-300" />}
                            </div>
                            <div className="col-span-6 font-medium text-slate-700 hover:text-primary cursor-pointer">
                                {problem.id}. {problem.title}
                            </div>
                            <div className="col-span-2">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${problem.difficulty === "Easy" ? "bg-green-100 text-green-700" :
                                    problem.difficulty === "Medium" ? "bg-yellow-100 text-yellow-700" :
                                        "bg-red-100 text-red-700"
                                    }`}>
                                    {problem.difficulty}
                                </span>
                            </div>
                            <div className="col-span-2 flex items-center gap-1 text-slate-500 text-sm">
                                <Tag className="w-3 h-3" />
                                {problem.type}
                            </div>
                            <div className="col-span-1">
                                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">Solve</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PracticePage;
