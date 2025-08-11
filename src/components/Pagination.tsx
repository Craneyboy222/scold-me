import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';
import 'tailwindcss/tailwind.css';

type PaginationProps = {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  className?: string;
};

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  siblingCount = 1,
  className
}) => {
  const paginationRange = usePagination({
    totalCount,
    pageSize,
    siblingCount,
    currentPage
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul className={classNames('flex list-none', className)} aria-label="Pagination Navigation">
      <li
        className={classNames('cursor-pointer px-2', {
          'text-gray-500 cursor-not-allowed': currentPage === 1
        })}
        onClick={onPrevious}
        aria-label="Previous Page"
      >
        Previous
      </li>
      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return <li key={idx} className="px-2">&hellip;</li>;
        }

        return (
          <li
            key={idx}
            className={classNames('cursor-pointer px-2', {
              'text-blue-500': pageNumber === currentPage,
              'text-gray-700': pageNumber !== currentPage
            })}
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={classNames('cursor-pointer px-2', {
          'text-gray-500 cursor-not-allowed': currentPage === lastPage
        })}
        onClick={onNext}
        aria-label="Next Page"
      >
        Next
      </li>
    </ul>
  );
};

export default Pagination;