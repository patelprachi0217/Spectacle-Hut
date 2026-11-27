import ray_ban from "../assets/brands/ray_ban.jpg"
import oakey from "../assets/brands/oakley.png"
import prada from "../assets/brands/prada.png"
import tom_ford from "../assets/brands/tom_ford.png"
import versace from "../assets/brands/versace.jpg"
import gucci from "../assets/brands/gucci.png"
import burberry from "../assets/brands/burberry.png"
import dior from "../assets/brands/dior.jpg"
import vogue from "../assets/brands/vogue.png"
import police from "../assets/brands/police.png"
import fossil from "../assets/brands/fossil.jpg"

export interface Brands {
    id: number
    logo: string
    name: string
}
export const BRANDS: Brands[] = [
    { id: 1, logo: ray_ban, name: "Ray-Ban" },
    { id: 2, logo: oakey, name: "Oakey" },
    { id: 3, logo: prada, name: "Prada" },
    { id: 4, logo: tom_ford, name: "Tom-Ford" },
    { id: 5, logo: versace, name: "Versace" },
    { id: 6, logo: gucci, name: "Gucci" },
    { id: 7, logo: burberry, name: "Burberry" },
    { id: 8, logo: dior, name: "Dior" },
    { id: 9, logo: vogue, name: "Vogue" },
    { id: 10, logo: police, name: "Police" },
    { id: 11, logo: fossil, name: "Fossil" },
]

