import React, { useRef } from 'react';
import JoditEditor from 'jodit-react';
import 'jodit/build/jodit.min.css';

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
  const editor = useRef(null);

  const config = {
    readonly: false,
    toolbarAdaptive: false,
    toolbarSticky: false,
    enter: 'P',
    defaultMode: '1',
  };

  return (
    <JoditEditor
      ref={editor}
      value={value}
      config={config}
      tabIndex={1}
      onBlur={newContent => onChange(newContent)}
    />
  );
};

export default RichTextEditor;