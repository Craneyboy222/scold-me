import React from 'react';
import 'tailwindcss/tailwind.css';

type BadgeProps = {
  text: string;
  color?: string;
  className?: string;
};

const Badge: React.FC<BadgeProps> = ({ text, color = 'bg-blue-500', className }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color} text-white ${className}`}
      aria-label={`Badge: ${text}`}
    >
      {text}
    </span>
  );
};

export default Badge;