import React from 'react';
import { useStore } from '../store/useStore';
import { Download, RefreshCw, CheckSquare, Square, CheckSquare2 } from 'lucide-react';
import { format } from 'date-fns';

export function ActionBar() {
  const { 
    cards, 
    selectAllFilter, 
    deselectAll, 
    invertSelection,
    startValidation,
    isValidating
  } = useStore();

  const handleDownload = () => {
    const selectedCards = cards.filter(c => c.selected);
    if (selectedCards.length === 0) {
      alert('No items selected for download');
      return;
    }

    const payload = selectedCards.map(c => c.originalData);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `json-image-cleaner-${format(new Date(), 'yyyyMMdd-HHmmss')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedCount = cards.filter(c => c.selected).length;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] p-4 flex flex-col md:flex-row gap-4 items-center justify-between z-10">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => selectAllFilter('all')}
          className="px-3 py-1.5 text-sm font-medium border border-neutral-200 bg-white hover:bg-neutral-50 rounded shadow-sm text-neutral-700 flex items-center gap-2"
        >
          <CheckSquare className="w-4 h-4" /> All
        </button>
        <button
          onClick={() => selectAllFilter('any_valid')}
          className="px-3 py-1.5 text-sm font-medium border border-neutral-200 bg-white hover:bg-neutral-50 rounded shadow-sm text-neutral-700 flex items-center gap-2"
        >
          Any valid
        </button>
        <button
          onClick={() => selectAllFilter('only_valid')}
          className="px-3 py-1.5 text-sm font-medium border border-neutral-200 bg-white hover:bg-neutral-50 rounded shadow-sm text-neutral-700 flex items-center gap-2"
        >
          Only valid
        </button>
        <button
          onClick={() => deselectAll()}
          className="px-3 py-1.5 text-sm font-medium border border-neutral-200 bg-white hover:bg-neutral-50 rounded shadow-sm text-neutral-700 flex items-center gap-2"
        >
          <Square className="w-4 h-4" /> None
        </button>
        <button
          onClick={() => invertSelection()}
          className="px-3 py-1.5 text-sm font-medium border border-neutral-200 bg-white hover:bg-neutral-50 rounded shadow-sm text-neutral-700"
        >
          Invert
        </button>
        <button
          onClick={() => startValidation()}
          disabled={isValidating}
          className="px-3 py-1.5 text-sm font-medium border border-teal-200 bg-teal-50 hover:bg-teal-100 disabled:opacity-50 text-teal-700 rounded shadow-sm flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isValidating ? 'animate-spin' : ''}`} /> Rescan
        </button>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-neutral-600">
          {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
        </span>
        <button
          onClick={handleDownload}
          disabled={selectedCount === 0}
          className="px-5 py-2 text-sm font-medium bg-teal-600 hover:bg-teal-700 text-white rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
        >
          <Download className="w-4 h-4" /> Download JSON
        </button>
      </div>
    </div>
  );
}
