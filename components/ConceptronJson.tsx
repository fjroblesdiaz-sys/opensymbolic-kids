
import React from 'react';
import { Conceptron } from '../types';

interface ConceptronJsonProps {
  conceptron: Conceptron | null;
}

const ConceptronJson: React.FC<ConceptronJsonProps> = ({ conceptron }) => {
  return (
    <div>
      <h3 className="text-xl font-bold text-purple-300 mb-2">Estado Simbólico (JSON)</h3>
      <pre className="bg-gray-900/70 text-sm text-green-300 p-3 rounded-md overflow-x-auto h-48 lg:h-56">
        {conceptron
          ? JSON.stringify(conceptron, null, 2)
          : '{ // Esperando datos... }'}
      </pre>
    </div>
  );
};

export default ConceptronJson;
