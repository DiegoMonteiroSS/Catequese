import { motion } from 'motion/react';
import { PhotoFrame } from './PhotoFrame';
import { useState, useEffect } from 'react';
import { RotateCw } from 'lucide-react';
import { useImages } from '../utils/ImageContext';

interface SlideshowGiroProps {
  onNext: () => void;
}

export function SlideshowGiro({ onNext }: SlideshowGiroProps) {
  const { allPhotos, isLoaded } = useImages();
  const [currentPhoto, setCurrentPhoto] = useState(0);
  
  // Usar todas as fotos disponíveis (ou mínimo 10)
  const totalPhotos = Math.max(10, allPhotos.length);
  const DISPLAY_TIME = 25000; // 25 segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhoto((prev) => (prev + 1) % totalPhotos);
    }, 1500); // Troca a cada 1.5 segundos (mais rápido)

    // Avança para menu final após 25 segundos
    const nextTimer = setTimeout(() => {
      onNext();
    }, DISPLAY_TIME);

    return () => {
      clearInterval(timer);
      clearTimeout(nextTimer);
    };
  }, [onNext]);

  // Calcula posições do carrossel 3D
  const getPhotoPosition = (index: number) => {
    const diff = (index - currentPhoto + totalPhotos) % totalPhotos;
    
    if (diff === 0) {
      // Foto central (ativa)
      return { x: 0, y: 0, z: 0, rotateY: 0, scale: 1.2, opacity: 1, blur: 0 };
    } else if (diff === 1 || diff === totalPhotos - 1) {
      // Fotos adjacentes
      const side = diff === 1 ? 1 : -1;
      return { x: side * 280, y: 0, z: -200, rotateY: side * -35, scale: 0.8, opacity: 0.7, blur: 0 };
    } else if (diff === 2 || diff === totalPhotos - 2) {
      // Fotos mais distantes
      const side = diff === 2 ? 1 : -1;
      return { x: side * 450, y: 0, z: -350, rotateY: side * -50, scale: 0.6, opacity: 0.4, blur: 0.5 };
    } else {
      // Fotos muito distantes (invisíveis)
      const side = diff < totalPhotos / 2 ? 1 : -1;
      return { x: side * 600, y: 0, z: -500, rotateY: side * -60, scale: 0.4, opacity: 0.1, blur: 1 };
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Brilho central */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255, 249, 230, 0.5), transparent 60%)',
            filter: 'blur(100px)'
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-12 text-center max-w-6xl w-full relative z-10"
      >
        {/* Título */}
        <motion.h2
          className="text-5xl text-[#fff9e6]"
          style={{ textShadow: '0 0 25px rgba(255, 249, 230, 0.5)' }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <RotateCw className="inline mb-2 mr-3" size={48} />
          Carrossel de Momentos
          <RotateCw className="inline mb-2 ml-3" size={48} />
        </motion.h2>

        {/* Área de fotos com efeito carrossel 3D */}
        <div className="relative h-[500px] flex items-center justify-center" 
             style={{ perspective: '1400px' }}>
          
          {/* Todas as fotos do carrossel */}
          {Array.from({ length: totalPhotos }).map((_, index) => {
            const pos = getPhotoPosition(index);
            const isCenter = (index === currentPhoto);
            const photoUrl = allPhotos[index % allPhotos.length] || '';
            
            return (
              <motion.div
                key={index}
                className="absolute"
                animate={{
                  x: pos.x,
                  y: pos.y,
                  z: pos.z,
                  rotateY: pos.rotateY,
                  scale: pos.scale,
                  opacity: pos.opacity
                }}
                transition={{
                  duration: 0.8,
                  ease: 'easeInOut'
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  filter: `blur(${pos.blur}px) drop-shadow(0 ${isCenter ? 30 : 15}px ${isCenter ? 40 : 20}px rgba(0, 0, 0, ${isCenter ? 0.6 : 0.3}))`,
                  zIndex: isCenter ? 20 : 10 - Math.abs((index - currentPhoto + totalPhotos) % totalPhotos)
                }}
              >
                <PhotoFrame 
                  size={isCenter ? 'large' : 'medium'} 
                  glow={isCenter}
                  imageUrl={photoUrl}
                />
                
                {/* Número da foto (apenas na central) */}
                {isCenter && (
                  <motion.div
                    className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-[#1a1a24]/80 backdrop-blur-sm px-6 py-2 rounded-full border border-[#fff9e6]/30"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ boxShadow: '0 0 15px rgba(255, 249, 230, 0.3)' }}
                  >
                    <p className="text-lg text-[#fff9e6]">
                      {index + 1} / {totalPhotos}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            );
          })}

          {/* Reflexo no "chão" */}
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
               style={{
                 background: 'linear-gradient(to top, rgba(17, 17, 24, 0.6), transparent)',
                 transform: 'translateY(50%)'
               }} />
        </div>

        {/* Texto descritivo */}
        <motion.p
          className="text-2xl text-[#e0d4f7]"
          style={{ textShadow: '0 0 15px rgba(224, 212, 247, 0.4)' }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Girando pelas lembranças mais lindas... 🎪
        </motion.p>
      </motion.div>
    </div>
  );
}