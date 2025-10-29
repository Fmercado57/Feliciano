import React, { useState, useMemo } from 'react';
import { generateChordsForNote, ROOT_NOTES } from './lib/chord-generator';
import ChordCard from './components/ChordCard';
import type { Chord } from './types';

const App: React.FC = () => {
  const [rootNote, setRootNote] = useState('C');

  const chords = useMemo(() => generateChordsForNote(rootNote), [rootNote]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">Generador de Acordes de Guitarra</h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-6">
            ¡Hola! Soy tu profesor de guitarra. Elige una nota tónica para generar una tabla completa con las formaciones de acordes más comunes.
          </p>
          
          <div className="max-w-xs mx-auto">
            <label htmlFor="root-note-select" className="block text-sm font-medium text-gray-400 mb-2">
              Selecciona la Nota Tónica
            </label>
            <select
              id="root-note-select"
              value={rootNote}
              onChange={(e) => setRootNote(e.target.value)}
              className="bg-gray-700 border border-gray-600 text-white text-lg rounded-lg focus:ring-teal-500 focus:border-teal-500 block w-full p-2.5"
              aria-label="Seleccionar nota tónica para los acordes"
            >
              {ROOT_NOTES.map((note) => (
                <option key={note} value={note}>
                  {note}
                </option>
              ))}
            </select>
          </div>
        </header>

        <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {chords.map((chord: Chord) => (
            <ChordCard key={chord.cifrado} chord={chord} />
          ))}
        </main>
        
        <footer className="text-center mt-12 text-gray-500">
            <p>Creado con la ayuda de la IA para todos los entusiastas de la guitarra.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
