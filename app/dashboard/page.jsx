import React from "react";
import StatsOverview from "../../components/dashboard/StatsOverview";
import LevelMap from "../../components/dashboard/LevelMap";
import { RightPanel } from "../../components/dashboard/QuickAccess";

const DashboardPage = () => {
    return (
        <div className="py-2">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-primary">Welcome back, John! 👋</h1>
                <p className="text-slate-500">You&apos;re on a 12-day streak. Keep it up!</p>
            </header>

            <StatsOverview />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <LevelMap />
                </div>
                <div className="lg:col-span-1">
                    <RightPanel />
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
