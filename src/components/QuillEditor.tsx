import React from 'react';
// @ts-ignore
import ReactQuill, { Quill } from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// Register custom fonts
if (Quill) {
  const Font = Quill.import('formats/font');
  Font.whitelist = ['arial', 'times', 'courier', 'georgia', 'verdana'];
  Quill.register(Font, true);
}

const modules = {
  toolbar: [
    [{ 'font': ['arial', 'times', 'courier', 'georgia', 'verdana'] }],
    [{ 'size': ['small', false, 'large', 'huge'] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
    [{ 'align': [] }],
    ['link', 'blockquote'],
    ['clean']
  ]
};

interface QuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function QuillEditor({ value, onChange, placeholder, className }: QuillEditorProps) {
  return (
    <ReactQuill 
      theme="snow"
      value={value} 
      onChange={onChange} 
      modules={modules}
      className={className}
      placeholder={placeholder}
    />
  );
}
