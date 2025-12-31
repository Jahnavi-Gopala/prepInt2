"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FloatingInput } from "../../../components/ui/floating-input"
import { Button } from "../../../components/ui/button"
import { Card, CardContent } from "../../../components/ui/card"
import Link from 'next/link'
import ProfileAvatar from "../../../components/auth/profile-avatar"
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
// import { toast } from 'sonner' 

const SignInPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        try {
            const result = await signIn('credentials', {
                email,
                password,
                redirect: false,
            })

            if (result?.error) {
                setError('Invalid email or password')
            } else {
                router.push('/dashboard') // Middleware will handle further redirection based on role hopefully, otherwise we might need to check session here.
                router.refresh()
            }
        } catch (error) {
            setError('Something went wrong')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className="w-full bg-white/70 backdrop-blur-xl border-white/40 shadow-2xl overflow-hidden">
            {/* Header Tabs */}
            <div className="flex w-full border-b border-gray-100/50">
                <Link
                    href="/sign-in"
                    className="flex-1 py-4 text-sm font-medium transition-colors relative text-blue-600 text-center"
                >
                    Sign In
                    <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"
                    />
                </Link>
                <Link
                    href="/sign-up"
                    className="flex-1 py-4 text-sm font-medium transition-colors relative text-gray-400 hover:text-gray-600 text-center"
                >
                    Sign Up
                </Link>
            </div>

            <CardContent className="p-8">
                <div className="mb-2 text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Welcome Back!
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                        Enter your credentials to access your account
                    </p>
                </div>

                <ProfileAvatar email={email} />

                <form onSubmit={handleSubmit} className="space-y-4">
                    <FloatingInput
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <div className="relative">
                        <FloatingInput
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <div className="text-right mt-1 mb-4">
                            <Link href="#" className="text-xs text-blue-500 hover:text-blue-600 transition-colors">
                                Forgot password?
                            </Link>
                        </div>
                    </div>

                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    <Button
                        className="w-full h-12 text-white bg-blue-600 hover:bg-blue-700 transition-all rounded-xl shadow-lg shadow-blue-500/30 text-base font-medium cursor-pointer"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                                Processing...
                            </div>
                        ) : (
                            'Sign In'
                        )}
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-400">
                        By continuing, you agree to our{' '}
                        <a href="#" className="underline hover:text-gray-600">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="underline hover:text-gray-600">Privacy Policy</a>
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}

export default SignInPage
