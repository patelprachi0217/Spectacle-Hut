import hero1 from "../assets/hero-slide-1.jpg"
import hero2 from "../assets/hero-slide-2.jpg"
import hero3 from "../assets/hero-slide-3.jpg"
export interface Slide {
    eyebrow: string
    title: string[]
    tagline: string
    body: string
    cta: string
    script: string
    img: string
}
export const SLIDES: Slide[] = [
    {
        eyebrow: "Spectacle Hut",
        title: ["More Than", "Just Glasses."],
        tagline: "Style.Clarity.Confidence",
        body: "Discover eyewear that fits your lifestyle, your personality and your vision.",
        cta: "Explore Collection",
        script: "A Home For Vision",
        img: hero1
    },
    {
        eyebrow: "HAUTE OPTICS",
        title: ["Curated Luxury", "For Every Face."],
        tagline: "Heritage. Precision. Elegance.",
        body: "Step into world-class global designer collections curated exclusively for Ahmedabad.",
        cta: "Browse Brands",
        script: "See The Difference",
        img: hero2
    },
    {
        eyebrow: "INNOVATION & CRAFT",
        title: ["Next-Gen Optics", "Timeless Elegance."],
        tagline: "Clarity. Comfort. Distinction.",
        body: "From titanium smart frames to bespoke progressive lenses, crafted with unmatched precision.",
        cta: "Visit Our Store",
        script: "Crafted With Precision",
        img: hero3
    },
]