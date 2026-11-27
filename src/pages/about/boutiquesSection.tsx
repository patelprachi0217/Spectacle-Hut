import { FiMapPin } from "react-icons/fi"
import store from "../../assets/store-exterior.jpg"
import FadeIn from "../../components/comman/FadeIn"
function BoutiqueSection() {
    return (
        <section className="bg-[#EAE4D8] px-6 py-20 md:px-12 lg:py-28 xl:px-20">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                    {/* LEFT CONTENT */}
                    <FadeIn>
                        <p className="mb-6 text-[11px] font-['Montserrat'] font-semibold uppercase tracking-[0.3em] text-[#B88943]">
                            YOUR EXPERIENCE BEGINS HERE
                        </p>

                        <h2 className="font-['Montserrat'] font-semibold text-5xl leading-tight text-[#142D30] md:text-6xl">
                            Step Into
                            <span className="block italic text-[#B88943]">
                                Our World.
                            </span>

                        </h2>

                        <p className="mt-7 max-w-md font-['Montserrat'] text-sm leading-8 text-[#142D30]/70">
                            Discover a more personal approach to
                            eyewear. Visit our boutiques and
                            experience carefully curated collections,
                            expert guidance and attention to every detail.
                        </p>

                        {/* LOCATIONS */}
                        <div className="mt-10 border-t border-[#142D30]/20">
                            <div className="flex items-center justify-between border-b border-[#142D30]/20 py-6">
                                <div>
                                    <p className="mb-2 text-[10px] font-['Montserrat'] uppercase tracking-widest text-[#B88943]">
                                        01 / FLAGSHIP BOUTIQUE
                                    </p>

                                    <h3 className="font-['Montserrat'] text-2xl text-[#142D30]">
                                        Sindhu Bhavan
                                    </h3>

                                    <p className="mt-1 font-['Montserrat'] text-xs text-[#142D30]/60">
                                        Ahmedabad
                                    </p>
                                </div>
                                <FiMapPin className="h-6 w-6 text-[#B88943]" />
                            </div>

                            <div className="flex items-center justify-between py-6">
                                <div>
                                    <p className="mb-2 text-[10px] font-['Montserrat'] uppercase tracking-widest text-[#B88943]">
                                        02 / FLAGSHIP BOUTIQUE
                                    </p>

                                    <h3 className="font-['Montserrat'] text-2xl text-[#142D30]">
                                        Science City
                                    </h3>

                                    <p className="mt-1 font-['Montserrat'] text-xs text-[#142D30]/60">
                                        Ahmedabad
                                    </p>
                                </div>

                                <FiMapPin className="h-6 w-6 text-[#B88943]" />
                            </div>
                        </div>
                    </FadeIn>

                    {/* RIGHT IMAGE */}
                    <FadeIn className="relative">
                        <div className="aspect-4/5 overflow-hidden rounded-t-[200px] bg-[#D8C8B5]">
                            <img
                                src={store}
                                alt="Spectacle Hut boutique"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-5 -left-5 bg-[#142D30] px-7 py-6 md:-left-8">
                            <p className="font-['Montserrat'] text-4xl text-[#B88943]">
                                150+
                            </p>
                            <p className="mt-1 text-[10px] font-['Montserrat'] uppercase tracking-widest text-white">
                                GLOBAL LUXURY BRANDS
                            </p>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>

    )
}
export default BoutiqueSection