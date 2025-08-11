import React from 'react';

interface NotificationProps {
  message: string;
  timestamp: string;
  read: boolean;
  onClick: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, timestamp, read, onClick }) => {
  return (
    <div className={`p-4 border-b ${read ? 'bg-gray-100' : 'bg-white'} cursor-pointer`} onClick={onClick} role="button">
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <span className="text-sm text-gray-500">{timestamp}</span>
      </div>
    </div>
  );
};

export default Notification;