import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

type TooltipProps = {
  text: string;
  children: React.ReactNode;
  className?: string;
};

const Tooltip: React.FC<TooltipProps> = ({ text, children, className }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      aria-describedby="tooltip"
    >
      {children}
      {isVisible && (
        <div
          id="tooltip"
          role="tooltip"
          className="absolute bottom-full mb-2 w-max px-2 py-1 text-xs text-white bg-black rounded"
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;