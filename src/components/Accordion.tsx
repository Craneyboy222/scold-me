import React, { useState } from 'react';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className='accordion' role='tablist' aria-multiselectable='true'>
      {items.map((item, index) => (
        <div key={index} className='border-b'>
          <button
            onClick={() => handleToggle(index)}
            className='w-full text-left p-4'
            aria-expanded={activeIndex === index}
            aria-controls={`section${index}`}
            role='tab'>
            {item.title}
          </button>
          <div
            id={`section${index}`}
            className={`overflow-hidden transition-max-height duration-500 ease-in-out ${activeIndex === index ? 'max-h-screen' : 'max-h-0'}`}
            role='tabpanel'>
            <div className='p-4'>
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;