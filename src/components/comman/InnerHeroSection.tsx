
import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

interface InnerHeroSectionProps {
    eyebrow: string
    title: string
    backgroundImage: string
}

function InnerHeroSection({
    eyebrow,
    title,
    backgroundImage,
}: InnerHeroSectionProps) {

    const containerRef = useRef<HTMLElement | null>(null)

    // TRACK SCROLL PROGRESS
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    })

    // BACKGROUND ZOOM
    const backgroundScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 1.5]
    )

    // BACKGROUND OPACITY
    const backgroundOpacity = useTransform(
        scrollYProgress,
        [0, 0.8, 1],
        [1, 1, 0]
    )

    // BACKGROUND BLUR
    const backgroundBlur = useTransform(
        scrollYProgress,
        [0, 1],
        [0, 10]
    )

    // HEADING MOVEMENT
    const textY = useTransform(
        scrollYProgress,
        [0, 0.5],
        ["0%", "-30%"]
    )

    // HEADING FADE
    const textOpacity = useTransform(
        scrollYProgress,
        [0, 0.4],
        [1, 0]
    )

    return (
        <section
            ref={containerRef}
            className="relative h-[200vh] w-full"
        >

            {/* STICKY HERO */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* BACKGROUND IMAGE */}
                <motion.div
                    className="absolute inset-0"
                    style={{
                        scale: backgroundScale,
                        opacity: backgroundOpacity,
                        filter: useTransform(
                            backgroundBlur,
                            (value) => `blur(${value}px)`
                        ),
                    }}
                >
                    <img
                        src={backgroundImage}
                        alt={title}
                        className="h-full w-full object-cover object-center"
                    />
                </motion.div>

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/25" />

                {/* CONTENT */}
                <motion.div
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
                    style={{
                        y: textY,
                        opacity: textOpacity,
                    }}
                >

                    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-white md:text-xs">
                        {eyebrow}
                    </p>

                    <h1 className="font-serif text-5xl font-medium uppercase tracking-[0.18em] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        {title}
                    </h1>

                    <div className="mt-6 h-px w-12 bg-[#B88943]" />

                </motion.div>

            </div>

        </section>
    )
}

export default InnerHeroSection
