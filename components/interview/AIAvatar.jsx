"use client";
import React from "react";
import { motion } from "framer-motion";

const AIAvatar = ({ state }) => {
    return (
        <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
            {/* Core Orb */}
            <motion.div
                animate={{
                    scale: state === "speaking" ? [1, 1.2, 1] : state === "listening" ? 1.05 : 1,
                }}
                transition={{
                    duration: state === "speaking" ? 0.8 : 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className={`relative z-10 w-24 h-24 rounded-full shadow-[0_0_40px_rgba(var(--color-primary-rgb),0.3)] bg-gradient-to-br from-primary to-blue-600`}
            >
                {/* Inner Shine */}
                <div className="absolute top-2 left-4 w-6 h-6 bg-white/30 rounded-full blur-md" />
            </motion.div>

            {/* Ripples (Listening) */}
            {state === "listening" && [1, 2, 3].map((i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0.8, scale: 0.8 }}
                    animate={{ opacity: 0, scale: 2 }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.6,
                        ease: "easeOut"
                    }}
                    className="absolute inset-0 rounded-full border-2 border-primary/20"
                />
            ))}

            {/* Sound Waves (Speaking) */}
            {state === "speaking" && (
                <div className="absolute inset-x-0 -bottom-12 flex justify-center gap-1 h-8 items-end">
                    {[1, 2, 3, 4, 5].map(i => (
                        <motion.div
                            key={i}
                            animate={{ height: ["20%", "100%", "20%"] }}
                            transition={{
                                duration: 0.4 + (i % 3) * 0.2,
                                repeat: Infinity,
                                repeatType: "reverse",
                                delay: i * 0.1
                            }}
                            className="w-1.5 bg-primary/50 rounded-full"
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default AIAvatar;
