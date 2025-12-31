"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FloatingInput } from "../../../components/ui/floating-input"
import { Button } from "../../../components/ui/button"
import { Card, CardContent } from "../../../components/ui/card"
import Link from 'next/link'
import ProfileAvatar from "../../../components/auth/profile-avatar"
import { useRouter } from 'next/navigation'
import { signUp } from "../../../actions/auth"
import { signIn } from 'next-auth/react'
import { Briefcase, GraduationCap } from 'lucide-react'

const SignUpPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [role, setRole] = useState('CANDIDATE')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)
        setError('')

        const formData = new FormData()
        formData.append('name', name)
        formData.append('email', email)
        formData.append('password', password)
        formData.append('role', role)

        try {
            const result = await signUp(formData)

            if (result.error) {
                setError(result.error)
            } else {
                // Auto sign in for better UX
                const signInResult = await signIn('credentials', {
                    email,
                    password,
                    redirect: false
                })

                if (signInResult?.ok) {
                    router.push('/dashboard')
                } else {
                    router.push('/sign-in')
                }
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
                    className="flex-1 py-4 text-sm font-medium transition-colors relative text-gray-400 hover:text-gray-600 text-center"
                >
                    Sign In
                </Link>
                <Link
                    href="/sign-up"
                    className="flex-1 py-4 text-sm font-medium transition-colors relative text-blue-600 text-center"
                >
                    Sign Up
                    <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"
                    />
                </Link>
            </div>

            <CardContent className="p-8">
                <div className="mb-2 text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Create Account
                    </h2>
                    <p className="text-sm text-gray-500 mt-2">
                        Join us and start your learning journey today
                    </p>
                </div>

                <ProfileAvatar email={email} />

                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div
                        onClick={() => setRole('CANDIDATE')}
                        className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-2 transition-all ${role === 'CANDIDATE'
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        <div className={`p-2 rounded-full ${role === 'CANDIDATE' ? 'bg-blue-100' : 'bg-slate-100'}`}>
                            <GraduationCap className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-sm">Student</span>
                    </div>

                    <div
                        onClick={() => setRole('INTERVIEWER')}
                        className={`cursor-pointer rounded-xl border-2 p-4 flex flex-col items-center gap-2 transition-all ${role === 'INTERVIEWER'
                            ? 'border-purple-600 bg-purple-50 text-purple-600'
                            : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        <div className={`p-2 rounded-full ${role === 'INTERVIEWER' ? 'bg-purple-100' : 'bg-slate-100'}`}>
                            <Briefcase className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-sm">Interviewer</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <AnimatePresence>
                        <motion.div
                            initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                            animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                        >
                            <FloatingInput
                                label="Full Name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </motion.div>
                    </AnimatePresence>

                    <FloatingInput
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <FloatingInput
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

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
                            'Sign Up'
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

export default SignUpPage
