import {
    FiHeart,
    FiMessageCircle,
    FiInstagram,
    FiExternalLink
} from "react-icons/fi";

import type { Review } from "../../data/review";

interface ReviewCardProps {
    review: Review;
}

function ReviewCard({ review }: ReviewCardProps) {
    return (
        <div className="group relative aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
            <img
                src={review.image}
                alt="Spectacle Hut customer"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            <div className="absolute inset-0 flex flex-col justify-between bg-black/60 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">

                {/* Likes and comments */}
                <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                        <FiHeart size={17} />
                        <span className="text-xs">{review.likes}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <FiMessageCircle size={17} />
                        <span className="text-xs">{review.comments}</span>
                    </div>
                </div>

                {/* Review */}
                <p className="text-center text-xs leading-relaxed font-['Montserrat'] text-white">
                    {review.review}
                </p>

                {/* Instagram link */}
                <a
                    href={review.instagramUrl}
                    className="flex items-center gap-2 text-xs text-white transition-colors hover:text-[#b4894a]"
                >
                    <FiInstagram size={16} />
                    <span className="font-['Montserrat'] ">View Instagram post</span>
                    <FiExternalLink size={13} />
                </a>

            </div>
        </div>
    )
}

export default ReviewCard
