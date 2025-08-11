import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClasses = classNames('p-4 rounded-md shadow-md mb-4', {
    'bg-green-100 text-green-800': type === 'success',
    'bg-red-100 text-red-800': type === 'error',
    'bg-blue-100 text-blue-800': type === 'info',
    'bg-yellow-100 text-yellow-800': type === 'warning',
  });

  return (
    <div className={alertClasses} role="alert" aria-live="assertive">
      <div className="flex justify-between items-center">
        <span>{message}</span>
        {onClose && (
          <button className="ml-4" onClick={onClose} aria-label="Close alert">
            &times;
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;