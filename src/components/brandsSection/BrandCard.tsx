
import type { Brands } from "../../data/brand"

interface BrandCardProps {
    brand: Brands
}

function BrandCard({ brand }: BrandCardProps) {

    return (
        <div className="group relative h-44 overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:border-[#B88943]">

            {/* BRAND LOGO */}
            <div className="flex h-full items-center justify-center">

                <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-20 max-w-[75%] object-contain"
                />

            </div>

            {/* HOVER BRAND NAME */}
            <div className="absolute bottom-0 left-0 flex h-10 w-full translate-y-full items-center justify-center bg-[#B88943] px-3 text-center text-sm font-semibold uppercase text-white transition-transform duration-300 group-hover:translate-y-0">
                {brand.name}
            </div>

        </div>
    )
}

export default BrandCard
