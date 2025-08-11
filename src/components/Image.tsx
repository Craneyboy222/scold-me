import React from 'react';
import PropTypes from 'prop-types';

interface ImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, title, className }) => (
  <img src={src} alt={alt} title={title} className={`w-full h-auto ${className}`} aria-label={alt} />
);

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  title: PropTypes.string,
  className: PropTypes.string
};

export default Image;
