"use client";
import React from "react";
import { motion } from "framer-motion";
import { UserCheck, Zap, BarChart, Code, Video, Mic } from "lucide-react";

const FeatureCard = ({ title, description, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="glass p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 group cursor-default"
    >
        <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-primary/5 transition-colors">
            <Icon className="w-6 h-6 text-primary group-hover:text-secondary transition-colors" />
        </div>
        <h3 className="text-lg font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
    </motion.div>
);

const FeaturesSection = () => {
    return (
        <section className="py-24 bg-noise relative" id="features">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Tailored for Everyone</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">Whether you are a candidate aiming for your dream job or a recruiter looking for top talent.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Candidates Column */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-secondary/20 rounded-lg">
                                <UserCheck className="w-6 h-6 text-secondary-foreground" />
                            </div>
                            <h3 className="text-2xl font-bold text-primary">For Candidates</h3>
                        </div>

                        <div className="grid gap-4">
                            <FeatureCard
                                title="AI Mock Interviews"
                                description="Practice with our advanced AI that simulates real interview scenarios tailored to your role."
                                icon={Mic}
                                delay={0.1}
                            />
                            <FeatureCard
                                title="Instant Feedback"
                                description="Get detailed analysis of your answers, body language, and speaking pace immediately."
                                icon={Zap}
                                delay={0.2}
                            />
                            <FeatureCard
                                title="Code & Whiteboard"
                                description="Solve technical problems in our collaborative IDE and digital whiteboard environment."
                                icon={Code}
                                delay={0.3}
                            />
                        </div>
                    </div>

                    {/* Interviewers Column */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <BarChart className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold text-primary">For Interviewers</h3>
                        </div>

                        <div className="grid gap-4">
                            <FeatureCard
                                title="Automated Screening"
                                description="Let AI handle the initial screening to filter out the best candidates for you."
                                icon={Video}
                                delay={0.1}
                            />
                            <FeatureCard
                                title="Candidate Insights"
                                description="Deep dive into comprehensive reports on candidate performance and potential."
                                icon={BarChart}
                                delay={0.2}
                            />
                            <FeatureCard
                                title="Streamlined Process"
                                description="Manage bookings, feedback, and decisions all in one elegant dashboard."
                                icon={UserCheck}
                                delay={0.3}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
