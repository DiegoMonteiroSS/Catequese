import { motion } from 'motion/react';
import { PhotoFrame } from './PhotoFrame';
import { useState, useEffect } from 'react';
import { CloudRain, Leaf } from 'lucide-react';
import { useImages } from '../utils/ImageContext';

interface SlideshowChuvaProps {
  onNext: () => void;
}

interface FallingPhoto {
  id: number;
  startX: number;
  delay: number;
  duration: number;
  size: 'small' | 'medium';
  imageUrl: string;
}

export function SlideshowChuva({ onNext }: SlideshowChuvaProps) {
  const { allPhotos, isLoaded } = useImages();
  const [photos, setPhotos] = useState<FallingPhoto[]>([]);
  const DISPLAY_TIME = 20000; // 20 segundos
  
  // Função para pegar foto aleatória
  const getRandomPhoto = () => {
    if (allPhotos.length === 0) return '';
    return allPhotos[Math.floor(Math.random() * allPhotos.length)];
  };

  useEffect(() => {
    if (!isLoaded || allPhotos.length === 0) return;
    
    const initialPhotos: FallingPhoto[] = Array.from({ length: 12 }).map((_, idx) => ({
      id: idx,
      startX: Math.random() * 85 + 5,
      delay: idx * 0.8,
      duration: 5 + Math.random() * 3,
      size: idx % 3 === 0 ? 'medium' : 'small',
      imageUrl: getRandomPhoto()
    }));
    
    setPhotos(initialPhotos);

    const interval = setInterval(() => {
      setPhotos(prev => {
        const newPhotos = prev.map(photo => ({
          ...photo,
          id: photo.id + 100,
          delay: 0,
          startX: Math.random() * 85 + 5,
          duration: 5 + Math.random() * 3,
          imageUrl: getRandomPhoto()
        }));
        return newPhotos;
      });
    }, 7000);

    // Avança para próximo slideshow após 20 segundos
    const nextTimer = setTimeout(() => {
      onNext();
    }, DISPLAY_TIME);

    return () => {
      clearInterval(interval);
      clearTimeout(nextTimer);
    };
  }, [onNext]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12 overflow-hidden">
      {/* Brilho de fundo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[800px] h-[800px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(224, 212, 247, 0.4), transparent 70%)',
            filter: 'blur(90px)'
          }}
        />
      </div>

      {/* Fotos caindo como chuva */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            className="absolute"
            style={{
              left: `${photo.startX}%`,
              top: '-250px'
            }}
            initial={{ 
              y: 0, 
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: 'calc(100vh + 300px)',
              rotate: [0, 5, -5, 3, -3, 0],
              opacity: [0, 1, 1, 1, 0.8, 0]
            }}
            transition={{
              duration: photo.duration,
              delay: photo.delay,
              ease: 'linear',
              rotate: {
                duration: photo.duration * 0.6,
                repeat: Infinity,
                ease: 'easeInOut'
              },
              opacity: {
                times: [0, 0.1, 0.3, 0.7, 0.9, 1],
                duration: photo.duration
              }
            }}
          >
            <div style={{ 
              filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.5))'
            }}>
              <PhotoFrame size={photo.size} glow imageUrl={photo.imageUrl} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Plantas caindo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map((_, idx) => (
          <motion.div
            key={`plant-${idx}`}
            className="absolute"
            style={{
              left: `${Math.random() * 90 + 5}%`,
              top: '-100px'
            }}
            initial={{ 
              y: 0,
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: 'calc(100vh + 150px)',
              rotate: [0, 180, 360, 540],
              opacity: [0, 0.6, 0.6, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              delay: idx * 1.2,
              repeat: Infinity,
              ease: 'linear',
              opacity: {
                times: [0, 0.2, 0.7, 1]
              }
            }}
          >
            <Leaf 
              size={24 + Math.random() * 16}
              className="text-[#90ee90]"
              style={{ 
                filter: 'drop-shadow(0 2px 8px rgba(144, 238, 144, 0.4))',
                opacity: 0.7
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Conteúdo principal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-12 text-center z-10 max-w-5xl relative"
      >
        {/* Título */}
        <motion.h2
          className="text-5xl text-[#fff9e6]"
          style={{ textShadow: '0 0 25px rgba(255, 249, 230, 0.5)' }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <CloudRain className="inline mb-2 mr-3" size={48} />
          Chuva de Lembranças
          <CloudRain className="inline mb-2 ml-3" size={48} />
        </motion.h2>

        {/* Texto descritivo */}
        <motion.p
          className="text-2xl text-[#e0d4f7] leading-relaxed"
          style={{ textShadow: '0 0 15px rgba(224, 212, 247, 0.4)' }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Cada lembrança cai suavemente como gotas de alegria... ✨
        </motion.p>
      </motion.div>
    </div>
  );
}