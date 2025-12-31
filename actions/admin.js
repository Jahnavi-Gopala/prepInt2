'use server'

import { prisma } from "../lib/db"
import { auth } from "../auth"
import { revalidatePath } from "next/cache"

// Helper to check admin access
async function checkAdmin() {
    const session = await auth()
    if (!session || session.user.role !== 'ADMIN') {
        throw new Error("Unauthorized: Admin access required")
    }
}

export async function getAllUsers() {
    await checkAdmin()
    try {
        const users = await prisma.user.findMany({
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                plan: true,
                trialEndsAt: true,
                createdAt: true,
            }
        })
        return { success: true, users }
    } catch (error) {
        console.error("Failed to fetch users:", error)
        return { error: "Failed to fetch users" }
    }
}

export async function updateUserRole(userId, newRole) {
    await checkAdmin()
    try {
        await prisma.user.update({
            where: { id: userId },
            data: { role: newRole }
        })
        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch {
        return { error: "Failed to update role" }
    }
}

export async function updateUserPlan(userId, newPlan) {
    await checkAdmin()
    try {
        await prisma.user.update({
            where: { id: userId },
            data: { plan: newPlan }
        })
        revalidatePath('/admin/dashboard')
        return { success: true }
    } catch {
        return { error: "Failed to update plan" }
    }
}

