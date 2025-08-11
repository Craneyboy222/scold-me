import React from 'react';

interface GalleryProps {
  images: { src: string; alt: string }[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className='grid grid-cols-3 gap-4'>
      {images.map((image, index) => (
        <div key={index} className='overflow-hidden rounded-md'>
          <img src={image.src} alt={image.alt} className='w-full h-full object-cover' />
        </div>
      ))}
    </div>
  );
};

export default Gallery;