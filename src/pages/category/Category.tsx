import { useNavigate, useLocation } from "react-router-dom"

import { CATEGORY_PRODUCTS } from "../../data/categoryPage"
import InnerHeroSection from "../../components/comman/InnerHeroSection"
import categoryBanner from "../../assets/category/categoryHero.png"
import CategoryProductCard from "../../pages/category/CategoryProductCard"
import CategoryFilters from "../../pages/category/CategoryFilters"
import FadeIn from "../../components/comman/FadeIn"

function Category() {

    const navigate = useNavigate()
    const location = useLocation()

    // GET PRODUCT VALUE FROM URL
    const params = new URLSearchParams(location.search)
    const product = params.get("product")

    // CONVERT URL VALUE INTO CATEGORY
    const activeCategory =
        product === "male" ? "Men" :
            product === "female" ? "Women" :
                product === "sunglasses" ? "Sunglasses" :
                    "All"

    // HANDLE CATEGORY CLICK
    const handleCategoryChange = (category: string) => {

        if (category === "All") {
            navigate("/categories")
        }
        else if (category === "Men") {
            navigate("/categories?product=male")
        }
        else if (category === "Women") {
            navigate("/categories?product=female")
        }
        else if (category === "Sunglasses") {
            navigate("/categories?product=sunglasses")
        }

    }

    // FILTER PRODUCTS
    const filteredProducts =
        activeCategory === "All"
            ? CATEGORY_PRODUCTS
            : CATEGORY_PRODUCTS.filter(
                (item) => item.category === activeCategory
            )

    return (
        <main className="min-h-screen bg-[#F7F4EC] font-['Montserrat']">

            {/* HERO SECTION */}
            <InnerHeroSection
                eyebrow="EXPLORE OUR EYEWEAR"
                title="Categories"
                backgroundImage={categoryBanner}
            />

            {/* CATEGORY SECTION */}
            <section className="px-6 py-14">

                <div className="max-w-7xl mx-auto">

                    {/* HEADING */}
                    <FadeIn className="text-center mb-10">

                        <h2 className="text-2xl md:text-3xl font-semibold text-[#14213D]">
                            Find Your Perfect Frame
                        </h2>

                        <p className="text-sm text-gray-500 mt-3">
                            Explore our collection of stylish eyewear.
                        </p>

                    </FadeIn>

                    {/* FILTERS */}
                    <CategoryFilters
                        activeCategory={activeCategory}
                        onCategoryChange={handleCategoryChange}
                    />

                    {/* PRODUCT GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {filteredProducts.map((item, index) => (
                            <FadeIn key={item.id} delay={(index % 4) * 0.08}>
                                <CategoryProductCard product={item} />
                            </FadeIn>
                        ))}

                    </div>

                </div>

            </section>

        </main>
    )
}

export default Category
