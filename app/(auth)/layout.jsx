import React from 'react'
import Image from 'next/image'

const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen w-full flex">
            {/* Left Side - Auth Forms */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 dark:bg-zinc-900 relative overflow-hidden">
                {/* Decorative elements for left side */}
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400/10 rounded-full blur-[100px]" />

                <div className="w-full max-w-md relative z-10">
                    {children}
                </div>
            </div>

            {/* Right Side - Illustration */}
            <div className="hidden lg:flex w-1/2 relative bg-zinc-900 items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 z-10" />
                <Image
                    src="/assets/images/auth-illustration.png"
                    alt="AI Interviewer"
                    fill
                    className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                    priority
                />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-zinc-900 to-transparent z-20" />

                <div className="absolute bottom-12 left-12 right-12 z-30 text-white">
                    <h2 className="text-3xl font-bold mb-4">Master Your Interview</h2>
                    <p className="text-gray-300 text-lg">
                        Practice with our advanced AI interviewer and get real-time feedback to land your dream job.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout
