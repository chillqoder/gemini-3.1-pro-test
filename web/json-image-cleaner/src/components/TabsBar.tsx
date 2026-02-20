import React from 'react';
import { useStore } from '../store/useStore';
import { TabType } from '../lib/types';
import { cn } from '../lib/utils';

const tabs: TabType[] = [
  'All',
  'All valid',
  'Any valid',
  'Some broken',
  'All broken',
  'No images',
  'Selected'
];

export function TabsBar() {
  const { currentTab, setTab, cards } = useStore();

  const getCount = (tab: TabType) => {
    return cards.filter(c => {
      const validCount = c.images.filter(i => i.status === 'valid').length;
      const brokenCount = c.images.filter(i => i.status === 'broken').length;
      const totalCount = c.images.length;
      
      switch (tab) {
        case 'All': return true;
        case 'All valid': return totalCount > 0 && validCount === totalCount;
        case 'Any valid': return validCount > 0;
        case 'Some broken': return brokenCount > 0 && validCount > 0;
        case 'All broken': return totalCount > 0 && brokenCount === totalCount;
        case 'No images': return totalCount === 0;
        case 'Selected': return c.selected;
        default: return true;
      }
    }).length;
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tabs.map((tab) => {
        const count = getCount(tab);
        const isActive = currentTab === tab;
        return (
          <button
            key={tab}
            onClick={() => setTab(tab)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-sm",
              isActive 
                ? "bg-teal-600 text-white border-transparent" 
                : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-50"
            )}
          >
            {tab}
            <span className={cn(
              "ml-2 px-2 py-0.5 rounded-full text-xs",
              isActive ? "bg-teal-700 text-white" : "bg-neutral-100 text-neutral-500"
            )}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
