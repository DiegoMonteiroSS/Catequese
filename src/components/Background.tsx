import { motion } from 'motion/react';
import { Heart, Star, Cloud } from 'lucide-react';

const phrases = [
  "Deus é amor.",
  "Jesus te ama.",
  "Alegrai-vos sempre.",
  "O Senhor é luz.",
  "Confia no Senhor.",
  "Deus cuida de ti.",
  "O amor tudo suporta.",
  "A paz de Cristo.",
  "Seja forte e corajoso.",
  "Eu estarei convosco.",
  "Brilhai como estrelas.",
  "Lâmpada para meus pés."
];

const icons = [
  { component: Star, size: 16 },
  { component: Heart, size: 14 },
  { component: Cloud, size: 18 }
];

export function Background() {
  return (
    <div className="fixed inset-0 bg-[#1e1e2e] overflow-hidden">
      {/* Cascata de frases */}
      {Array.from({ length: 8 }).map((_, columnIndex) => (
        <motion.div
          key={`column-${columnIndex}`}
          className="absolute top-0"
          style={{
            left: `${(columnIndex * 12.5) + 2}%`,
            width: '10%'
          }}
          initial={{ y: -100 }}
          animate={{ y: '100vh' }}
          transition={{
            duration: 20 + columnIndex * 3,
            repeat: Infinity,
            ease: 'linear',
            delay: columnIndex * 2
          }}
        >
          {phrases.map((phrase, idx) => (
            <div
              key={`phrase-${idx}`}
              className="mb-32 text-center"
              style={{
                opacity: columnIndex % 2 === 0 ? 0.25 : 0.35,
                color: columnIndex % 3 === 0 ? '#e0d4f7' : '#d4e4f7',
                textShadow: '0 0 10px rgba(255, 255, 255, 0.2)',
                fontSize: '14px',
                fontFamily: 'system-ui, sans-serif',
                fontWeight: '300',
                letterSpacing: '0.5px'
              }}
            >
              {phrase}
            </div>
          ))}
        </motion.div>
      ))}

      {/* Ícones cristãos flutuantes */}
      {Array.from({ length: 15 }).map((_, idx) => {
        const IconComponent = icons[idx % icons.length].component;
        const iconSize = icons[idx % icons.length].size;
        
        return (
          <motion.div
            key={`icon-${idx}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.15, 0.3, 0.15],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2
            }}
          >
            <IconComponent 
              size={iconSize} 
              style={{
                color: idx % 2 === 0 ? '#fff9e6' : '#e6f3ff',
                filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.3))'
              }}
            />
          </motion.div>
        );
      })}

      {/* Partículas de luz (bokeh) */}
      {Array.from({ length: 12 }).map((_, idx) => (
        <motion.div
          key={`particle-${idx}`}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
            background: `radial-gradient(circle, ${
              idx % 3 === 0 ? 'rgba(255, 249, 230, 0.2)' :
              idx % 3 === 1 ? 'rgba(230, 212, 247, 0.2)' :
              'rgba(212, 228, 247, 0.2)'
            }, transparent)`,
            filter: 'blur(2px)'
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 5 + Math.random() * 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3
          }}
        />
      ))}
    </div>
  );
}