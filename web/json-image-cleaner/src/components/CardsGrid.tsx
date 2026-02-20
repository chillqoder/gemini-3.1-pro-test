import React, { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { CardItem } from './CardItem';


export function CardsGrid() {
  const { cards, currentTab } = useStore();

  const filteredCards = useMemo(() => {
    return cards.filter(c => {
      const validCount = c.images.filter(i => i.status === 'valid').length;
      const brokenCount = c.images.filter(i => i.status === 'broken').length;
      const totalCount = c.images.length;
      
      switch (currentTab) {
        case 'All': return true;
        case 'All valid': return totalCount > 0 && validCount === totalCount;
        case 'Any valid': return validCount > 0;
        case 'Some broken': return brokenCount > 0 && validCount > 0;
        case 'All broken': return totalCount > 0 && brokenCount === totalCount;
        case 'No images': return totalCount === 0;
        case 'Selected': return c.selected;
        default: return true;
      }
    });
  }, [cards, currentTab]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-24">
      {filteredCards.map(card => (
        <CardItem key={card.id} card={card} />
      ))}
    </div>
  );
}
