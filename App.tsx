
import React, { useState, useCallback } from 'react';
import { MessageData, Conceptron } from './types';
import { MESSAGES, CATEGORIES } from './constants';
import MessageButton from './components/MessageButton';
import PhraseBar from './components/PhraseBar';
import ConceptronCanvas from './components/ConceptronCanvas';
import ConceptronJson from './components/ConceptronJson';
import { playTone } from './services/audioService';

const App: React.FC = () => {
  const [currentPhrase, setCurrentPhrase] = useState<string>('Pulsa un botón para empezar');
  const [currentConceptron, setCurrentConceptron] = useState<Conceptron | null>(null);

  const handleMessageClick = useCallback((message: MessageData) => {
    // 1. Reproducir voz
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(message.speech);
      utterance.lang = 'es-ES';
      speechSynthesis.speak(utterance);
    }
    
    // 2. Actualizar barra de frase
    setCurrentPhrase(message.speech);

    // 3. Generar Conceptrón
    const conceptron: Conceptron = {
      id: Date.now(),
      label: message.label,
      ...message.conceptronParams,
      asciiCode: message.conceptronParams.asciiChar.charCodeAt(0),
      timestamp: new Date().toISOString(),
    };
    setCurrentConceptron(conceptron);

    // 4. Reproducir tono
    playTone(conceptron.toneHz);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans p-4 flex flex-col">
      <header className="text-center mb-4">
        <h1 className="text-3xl md:text-4xl font-bold text-teal-300">OpenSymbolic Kids v2</h1>
        <p className="text-gray-400">Comunicación básica y avanzada</p>
      </header>
      
      <main className="flex-grow flex flex-col lg:flex-row gap-4">
        {/* Panel de Mensajes */}
        <div className="flex-grow lg:w-2/3 bg-gray-800/50 p-4 rounded-xl border border-gray-700">
          {CATEGORIES.map(category => (
            <div key={category} className="mb-6">
              <h2 className="text-2xl font-bold text-cyan-300 mb-3 border-b-2 border-cyan-300/30 pb-2">{category}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {MESSAGES.filter(m => m.category === category).map(message => (
                  <MessageButton key={message.id} message={message} onClick={handleMessageClick} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Panel de Conceptrón */}
        <div className="lg:w-1/3 flex flex-col gap-4">
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 flex-grow flex flex-col justify-center items-center h-64 lg:h-auto">
            <h3 className="text-xl font-bold text-purple-300 mb-2">Visualizador de Conceptrón</h3>
            <ConceptronCanvas conceptron={currentConceptron} />
          </div>
          <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
            <ConceptronJson conceptron={currentConceptron} />
          </div>
        </div>
      </main>

      <footer className="mt-4">
        <PhraseBar phrase={currentPhrase} />
      </footer>
    </div>
  );
};

export default App;
