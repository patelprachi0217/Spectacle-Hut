import aboutBanner from "../../assets/hero-slide-3.jpg"
import InnerHeroSection from "../../components/comman/InnerHeroSection"
import PhilosophySection from "./philosophySection"
import CollectionSection from "./collectionSection"
import BoutiqueSection from "./boutiquesSection"
function About() {

    return (
        <>
            <InnerHeroSection
                eyebrow="DISCOVER OUR STORY"
                title="ABOUT US"
                backgroundImage={aboutBanner}
            />
            <PhilosophySection />
            <CollectionSection />
            <BoutiqueSection />
        </>
    )
}

export default About
