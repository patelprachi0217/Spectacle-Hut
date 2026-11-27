import BrandHeading from "./BrandHeading"
import BrandSlider from "./BrandSlider"
import { FiArrowRight } from "react-icons/fi"
import { Link } from "react-router-dom"
import FadeIn from "../comman/FadeIn"

function BrandSection() {
    return (
        <section id="brands" className="py-16 px-5 md:px-10 lg:px-16 bg-white">
            <FadeIn>
                <BrandHeading />
            </FadeIn>
            <FadeIn className="mt-6 flex justify-center">
                <Link to="/brands" className="hidden items-center gap-3 text-sm font-['Montserrat'] font-semibold bg-[#171717] text-white rounded-full px-4 py-2 md:flex hover:text-[#171717] hover:bg-[#b4894a] transition-colors">
                    Browse All Brands <FiArrowRight />
                </Link>
            </FadeIn>
            <FadeIn className="mt-12">
                <BrandSlider />
            </FadeIn>
        </section>
    )
}

export default BrandSection