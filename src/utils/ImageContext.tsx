/**
 * React Context for sharing images across all components
 */
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { getAllPhotos } from './imageLoader';

interface ImageContextValue {
  allPhotos: string[];
  isLoaded: boolean;
  getRandomPhotos: (count: number) => string[];
}

const ImageContext = createContext<ImageContextValue>({
  allPhotos: [],
  isLoaded: false,
  getRandomPhotos: () => []
});

export function useImages() {
  return useContext(ImageContext);
}

interface ImageProviderProps {
  children: ReactNode;
}

export function ImageProvider({ children }: ImageProviderProps) {
  const [allPhotos, setAllPhotos] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Listen for images loaded event
    const handleImagesLoaded = (event: Event) => {
      const customEvent = event as CustomEvent;
      const photos = customEvent.detail?.allPhotos || [];
      setAllPhotos(photos);
      setIsLoaded(true);
    };

    document.addEventListener('images:loaded', handleImagesLoaded);

    // Check if already loaded
    const existingPhotos = getAllPhotos();
    if (existingPhotos.length > 0) {
      setAllPhotos(existingPhotos);
      setIsLoaded(true);
    }

    return () => {
      document.removeEventListener('images:loaded', handleImagesLoaded);
    };
  }, []);

  const getRandomPhotos = (count: number): string[] => {
    const shuffled = [...allPhotos].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, allPhotos.length));
  };

  return (
    <ImageContext.Provider value={{ allPhotos, isLoaded, getRandomPhotos }}>
      {children}
    </ImageContext.Provider>
  );
}
