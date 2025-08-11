import React, { useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';

interface SearchProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}

const Search: React.FC<SearchProps> = ({ onSearch, placeholder = 'Search...', ariaLabel = 'Search' }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className='flex items-center border rounded-md p-2'>
      <input
        type='text'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className='flex-grow p-2 outline-none'
      />
      <button onClick={handleSearch} aria-label='Search Button'>
        <AiOutlineSearch className='text-xl' />
      </button>
    </div>
  );
};

export default Search;