import { Star } from "lucide-react";
import type { RatingProps } from "@/types/ui";

const Rating: React.FC<RatingProps> = ({ rating, max = 5, className }) => {
  const filledStars = Math.floor(rating);       // fully filled stars
  const hasHalfStar = rating % 1 !== 0;         // optional: half star support
  const emptyStars = max - Math.ceil(rating);   // remaining stars

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* FULL STARS */}
      {[...Array(filledStars)].map((_, filledStarIndex) => (
        <Star key={`full-${filledStarIndex}`} className="text-yellow-500 fill-yellow-500 w-4 h-4" />
      ))}

      {/* HALF STAR (optional) */}
      {hasHalfStar && (
        <Star
          key="half"
          className="text-yellow-500 w-4 h-4"
          style={{ fill: "url(#half-star-gradient)" }}
        />
      )}

      {/* EMPTY STARS */}
      {[...Array(emptyStars)].map((_, emptyStarIndex) => (
        <Star key={`empty-${emptyStarIndex}`} className="text-gray-300 w-4 h-4" />
      ))}
    </div>
  );
};

export default Rating;