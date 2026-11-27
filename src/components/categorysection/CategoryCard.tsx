
import type { Category } from "../../data/category"
import { MdArrowForward } from "react-icons/md"
import { useNavigate } from "react-router-dom"

interface CategoryCardProps {
    category: Category;
}

function CategoryCard({ category }: CategoryCardProps) {

    const navigate = useNavigate()

    // HANDLE CATEGORY CLICK
    const handleClick = () => {

        if (category.title === "Men") {
            navigate("/categories?product=male")
        }
        else if (category.title === "Women") {
            navigate("/categories?product=female")
        }
        else if (category.title === "Sunglasses") {
            navigate("/categories?product=sunglasses")
        }
    }

    const heightClass =
        category.size === "large"
            ? "h-[320px] md:h-[430px]"
            : category.size === "wide"
                ? "h-[260px] md:h-[300px]"
                : "h-[260px] md:h-[300px]"

    return (
        <div
            onClick={handleClick}
            className={`group relative w-full ${heightClass} overflow-hidden rounded-xl cursor-pointer`}
        >
            {/* Image */}
            <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500">

                <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">

                    <h3 className="text-white text-2xl md:text-3xl font-['Montserrat'] transition-transform duration-500 ease-out group-hover:-translate-y-2">
                        {category.title}
                    </h3>

                    <div className="flex items-center justify-between">

                        <p className="text-white/80 text-xs font-['Montserrat'] md:text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-600 delay-100 ease-out">
                            {category.description}
                        </p>

                        <MdArrowForward
                            className="text-white text-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-200 ease-out"
                        />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default CategoryCard
