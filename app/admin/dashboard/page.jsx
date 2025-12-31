import React from 'react'
import { auth } from "../../../auth"
import { redirect } from "next/navigation"
import { getAllUsers } from "../../../actions/admin"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
// import { Button } from "../../../components/ui/button"
// import { Badge } from "../../../components/ui/badge"

// Simple components for the table to avoid too much prop drilling or complex client components for now.
// In a larger app, I'd split these into separate client components.
import UserTable from "./UserTable"

const AdminDashboard = async () => {
    const session = await auth()

    // Server-side protection check (double safety alongside middleware)
    if (!session || session.user.role !== 'ADMIN') {
        redirect("/dashboard")
    }

    const { users, error } = await getAllUsers();

    // Explicitly cast users to avoid type inference issues if Prisma client is out of sync
    const safeUsers = (users || []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Admin Dashboard</h1>
                        <p className="text-muted-foreground mt-2">Manage users, roles, and subscriptions.</p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeUsers.length}</div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pro Users</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {safeUsers.filter(u => u.plan === 'PRO').length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Candidates</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {safeUsers.filter(u => u.role === 'CANDIDATE').length}
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Interviewers</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {safeUsers.filter(u => u.role === 'INTERVIEWER').length}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>User Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {error ? (
                            <div className="text-red-500">{error}</div>
                        ) : (
                            <UserTable users={safeUsers} />
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default AdminDashboard
