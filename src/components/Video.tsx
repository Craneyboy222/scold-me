import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, controls = true, autoPlay = false, loop = false, className }) => (
  <video src={src} controls={controls} autoPlay={autoPlay} loop={loop} className={`w-full ${className}`} aria-label='Video player'>
    Your browser does not support the video tag.
  </video>
);

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  autoPlay: PropTypes.bool,
  loop: PropTypes.bool,
  className: PropTypes.string
};

export default Video;
