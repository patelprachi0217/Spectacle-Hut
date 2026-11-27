import modelImage from "../../assets/about-model.jpg"
import FadeIn from "../comman/FadeIn"
function About() {
    return (
        <div id="about" className="bg-[#F7F4EC] text-[#142D30]">
            <section className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] min-h-170">

                {/* LEFT SIDE - CONTENT */}
                <FadeIn className="flex flex-col justify-center px-6 md:px-12 lg:pl-16 lg:pr-10 py-14 lg:py-16">

                    {/* Small Heading */}
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-11 h-0.5 bg-[#B88943]"></div>
                        <p className="text-sm font-['Montserrat'] font-medium tracking-wider text-[#B88943]">
                            OUR HERITAGE
                        </p>
                    </div>

                    {/* Main Heading */}
                    <h1 className="font-['Montserrat'] text-4xl font-semibold md:text-5xl xl:text-5xl leading-[1.02] tracking-tight">
                        Crafting Vision.
                        <br />
                        Defining Character.
                    </h1>

                    {/* Gold Line */}
                    <div className="w-28 h-0.5 bg-[#B88943] mt-7 mb-6" />

                    {/* Philosophy */}
                    <p className="font-['Montserrat'] italic text-[16px] md:text-[18px] leading-relaxed text-[#514A41] mb-6">
                        Founded on the philosophy that your eyewear is your
                        most intimate accessory — the lens through which you
                        perceive the world and the world perceives you.
                    </p>
                    {/* Description */}
                    <p className="text-xs font-['Montserrat'] md:text-sm leading-[1.8] text-[#55534E]">
                        At Spectacle Hut, we unite over 150+ world-renowned
                        luxury eyewear designers with Japanese and German
                        optical precision. Whether you seek titanium smart
                        wearables, bespoke progressive lenses, or iconic
                        acetate silhouettes, our flagship boutiques at Sindhu
                        Bhavan and Science City provide an elevated,
                        personalized fitting experience.
                    </p>
                    {/* Statistics */}
                    <div className="grid grid-cols-3 border-t border-[#DEDCD4] mt-10 pt-7">
                        {/* First Statistic */}
                        <div className="pr-2">
                            <h2 className="font-['Montserrat'] text-3xl md:text-4xl">
                                150+
                            </h2>
                            <p className="font-['Montserrat'] text-xs md:text-sm text-[#777067] mt-1">
                                Global Luxury Brands
                            </p>
                        </div>

                        {/* Second Statistic */}
                        <div className="border-l border-[#B88943] px-4">
                            <h2 className="font-['Montserrat'] text-3xl md:text-4xl">
                                2
                            </h2>
                            <p className="font-['Montserrat'] text-xs md:text-sm text-[#777067] mt-1">
                                Flagship Ahmedabad Boutiques
                            </p>
                        </div>

                        {/* Third Statistic */}
                        <div className="border-l border-[#B88943] pl-4">
                            <h2 className="font-['Montserrat'] text-3xl md:text-4xl">
                                100%
                            </h2>
                            <p className="font-['Montserrat'] text-xs md:text-sm text-[#777067] mt-1">
                                Authenticity Guaranteed
                            </p>
                        </div>
                    </div>
                </FadeIn>

                {/* RIGHT SIDE - MODEL IMAGE */}
                <FadeIn className="relative min-h-120 lg:min-h-full overflow-hidden">
                    <img
                        src={modelImage}
                        alt="Luxury eyewear fashion model"
                        className="absolute inset-0 w-full h-full object-cover object-center lg:rounded-tl-[220px]"
                    />
                </FadeIn>
            </section>
        </div>
    )
}

export default About