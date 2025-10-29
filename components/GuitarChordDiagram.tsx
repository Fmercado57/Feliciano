
import React from 'react';
import type { ChordDiagramData } from '../types';

interface GuitarChordDiagramProps {
  diagram: ChordDiagramData;
  chordName: string;
}

const GuitarChordDiagram: React.FC<GuitarChordDiagramProps> = ({ diagram, chordName }) => {
  const { frets, baseFret = 1, barres = [] } = diagram;
  const numFrets = 5;
  const numStrings = 6;
  
  const width = 150;
  const height = 180;
  
  const paddingTop = 40;
  const paddingBottom = 20;
  const paddingX = 20;

  const fretboardWidth = width - paddingX * 2;
  const fretboardHeight = height - paddingTop - paddingBottom;
  
  const stringSpacing = fretboardWidth / (numStrings - 1);
  const fretSpacing = fretboardHeight / numFrets;

  const dotRadius = stringSpacing / 3.5;

  const getStringX = (stringNum: number): number => {
    return paddingX + (numStrings - stringNum) * stringSpacing;
  };
  
  const getFretY = (fretNum: number): number => {
    return paddingTop + (fretNum - 0.5) * fretSpacing;
  };

  const stringLines = [];
  for (let i = 1; i <= numStrings; i++) {
    const x = getStringX(i);
    stringLines.push(<line key={`string-${i}`} x1={x} y1={paddingTop} x2={x} y2={height - paddingBottom} stroke="#9ca3af" strokeWidth="1" />);
  }
  
  const fretLines = [];
  for (let i = 0; i <= numFrets; i++) {
    const y = paddingTop + i * fretSpacing;
    const isNut = baseFret === 1 && i === 0;
    fretLines.push(<line key={`fret-${i}`} x1={paddingX} y1={y} x2={width - paddingX} y2={y} stroke="#9ca3af" strokeWidth={isNut ? 4 : 1} />);
  }

  const barreElements = barres.map((barre, i) => {
    const startX = getStringX(barre.fromString);
    const endX = getStringX(barre.toString);
    const y = getFretY(barre.fret - (baseFret - 1));
    return <rect key={`barre-${i}`} x={Math.min(startX, endX) - dotRadius} y={y - dotRadius} width={Math.abs(endX - startX) + dotRadius*2} height={dotRadius * 2} fill="#e5e7eb" rx="5" />;
  });

  const dots = frets.map((fret, index) => {
    const stringNum = numStrings - index;
    if (fret <= 0 || fret < baseFret || fret >= baseFret + numFrets) return null;
    
    // Check if a barre is already on this fret/string
    const isBarred = barres.some(barre => 
        barre.fret === fret && 
        stringNum >= barre.toString && 
        stringNum <= barre.fromString
    );
    if(isBarred) return null;

    const x = getStringX(stringNum);
    const y = getFretY(fret - (baseFret - 1));
    return <circle key={`dot-${stringNum}`} cx={x} cy={y} r={dotRadius} fill="#e5e7eb" />;
  }).filter(Boolean);


  const openMutedSymbols = frets.map((fret, index) => {
    const stringNum = numStrings - index;
    const x = getStringX(stringNum);
    if (fret === 0) {
      return <circle key={`open-${stringNum}`} cx={x} cy={paddingTop - 15} r={dotRadius/2} stroke="#9ca3af" strokeWidth="1.5" fill="none" />;
    }
    if (fret === -1) {
      return <text key={`muted-${stringNum}`} x={x} y={paddingTop - 10} fontSize="16" fill="#9ca3af" textAnchor="middle">x</text>;
    }
    return null;
  }).filter(Boolean);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-label={`Diagrama del acorde ${chordName}`}>
      <rect width={width} height={height} fill="transparent" />

      {fretLines}
      {stringLines}
      {barreElements}
      {dots}
      {openMutedSymbols}
      
      {baseFret > 1 && (
        <text x={paddingX - 12} y={paddingTop + fretSpacing/2} fontSize="12" fill="#9ca3af" textAnchor="middle" alignmentBaseline="middle">
          {baseFret}
        </text>
      )}
    </svg>
  );
};

export default GuitarChordDiagram;
