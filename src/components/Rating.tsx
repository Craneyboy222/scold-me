import React, { useState } from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';

interface RatingProps {
  maxRating: number;
  onRatingSelect: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRatingSelect }) => {
  const [selectedRating, setSelectedRating] = useState(0);

  const handleRating = (rating: number) => {
    setSelectedRating(rating);
    onRatingSelect(rating);
  };

  return (
    <div className='flex'>
      {[...Array(maxRating)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={index}
            onClick={() => handleRating(ratingValue)}
            className='focus:outline-none'
            aria-label={`Rate ${ratingValue} stars`}>
            {ratingValue <= selectedRating ? (
              <AiFillStar className='text-yellow-500' />
            ) : (
              <AiOutlineStar className='text-gray-400' />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Rating;