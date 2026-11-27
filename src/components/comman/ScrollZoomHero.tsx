"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

export default function ScrollZoomHero() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    })

    const transform = useTransform(
        scrollYProgress,
        [0, 1],
        ["scale(1)", "scale(1.5)"]
    )
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0])
    const filter = useTransform(
        scrollYProgress,
        [0, 1],
        ["blur(0px)", "blur(10px)"]
    )
    const textTransform = useTransform(
        scrollYProgress,
        [0, 0.5],
        ["translateY(0%)", "translateY(-30%)"]
    )
    const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

    return (
        <div id="example">
            <section ref={containerRef} className="hero-section">
                <div className="hero-sticky">
                    <motion.div
                        className="hero-background"
                        style={{ transform, opacity, filter }}
                    >
                        <img
                            src="/photos/prague/image-05.jpg"
                            alt="Prague"
                        />
                    </motion.div>

                    <motion.div
                        className="hero-content"
                        style={{ transform: textTransform, opacity: textOpacity }}
                    >
                        <h1 className="impact">PRAGUE</h1>
                    </motion.div>
                </div>
            </section>

            <section className="content-section">
                <p className="big">Fin</p>
            </section>

            <StyleSheet />
        </div>
    )
}

/**
 * ==============   Styles   ================
 */

function StyleSheet() {
    return (
        <style>{`
            #example {
                width: 100%;
                height: auto;
                overflow: visible;
            }

            .hero-section {
                height: 200vh;
                position: relative;
            }

            .hero-sticky {
                position: sticky;
                top: 0;
                height: 100vh;
                overflow: hidden;
            }

            .hero-background {
                position: absolute;
                inset: 0;
                will-change: transform, opacity, filter;
            }

            .hero-background img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .hero-content {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                text-align: center;
                padding: 40px;
                z-index: 10;
                will-change: transform, opacity;
            }

            .hero-content h1 {
                font-size: clamp(80px, 25vw, 300px);
                color: var(--white);
                margin: 0;
                text-shadow: 0 4px 40px rgba(0, 0, 0, 0.6);
                text-transform: uppercase;
            }

            .content-section {
                background: var(--layer);
                position: relative;
                z-index: 20;
                min-height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 100px 20px;
            }

            @media (prefers-reduced-motion: reduce) {
                .hero-background {
                    transform: none !important;
                    filter: none !important;
                }
                .hero-content {
                    transform: none !important;
                }
            }
        `}</style>
    )
}
