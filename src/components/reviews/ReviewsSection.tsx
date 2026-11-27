import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { reviews } from "../../data/review";
import ReviewCard from "./ReviewCard";
import FadeIn from "../comman/FadeIn"

function ReviewsSection() {
    return (
        <section className="bg-white px-5 py-12 md:px-10 lg:px-16">

            {/* Heading and Arrows */}
            <FadeIn className="flex items-end justify-between gap-5">

                <div className="max-w-2xl">
                    <p className="mb-3 text-xs font-['Montserrat'] font-medium uppercase tracking-[3px] text-[#b4894a]">
                        Our Happy Customers
                    </p>

                    <h2 className="text-3xl font-semibold md:text-5xl font-['Montserrat'] text-[#171717]">
                        Real People. Real Style.
                    </h2>

                    <p className="mt-3 max-w-xl font-['Montserrat'] text-sm leading-6 text-gray-500">
                        Discover what our customers are saying about
                        their favourite eyewear from Spectacle Hut.
                    </p>
                </div>

                {/* Navigation Arrows */}
                <div className="flex shrink-0 items-center gap-2">
                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition-all duration-300 hover:border-[#b4894a] hover:bg-[#b4894a] hover:text-white" >
                        <FiArrowLeft size={18} />
                    </button>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 transition-all duration-300 hover:border-[#b4894a] hover:bg-[#b4894a] hover:text-white" >
                        <FiArrowRight size={18} />
                    </button>
                </div>
            </FadeIn>

            {/* Border */}
            <div className="my-7 border-t border-gray-200" />

            {/* Review Cards */}
            <div className="flex snap-x snap-mandatory gap-4 pb-2" >
                {reviews.map((review, index) => (
                    <FadeIn
                        key={review.id}
                        delay={(index % 4) * 0.1}
                        className="w-[65%] sm:w-[40%] md:w-[30%] lg:w-[calc((100%-3rem)/4)]"
                    >
                        <ReviewCard review={review} />
                    </FadeIn>
                ))}
            </div>
        </section>
    )
}

export default ReviewsSection