import React from 'react';
import 'tailwindcss/tailwind.css';

type AvatarProps = {
  imageUrl: string;
  altText: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
};

const Avatar: React.FC<AvatarProps> = ({ imageUrl, altText, size = 'medium', className }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  };

  return (
    <img
      src={imageUrl}
      alt={altText}
      className={`rounded-full ${sizeClasses[size]} ${className}`}
      aria-label={`Avatar of ${altText}`}
    />
  );
};

export default Avatar;