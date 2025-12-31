"use client";
import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

const logos = [
    { name: "TechCorp", color: "bg-blue-500" },
    { name: "InnovateLabs", color: "bg-purple-500" },
    { name: "FutureSystems", color: "bg-emerald-500" },
    { name: "DataFlow", color: "bg-orange-500" },
    { name: "CloudNine", color: "bg-sky-500" },
];

export const CompanyLogos = () => (
    <div className="py-12 border-y border-slate-100 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                {/* Simulated Logo Placeholders - In a real app these would be SVGs */}
                {logos.map((logo, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-bold text-xl text-slate-700">
                        <div className={`w-6 h-6 rounded-md ${logo.color} opacity-80`} />
                        {logo.name}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const TestimonialCard = ({ quote, author, role, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay }}
        viewport={{ once: true }}
        className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 relative"
    >
        <Star className="w-8 h-8 text-secondary mb-4 fill-secondary/20" />
        <p className="text-slate-600 mb-4">&quot;{quote}&quot;</p>
        <div className="flex items-center gap-3">
            <Avatar>
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${author}`} />
                <AvatarFallback>{author[0]}</AvatarFallback>
            </Avatar>
            <div>
                <h4 className="font-bold text-primary">{author}</h4>
                <p className="text-xs text-muted-foreground uppercase">{role}</p>
            </div>
        </div>
    </motion.div>
);

export const Testimonials = () => {
    return (
        <section className="py-24 relative overflow-hidden" id="testimonials">
            <div className="absolute inset-0 bg-slate-50/50 -skew-y-3 z-0 transform origin-left" />
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Success Stories</h2>
                    <p className="text-muted-foreground">Hear from candidates who landed their dream jobs.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <TestimonialCard
                        quote="The AI mock interviews were incredibly realistic. I felt so much more confident walking into my actual interview."
                        author="Sarah Jenkins"
                        role="Software Engineer @ TechCorp"
                        delay={0.1}
                    />
                    <TestimonialCard
                        quote="I improved my communication skills significantly. The feedback on my speaking pace was a game changer."
                        author="Michael Chen"
                        role="Product Manager @ StartUp"
                        delay={0.2}
                    />
                    <TestimonialCard
                        quote="The resume builder helped me highlight my skills perfectly. I got three callbacks in the first week!"
                        author="Emily Davis"
                        role="UX Designer @ CreativeAgency"
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
};
