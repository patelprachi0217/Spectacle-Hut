import { motion } from "motion/react"
import type { ReactNode } from "react"

type Direction = "up" | "down" | "left" | "right" | "none"

interface FadeInProps {
    children: ReactNode
    className?: string
    delay?: number
    duration?: number
    direction?: Direction
    distance?: number
}

function getOffset(direction: Direction, distance: number) {
    switch (direction) {
        case "up":
            return { y: distance }
        case "down":
            return { y: -distance }
        case "left":
            return { x: distance }
        case "right":
            return { x: -distance }
        default:
            return {}
    }
}

function FadeIn({ children, className, delay = 0, duration = 0.6, direction = "up", distance = 24, }: FadeInProps) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, ...getOffset(direction, distance) }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration, delay, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    )
}
export default FadeIn