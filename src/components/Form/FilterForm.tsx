import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select } from '../UI';

interface FilterFormProps {
  categories: string[];
  onFilter: (category: string) => void;
}

const FilterForm: React.FC<FilterFormProps> = ({ categories, onFilter }) => {
  const { register, handleSubmit } = useForm<{ category: string }>();

  const onSubmit = (data: { category: string }) => {
    onFilter(data.category);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-2">
      <Select {...register('category')} aria-label="Filter by category">
        <option value="">Select category</option>
        {categories.map(category => (
          <option key={category} value={category}>{category}</option>
        ))}
      </Select>
      <Button type="submit">Filter</Button>
    </form>
  );
};

export default FilterForm;