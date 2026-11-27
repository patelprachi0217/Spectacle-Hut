
import type { CategoryProduct } from "../../data/categoryPage"

interface CategoryProductCardProps {
    product: CategoryProduct
}

function CategoryProductCard({ product }: CategoryProductCardProps) {

    return (
        <div className="group cursor-pointer bg-white border border-[#E8E0D4] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md hover:border-[#865D36]">

            {/* PRODUCT IMAGE */}
            <div className="h-62.5 bg-white flex items-center justify-center overflow-hidden">

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                />

            </div>

            {/* PRODUCT DETAILS */}
            <div className="p-4 border-t border-gray-300">

                <h3 className="text-sm font-medium text-[#14213D] truncate">
                    {product.name}
                </h3>

                <p className="text-base font-semibold text-[#865D36] mt-2">
                    ₹{product.price.toLocaleString("en-IN")}
                </p>

            </div>

        </div>
    )
}

export default CategoryProductCard
