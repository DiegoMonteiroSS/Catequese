import { motion } from 'motion/react';
import { Button } from './Button';
import { Images, Home, Heart, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Galeria } from './Galeria';

interface MenuFinalProps {
  onRestart: () => void;
}

export function MenuFinal({ onRestart }: MenuFinalProps) {
  const [showGaleria, setShowGaleria] = useState(false);

  if (showGaleria) {
    return <Galeria onClose={() => setShowGaleria(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Brilho central majestoso */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[800px] h-[800px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(255, 249, 230, 0.6), transparent 70%)',
            filter: 'blur(120px)'
          }}
        />
      </div>

      {/* Elementos decorativos flutuantes */}
      <motion.div
        className="absolute top-16 left-20"
        animate={{ 
          rotate: 360,
          y: [0, -15, 0]
        }}
        transition={{ 
          rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
          y: { duration: 3, repeat: Infinity }
        }}
      >
        <Sparkles size={48} className="text-[#ffe6b3]/40" style={{ filter: 'drop-shadow(0 0 12px rgba(255, 230, 179, 0.5))' }} />
      </motion.div>

      <motion.div
        className="absolute bottom-16 right-20"
        animate={{ 
          rotate: -360,
          y: [0, 15, 0]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: 'linear' },
          y: { duration: 4, repeat: Infinity }
        }}
      >
        <Heart size={44} className="text-[#f7d4e0]/40" style={{ filter: 'drop-shadow(0 0 12px rgba(247, 212, 224, 0.5))' }} />
      </motion.div>

      <motion.div
        className="absolute top-1/3 right-16"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity
        }}
      >
        <Sparkles size={36} className="text-[#d4e4f7]/40" style={{ filter: 'drop-shadow(0 0 10px rgba(212, 228, 247, 0.5))' }} />
      </motion.div>

      {/* Conteúdo principal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-12 text-center max-w-4xl"
      >
        {/* Título de encerramento */}
        <motion.div
          className="space-y-6"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <h2
            className="text-6xl text-[#fff9e6]"
            style={{ textShadow: '0 0 35px rgba(255, 249, 230, 0.6)' }}
          >
            Que lindo foi! ✨
          </h2>
          
          <p className="text-2xl text-[#e0d4f7]"
             style={{ textShadow: '0 0 20px rgba(224, 212, 247, 0.4)' }}>
            Momentos inesquecíveis de fé e alegria
          </p>
        </motion.div>

        {/* Versículo especial */}
        <motion.div
          className="bg-[#1a1a24]/70 backdrop-blur-sm rounded-3xl p-10 border-2 border-[#fff9e6]/25"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{ boxShadow: '0 0 30px rgba(255, 249, 230, 0.25)' }}
        >
          <div className="text-5xl mb-6">🙏</div>
          <p className="text-2xl text-[#d4e4f7] italic leading-relaxed">
            "Aquele que começou boa obra em vós
            <br />
            há de completá-la."
          </p>
          <p className="text-base text-[#fff9e6]/60 mt-5">
            Filipenses 1:6
          </p>
        </motion.div>

        {/* Botões de ação */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Button 
            onClick={() => setShowGaleria(true)}
            size="large"
          >
            <Images size={24} className="inline mr-3" />
            Ver todas as fotos
          </Button>
          
          <Button 
            onClick={onRestart}
            variant="secondary"
            size="large"
          >
            <Home size={24} className="inline mr-3" />
            Voltar ao início
          </Button>
        </motion.div>

        {/* Mensagem final */}
        <motion.div
          className="pt-8 space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-xl text-[#ffe6b3]"
             style={{ textShadow: '0 0 15px rgba(255, 230, 179, 0.4)' }}>
            Que Deus continue abençoando cada um! 💛
          </p>
          
          <div className="flex justify-center gap-6 text-2xl pt-4">
            <span className="animate-pulse">✨</span>
            <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>🕊️</span>
            <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>❤️</span>
            <span className="animate-pulse" style={{ animationDelay: '0.6s' }}>⭐</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}