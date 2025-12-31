"use client"

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User } from 'lucide-react'

const ProfileAvatar = ({ email }) => {
    const getInitial = (email) => {
        if (!email) return ''
        return email.charAt(0).toUpperCase()
    }

    const initial = getInitial(email)

    return (
        <div className="relative flex justify-center mb-6">
            <div className="relative w-20 h-20 rounded-full overflow-hidden shadow-xl ring-4 ring-white/30 backdrop-blur-md flex items-center justify-center bg-yellow-400">
                <AnimatePresence mode="wait">
                    {initial ? (
                        <motion.span
                            key="initial"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                            className="text-4xl font-bold text-white drop-shadow-sm"
                        >
                            {initial}
                        </motion.span>
                    ) : (
                        <motion.div
                            key="icon"
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                        >
                            <User className="w-10 h-10 text-white/80" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Shine effect */}
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-white/30 to-transparent pointer-events-none" />
            </div>
        </div>
    )
}

export default ProfileAvatar
