import { useState } from 'react';

interface ClipboardHook {
  copyToClipboard: (text: string) => void;
  success: boolean;
}

export const useClipboard = (): ClipboardHook => {
  const [success, setSuccess] = useState<boolean>(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }).catch(() => setSuccess(false));
  };

  return { copyToClipboard, success };
};