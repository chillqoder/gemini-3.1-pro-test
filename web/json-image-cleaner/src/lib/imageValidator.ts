export async function validateImage(url: string, timeoutMs = 8000): Promise<'valid' | 'broken'> {
  return new Promise((resolve) => {
    const img = new Image();
    let done = false;

    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        resolve('broken');
      }
    }, timeoutMs);

    img.onload = () => {
      if (!done) {
        done = true;
        clearTimeout(timer);
        resolve('valid');
      }
    };

    img.onerror = () => {
      if (!done) {
        done = true;
        clearTimeout(timer);
        resolve('broken');
      }
    };

    img.src = url;
  });
}

const cache = new Map<string, 'valid' | 'broken'>();

export async function validateImageWithCache(url: string, timeoutMs = 8000): Promise<'valid' | 'broken'> {
  if (cache.has(url)) {
    return cache.get(url)!;
  }
  const result = await validateImage(url, timeoutMs);
  cache.set(url, result);
  return result;
}
