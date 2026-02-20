"use client";

import { useStore } from '../store/useStore';
import { UploadPanel } from '../components/UploadPanel';
import { TabsBar } from '../components/TabsBar';
import { MetricsPanel } from '../components/MetricsPanel';
import { CardsGrid } from '../components/CardsGrid';
import { ActionBar } from '../components/ActionBar';
import { ModalViewer } from '../components/ModalViewer';
import { Trash2 } from 'lucide-react';

export default function Home() {
  const { cards, fileName, clearState } = useStore();

  return (
    <main className="min-h-screen bg-neutral-50 pb-20 selection:bg-teal-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 drop-shadow-sm">
              JSON Image Cleaner
            </h1>
            <p className="text-neutral-500 mt-1 font-medium">
              Validate, filter, and extract items with working images. Client-side only.
            </p>
          </div>
          
          {fileName && (
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-neutral-200">
              <span className="font-mono text-sm text-teal-700 font-semibold truncate max-w-[200px]">
                {fileName}
              </span>
              <div className="w-px h-4 bg-neutral-200"></div>
              <button
                onClick={clearState}
                className="text-neutral-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-neutral-50"
                title="Clear and start over"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </header>

        {cards.length === 0 ? (
          <div className="max-w-2xl mx-auto mt-20">
            <UploadPanel />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <MetricsPanel />
            <TabsBar />
            <CardsGrid />
            <ActionBar />
          </div>
        )}
        
      </div>
      
      <ModalViewer />
      
    </main>
  );
}
