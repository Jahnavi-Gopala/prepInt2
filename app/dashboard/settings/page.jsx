"use client";
import React from "react";
import { Button } from "../../../components/ui/button";
// import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar";
import UserAvatar from "../../../components/shared/UserAvatar";

const SettingsPage = () => {
    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Account Settings</h1>
                <p className="text-slate-500">Manage your profile and preferences.</p>
            </header>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-8">
                {/* Profile Section */}
                <section>
                    <h2 className="text-lg font-bold text-slate-700 mb-4">Profile</h2>
                    <div className="flex items-center gap-6 mb-6">
                        <UserAvatar
                            name="John Doe"
                            email="john@example.com"
                            className="h-20 w-20 border-2 border-slate-100 text-2xl"
                        />
                        <Button variant="outline">Change Avatar</Button>
                    </div>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-slate-700">Display Name</label>
                            <input className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" defaultValue="John Doe" />
                        </div>
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-slate-700">Email</label>
                            <input className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" defaultValue="john@example.com" disabled />
                        </div>
                    </div>
                </section>

                <hr className="border-slate-100" />

                {/* Notifications */}
                <section>
                    <h2 className="text-lg font-bold text-slate-700 mb-4">Notifications</h2>
                    <div className="space-y-4">
                        {["Email me about new challenges", "Remind me to practice daily", "Product updates and news"].map((item, i) => (
                            <label key={i} className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" defaultChecked />
                                <span className="text-sm text-slate-600">{item}</span>
                            </label>
                        ))}
                    </div>
                </section>

                <div className="flex justify-end gap-4 pt-4">
                    <Button variant="ghost">Cancel</Button>
                    <Button className="bg-primary">Save Changes</Button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
