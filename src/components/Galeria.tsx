import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Image as ImageIcon } from 'lucide-react';
import { PhotoFrame } from './PhotoFrame';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useImages } from '../utils/ImageContext';

interface GaleriaProps {
  onClose: () => void;
}

interface MediaItem {
  id: number;
  type: 'photo' | 'video';
  url: string;
  thumbnail?: string;
}

export function Galeria({ onClose }: GaleriaProps) {
  const { allPhotos, isLoaded } = useImages();
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  // Converter todas as fotos em MediaItems
  const mediaItems: MediaItem[] = allPhotos.map((photoUrl, idx) => ({
    id: idx,
    type: 'photo' as const,
    url: photoUrl,
    thumbnail: photoUrl
  }));

  // Prevenir scroll da página quando modal estiver aberto
  useEffect(() => {
    if (selectedMedia) {
      // Scroll para o topo do container da galeria
      const galeriaContainer = document.querySelector('.fixed.inset-0.z-50') as HTMLElement;
      if (galeriaContainer) {
        galeriaContainer.scrollTop = 0;
      }
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [selectedMedia]);

  return (
    <div className="fixed inset-0 z-50 bg-[#1e1e2e]/95 backdrop-blur-md overflow-y-auto">
      <div className="min-h-screen px-8 py-12" onClick={(e) => e.stopPropagation()}>
        {/* Cabeçalho */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            <motion.h2
              className="text-4xl text-[#fff9e6]"
              style={{ textShadow: '0 0 20px rgba(255, 249, 230, 0.4)' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <ImageIcon className="inline mr-3 mb-2" size={36} />
              Galeria de Memórias
            </motion.h2>

            <motion.button
              onClick={onClose}
              className="p-3 bg-[#2a2a35] rounded-full border-2 border-[#fff9e6]/30 text-[#fff9e6] hover:bg-[#fff9e6] hover:text-[#2a2a35] transition-all"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              style={{ boxShadow: '0 0 15px rgba(255, 249, 230, 0.3)' }}
            >
              <X size={28} />
            </motion.button>
          </div>

          <motion.p
            className="text-lg text-[#e0d4f7] mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Clique nas fotos e vídeos para expandir
          </motion.p>
        </div>

        {/* Grid de fotos e vídeos */}
        <motion.div
          className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {mediaItems.map((item, idx) => (
            <motion.div
              key={item.id}
              className="cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * (idx % 12) }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setSelectedMedia(item);
                // Forçar scroll para o topo da galeria
                const galeriaContainer = document.querySelector('.fixed.inset-0.z-50');
                if (galeriaContainer) {
                  galeriaContainer.scrollTop = 0;
                }
              }}
            >
              <div className="relative">
                <PhotoFrame size="small" glow={false} imageUrl={item.url} />
                
                {/* Indicador de vídeo */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-[#1a1a24]/80 backdrop-blur-sm rounded-full p-3 border-2 border-[#fff9e6]">
                      <Play size={24} className="text-[#fff9e6] fill-[#fff9e6]" />
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Espaçamento inferior */}
        <div className="h-20" />
      </div>

      {/* Modal de visualização expandida */}
      <AnimatePresence>
        {selectedMedia && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMedia(null)}
              style={{ backdropFilter: 'blur(8px)' }}
            />

            {/* Botão fechar - sempre visível no canto superior direito */}
            <motion.button
              onClick={() => setSelectedMedia(null)}
              className="fixed top-6 right-6 p-4 bg-[#fff9e6] rounded-full text-[#2a2a35] hover:bg-[#ffe6b3] transition-all z-[100] sm:hidden"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{ boxShadow: '0 0 30px rgba(255, 249, 230, 0.8)' }}
            >
              <X size={32} strokeWidth={3} />
            </motion.button>

            <motion.div
              className="fixed inset-0 z-[70] flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ pointerEvents: 'none' }}
            >
              <motion.div
                className="relative w-full h-full flex flex-col items-center justify-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: 'spring', duration: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                style={{ pointerEvents: 'auto' }}
              >

              {/* Conteúdo expandido */}
              <div className="bg-[#fff9e6] p-4 sm:p-6 rounded-3xl max-w-[95vw] max-h-[95vh] flex flex-col"
                   style={{ boxShadow: '0 0 50px rgba(255, 249, 230, 0.5)' }}>
                
                {selectedMedia.type === 'video' ? (
                  // Vídeo
                  <div className="relative w-full bg-[#1a1a24] rounded-2xl overflow-hidden flex items-center justify-center"
                       style={{ minHeight: '400px' }}>
                    <div className="text-center p-8">
                      <Play size={80} className="text-[#fff9e6]/40 mx-auto mb-4" />
                      <p className="text-[#fff9e6]/60 text-lg">Vídeo {selectedMedia.id + 1}</p>
                      <p className="text-[#fff9e6]/40 text-sm mt-2">
                        (Placeholder - adicione o URL do vídeo)
                      </p>
                    </div>
                  </div>
                ) : (
                  // Foto - adaptativa à proporção da imagem
                  <div className="relative bg-[#1a1a24] rounded-2xl overflow-hidden flex items-center justify-center"
                       style={{ maxHeight: 'calc(95vh - 180px)', maxWidth: '95vw' }}>
                    <img
                      src={selectedMedia.url}
                      alt={`Foto ${selectedMedia.id + 1}`}
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                      style={{ 
                        maxHeight: 'calc(95vh - 180px)',
                        imageRendering: 'high-quality'
                      }}
                    />
                  </div>
                )}

                {/* Legendas ou descrição */}
                <div className="mt-4 text-center flex-shrink-0">
                  <p className="text-[#2a2a35] text-lg font-medium italic" style={{ fontFamily: 'cursive' }}>
                    {selectedMedia.type === 'video' ? 'Momento especial em vídeo' : 'Memória linda da catequese'}
                  </p>
                </div>
              </div>

              {/* Navegação (próximo/anterior) */}
              <div 
                className="flex justify-center items-center gap-4 mt-6 flex-shrink-0 relative z-10" 
                onClick={(e) => e.stopPropagation()}
                style={{ pointerEvents: 'auto' }}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    const currentIndex = mediaItems.findIndex(m => m.id === selectedMedia.id);
                    const prevIndex = currentIndex > 0 ? currentIndex - 1 : mediaItems.length - 1;
                    setSelectedMedia(mediaItems[prevIndex]);
                  }}
                  className="px-6 py-3 bg-[#fff9e6] text-[#2a2a35] rounded-xl hover:bg-[#ffe6b3] transition-all font-semibold cursor-pointer relative z-20"
                  style={{ boxShadow: '0 0 15px rgba(255, 249, 230, 0.4)', pointerEvents: 'auto' }}
                >
                  ← Anterior
                </button>

                {/* Botão fechar no centro */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setSelectedMedia(null);
                  }}
                  className="p-3 bg-[#ff6b6b] rounded-full text-white hover:bg-[#ff5252] transition-all cursor-pointer relative z-20"
                  style={{ boxShadow: '0 0 20px rgba(255, 107, 107, 0.5)', pointerEvents: 'auto' }}
                >
                  <X size={28} strokeWidth={3} />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    const currentIndex = mediaItems.findIndex(m => m.id === selectedMedia.id);
                    const nextIndex = currentIndex < mediaItems.length - 1 ? currentIndex + 1 : 0;
                    setSelectedMedia(mediaItems[nextIndex]);
                  }}
                  className="px-6 py-3 bg-[#fff9e6] text-[#2a2a35] rounded-xl hover:bg-[#ffe6b3] transition-all font-semibold cursor-pointer relative z-20"
                  style={{ boxShadow: '0 0 15px rgba(255, 249, 230, 0.4)', pointerEvents: 'auto' }}
                >
                  Próxima →
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
        )}
      </AnimatePresence>
    </div>
  );
}
