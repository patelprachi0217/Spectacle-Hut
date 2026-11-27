import { BRANDS } from "../../data/brandsPage"
import InnerHeroSection from "../../components/comman/InnerHeroSection"
import BrandCard from "../../components/brandsSection/BrandCard"
import brandBanner from "../../assets/brands/brandLogo.png"
import FadeIn from "../../components/comman/FadeIn"

function BrandsPage() {
    return (
        <main className="min-h-screen bg-[#F7F4EC] font-['Montserrat']">

            {/* HERO SECTION */}
            <InnerHeroSection
                eyebrow="EXPLORE OUR COLLECTION"
                title="Our Brands"
                backgroundImage={brandBanner}
            />

            {/* BRANDS SECTION */}
            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">

                {/* SECTION HEADING */}
                <FadeIn className="mb-10 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#B4894A]">
                        Discover Your Style
                    </p>

                    <h2 className="text-2xl font-semibold text-[#14213D] sm:text-3xl">
                        Explore Our Premium Brands
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600">
                        Discover an exclusive collection of eyewear from
                        globally recognized brands, bringing together
                        timeless designs, quality, and style.
                    </p>
                </FadeIn>

                {/* BRAND GRID */}
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

                    {BRANDS.map((brand, index) => (
                        <FadeIn key={brand.id} delay={(index % 5) * 0.05}>
                            <BrandCard

                                brand={brand}
                            />
                        </FadeIn>
                    ))}

                </div>

            </section>

        </main>
    )
}

export default BrandsPage
