import React from 'react';
import { useForm } from 'react-hook-form';
import { Input, Button } from '../UI';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const { register, handleSubmit } = useForm<{ query: string }>();

  const onSubmit = (data: { query: string }) => {
    onSearch(data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center">
      <Input
        type="search"
        {...register('query')}
        placeholder="Search..."
        className="flex-grow mr-2"
        aria-label="Search"
      />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchForm;