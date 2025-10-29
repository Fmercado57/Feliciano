import React from 'react';
import type { Chord } from '../types';
import GuitarChordDiagram from './GuitarChordDiagram';

interface ChordCardProps {
  chord: Chord;
}

const ChordCard: React.FC<ChordCardProps> = ({ chord }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 flex flex-col items-center transition-all duration-300 hover:bg-gray-700 hover:scale-105">
      <h2 className="text-xl font-bold text-teal-300 text-center mb-1">{chord.cifrado}</h2>
      <h3 className="text-sm text-gray-400 text-center mb-3 h-10">{chord.name}</h3>
      <div className="w-full max-w-[150px] mx-auto my-4">
         <GuitarChordDiagram diagram={chord.diagram} chordName={chord.cifrado} />
      </div>
      <div className="text-left w-full mt-4 text-xs">
          <p className="text-gray-300"><span className="font-semibold text-teal-400">Fórmula:</span> {chord.formula}</p>
          <p className="text-gray-300"><span className="font-semibold text-teal-400">Notas:</span> {chord.notes}</p>
      </div>
    </div>
  );
};

export default ChordCard;
