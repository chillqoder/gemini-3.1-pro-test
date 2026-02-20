import { CardItemData, ImageCandidate } from './types';

export function findAllStrings(obj: any, path = ''): Array<{ value: string; path: string }> {
  let strings: Array<{ value: string; path: string }> = [];

  if (typeof obj === 'string') {
    strings.push({ value: obj, path });
  } else if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      strings = strings.concat(findAllStrings(item, `${path}[${index}]`));
    });
  } else if (obj !== null && typeof obj === 'object') {
    Object.keys(obj).forEach((key) => {
      const newPath = path ? `${path}.${key}` : key;
      strings = strings.concat(findAllStrings(obj[key], newPath));
    });
  }

  return strings;
}

export function isLikelyImageUrl(url: string) {
  if (typeof url !== 'string') return false;
  const hasHttp = /^https?:\/\//i.test(url);
  const hasImageExt = /\.(jpe?g|png|gif|webp|avif|bmp)(\?.*)?$/i.test(url);
  return hasHttp && (hasImageExt || url.length < 200);
}

function extractTitle(obj: any, index: number): string {
  if (!obj || typeof obj !== 'object') return `#${index}`;
  
  if (obj.title && typeof obj.title === 'string') return obj.title;
  if (obj.name && typeof obj.name === 'string') return obj.name;
  if (obj.id) return String(obj.id);
  
  return `#${index}`;
}

export function parseUploadedJson(jsonRoot: any): CardItemData[] {
  let arrayToProcess: any[] = [];

  if (Array.isArray(jsonRoot)) {
    arrayToProcess = jsonRoot;
  } else if (typeof jsonRoot === 'object' && jsonRoot !== null) {
    // try to find first array node
    const keys = Object.keys(jsonRoot);
    let foundArray = false;
    for (const key of keys) {
      if (Array.isArray(jsonRoot[key])) {
        arrayToProcess = jsonRoot[key];
        foundArray = true;
        break;
      }
    }
    if (!foundArray) {
       // if fail to find array inside, treat the object itself as a single item if possible, or throw error
       arrayToProcess = [jsonRoot];
    }
  } else {
    throw new Error('Invalid JSON structure: Root must be an array or an object containing an array.');
  }

  return arrayToProcess.map((item, index) => {
    const allStrings = findAllStrings(item);
    const imageUrls = Array.from(new Set(allStrings.filter(s => isLikelyImageUrl(s.value)).map(s => s.value)));
    
    const images: ImageCandidate[] = imageUrls.map(url => ({
      url,
      status: 'pending'
    }));

    return {
      id: crypto.randomUUID(),
      title: extractTitle(item, index),
      originalData: item,
      images,
      selected: false,
    };
  });
}
