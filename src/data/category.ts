import men from "../assets/category/cat-men.jpg"
import women from "../assets/category/cat-women.jpg"
import new_arrivals from "../assets/category/cat-new-arrivals.jpg"
import meta_ai from "../assets/category/cat-meta-ai.jpg"
import sunglasses from "../assets/category/cat-sunglasses.jpg"
import comp_glasses from "../assets/category/cat-computer.jpg"
import sports_glasses from "../assets/category/cat-sports.jpg"
import optical from "../assets/category/cat-optical.jpg"
import contact_lenses from "../assets/category/contact_lenses.png"

export interface Category {
    id: number
    title: string
    description: string
    category: string
    image: string
    size: "large" | "medium" | "wide"
}

export const CATEGORIES: Category[] = [
    {
        id: 1,
        title: "Men",
        description: "Explore Men's Collection",
        category: "Men",
        image: men,
        size: "large"
    },
    {
        id: 2,
        title: "Women",
        description: "Explore Women's Collection",
        category: "Women",
        image: women,
        size: "medium"
    },
    {
        id: 3,
        title: "New Arrivals",
        description: "Discover What's New",
        category: "",
        image: new_arrivals,
        size: "wide"
    },
    {
        id: 4,
        title: "Meta AI",
        description: "Experience Smart Eyewear",
        category: "",
        image: meta_ai,
        size: "medium"
    },
    {
        id: 5,
        title: "Sun Glasses",
        description: "Find Your Summer Look",
        category: "Sunglasses",
        image: sunglasses,
        size: "large"
    },
    {
        id: 6,
        title: "Computer Glasses",
        description: "Comfort for your Screen Time",
        category: "",
        image: comp_glasses,
        size: "medium"
    },
    {
        id: 7,
        title: "Sports Glasses",
        description: "Performance Meets Collection",
        category: "",
        image: sports_glasses,
        size: "medium"
    },
    {
        id: 8,
        title: "Optical",
        description: "Everyday Optical Collection",
        category: "",
        image: optical,
        size: "medium"
    },
    {
        id: 9,
        title: "Contact Lenses",
        description: "See Clearly, Feel Freely",
        category: "",
        image: contact_lenses,
        size: "large"
    },
]