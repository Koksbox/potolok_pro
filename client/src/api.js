import { ceilingSeed } from './data/ceilings.js';
import { assetUrl } from './paths.js';

function withAssetUrls(items) {
  return items.map((item) => ({
    ...item,
    image: assetUrl(item.image),
  }));
}

export async function fetchCeilings() {
  if (import.meta.env.VITE_STATIC === 'true') {
    return withAssetUrls(ceilingSeed);
  }

  const response = await fetch('/api/ceilings');
  if (!response.ok) {
    throw new Error('Не удалось загрузить виды потолков');
  }
  return withAssetUrls(await response.json());
}
