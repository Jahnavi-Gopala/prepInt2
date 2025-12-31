"use client";
import React from "react";
import { Button } from "../../components/ui/button";
import { ArrowRight, Twitter, Linkedin, Github, MessageCircle } from "lucide-react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-primary text-slate-300 py-16 border-t border-slate-800">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white font-bold text-xl">
                                P
                            </div>
                            <span className="font-bold text-xl text-white tracking-tight">prepInt</span>
                        </Link>
                        <p className="text-slate-400 max-w-sm mb-6">
                            The intelligent platform for analyzing, practicing, and mastering your technical interviews. Join thousands of engineers today.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Twitter className="w-4 h-4" /></Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Linkedin className="w-4 h-4" /></Link>
                            <Link href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"><Github className="w-4 h-4" /></Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="#" className="hover:text-secondary transition-colors">Candidates</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Recruiters</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="#" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Blog</Link></li>
                            <li><Link href="#" className="hover:text-secondary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} prepInt Inc. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export const CTASection = () => {
    return (
        <section className="py-24 bg-noise relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="glass rounded-3xl p-12 md:p-16 text-center border-slate-200/50 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />

                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 relative z-10">Ready to Ace Your Next Interview?</h2>
                    <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto relative z-10">
                        Join over 50,000 candidates who have landed jobs at top tech companies using prepInt.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all">
                            Get Started Now
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg border-slate-200 hover:bg-slate-50 transition-all text-slate-600">
                            <MessageCircle className="mr-2 w-5 h-5" />
                            Contact Sales
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Footer;
