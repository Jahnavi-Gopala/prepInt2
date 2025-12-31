"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "../../lib/utils";
import {
    LayoutDashboard,
    BookOpen,
    Code2,
    MessageSquare,
    Settings,
    LogOut,
    Trophy
} from "lucide-react";
// import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import UserAvatar from "../../components/shared/UserAvatar";

const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Learn", href: "/dashboard/learn", icon: BookOpen },
    { name: "Practice", href: "/dashboard/practice", icon: Code2 },
    { name: "Interviews", href: "/dashboard/interviews", icon: MessageSquare },
    { name: "Achievements", href: "/dashboard/achievements", icon: Trophy },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="w-64 fixed left-0 top-0 bottom-0 bg-white border-r border-slate-100 hidden md:flex flex-col z-40">
            {/* Logo */}
            <div className="h-20 flex items-center px-8 border-b border-slate-50">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl">
                        P
                    </div>
                    <span className="font-bold text-xl text-primary tracking-tight">prepInt</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-primary")} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* User Profile */}
            <div className="p-4 border-t border-slate-50">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group">
                    <UserAvatar
                        name="John Doe"
                        email="johndoe@example.com"
                        className="h-10 w-10 border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-700 truncate group-hover:text-primary">John Doe</p>
                        <p className="text-xs text-slate-400 truncate">Candidate</p>
                    </div>
                    <LogOut className="w-4 h-4 text-slate-400 hover:text-red-500 transition-colors" />
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
