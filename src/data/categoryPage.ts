import oakley_men from "../assets/category/Men/oakley-men.png"
import rayban_men_sunglasses from "../assets/category/Men/rayban-sunglasses-men.jpg"
import rayban_women from "../assets/category/Women/ray-ban-women2.png"
import rayban_women_sunglasses from "../assets/category/Women/rayban-sunglasses-women.png"
import prada_women_sunglasses from "../assets/category/Women/prada-sunglasses-women2.jpg"
import oakley_men2 from "../assets/category/Men/oakley-men2.png"
import oakley_women from "../assets/category/Women/oakley-women2.png"

export interface CategoryProduct {
    id: number
    name: string
    price: number
    category: string
    image: string
}

export const CATEGORY_PRODUCTS: CategoryProduct[] = [
    {
        id: 1,
        name: "Oakley",
        price: 6532,
        category: "Men",
        image: oakley_men
    },
    {
        id: 2,
        name: "Oakley",
        price: 6532,
        category: "Men",
        image: oakley_men2
    },
    {
        id: 3,
        name: "Oakley",
        price: 6532,
        category: "Women",
        image: oakley_women
    },
    {
        id: 4,
        name: "Ray-Ban(Sunglasses)",
        price: 6532,
        category: "Sunglasses",
        image: rayban_men_sunglasses
    },
    {
        id: 5,
        name: "Prada(Sunglasses)",
        price: 6532,
        category: "Sunglasses",
        image: prada_women_sunglasses
    },
    {
        id: 6,
        name: "Ray-Ban",
        price: 6532,
        category: "Women",
        image: rayban_women
    },
    {
        id: 7,
        name: "Ray-Ban(Sunglasses)",
        price: 6532,
        category: "Sunglasses",
        image: rayban_women_sunglasses
    },

]