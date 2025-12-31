"use client";
import React from "react";
import { BookOpen, Video, Code, Award } from "lucide-react";
import { Progress } from "../../../components/ui/progress";
import { Button } from "../../../components/ui/button";

const learnModules = [
    {
        category: "Data Structures",
        courses: [
            { title: "Arrays & Strings", progress: 100, lessons: 12, icon: Code, color: "bg-blue-500" },
            { title: "Linked Lists", progress: 65, lessons: 8, icon: Code, color: "bg-blue-500" },
            { title: "Trees & Graphs", progress: 20, lessons: 15, icon: Code, color: "bg-blue-500" },
        ]
    },
    {
        category: "Algorithms",
        courses: [
            { title: "Sorting & Searching", progress: 45, lessons: 10, icon: Video, color: "bg-purple-500" },
            { title: "Dynamic Programming", progress: 10, lessons: 20, icon: Video, color: "bg-purple-500" },
        ]
    },
    {
        category: "System Design",
        courses: [
            { title: "Scalability Basics", progress: 0, lessons: 5, icon: BookOpen, color: "bg-orange-500" },
            { title: "Database Sharding", progress: 0, lessons: 6, icon: BookOpen, color: "bg-orange-500" },
        ]
    }
];

const LearnPage = () => {
    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Learning Modules</h1>
                <p className="text-slate-500">Master core concepts through interactive lessons and videos.</p>
            </header>

            {learnModules.map((module) => (
                <section key={module.category}>
                    <h2 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
                        <span className="w-2 h-6 bg-primary rounded-full" />
                        {module.category}
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {module.courses.map((course) => (
                            <div key={course.title} className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow group cursor-pointer">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${course.color}`}>
                                        <course.icon className="w-5 h-5" />
                                    </div>
                                    {course.progress === 100 && (
                                        <Award className="w-6 h-6 text-yellow-500 animate-pulse" />
                                    )}
                                </div>

                                <h3 className="font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                                <p className="text-xs text-slate-500 mb-4">{course.lessons} Lessons</p>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-medium text-slate-400">
                                        <span>Progress</span>
                                        <span>{course.progress}%</span>
                                    </div>
                                    <Progress value={course.progress} className="h-1.5" />
                                </div>

                                <Button className="w-full mt-6 bg-slate-50 text-slate-600 hover:bg-primary hover:text-white border-0 shadow-none">
                                    {course.progress === 0 ? "Start Learning" : "Continue"}
                                </Button>
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default LearnPage;
