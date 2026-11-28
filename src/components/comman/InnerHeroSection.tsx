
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

    const backgroundFilter = useTransform(
        backgroundBlur,
        (value) => `blur(${value}px)`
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
            className="relative h-[150vh] sm:h-[170vh] lg:h-[200vh] w-full"
        >

            {/* STICKY HERO */}
            <div className="sticky top-0 h-screen min-h-125 w-full overflow-hidden">

                {/* BACKGROUND IMAGE */}
                <motion.div
                    className="absolute inset-0"
                    style={{
                        scale: backgroundScale,
                        opacity: backgroundOpacity,
                        filter: backgroundFilter,
                    }}
                >

                    <img
                        src={backgroundImage}
                        alt={title}
                        onError={() => console.error(
                            "Hero image failed to load:",
                            backgroundImage
                        )}
                        className="w-full h-full object-cover object-center"
                    />

                </motion.div>

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/25 pointer-events-none" />

                {/* CONTENT */}
                <motion.div
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 text-center"
                    style={{
                        y: textY,
                        opacity: textOpacity,
                    }}
                >

                    <p className="mb-4 sm:mb-5 text-[9px] sm:text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.35em] text-white">
                        {eyebrow}
                    </p>

                    <h1 className="max-w-full wrap-break-words font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-medium uppercase tracking-widest sm:tracking-[0.15em] lg:tracking-[0.18em] text-white">
                        {title}
                    </h1>

                    <div className="mt-5 sm:mt-6 h-px w-10 sm:w-12 bg-[#B88943]" />

                </motion.div>

            </div>

        </section>
    )
}

export default InnerHeroSection
