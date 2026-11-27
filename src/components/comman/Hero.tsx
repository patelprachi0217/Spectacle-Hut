import { useEffect, useState } from "react"
import { FiArrowRight } from "react-icons/fi"
import { SLIDES } from "../../data/slides"
import FadeIn from "./FadeIn"

function Hero() {

    const [index, setIndex] = useState(0)
    const slide = SLIDES[index]
    const total = SLIDES.length

    useEffect(() => {

        const timer = setInterval(() => {
            setIndex((i) => (i + 1) % total)
        }, 5000)

        return () => clearInterval(timer)

    }, [total])

    return (

        <section
            id="home"
            className="grid min-h-[calc(100vh-80px)] grid-cols-1 items-center gap-8 bg-[#F7F4EC] px-6 py-8 lg:grid-cols-2 lg:gap-10 lg:px-12 lg:py-8 xl:px-20"
        >

            {/* LEFT: TEXT CONTENT */}
            <div key={index} className="flex flex-col justify-center">

                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#B88943]">
                    {slide.eyebrow}
                </p>

                <h1 className="font-['Montserrat'] text-5xl leading-[1.05] text-[#142D30] md:text-6xl xl:text-7xl">
                    {slide.title.map((line, i) => (
                        <span key={i} className="block">
                            {line}
                        </span>
                    ))}
                </h1>

                <p className="mt-6 font-['Montserrat'] text-xl italic text-[#142D30]/80">
                    {slide.tagline}
                </p>

                <div className="my-6 h-px w-14 bg-[#B88943]" />

                <p className="max-w-md font-['Montserrat'] text-base leading-relaxed text-[#142D30]/70">
                    {slide.body}
                </p>

                <a className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#142D30] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#B88943]">
                    {slide.cta}
                    <FiArrowRight className="h-4 w-4" />
                </a>

            </div>

            {/* RIGHT: SLIDER IMAGE */}
            <div className="flex h-full items-center justify-center">

                <div className="relative aspect-4/5 h-[65vh] max-h-170 min-h-112.5 w-full overflow-hidden rounded-t-[999px] rounded-b-3xl bg-[#EAE4D8] lg:h-[calc(100vh-130px)] lg:max-h-187.5">

                    {SLIDES.map((s, i) => (
                        <img
                            key={i}
                            src={s.img}
                            alt={s.script}
                            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === index
                                ? "opacity-100"
                                : "opacity-0"
                                }`}
                        />
                    ))}

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-linear-to-t from-[#142D30]/70" />

                    <FadeIn
                        key={index}
                        className="absolute bottom-24 left-6 right-6 top-100 text-center font-serif text-4xl italic leading-tight text-white drop-shadow-lg md:text-5xl"
                    >
                        {slide.script}
                    </FadeIn>

                </div>
            </div>

        </section>
    )
}

export default Hero
