import { create } from 'zustand';
import { CardItemData, TabType } from '../lib/types';
import { validateImageWithCache } from '../lib/imageValidator';

interface StoreState {
  cards: CardItemData[];
  currentTab: TabType;
  fileName: string | null;
  isValidating: boolean;
  progress: { total: number; done: number };
  activeModalJson: any | null;
  
  setCards: (cards: CardItemData[]) => void;
  setFileName: (name: string) => void;
  setTab: (tab: TabType) => void;
  toggleCardSelection: (cardId: string) => void;
  selectAllFilter: (filter: 'all' | 'any_valid' | 'only_valid') => void;
  deselectAll: () => void;
  invertSelection: () => void;
  startValidation: () => Promise<void>;
  openModal: (jsonData: any) => void;
  closeModal: () => void;
  clearState: () => void;
}

export const useStore = create<StoreState>((set, get) => ({
  cards: [],
  currentTab: 'All',
  fileName: null,
  isValidating: false,
  progress: { total: 0, done: 0 },
  activeModalJson: null,

  setCards: (cards) => set({ cards }),
  setFileName: (fileName) => set({ fileName }),
  setTab: (currentTab) => set({ currentTab }),
  toggleCardSelection: (cardId) => 
    set((state) => ({
      cards: state.cards.map(c => c.id === cardId ? { ...c, selected: !c.selected } : c)
    })),
  
  selectAllFilter: (filter) => {
    const { cards, currentTab } = get();
    // Helper to evaluate if a card meets current tab criteria
    const meetsTabCriteria = (c: CardItemData) => {
      const validCount = c.images.filter(i => i.status === 'valid').length;
      const brokenCount = c.images.filter(i => i.status === 'broken').length;
      const totalCount = c.images.length;
      
      if (currentTab === 'All') return true;
      if (currentTab === 'All valid') return totalCount > 0 && validCount === totalCount;
      if (currentTab === 'Any valid') return validCount > 0;
      if (currentTab === 'Some broken') return brokenCount > 0 && validCount > 0;
      if (currentTab === 'All broken') return totalCount > 0 && brokenCount === totalCount;
      if (currentTab === 'No images') return totalCount === 0;
      if (currentTab === 'Selected') return c.selected;
      return true;
    };

    set({
      cards: cards.map(c => {
        let select = c.selected;
        if (!meetsTabCriteria(c)) return c;

        const validCount = c.images.filter(i => i.status === 'valid').length;
        const totalCount = c.images.length;

        if (filter === 'all') select = true;
        if (filter === 'any_valid') select = validCount > 0;
        if (filter === 'only_valid') select = totalCount > 0 && validCount === totalCount;

        return { ...c, selected: select };
      })
    });
  },

  deselectAll: () => set((state) => ({ cards: state.cards.map(c => ({ ...c, selected: false })) })),
  
  invertSelection: () => set((state) => ({ cards: state.cards.map(c => ({ ...c, selected: !c.selected })) })),
  
  openModal: (jsonData) => set({ activeModalJson: jsonData }),
  closeModal: () => set({ activeModalJson: null }),
  clearState: () => set({ cards: [], fileName: null, progress: { total: 0, done: 0 }, isValidating: false }),

  startValidation: async () => {
    set({ isValidating: true });
    
    // Create a flat queue of all unvalidated images
    const queue: Array<{ cardId: string; url: string }> = [];
    get().cards.forEach(card => {
      card.images.forEach(img => {
        if (img.status === 'pending') {
          queue.push({ cardId: card.id, url: img.url });
        }
      });
    });

    set({ progress: { total: queue.length, done: 0 } });
    if (queue.length === 0) {
      set({ isValidating: false });
      return;
    }

    const CONCURRENCY = 8;
    let index = 0;

    const worker = async () => {
      while (true) {
        const currentIdx = index++;
        if (currentIdx >= queue.length) break;

        const { cardId, url } = queue[currentIdx];
        
        // update status to loading
        set((state) => {
          const cards = [...state.cards];
          const cIndex = cards.findIndex(c => c.id === cardId);
          if (cIndex > -1) {
             const newImages = [...cards[cIndex].images];
             const iIndex = newImages.findIndex(i => i.url === url);
             if (iIndex > -1) {
               newImages[iIndex] = { ...newImages[iIndex], status: 'loading' };
             }
             cards[cIndex] = { ...cards[cIndex], images: newImages };
          }
          return { cards };
        });

        const status = await validateImageWithCache(url);
        
        set((state) => {
          const cards = [...state.cards];
          const cIndex = cards.findIndex(c => c.id === cardId);
          if (cIndex > -1) {
             const newImages = [...cards[cIndex].images];
             const iIndex = newImages.findIndex(i => i.url === url);
             if (iIndex > -1) {
               newImages[iIndex] = { ...newImages[iIndex], status };
             }
             cards[cIndex] = { ...cards[cIndex], images: newImages };
          }
          return { cards, progress: { total: state.progress.total, done: state.progress.done + 1 } };
        });
      }
    };

    const workers = [];
    for (let i = 0; i < CONCURRENCY; i++) {
      workers.push(worker());
    }

    await Promise.all(workers);
    set({ isValidating: false });
  }

}));
