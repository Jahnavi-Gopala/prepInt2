"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Users, Star, User, ChevronDown, Award } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

const navLinks = [
    {
        name: "Candidates",
        href: "/dashboard",
        icon: <User className="w-4 h-4" />,
        items: ["For Students", "Resume Builder", "Mock Interviews"]
    },
    {
        name: "Recruiters",
        href: "#recruiters",
        icon: <Users className="w-4 h-4" />,
        items: ["Post a Job", "Source Talent", "Interview Suite"]
    },
    {
        name: "Features",
        href: "#features",
        icon: <Award className="w-4 h-4" />,
        items: ["AI Analysis", "Code Pair", "Whiteboard"]
    },
    {
        name: "Testimonials",
        href: "#testimonials",
        icon: <Star className="w-4 h-4" />,
        items: ["Success Stories", "Video Reviews"]
    },
    {
        name: "About Me",
        href: "#about",
        icon: <BookOpen className="w-4 h-4" />,
        items: ["Mission", "Team", "Contact"]
    },
];

import { Button } from "../../components/ui/button";
import { signOut } from "next-auth/react";
import UserAvatar from "../../components/shared/UserAvatar";

const Navbar = ({ session }) => {
    const [hoveredLink, setHoveredLink] = useState(null);
    const user = session?.user;

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        >
            <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
                        P
                    </div>
                    <span className="font-bold text-xl text-primary tracking-tight">prepInt</span>
                </Link>

                {/* Center Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group py-2"
                            onMouseEnter={() => setHoveredLink(link.name)}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            <Link
                                href={link.href}
                                className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                            >
                                {link.icon}
                                {link.name}
                                <ChevronDown className="w-3 h-3 opacity-50 group-hover:rotate-180 transition-transform" />
                            </Link>

                            {/* Dropdown */}
                            <AnimatePresence>
                                {hoveredLink === link.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-xl shadow-xl p-2 flex flex-col gap-1 overflow-hidden"
                                    >
                                        {link.items.map((item) => (
                                            <Link key={item} href="/dashboard" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-primary rounded-lg transition-colors">
                                                <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                                                {item}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                {/* Right User Profile or Auth Buttons */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            {user.role === 'ADMIN' && (
                                <Link href="/admin/dashboard">
                                    <Button variant="outline" className="hidden sm:flex" size="sm">
                                        Admin Dashboard
                                    </Button>
                                </Link>
                            )}

                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => signOut()}
                                className="text-slate-600 hover:text-red-600 hover:bg-red-50"
                            >
                                Sign Out
                            </Button>

                            <UserAvatar
                                name={user.name}
                                email={user.email}
                                image={user.image}
                                className="hover:scale-105 transition-transform ring-2 ring-white ring-offset-2 ring-offset-slate-100"
                            />
                        </>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/sign-in">
                                <Button variant="ghost" size="sm" className="text-slate-600 hover:text-primary hover:bg-slate-50">
                                    Sign In
                                </Button>
                            </Link>
                            <Link href="/sign-up">
                                <Button size="sm" className="bg-primary text-white hover:bg-primary/90 rounded-lg shadow-md hover:shadow-lg transition-all">
                                    Sign Up
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
