import React, { useRef, useState } from 'react';

interface FileUploadProps {
  onUpload: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files[0]) {
      setFileName(files[0].name);
      onUpload(files[0]);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label='File upload'>
      <input
        type='file'
        ref={fileInputRef}
        onChange={handleFileChange}
        className='hidden'
      />
      <button
        type='button'
        onClick={() => fileInputRef.current?.click()}
        className='p-2 border rounded'
      >
        Upload File
      </button>
      {fileName && <p className='mt-2'>{fileName}</p>}
    </div>
  );
};

export default FileUpload;
