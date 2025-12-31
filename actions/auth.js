'use server';

import { prisma } from '../lib/db';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

const signUpSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.enum(['CANDIDATE', 'INTERVIEWER']).optional(),
});

export async function signUp(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    // Get role from form data, default to CANDIDATE if not provided (though UI will enforce)
    const roleInput = formData.get('role');

    const validatedFields = signUpSchema.safeParse({
        name,
        email,
        password,
        role: roleInput,
    });

    if (!validatedFields.success) {
        return { error: 'Invalid fields' };
    }

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser) {
        return { error: 'Email already exists' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Use selected role, or default logic if somehow missing
    let role = 'CANDIDATE';

    if (validatedFields.data.role) {
        role = validatedFields.data.role;
    } else {
        // Fallback legacy logic if needed, or strictly default to CANDIDATE
        if (email.toLowerCase().includes('admin')) {
            role = 'ADMIN';
        }
    }

    // Determine Plan & Trial
    // All new users start with FREE plan for 30 days (trial).

    const trialEndsAt = new Date();
    trialEndsAt.setDate(trialEndsAt.getDate() + 30);

    await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role,
            plan: 'FREE',
            // trialEndsAt,
        },
    });

    // Create associated profile records based on role
    // if (role === 'CANDIDATE') {
    //     await prisma.candidate.create({
    //         data: { userId: user.id }
    //     })
    // } else if (role === 'INTERVIEWER') {
    //     await prisma.interviewer.create({
    //         data: {
    //             userId: user.id,
    //             company: 'Pending Company' // Placeholder
    //         }
    //     })
    // }

    return { success: true };
}
