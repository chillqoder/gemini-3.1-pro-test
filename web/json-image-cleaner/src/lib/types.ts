export type ImageStatus = 'pending' | 'loading' | 'valid' | 'broken' | 'timeout';

export interface ImageCandidate {
  url: string;
  status: ImageStatus;
}

export interface CardItemData {
  id: string;
  title: string;
  originalData: any;
  images: ImageCandidate[];
  selected: boolean;
}

export type TabType = 
  | 'All' 
  | 'All valid' 
  | 'Any valid' 
  | 'Some broken' 
  | 'All broken' 
  | 'No images' 
  | 'Selected';
