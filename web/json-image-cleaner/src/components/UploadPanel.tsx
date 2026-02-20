import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud } from 'lucide-react';
import { useStore } from '../store/useStore';
import { parseUploadedJson } from '../lib/jsonProcessing';

export function UploadPanel() {
  const { setCards, setFileName, startValidation } = useStore();

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    // На macOS при drag-and-drop MIME-тип может быть пустым или text/plain,
    // поэтому проверяем расширение вручную в rejectedFiles
    const allFiles = [
      ...acceptedFiles,
      ...rejectedFiles.map((r) => r.file),
    ].filter((f) => f.name.toLowerCase().endsWith('.json'));

    if (allFiles.length === 0) {
      alert('Пожалуйста, перетащите файл с расширением .json');
      return;
    }
    const file = allFiles[0];
    
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const json = JSON.parse(reader.result as string);
        const cards = parseUploadedJson(json);
        setFileName(file.name);
        setCards(cards);
        
        // Start validation automatically after successful load
        startValidation();
      } catch (err: any) {
        alert(`Failed to parse JSON: ${err.message}`);
      }
    };
    reader.onerror = () => {
      alert('Failed to read file');
    };
    reader.readAsText(file);
  }, [setCards, setFileName, startValidation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/json': ['.json'],
      'text/plain': ['.json'],
      'text/json': ['.json'],
    },
    multiple: false
  });

  return (
    <div 
      {...getRootProps()} 
      className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-teal-500 bg-teal-50' : 'border-neutral-300 hover:border-teal-400 bg-white'
      }`}
    >
      <input {...getInputProps()} />
      <UploadCloud className="w-16 h-16 mx-auto text-neutral-400 mb-4" />
      <h3 className="text-xl font-medium text-neutral-800 mb-2">
        {isDragActive ? 'Drop your JSON file here' : 'Drag & Drop your JSON file'}
      </h3>
      <p className="text-neutral-500">
        or click to browse from your computer
      </p>
    </div>
  );
}
