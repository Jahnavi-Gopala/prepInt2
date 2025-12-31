import React from "react";
import Sidebar from "../../components/dashboard/Sidebar";

const DashboardLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-50/50">
            <Sidebar />
            <main className="md:ml-64 min-h-screen p-8">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
