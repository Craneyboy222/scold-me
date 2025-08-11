import React from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 10, className }) => {
  const mapUrl = `https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${latitude},${longitude}&zoom=${zoom}`;
  return (
    <iframe
      title='Map'
      src={mapUrl}
      className={`w-full h-64 ${className}`}
      loading='lazy'
      aria-label='Map location'
    ></iframe>
  );
};

export default Map;
