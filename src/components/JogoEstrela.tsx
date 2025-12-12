import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './Button';
import { Star, Lightbulb, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useImages } from '../utils/ImageContext';

interface JogoEstrelaProps {
  onNext: () => void;
}

export function JogoEstrela({ onNext }: JogoEstrelaProps) {
  const { getRandomPhotos, isLoaded } = useImages();
  
  // Selecionar 5 fotos aleatórias (sem repetição) no início do jogo
  const gamePhotos = useMemo(() => getRandomPhotos(5), []);
  
  const [round, setRound] = useState(1);
  
  // Gera posição aleatória para a estrela (evitando as bordas extremas)
  const generateRandomPosition = () => ({
    x: Math.random() * 70 + 15, // 15% a 85% da largura
    y: Math.random() * 60 + 20  // 20% a 80% da altura
  });
  
  const [starPosition, setStarPosition] = useState(generateRandomPosition());
  const [showStar, setShowStar] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [found, setFound] = useState(false);

  const getHintText = () => {
    const { x, y } = starPosition;
    
    let horizontal = '';
    let vertical = '';
    
    // Divisão em 3 zonas horizontais
    if (x < 33) horizontal = 'esquerda';
    else if (x > 66) horizontal = 'direita';
    else horizontal = 'centro';
    
    // Divisão em 3 zonas verticais
    if (y < 33) vertical = 'parte superior';
    else if (y > 66) vertical = 'parte inferior';
    else vertical = 'meio';
    
    // Criar dica mais específica baseada na combinação
    if (horizontal === 'centro' && vertical === 'meio') {
      return 'A estrela está bem no centro da foto! 🌟';
    } else if (horizontal === 'centro') {
      return `A estrela está no ${vertical} ao centro! 🌟`;
    } else if (vertical === 'meio') {
      return `A estrela está no meio à ${horizontal}! 🌟`;
    } else {
      return `A estrela está na ${vertical} à ${horizontal}! 🌟`;
    }
  };

  const handleStarClick = () => {
    if (found) return;
    
    setFound(true);
    setShowStar(true);
    
    setTimeout(() => {
      if (round < 5) {
        setRound(round + 1);
        
        // Gera nova posição aleatória para a próxima rodada
        setStarPosition(generateRandomPosition());
        
        setShowStar(false);
        setShowHint(false);
        setFound(false);
      } else {
        setTimeout(() => onNext(), 1500);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Brilho central */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[800px] h-[800px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(255, 249, 230, 0.4), transparent 70%)',
            filter: 'blur(80px)'
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-6 max-w-6xl w-full relative z-10"
      >
        {/* Cabeçalho */}
        <div className="text-center space-y-4">
          <motion.h2
            className="text-5xl text-[#fff9e6]"
            style={{ textShadow: '0 0 20px rgba(255, 249, 230, 0.4)' }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Encontre a Estrela Escondida! <Star className="inline mb-2" size={48} />
          </motion.h2>
          
          <div className="flex items-center justify-center gap-6">
            <p className="text-2xl text-[#e0d4f7]">
              Rodada {round} de 5
            </p>
            
            <Button onClick={() => setShowHint(!showHint)} variant="secondary">
              <Lightbulb size={20} className="inline mr-2" />
              Dica
            </Button>
          </div>

          <AnimatePresence>
            {showHint && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-lg text-[#ffe6b3] bg-[#2a2a35]/80 backdrop-blur-sm rounded-2xl p-4 border border-[#ffe6b3]/30 inline-block"
                style={{ textShadow: '0 0 10px rgba(255, 230, 179, 0.4)' }}
              >
                💡 {getHintText()}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Foto grande com estrela escondida */}
        <motion.div
          className="relative mx-auto rounded-3xl overflow-hidden border-4 border-[#fff9e6]/40 shadow-[0_0_30px_rgba(255,249,230,0.3)]"
          style={{
            width: '900px',
            height: '600px',
            background: 'linear-gradient(135deg, #1a1a24 0%, #2a2a35 100%)'
          }}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Foto de fundo */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#1a1a24]">
            {isLoaded && gamePhotos.length > 0 ? (
              <img 
                src={gamePhotos[round - 1]} 
                alt={`Foto da catequese ${round}`}
                className="max-w-full max-h-full w-auto h-auto object-contain"
                style={{ imageRendering: 'high-quality' }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-[#fff9e6]/20 text-3xl">Carregando foto {round}...</span>
              </div>
            )}
          </div>

          {/* Overlay para garantir que estrela fique na frente */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {/* Estrela escondida (clicável) */}
            <motion.button
              className="absolute cursor-pointer pointer-events-auto"
              style={{
                left: `${starPosition.x}%`,
                top: `${starPosition.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 100
              }}
              onClick={handleStarClick}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              disabled={found}
            >
              {/* Estrela com tamanho maior, mais visível e com animação pulsante */}
              <motion.div
                animate={{ 
                  opacity: [0.7, 1, 0.7],
                  scale: [1, 1.15, 1]
                }}
                transition={{ 
                  duration: 1.2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Star 
                  size={50} 
                  className="text-[#ffe6b3] fill-[#ffe6b3] hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ 
                    filter: 'drop-shadow(0 0 16px rgba(255, 230, 179, 1))',
                    pointerEvents: 'auto'
                  }}
                />
              </motion.div>
            </motion.button>
          </div>

          {/* Efeito de estrela encontrada */}
          <AnimatePresence>
            {showStar && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1.5, rotate: 0 }}
                  transition={{ type: 'spring', duration: 0.8 }}
                >
                  <Star 
                    size={150} 
                    className="text-[#ffe6b3] fill-[#ffe6b3]"
                    style={{ 
                      filter: 'drop-shadow(0 0 40px rgba(255, 230, 179, 1))',
                    }}
                  />
                </motion.div>
                
                {/* Sparkles ao redor */}
                {Array.from({ length: 8 }).map((_, idx) => (
                  <motion.div
                    key={idx}
                    className="absolute"
                    style={{
                      left: '50%',
                      top: '50%'
                    }}
                    initial={{ 
                      x: 0, 
                      y: 0, 
                      opacity: 0,
                      scale: 0 
                    }}
                    animate={{ 
                      x: Math.cos((idx * Math.PI * 2) / 8) * 150,
                      y: Math.sin((idx * Math.PI * 2) / 8) * 150,
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0]
                    }}
                    transition={{ 
                      duration: 1,
                      ease: 'easeOut'
                    }}
                  >
                    <Sparkles 
                      size={30} 
                      className="text-[#fff9e6]"
                      style={{ filter: 'drop-shadow(0 0 10px rgba(255, 249, 230, 0.8))' }}
                    />
                  </motion.div>
                ))}

                {/* Texto de sucesso */}
                <motion.div
                  className="absolute top-20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-4xl text-[#fff9e6] px-8 py-4 bg-[#1a1a24]/80 backdrop-blur-md rounded-3xl border-2 border-[#ffe6b3]"
                     style={{ textShadow: '0 0 20px rgba(255, 249, 230, 0.8)' }}>
                    <Sparkles className="inline mr-2 mb-2" size={36} />
                    Encontrou!
                    <Sparkles className="inline ml-2 mb-2" size={36} />
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Instruções */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-lg text-[#d4e4f7]/80">
            Clique na estrela escondida na foto! Use a dica se precisar de ajuda
            <Sparkles className="inline ml-2 mb-1" size={18} />
          </p>
        </motion.div>

        {/* Indicador de progresso */}
        <div className="flex justify-center gap-3 pt-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index < round 
                  ? 'bg-[#ffe6b3] shadow-[0_0_10px_rgba(255,230,179,0.6)]' 
                  : 'bg-[#2a2a35] border border-[#fff9e6]/20'
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}