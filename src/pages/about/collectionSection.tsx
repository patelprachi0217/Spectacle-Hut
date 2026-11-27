import timeless from "../../assets/timeless-eyewear.jpg"
import modern from "../../assets/modern-eyewear.jpg"
import optical from "../../assets/optical-precision.jpg"
import FadeIn from "../../components/comman/FadeIn"
function CollectionSection() {
    return (
        <section className="bg-[#EAE4D8] px-6 py-20 md:px-12 lg:py-28 xl:px-20">
            <div className="mx-auto max-w-7xl">
                {/* HEADING */}
                <FadeIn className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="mb-5 text-[11px] font-['Montserrat'] font-semibold uppercase tracking-[0.3em] text-[#B88943]">
                            A WORLD OF EYEWEAR
                        </p>

                        <h2 className="font-['Montserrat'] font-semibold text-4xl leading-tight text-[#142D30] md:text-6xl">
                            Designed to Be
                            <span className="block italic text-[#B88943]">
                                Different.
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-sm font-['Montserrat'] text-sm leading-7 text-[#142D30]/70">
                        Discover a carefully curated world of eyewear
                        where timeless design, optical precision and
                        modern innovation come together.
                    </p>
                </FadeIn>

                {/* HORIZONTAL IMAGE ROW */}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {/* IMAGE 1 */}
                    <div className="group">
                        <div className="relative aspect-4/5 overflow-hidden bg-[#D8C8B5]">
                            <img
                                src={timeless}
                                alt="Iconic designer eyewear"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-[#142D30]/70 to-transparent" />

                            <span className="absolute left-5 top-5 font-['Montserrat'] text-4xl text-white">
                                01
                            </span>

                            <div className="absolute bottom-6 left-6">
                                <p className="mb-2 text-[10px] font-['Montserrat'] uppercase tracking-[0.25em] text-[#D6B77D]">
                                    SIGNATURE COLLECTION
                                </p>

                                <h3 className="font-['Montserrat'] text-3xl text-white">
                                    Iconic Eyewear
                                </h3>
                            </div>
                        </div>

                        <p className="mt-4 font-['Montserrat'] text-sm leading-7 text-[#142D30]/70">
                            Distinctive frames that celebrate individuality
                            and timeless style.
                        </p>
                    </div>

                    {/* IMAGE 2 */}

                    <div className="group">
                        <div className="relative aspect-4/5 overflow-hidden bg-[#D8C8B5]">
                            <img
                                src={optical}
                                alt="Premium optical eyewear"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-[#142D30]/70 to-transparent" />

                            <span className="absolute left-5 top-5 font-['Montserrat'] text-4xl text-white">
                                02
                            </span>

                            <div className="absolute bottom-6 left-6">
                                <p className="mb-2 text-[10px] uppercase font-['Montserrat'] tracking-[0.25em] text-[#D6B77D]">
                                    OPTICAL PRECISION
                                </p>

                                <h3 className="font-['Montserrat'] text-3xl text-white">
                                    Optical Art
                                </h3>
                            </div>
                        </div>

                        <p className="mt-4 font-['Montserrat'] text-sm leading-7 text-[#142D30]/70">
                            Thoughtfully selected optical solutions
                            designed around your visual needs.
                        </p>
                    </div>

                    {/* IMAGE 3 */}

                    <div className="group">
                        <div className="relative aspect-4/5 overflow-hidden bg-[#D8C8B5]">
                            <img
                                src={modern}
                                alt="Modern designer sunglasses"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-[#142D30]/70 to-transparent" />

                            <span className="absolute left-5 top-5 font-['Montserrat'] text-4xl text-white">
                                03
                            </span>

                            <div className="absolute bottom-6 left-6">
                                <p className="mb-2 text-[10px] font-['Montserrat'] uppercase tracking-[0.25em] text-[#D6B77D]">
                                    MODERN INNOVATION
                                </p>

                                <h3 className="font-['Montserrat'] text-3xl text-white">
                                    Modern Vision
                                </h3>
                            </div>
                        </div>

                        <p className="mt-4 text-sm font-['Montserrat'] leading-7 text-[#142D30]/70">
                            Modern materials and innovative eyewear
                            for contemporary lifestyles.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default CollectionSection