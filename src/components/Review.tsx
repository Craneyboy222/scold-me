import React from 'react';

interface ReviewProps {
  reviewer: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ reviewer, rating, comment }) => {
  return (
    <div className="p-4 bg-white shadow-md rounded-md">
      <div className="flex items-center">
        <strong className="text-lg">{reviewer}</strong>
        <span className="ml-2 text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="ml-2 text-gray-400">{'☆'.repeat(5 - rating)}</span>
      </div>
      <p className="mt-2 text-gray-700">{comment}</p>
    </div>
  );
};

export default Review;