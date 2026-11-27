import Hero from "../../components/comman/Hero"
import CategoriesSection from "../../components/categorysection/CatergorySection"
import BrandSection from "../../components/brandsSection/BrandSection"
import ReviewsSection from "../../components/reviews/ReviewsSection"
import AboutSection from "../../components/aboutSection/AboutSection"
function Home() {
    return (
        <>
            <Hero />
            <CategoriesSection />
            <BrandSection />
            <ReviewsSection />
            <AboutSection />
        </>
    )
}
export default Home