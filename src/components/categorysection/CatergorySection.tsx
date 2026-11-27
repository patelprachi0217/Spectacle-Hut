import CategoryCard from "../categorysection/CategoryCard"
import { CATEGORIES } from "../../data/category"
import { FiArrowRight } from "react-icons/fi"
import FadeIn from "../comman/FadeIn"
function CategoriesSection() {
    return (
        <section id="categories" className="bg-[#f7f4ec] py-20">
            <div className="max-w-7xl mx-auto px-6">
                {/* Heading */}
                <FadeIn className="mb-10">
                    <p className="text-[#b4894a] font-['Montserrat']  text-xs tracking-[3px] font-medium uppercase mb-4">
                        Explore Our Collection
                    </p>
                    <div className="flex justify-between items-end">
                        <div>
                            <h2 className="text-3xl font-semibold md:text-5xl font-['Montserrat'] text-[#171717]">
                                Find Your Perfect Look
                            </h2>
                            <p className="text-[#77716a] mt-3 font-['Montserrat']  text-sm">
                                Eyewear for every version of You
                            </p>
                        </div>
                        <button className="hidden items-center gap-3 font-['Montserrat'] text-sm font-semibold bg-[#171717] text-white rounded-full px-4 py-2 md:flex hover:text-[#171717] hover:bg-[#b4894a] transition-colors">
                            Explore All<FiArrowRight />
                        </button>
                    </div>
                </FadeIn>
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-x-5">

                    {CATEGORIES.map((category, index) => (
                        <FadeIn
                            key={category.id}
                            delay={(index % 3) * 0.1}
                            className="mb-5 break-inside-avoid"
                        >
                            <CategoryCard category={category} />
                        </FadeIn>
                    ))}

                </div>
            </div>
        </section>
    )
}
export default CategoriesSection