import React from 'react';
import { CircularProgress } from '@mui/material';

const Loading: React.FC<{ message?: string }> = ({ message }) => (
  <div className="flex justify-center items-center h-full" role="status" aria-live="polite" aria-busy="true">
    <CircularProgress />
    {message && <span className="ml-2 text-gray-700">{message}</span>}
  </div>
);

export default Loading;
