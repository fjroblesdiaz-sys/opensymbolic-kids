
import React from 'react';

interface PhraseBarProps {
  phrase: string | null;
}

const PhraseBar: React.FC<PhraseBarProps> = ({ phrase }) => {
  if (!phrase) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm p-4 text-center border-t-2 border-teal-400/50">
      <p className="text-2xl md:text-3xl font-bold text-white tracking-wide">{phrase}</p>
    </div>
  );
};

export default PhraseBar;
