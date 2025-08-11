import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';
import { Link } from 'react-router-dom';

type MenuItem = {
  label: string;
  path: string;
};

type MenuProps = {
  items: MenuItem[];
  className?: string;
};

const Menu: React.FC<MenuProps> = ({ items, className }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative ${className}`} aria-haspopup="menu" aria-expanded={isOpen} aria-label="Main Menu">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-200 text-left px-4 py-2 rounded"
      >
        Menu
      </button>
      {isOpen && (
        <ul className="absolute w-full mt-2 bg-white border border-gray-300 rounded shadow-lg">
          {items.map((item, index) => (
            <li key={index} className="cursor-pointer px-4 py-2 hover:bg-gray-100">
              <Link to={item.path} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Menu;