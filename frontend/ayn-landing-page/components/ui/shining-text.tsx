"use client"
import * as React from "react"
import { motion } from "framer-motion"

interface ShiningTextProps {
    text?: string;
    className?: string;
}

export function ShiningText({
    text = "Horus is thinking...",
    className = ""
}: ShiningTextProps) {
    return (
        <motion.p
            className={`bg-[linear-gradient(110deg,#9a6a2c,30%,#d9b981,50%,#9a6a2c,70%,#7c5320)] bg-[length:200%_100%] bg-clip-text text-sm font-medium text-transparent select-none ${className}`}
            initial={{ backgroundPosition: "200% 0" }}
            animate={{ backgroundPosition: "-200% 0" }}
            transition={{
                repeat: Infinity,
                duration: 1.8,
                ease: "linear",
            }}
        >
            {text}
        </motion.p>
    );
}
