import { motion } from 'motion/react';
import { Button } from './Button';
import { PhotoFrame } from './PhotoFrame';
import { Heart, Sparkles } from 'lucide-react';
import fotoGrupo from '../fotos/foto-grupo-completo.jpg';

interface AgradecimentoKeuryProps {
  onNext: () => void;
}

export function AgradecimentoKeury({ onNext }: AgradecimentoKeuryProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Brilho central grande */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="w-[700px] h-[700px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(255, 249, 230, 0.5), transparent 60%)',
            filter: 'blur(100px)'
          }}
        />
      </div>

      {/* Corações flutuantes */}
      {Array.from({ length: 8 }).map((_, idx) => (
        <motion.div
          key={idx}
          className="absolute"
          style={{
            left: `${20 + idx * 10}%`,
            top: `${20 + (idx % 3) * 20}%`
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 4 + idx * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.3
          }}
        >
          <Heart 
            size={24 + (idx % 2) * 8} 
            className="text-[#f7d4e0]"
            style={{ filter: 'drop-shadow(0 0 8px rgba(247, 212, 224, 0.6))' }}
          />
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-10 text-center max-w-4xl"
      >
        {/* Título */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <h2
            className="text-6xl text-[#fff9e6] mb-4"
            style={{ textShadow: '0 0 30px rgba(255, 249, 230, 0.5)' }}
          >
            Agradecimentos Especiais 💛
          </h2>
          
          <div className="flex justify-center gap-3 mt-6">
            <Sparkles className="text-[#ffe6b3]" size={28} style={{ filter: 'drop-shadow(0 0 8px rgba(255, 230, 179, 0.6))' }} />
            <Sparkles className="text-[#fff9e6]" size={32} style={{ filter: 'drop-shadow(0 0 10px rgba(255, 249, 230, 0.6))' }} />
            <Sparkles className="text-[#ffe6b3]" size={28} style={{ filter: 'drop-shadow(0 0 8px rgba(255, 230, 179, 0.6))' }} />
          </div>
        </motion.div>

        {/* Nomes dos Catequistas */}
        <motion.div
          className="text-center space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-3xl text-[#fff9e6] font-semibold" style={{ textShadow: '0 0 20px rgba(255, 249, 230, 0.5)' }}>
            Keury, Kesya, Verônica e Inácia
          </p>
          <p className="text-xl text-[#e0d4f7] leading-relaxed" style={{ textShadow: '0 0 15px rgba(224, 212, 247, 0.4)' }}>
            Seu carinho e dedicação fizeram
            <br />
            tudo ser mais especial! ✨
          </p>
        </motion.div>

        {/* Outros colaboradores */}
        <motion.p
          className="text-lg text-[#d4e4f7]/90 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          E a todos os outros que ajudaram nessa missão! 🙏
        </motion.p>

        {/* Foto do grupo completo */}
        <motion.div
          className="flex justify-center py-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="relative max-w-5xl w-full">
            <div className="bg-white p-8 rounded-3xl shadow-2xl">
              <img 
                src={fotoGrupo} 
                alt="Foto do grupo da catequese" 
                className="w-full h-auto rounded-2xl object-cover"
                style={{ maxHeight: '600px' }}
              />
              <p className="text-center text-2xl text-[#2a2a35] mt-6 font-semibold italic" style={{ fontFamily: 'cursive' }}>
                Todos juntos! 💛✨
              </p>
            </div>
            
            {/* Brilho extra ao redor da foto */}
            <div 
              className="absolute inset-0 -z-10"
              style={{
                background: 'radial-gradient(circle, rgba(255, 249, 230, 0.4), transparent 70%)',
                filter: 'blur(40px)',
                transform: 'scale(1.5)'
              }}
            />
          </div>
        </motion.div>

        {/* Agradecimento às crianças */}
        <motion.div
          className="bg-[#1a1a24]/60 backdrop-blur-sm rounded-3xl p-8 border-2 border-[#f7d4e0]/30"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9 }}
          style={{ boxShadow: '0 0 25px rgba(247, 212, 224, 0.3)' }}
        >
          <div className="mb-4 text-4xl">🎉</div>
          <p className="text-2xl text-[#fff9e6] font-semibold mb-3">
            Obrigado a todas as crianças!
          </p>
          <p className="text-lg text-[#e0d4f7] leading-relaxed">
            Sua participação, alegria e fé
            <br />
            tornaram cada encontro inesquecível! 💫
          </p>
        </motion.div>

        {/* Frase de Jesus */}
        <motion.div
          className="bg-[#2a2a35]/60 backdrop-blur-sm rounded-3xl p-6 border-2 border-[#d4e4f7]/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <div className="mb-3 text-3xl">🕊️</div>
          <p className="text-lg text-[#d4e4f7] italic leading-relaxed">
            "Quem acolhe uma destas crianças em meu nome,
            <br />
            é a mim que acolhe."
          </p>
          <p className="text-sm text-[#fff9e6]/60 mt-3">
            Marcos 9:37
          </p>
        </motion.div>

        {/* Botão */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="pt-6"
        >
          <Button onClick={onNext} size="large">
            Continuar →
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
