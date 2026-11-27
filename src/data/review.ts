import post1 from "../assets/post-1.jpg"
import post2 from "../assets/post-2.jpg"
import post3 from "../assets/post-3.jpg"
import post4 from "../assets/post-4.jpg"
import post5 from "../assets/post-5.jpg"
import post6 from "../assets/post-6.jpg"

export interface Review {
    id: number;
    category: "Eyeglasses" | "Sunglasses";
    image: string;
    review: string;
    likes: string;
    comments: string;
    instagramUrl: string;
}

export const reviews: Review[] = [
    {
        id: 1,
        category: "Eyeglasses",
        image: post1,
        review: "Absolutely loving my new frames! The design, comfort and quality are just perfect.",
        likes: "2.4k",
        comments: "128",
        instagramUrl: "https://www.instagram.com/"
    },
    {
        id: 2,
        category: "Sunglasses",
        image: post2,
        review: "These sunglasses are exactly what I was looking for. Stylish and premium!",
        likes: "1.8k",
        comments: "96",
        instagramUrl: "https://www.instagram.com/"
    },
    {
        id: 3,
        category: "Eyeglasses",
        image: post3,
        review: "Beautiful collection and an amazing shopping experience. Highly recommended!",
        likes: "3.2k",
        comments: "154",
        instagramUrl: "https://www.instagram.com/"
    },
    {
        id: 4,
        category: "Sunglasses",
        image: post4,
        review: "The fit is amazing and the style is even better. Definitely my new favourite.",
        likes: "2.1k",
        comments: "87",
        instagramUrl: "https://www.instagram.com/"
    },
    {
        id: 5,
        category: "Eyeglasses",
        image: post5,
        review: "Found my perfect everyday glasses. Love the quality and overall experience!",
        likes: "1.5k",
        comments: "73",
        instagramUrl: "https://www.instagram.com/"
    },
    {
        id: 6,
        category: "Sunglasses",
        image: post6,
        review: "These sunglasses are exactly what I was looking for. Stylish and premium!",
        likes: "1.8k",
        comments: "96",
        instagramUrl: "https://www.instagram.com/"
    }
]