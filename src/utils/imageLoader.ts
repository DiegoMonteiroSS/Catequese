/**
 * Image Loader System
 * 
 * Automatically loads all images from /fotos directory and provides them
 * to the entire application via:
 * - React Context
 * - Global window object
 * - Custom events
 * 
 * Usage in main.tsx:
 *   import { loadAllImages } from './utils/imageLoader';
 *   const images = import.meta.glob('./fotos/*.{jpg,jpeg,png,gif,webp}', { eager: true, as: 'url' });
 *   await loadAllImages(images);
 */

export interface ImageLoaderResult {
  allPhotos: string[];
  total: number;
}

/**
 * Load all images from glob result
 * Supports:
 * - Eager imports with { eager: true, as: 'url' }
 * - Lazy imports (functions)
 * - Direct URL arrays
 */
export async function loadAllImages(globLike: any): Promise<ImageLoaderResult> {
  const urls: string[] = [];

  if (!globLike) {
    console.warn('loadAllImages: no glob provided');
    return { allPhotos: [], total: 0 };
  }

  // Handle array of URLs directly
  if (Array.isArray(globLike)) {
    urls.push(...globLike.filter(url => typeof url === 'string'));
  } 
  // Handle import.meta.glob result (object with paths as keys)
  else if (typeof globLike === 'object') {
    const entries = Object.entries(globLike);
    
    for (const [path, value] of entries) {
      try {
        // Eager import with { as: 'url' } returns string directly
        if (typeof value === 'string') {
          urls.push(value);
        }
        // Eager import without { as: 'url' } returns module with default
        else if (typeof value === 'object' && value !== null) {
          const mod = value as any;
          if (typeof mod.default === 'string') {
            urls.push(mod.default);
          } else if (typeof mod.url === 'string') {
            urls.push(mod.url);
          }
        }
        // Lazy import (function that returns Promise<module>)
        else if (typeof value === 'function') {
          const mod = await value();
          if (typeof mod.default === 'string') {
            urls.push(mod.default);
          } else if (typeof mod.url === 'string') {
            urls.push(mod.url);
          }
        }
      } catch (err) {
        console.debug('loadAllImages: failed to load', path, err);
      }
    }
  }

  // Remove duplicates and empty strings
  const allPhotos = Array.from(new Set(urls.filter(Boolean)));

  // Embaralhar as fotos para que não sigam sempre a mesma ordem
  const shuffledPhotos = shuffleArray(allPhotos);

  // Store globally for non-React code
  if (typeof window !== 'undefined') {
    (window as any).allPhotos = shuffledPhotos;
  }

  // Dispatch events for components that listen
  if (typeof document !== 'undefined') {
    const detail = { allPhotos: shuffledPhotos };
    document.dispatchEvent(new CustomEvent('images:loaded', { detail }));
    document.dispatchEvent(new CustomEvent('images:loaded:jogo', { detail }));
    document.dispatchEvent(new CustomEvent('images:loaded:slideshow', { detail }));
    document.dispatchEvent(new CustomEvent('images:loaded:galeria', { detail }));
  }

  console.info(`✅ Loaded ${shuffledPhotos.length} images from /fotos (embaralhadas)`);

  return {
    allPhotos: shuffledPhotos,
    total: shuffledPhotos.length
  };
}

/**
 * Shuffle array (Fisher-Yates)
 */
function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get all photos from window global (fallback)
 */
export function getAllPhotos(): string[] {
  if (typeof window !== 'undefined') {
    return (window as any).allPhotos || [];
  }
  return [];
}
