import React from 'react';
import { useStore } from '../store/useStore';
import { format } from 'date-fns';

export function MetricsPanel() {
  const { cards, isValidating, progress, setTab } = useStore();

  const total = cards.length;
  const noImages = cards.filter(c => c.images.length === 0).length;
  const anyValid = cards.filter(c => c.images.some(i => i.status === 'valid')).length;
  const allValid = cards.filter(c => c.images.length > 0 && c.images.every(i => i.status === 'valid')).length;
  const anyBroken = cards.filter(c => c.images.some(i => i.status === 'broken')).length;
  const selected = cards.filter(c => c.selected).length;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-neutral-200 mb-6 flex flex-wrap items-center gap-4 text-sm text-neutral-600">
      <div className="flex-1 shrink-0 flex items-center gap-4 flex-wrap">
        <div className="cursor-pointer hover:text-teal-600" onClick={() => setTab('All')}>
          <b>{total}</b> Total Items
        </div>
        <div className="cursor-pointer hover:text-teal-600" onClick={() => setTab('No images')}>
          <b>{noImages}</b> No Images
        </div>
        <div className="cursor-pointer hover:text-teal-600" onClick={() => setTab('Any valid')}>
          <b className="text-teal-600">{anyValid}</b> Any Valid
        </div>
        <div className="cursor-pointer hover:text-teal-600" onClick={() => setTab('All valid')}>
          <b className="text-teal-600">{allValid}</b> All Valid
        </div>
        <div className="cursor-pointer hover:text-red-500" onClick={() => setTab('Some broken')}>
          <b className="text-red-500">{anyBroken}</b> Has Broken
        </div>
        <div className="cursor-pointer hover:text-teal-600" onClick={() => setTab('Selected')}>
          <b>{selected}</b> Selected
        </div>
      </div>
      
      {isValidating && total > 0 && (
        <div className="w-full md:w-auto flex items-center gap-2 text-xs font-medium text-teal-700 bg-teal-50 px-3 py-1.5 rounded-full">
          <svg className="animate-spin h-4 w-4 text-teal-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Validating... {progress.done} / {progress.total}
        </div>
      )}
    </div>
  );
}
