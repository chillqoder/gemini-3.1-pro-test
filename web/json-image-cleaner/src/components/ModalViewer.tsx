import React from 'react';
import { useStore } from '../store/useStore';
import { X, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function ModalViewer() {
  const { activeModalJson, closeModal } = useStore();
  const [copied, setCopied] = useState(false);

  if (!activeModalJson) return null;

  const jsonString = JSON.stringify(activeModalJson, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-neutral-100 bg-neutral-50/50">
          <h3 className="font-semibold text-lg text-neutral-800">JSON Data</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-neutral-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors border border-neutral-200 shadow-sm bg-white"
            >
              {copied ? <Check className="w-4 h-4 text-teal-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              onClick={closeModal}
              className="p-1.5 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-auto p-4 bg-neutral-50">
          <pre className="text-sm font-mono text-neutral-700 whitespace-pre-wrap word-break-all">
            {jsonString}
          </pre>
        </div>
      </div>
    </div>
  );
}
