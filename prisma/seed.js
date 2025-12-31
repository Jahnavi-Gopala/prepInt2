
/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = [
        // 2 Admins
        {
            name: 'Admin One',
            email: 'admin1@prepint.com',
            password: hashedPassword,
            role: 'ADMIN',
            plan: 'PRO',
            trialEndsAt: null,
        },
        {
            name: 'Admin Two',
            email: 'admin2@prepint.com',
            password: hashedPassword,
            role: 'ADMIN',
            plan: 'FREE', // Even admins might have free plan for testing? Or maybe pro. Let's mix.
            trialEndsAt: null,
        },
        // 3 Interviewers
        {
            name: 'Interviewer One',
            email: 'interviewer1@prepint.com',
            password: hashedPassword,
            role: 'INTERVIEWER',
            plan: 'PRO',
            trialEndsAt: null,
            company: 'Tech Corp',
        },
        {
            name: 'Interviewer Two',
            email: 'interviewer2@prepint.com',
            password: hashedPassword,
            role: 'INTERVIEWER',
            plan: 'FREE',
            trialEndsAt: null,
            company: 'Startup Inc',
        },
        {
            name: 'Interviewer Three',
            email: 'interviewer3@prepint.com',
            password: hashedPassword,
            role: 'INTERVIEWER',
            plan: 'PRO',
            trialEndsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // In trial
            company: 'Big Data Co',
        },
        // 5 Candidates
        {
            name: 'Candidate One',
            email: 'candidate1@gmail.com',
            password: hashedPassword,
            role: 'CANDIDATE',
            plan: 'FREE',
            trialEndsAt: new Date(Date.now() - 1000), // Expired
        },
        {
            name: 'Candidate Two',
            email: 'candidate2@gmail.com',
            password: hashedPassword,
            role: 'CANDIDATE',
            plan: 'PRO',
            trialEndsAt: null,
        },
        {
            name: 'Candidate Three',
            email: 'candidate3@gmail.com',
            password: hashedPassword,
            role: 'CANDIDATE',
            plan: 'FREE',
            trialEndsAt: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000), // Active trial
        },
        {
            name: 'Candidate Four',
            email: 'candidate4@gmail.com',
            password: hashedPassword,
            role: 'CANDIDATE',
            plan: 'FREE',
            trialEndsAt: new Date(Date.now() + 29 * 24 * 60 * 60 * 1000), // Active trial
        },
        {
            name: 'Candidate Five',
            email: 'candidate5@gmail.com',
            password: hashedPassword,
            role: 'CANDIDATE',
            plan: 'FREE',
            trialEndsAt: new Date(Date.now() - 100000000), // Expired long ago
        },
    ];

    console.log('Start seeding ...');

    for (const u of users) {
        const { company, ...userData } = u;
        const user = await prisma.user.upsert({
            where: { email: u.email },
            update: {},
            create: userData,
        });

        // if (u.role === 'INTERVIEWER' && company) {
        //     await prisma.interviewer.upsert({
        //         where: { userId: user.id },
        //         update: {},
        //         create: {
        //             userId: user.id,
        //             company: company
        //         }
        //     });
        // } else if (u.role === 'CANDIDATE') {
        //     await prisma.candidate.upsert({
        //         where: { userId: user.id },
        //         update: {},
        //         create: {
        //             userId: user.id,
        // 
        //         }
        //     });
    }
    // }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
