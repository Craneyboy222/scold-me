import React from 'react';
import { useState, useEffect } from 'react';

interface ToastProps {
  message: string;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 bg-black text-white p-3 rounded-lg shadow-lg" role="status" aria-live="polite">
      {message}
    </div>
  );
};

export default Toast;