"use client"

import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar"
import { cn } from "../../lib/utils"

const UserAvatar = ({ name, email, image, className }) => {
    // Get first letter from name or email
    const getInitial = () => {
        if (name) return name.charAt(0).toUpperCase()
        if (email) return email.charAt(0).toUpperCase()
        return "U"
    }

    return (
        <Avatar className={cn("cursor-pointer border border-white/20", className)}>
            <AvatarImage src={image || ""} alt={name || "User"} />
            <AvatarFallback className="bg-yellow-400 text-white font-bold">
                {getInitial()}
            </AvatarFallback>
        </Avatar>
    )
}

export default UserAvatar
