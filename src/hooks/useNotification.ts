import { useState } from 'react';

interface NotificationHook {
  sendNotification: (title: string, options?: NotificationOptions) => void;
  permission: NotificationPermission;
}

export const useNotification = (): NotificationHook => {
  const [permission, setPermission] = useState<NotificationPermission>(Notification.permission);

  const sendNotification = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    } else if (permission === 'default') {
      Notification.requestPermission().then(setPermission);
    }
  };

  return { sendNotification, permission };
};