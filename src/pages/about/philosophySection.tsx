import { FiArrowUpRight } from "react-icons/fi"
import FadeIn from "../../components/comman/FadeIn"
function PhilosophySection() {
    return (
        <section className="bg-[#F7F4EC] px-6 py-20 md:px-12 lg:py-28 xl:px-20">
            <div className="mx-auto max-w-7xl">

                {/* HEADING */}
                <FadeIn className="mb-16 text-center">

                    <p className="mb-5 text-[11px] font-['Montserrat'] font-semibold uppercase tracking-[0.3em] text-[#B88943]">
                        THE SPECTACLE HUT EXPERIENCE
                    </p>

                    <h2 className="font-['Montserrat'] text-4xl font-semibold leading-tight text-[#142D30] md:text-6xl">
                        More Than a Purchase.
                        <span className="block italic text-[#B88943]">
                            An Experience.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl font-['Montserrat'] text-sm leading-7 text-[#142D30]/65">
                        From discovering your style to finding your perfect
                        pair, every step is designed around you.
                    </p>
                </FadeIn>

                {/* EXPERIENCE STEPS */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
                    {/* STEP 1 */}
                    <div className="group border-[#B88943]/30 md:border-r md:pr-10">
                        <div className="mb-8 flex items-center justify-between">
                            <span className="font-['Montserrat'] text-6xl text-[#B88943]/40">
                                01
                            </span>
                            <FiArrowUpRight className="h-7 w-7 text-[#B88943]" />
                        </div>

                        <h3 className="font-['Montserrat'] text-3xl text-[#142D30]">
                            Discover Your Style
                        </h3>

                        <div className="my-5 h-px w-12 bg-[#B88943]" />
                        <p className="max-w-sm text-sm font-['Montserrat'] leading-7 text-[#142D30]/65">
                            Explore an extensive selection of premium
                            eyewear from globally recognized designers
                            and discover styles that reflect your individuality.
                        </p>
                    </div>

                    {/* STEP 2 */}
                    <div className="group border-[#B88943]/30 md:border-r md:px-10">
                        <div className="mb-8 flex items-center justify-between">
                            <span className="font-['Montserrat'] text-6xl text-[#B88943]/40">
                                02
                            </span>
                            <FiArrowUpRight className="h-7 w-7 text-[#B88943]" />
                        </div>

                        <h3 className="font-['Montserrat'] text-3xl text-[#142D30]">
                            Find Your Perfect Fit
                        </h3>

                        <div className="my-5 h-px w-12 bg-[#B88943]" />

                        <p className="max-w-sm text-sm font-['Montserrat'] leading-7 text-[#142D30]/65">
                            Discover eyewear solutions tailored to
                            your preferences, comfort and visual
                            requirements with personalized guidance.
                        </p>
                    </div>

                    {/* STEP 3 */}
                    <div className="group md:pl-10">
                        <div className="mb-8 flex items-center justify-between">
                            <span className="font-['Montserrat'] text-6xl text-[#B88943]/40">
                                03
                            </span>
                            <FiArrowUpRight className="h-7 w-7 text-[#B88943]" />
                        </div>

                        <h3 className="font-['Montserrat'] text-3xl text-[#142D30]">
                            Experience Excellence
                        </h3>

                        <div className="my-5 h-px w-12 bg-[#B88943]" />

                        <p className="max-w-sm font-['Montserrat'] text-sm leading-7 text-[#142D30]/65">
                            Enjoy the perfect combination of
                            exceptional craftsmanship, optical
                            precision and personalized service.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default PhilosophySection