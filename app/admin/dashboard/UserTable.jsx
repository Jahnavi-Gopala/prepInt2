'use client'

import React, { useState } from 'react'
// import { Role, subscriptionPlan } from "@prisma/client"
import { updateUserRole, updateUserPlan } from "../../../actions/admin"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "../../../components/ui/table"
// import { Button } from "../../../components/ui/button"
import { Badge } from "../../../components/ui/badge"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../../components/ui/select"
import { useRouter } from 'next/navigation'
import UserAvatar from "../../../components/shared/UserAvatar"

const UserTable = ({ users }) => {
    const router = useRouter()
    const [loadingId, setLoadingId] = useState(null)

    const handleRoleChange = async (userId, newRole) => {
        setLoadingId(userId)
        await updateUserRole(userId, newRole)
        setLoadingId(null)
        router.refresh()
    }

    const handlePlanChange = async (userId, newPlan) => {
        setLoadingId(userId)
        await updateUserPlan(userId, newPlan)
        setLoadingId(null)
        router.refresh()
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell className="font-medium">
                                <div className="flex items-center gap-2">
                                    <UserAvatar
                                        name={user.name}
                                        email={user.email}
                                        className="h-8 w-8"
                                    />
                                    <div className="flex flex-col">
                                        <span>{user.name || 'N/A'}</span>
                                        <span className="text-xs text-muted-foreground">{user.email}</span>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                            <TableCell>
                                <Select
                                    defaultValue={user.role}
                                    onValueChange={(val) => handleRoleChange(user.id, val)}
                                    disabled={loadingId === user.id}
                                >
                                    <SelectTrigger className="w-[130px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="CANDIDATE">Candidate</SelectItem>
                                        <SelectItem value="INTERVIEWER">Interviewer</SelectItem>
                                        <SelectItem value="ADMIN">Admin</SelectItem>
                                    </SelectContent>
                                </Select>
                            </TableCell>
                            <TableCell>
                                <Select
                                    defaultValue={user.plan}
                                    onValueChange={(val) => handlePlanChange(user.id, val)}
                                    disabled={loadingId === user.id}
                                >
                                    <SelectTrigger className="w-[100px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="FREE">Free</SelectItem>
                                        <SelectItem value="PRO">Pro</SelectItem>
                                    </SelectContent>
                                </Select>
                            </TableCell>
                            <TableCell>
                                {user.trialEndsAt && new Date(user.trialEndsAt) > new Date() ? (
                                    <Badge variant="outline" className="text-green-600 border-green-600">Trial Active</Badge>
                                ) : (
                                    <Badge variant="secondary">Expired/None</Badge>
                                )}
                            </TableCell>
                            <TableCell className="text-right">
                                {/* Optional: View Profile or Delete */}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default UserTable
