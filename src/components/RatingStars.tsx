import React from 'react';
import { Heart, Star, Coffee, CakeSlice } from 'lucide-react';
import { RatingIconType } from '../types';

interface RatingStarsProps {
  rating: number;
  iconType?: RatingIconType;
  max?: number;
  size?: number;
  interactive?: boolean;
  onRatingChange?: (newRating: number) => void;
  className?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  iconType = 'heart',
  max = 5,
  size = 18,
  interactive = false,
  onRatingChange,
  className = ''
}) => {
  const [hoverRating, setHoverRating] = React.useState<number | null>(null);

  const getIcon = (index: number) => {
    const activeValue = hoverRating !== null ? hoverRating : rating;
    const isFilled = index <= activeValue;

    const getColors = () => {
      if (!isFilled) return 'text-[#D1D9C5] fill-transparent hover:text-[#8C9B7E]';
      switch (iconType) {
        case 'heart':
          return 'text-[#5A6E4B] fill-[#5A6E4B] drop-shadow-xs';
        case 'coffee':
          return 'text-[#96623E] fill-[#96623E] drop-shadow-xs';
        case 'star':
          return 'text-amber-500 fill-amber-500 drop-shadow-xs';
        case 'cake':
          return 'text-[#9E5A63] fill-[#9E5A63] drop-shadow-xs';
        default:
          return 'text-[#5A6E4B] fill-[#5A6E4B]';
      }
    };

    const commonProps = {
      size,
      className: `transition-all duration-150 ${getColors()} ${
        interactive ? 'cursor-pointer transform hover:scale-125' : ''
      }`
    };

    switch (iconType) {
      case 'heart':
        return <Heart {...commonProps} />;
      case 'coffee':
        return <Coffee {...commonProps} />;
      case 'cake':
        return <CakeSlice {...commonProps} />;
      case 'star':
      default:
        return <Star {...commonProps} />;
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-1 ${className}`}
      onMouseLeave={() => interactive && setHoverRating(null)}
      id="rating-stars-container"
    >
      {Array.from({ length: max }, (_, i) => i + 1).map((val) => (
        <button
          key={val}
          type="button"
          disabled={!interactive}
          onClick={(e) => {
            if (interactive && onRatingChange) {
              e.stopPropagation();
              onRatingChange(val);
            }
          }}
          onMouseEnter={() => interactive && setHoverRating(val)}
          className={`p-0.5 rounded-full transition-transform focus:outline-hidden ${
            interactive ? 'cursor-pointer hover:bg-stone-100' : 'cursor-default pointer-events-none'
          }`}
          title={`${val} dari ${max}`}
          aria-label={`Rating ${val} of ${max}`}
        >
          {getIcon(val)}
        </button>
      ))}
    </div>
  );
};
