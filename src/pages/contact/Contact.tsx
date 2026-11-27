import InnerHeroSection from "../../components/comman/InnerHeroSection"
import contactBanner from "../../assets/store-exterior.jpg"
import ContactForm from "./ContactForm"
import ContactInfo from "./ContactInfo"
import FadeIn from "../../components/comman/FadeIn"

function Contact() {
    return (
        <main className="font-['Montserrat']">

            <InnerHeroSection
                eyebrow="WE'RE HERE TO HELP"
                title="CONTACT US"
                backgroundImage={contactBanner}
            />

            <section className="bg-[#f5f5f3] px-5 py-14 md:px-10 lg:px-16">

                {/* Heading */}
                <FadeIn className="mx-auto mb-10 max-w-7xl text-center">

                    <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#b4894a]">
                        Get In Touch
                    </p>

                    <h1 className="text-3xl font-semibold text-[#14213D] md:text-4xl">
                        We'd Love to Hear From You
                    </h1>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
                        Have a question about our eyewear collection?
                        Need help choosing the perfect frames?
                        Get in touch with our team.
                    </p>

                </FadeIn>

                {/* Main Content */}
                <div className=" mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.15fr_1fr] ">

                    {/* Left Side */}
                    <ContactForm />

                    {/* Right Side */}
                    <ContactInfo />

                </div>

            </section>
        </main>
    )
}

export default Contact