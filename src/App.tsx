import { useState } from 'react';
import { TelaInicial } from './components/TelaInicial';
import { JogoEstrela } from './components/JogoEstrela';
import { AgradecimentoKeury } from './components/AgradecimentoKeury';
import { SlideshowVaral } from './components/SlideshowVaral';
import { SlideshowChuva } from './components/SlideshowChuva';
import { SlideshowGiro } from './components/SlideshowGiro';
import { MenuFinal } from './components/MenuFinal';
import { Background } from './components/Background';

type Screen = 
  | 'inicial' 
  | 'jogo' 
  | 'agradecimento' 
  | 'varal' 
  | 'chuva' 
  | 'giro' 
  | 'menu';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('inicial');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'inicial':
        return <TelaInicial onNext={() => setCurrentScreen('jogo')} />;
      case 'jogo':
        return <JogoEstrela onNext={() => setCurrentScreen('agradecimento')} />;
      case 'agradecimento':
        return <AgradecimentoKeury onNext={() => setCurrentScreen('varal')} />;
      case 'varal':
        return <SlideshowVaral onNext={() => setCurrentScreen('chuva')} />;
      case 'chuva':
        return <SlideshowChuva onNext={() => setCurrentScreen('giro')} />;
      case 'giro':
        return <SlideshowGiro onNext={() => setCurrentScreen('menu')} />;
      case 'menu':
        return <MenuFinal onRestart={() => setCurrentScreen('inicial')} />;
      default:
        return <TelaInicial onNext={() => setCurrentScreen('jogo')} />;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Background />
      <div className="relative z-10">
        {renderScreen()}
      </div>
    </div>
  );
}
