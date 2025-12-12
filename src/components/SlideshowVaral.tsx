import { motion } from 'motion/react';
import { PhotoFrame } from './PhotoFrame';
import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { useImages } from '../utils/ImageContext';

interface SlideshowVaralProps {
  onNext: () => void;
}

export function SlideshowVaral({ onNext }: SlideshowVaralProps) {
  const { allPhotos, isLoaded } = useImages();
  const [currentSet, setCurrentSet] = useState(0);
  
  // Dividir as fotos em grupos de 6 para exibir no varal
  const photosPerSet = 6;
  const totalSets = Math.max(1, Math.ceil(allPhotos.length / photosPerSet));
  const DISPLAY_TIME = 20000; // 20 segundos mostrando as fotos
  
  // Pegar o conjunto atual de fotos
  const getCurrentPhotos = () => {
    const start = currentSet * photosPerSet;
    const end = start + photosPerSet;
    return allPhotos.slice(start, end);
  };

  useEffect(() => {
    // Troca de conjunto de fotos
    const photoTimer = setInterval(() => {
      setCurrentSet((prev) => (prev + 1) % totalSets);
    }, 5000);

    // Avança para próximo slideshow após 20 segundos
    const nextTimer = setTimeout(() => {
      onNext();
    }, DISPLAY_TIME);

    return () => {
      clearInterval(photoTimer);
      clearTimeout(nextTimer);
    };
  }, [onNext]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Brilho suave */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[900px] h-[400px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(ellipse, rgba(212, 228, 247, 0.4), transparent 70%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-16 w-full max-w-7xl relative z-10"
      >
        {/* Título */}
        <motion.h2
          className="text-5xl text-center text-[#fff9e6]"
          style={{ textShadow: '0 0 20px rgba(255, 249, 230, 0.4)' }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <ImageIcon className="inline mb-2 mr-3" size={48} />
          Varal de Memórias
          <ImageIcon className="inline mb-2 ml-3" size={48} />
        </motion.h2>

        {/* Linha do varal */}
        <div className="relative py-12">
          {/* Corda do varal */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#fff9e6]/40 to-transparent" 
               style={{ boxShadow: '0 2px 6px rgba(255, 249, 230, 0.2)' }} />
          
          {/* Pregadores (clipes) */}
          <div className="absolute top-0 left-0 right-0 flex justify-around px-12">
            {Array.from({ length: 7 }).map((_, idx) => (
              <div
                key={idx}
                className="relative"
              >
                {/* Pregador */}
                <motion.div
                  className="w-4 h-8 bg-gradient-to-b from-[#ffe6b3] to-[#ffd480] rounded-sm"
                  style={{ 
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.4)',
                    transform: 'translateY(-4px)'
                  }}
                  animate={{
                    rotate: [-2, 2, -2]
                  }}
                  transition={{
                    duration: 2 + idx * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  {/* Mola do pregador */}
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-1 bg-[#2a2a35] transform -translate-x-1/2 -translate-y-1/2" />
                </motion.div>
              </div>
            ))}
          </div>

          {/* Fotos penduradas */}
          <div className="flex justify-center gap-6 pt-10 px-8">
            {getCurrentPhotos().map((photoUrl, idx) => (
              <motion.div
                key={`${currentSet}-${idx}`}
                initial={{ opacity: 0, y: -80, rotate: 0 }}
                animate={{ 
                  opacity: 1, 
                  y: 0,
                  rotate: [
                    idx % 3 === 0 ? -3 : idx % 3 === 1 ? 3 : 0,
                    idx % 3 === 0 ? 3 : idx % 3 === 1 ? -3 : 2,
                    idx % 3 === 0 ? -3 : idx % 3 === 1 ? 3 : 0
                  ]
                }}
                transition={{
                  opacity: { duration: 0.8 },
                  y: { duration: 0.8, type: 'spring', bounce: 0.4 },
                  rotate: {
                    duration: 3 + idx * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }
                }}
                style={{
                  transformOrigin: 'top center',
                  filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.3))'
                }}
              >
                <PhotoFrame size="small" glow imageUrl={photoUrl} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Texto descritivo */}
        <motion.p
          className="text-center text-2xl text-[#e0d4f7]"
          style={{ textShadow: '0 0 10px rgba(224, 212, 247, 0.3)' }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Memórias balançando ao vento... ✨
        </motion.p>
      </motion.div>
    </div>
  );
}