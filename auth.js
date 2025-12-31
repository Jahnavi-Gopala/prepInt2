import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./lib/db";
import { z } from "zod";

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60,
    },

    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },


            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;

                const { email, password } = loginSchema.parse(credentials);

                const user = await prisma.user.findUnique({
                    where: { email },
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        password: true,
                        role: true,
                        plan: true,
                        // trialEndsAt: true,
                    },
                });

                if (!user || !user.password) return null;

                const isMatch = await bcrypt.compare(password, user.password);
                if (!isMatch) return null;

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    plan: user.plan,
                    trialEndsAt: user.trialEndsAt,
                };
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.plan = user.plan;
                token.trialEndsAt = user.trialEndsAt;
            }
            return token;
        },

        async session({ session, token }) {
            if (session.user) {
                session.user.role = token.role;
                session.user.plan = token.plan;
                session.user.trialEndsAt = token.trialEndsAt;
            }
            return session;
        },
    },

    pages: {
        signIn: "/login",
    },
});
