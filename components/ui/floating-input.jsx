"use client"

import * as React from "react"
import { cn } from "../../lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"

const FloatingInput = React.forwardRef(
    ({ className, type, label, error, success, value, onChange, ...props }, ref) => {
        const [isFocused, setIsFocused] = React.useState(false)
        const [hasValue, setHasValue] = React.useState(false)
        const [showPassword, setShowPassword] = React.useState(false)

        const isPassword = type === "password"
        const inputType = isPassword ? (showPassword ? "text" : "password") : type

        React.useEffect(() => {
            setHasValue(!!value)
        }, [value])

        const handleFocus = (e) => {
            setIsFocused(true)
            props.onFocus?.(e)
        }

        const handleBlur = (e) => {
            setIsFocused(false)
            props.onBlur?.(e)
        }

        const handleChange = (e) => {
            setHasValue(e.target.value.length > 0)
            onChange?.(e)
        }

        return (
            <div className="relative w-full mb-4 group">
                <div className={cn(
                    "relative flex items-center w-full transition-all duration-300",
                    "bg-white/50 backdrop-blur-sm border rounded-xl",
                    error ? "border-red-500/50" : success ? "border-green-500/50" : "border-white/20 hover:border-blue-500/30",
                    isFocused ? "ring-2 ring-blue-500/20 border-blue-500/50 bg-white/80" : ""
                )}>
                    <input
                        type={inputType}
                        className={cn(
                            "w-full h-12 px-4 pt-3 pb-1 bg-transparent outline-none text-gray-800 placeholder-transparent transition-all",
                            isPassword && "pr-10", // Add padding for the eye icon
                            className
                        )}
                        ref={ref}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        onChange={handleChange}
                        value={value}
                        {...props}
                    />

                    <label
                        className={cn(
                            "absolute left-4 transition-all duration-300 pointer-events-none origin-[0]",
                            (isFocused || hasValue || value)
                                ? "top-1 text-xs text-blue-600 font-medium translate-y-0"
                                : "top-3.5 text-gray-400 text-sm translate-y-0"
                        )}
                    >
                        {label}
                    </label>

                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                        >
                            {showPassword ? (
                                <EyeOff className="w-5 h-5" />
                            ) : (
                                <Eye className="w-5 h-5" />
                            )}
                        </button>
                    )}
                </div>

                <AnimatePresence>
                    {error && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute -bottom-5 left-1 text-[10px] text-red-500 font-medium"
                        >
                            {error}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        )
    }
)
FloatingInput.displayName = "FloatingInput"

export { FloatingInput }
