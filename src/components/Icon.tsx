import React from 'react';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor' }) => {
  return (
    <svg
      className={`icon icon-${name}`}
      width={size}
      height={size}
      fill={color}
      role="img"
      aria-label={`${name} icon`}
    >
      <use xlinkHref={`#icon-${name}`} />
    </svg>
  );
};

export default Icon;