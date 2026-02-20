import React, { useState } from 'react';
import { CardItemData, ImageStatus } from '../lib/types';
import { useStore } from '../store/useStore';
import { Check, X, Loader2, Image as ImageIcon, Eye, FileJson } from 'lucide-react';
import { cn } from '../lib/utils';

export function CardItem({ card }: { card: CardItemData }) {
  const { toggleCardSelection, openModal } = useStore();
  const [jsonExpanded, setJsonExpanded] = useState(false);

  const StatusIcon = ({ status }: { status: ImageStatus }) => {
    switch (status) {
      case 'valid': return <div className="absolute top-1 right-1 bg-green-500 rounded-full p-0.5 shadow-sm"><Check className="w-3 h-3 text-white" /></div>;
      case 'broken': return <div className="absolute top-1 right-1 bg-red-500 rounded-full p-0.5 shadow-sm"><X className="w-3 h-3 text-white" /></div>;
      case 'loading': return <div className="absolute top-1 right-1 bg-blue-500 rounded-full p-0.5 shadow-sm"><Loader2 className="w-3 h-3 text-white animate-spin" /></div>;
      default: return <div className="absolute top-1 right-1 bg-neutral-400 rounded-full p-0.5 shadow-sm"><Loader2 className="w-3 h-3 text-white opacity-50" /></div>;
    }
  };

  const validCount = card.images.filter(i => i.status === 'valid').length;
  const totalCount = card.images.length;
  const hasBroken = card.images.some(i => i.status === 'broken');

  let bannerClass = 'bg-neutral-100 text-neutral-600';
  let bannerText = 'No images';

  if (totalCount > 0) {
    if (validCount === totalCount) {
      bannerClass = 'bg-green-100 text-green-700';
      bannerText = 'All Valid';
    } else if (hasBroken && validCount > 0) {
      bannerClass = 'bg-amber-100 text-amber-700';
      bannerText = 'Partial';
    } else if (hasBroken && validCount === 0) {
      bannerClass = 'bg-red-100 text-red-700';
      bannerText = 'All Broken';
    } else {
      bannerClass = 'bg-blue-100 text-blue-700';
      bannerText = 'Validating';
    }
  }

  return (
    <div className={cn(
      "flex flex-col bg-white rounded-xl shadow-sm border transition-all h-[320px] overflow-hidden",
      card.selected ? "border-teal-500 ring-1 ring-teal-500" : "border-neutral-200 hover:border-neutral-300"
    )}>
      {/* Header */}
      <div 
        className="px-4 py-3 border-b border-neutral-100 flex items-center justify-between cursor-pointer hover:bg-neutral-50"
        onClick={() => toggleCardSelection(card.id)}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <input 
            type="checkbox" 
            checked={card.selected} 
            onChange={() => toggleCardSelection(card.id)}
            className="w-4 h-4 text-teal-600 rounded border-neutral-300 focus:ring-teal-500 pointer-events-none"
          />
          <h4 className="font-semibold text-neutral-800 truncate" title={card.title}>
            {card.title}
          </h4>
        </div>
        <div className={cn("text-xs px-2 py-0.5 rounded-full font-medium shrink-0", bannerClass)}>
          {bannerText}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {/* Images */}
        {card.images.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {card.images.slice(0, 3).map((img, idx) => (
              <div key={idx} className="relative aspect-square rounded-lg border border-neutral-200 bg-neutral-50 overflow-hidden">
                <img 
                  src={img.url} 
                  alt="" 
                  className={cn(
                    "w-full h-full object-cover",
                    img.status === 'broken' && 'opacity-30 grayscale'
                  )}
                  loading="lazy"
                />
                <StatusIcon status={img.status} />
              </div>
            ))}
            {card.images.length > 3 && (
              <div className="aspect-square rounded-lg border border-neutral-200 bg-neutral-100 flex items-center justify-center text-neutral-500 font-medium text-sm">
                +{card.images.length - 3}
              </div>
            )}
          </div>
        ) : (
          <div className="h-[80px] rounded-lg border border-neutral-200 border-dashed bg-neutral-50 flex items-center justify-center text-neutral-400 text-sm gap-2">
            <ImageIcon className="w-4 h-4" /> No images
          </div>
        )}

        {/* JSON Preview */}
        <div className="border border-neutral-100 rounded bg-neutral-50 p-2 text-xs font-mono text-neutral-600 relative flex-1 min-h-[80px]">
          <pre className={cn("overflow-hidden max-h-full whitespace-pre-wrap break-all", !jsonExpanded && "line-clamp-4")}>
            {JSON.stringify(card.originalData, null, 2)}
          </pre>
          <button 
             onClick={(e) => { e.stopPropagation(); openModal(card.originalData); }}
             className="absolute bottom-2 right-2 bg-white border border-neutral-200 shadow-sm rounded-md px-2 py-1 flex items-center gap-1 hover:bg-neutral-50 text-neutral-700 transition-colors"
          >
            <FileJson className="w-3 h-3" /> Full
          </button>
        </div>
      </div>
    </div>
  );
}
