import type { Chord, ChordDiagramData } from '../types';

export const ROOT_NOTES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const NOTE_MAP: { [key: string]: number } = {
  'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5,
  'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11,
};

const INTERVALS: { [key: string]: number } = {
  '1': 0, 'b2': 1, '2': 2, 'b3': 3, '3': 4, '4': 5, '#4': 6, 'b5': 6, '5': 7,
  '#5': 8, '6': 9, 'b7': 10, '7': 11, '9': 2, '#9': 3, 'b9': 1, '11': 5, '#11': 6
};

interface ChordTemplate {
  name: string;
  formula: string;
  suffix: string;
  voicing: {
    baseNote: string;
    diagram: ChordDiagramData;
  };
}

// Movable chord shapes used as templates.
// Based on common barre chord shapes (E-shape, A-shape, etc.)
const CHORD_TEMPLATES: ChordTemplate[] = [
    { name: 'Acorde de quinta / Power Chord', formula: '1 – 5', suffix: '5', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 5, -1, -1], baseFret: 3 }}},
    { name: 'Mayor', formula: '1 – 3 – 5', suffix: '', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 5, 4, 3, 3], baseFret: 3, barres: [{ fret: 3, fromString: 6, toString: 1 }] }}},
    { name: 'Menor', formula: '1 – b3 – 5', suffix: 'm', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 5, 4, 3], baseFret: 3, barres: [{ fret: 3, fromString: 5, toString: 1 }] }}},
    { name: 'Aumentado', formula: '1 – 3 – #5', suffix: '+', voicing: { baseNote: 'G', diagram: { frets: [3, 2, 1, 0, 0, 3], baseFret: 1 }}}, // Complex, using G open shape as base
    { name: 'Disminuido', formula: '1 – b3 – b5', suffix: 'dim', voicing: { baseNote: 'D', diagram: { frets: [-1, -1, 0, 1, 3, 1], baseFret: 1 }}},
    { name: 'Cuarta suspendida', formula: '1 – 4 – 5', suffix: 'sus4', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 5, 5, 3, 3], baseFret: 3, barres: [{ fret: 3, fromString: 6, toString: 1 }] }}},
    { name: 'Segunda suspendida', formula: '1 – 2 – 5', suffix: 'sus2', voicing: { baseNote: 'A', diagram: { frets: [5, 7, 9, 9, 7, 5], baseFret: 5, barres: [{ fret: 5, fromString: 6, toString: 1 }] }}},
    { name: 'Séptima', formula: '1 – 3 – 5 – b7', suffix: '7', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 3, 4, 3, 3], baseFret: 3, barres: [{ fret: 3, fromString: 6, toString: 1 }] }}},
    { name: 'Séptima mayor', formula: '1 – 3 – 5 – 7', suffix: 'maj7', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 4, 4, 3, 3], baseFret: 3, barres: [{ fret: 3, fromString: 6, toString: 1 }] }}},
    { name: 'Sexta', formula: '1 – 3 – 5 – 6', suffix: '6', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 3, 4, 5, 3], baseFret: 3 }}},
    { name: 'Menor sexta', formula: '1 – b3 – 5 – 6', suffix: 'm6', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 3, 4, 5], baseFret: 3 }}},
    { name: 'Menor séptima', formula: '1 – b3 – 5 – b7', suffix: 'm7', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 3, 4, 3], baseFret: 3, barres: [{ fret: 3, fromString: 5, toString: 1 }] }}},
    { name: 'Menor séptima quinta bemol', formula: '1 – b3 – b5 – b7', suffix: 'm7(b5)', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 4, 3, 4, -1], baseFret: 3 }}},
    { name: 'Séptima disminuido', formula: '1 – b3 – b5 – 6', suffix: 'dim7', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 4, 2, 4, -1], baseFret: 2 }}},
    { name: 'Novena añadida', formula: '1 – 3 – 5 – 9', suffix: 'add9', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 5, 4, 3, 5], baseFret: 3 }}},
    { name: 'Menor con séptima mayor', formula: '1 – b3 – 5 – 7', suffix: 'm(maj7)', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 4, 4, 3], baseFret: 3, barres: [{ fret: 3, fromString: 5, toString: 1 }] }}},
    { name: 'Séptima mayor con quinta aumentada', formula: '1 – 3 – #5 – 7', suffix: 'maj7(#5)', voicing: { baseNote: 'G', diagram: { frets: [3, -1, 4, 4, 4, -1], baseFret: 3 }}},
    { name: 'Séptima con quinta aumentada', formula: '1 – 3 – #5 – b7', suffix: '7(#5)', voicing: { baseNote: 'G', diagram: { frets: [3, -1, 3, 4, 4, -1], baseFret: 3 }}},
    { name: 'Séptima con quinta disminuida', formula: '1 – 3 – b5 – b7', suffix: '7(b5)', voicing: { baseNote: 'G', diagram: { frets: [3, 4, 3, 4, -1, -1], baseFret: 3 }}},
    { name: 'Séptima mayor con novena', formula: '1 – 3 – 5 – 7 – 9', suffix: 'maj9', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 4, 4, 3, 5], baseFret: 3 }}},
    { name: 'Séptima con novena', formula: '1 – 3 – 5 – b7 – 9', suffix: '9', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 3, 4, 3, 5], baseFret: 3 }}},
    { name: 'Menor séptima con novena', formula: '1 – b3 – 5 – b7 – 9', suffix: 'm9', voicing: { baseNote: 'C', diagram: { frets: [-1, 3, 5, 3, 4, 5], baseFret: 3 }}},
    { name: 'Séptima con novena aumentada', formula: '1 – 3 – 5 – b7 – #9', suffix: '7(#9)', voicing: { baseNote: 'G', diagram: { frets: [3, -1, 2, 3, 4, -1], baseFret: 3 }}},
    { name: 'Séptima con novena menor', formula: '1 – 3 – 5 – b7 – b9', suffix: '7(b9)', voicing: { baseNote: 'G', diagram: { frets: [3, -1, 2, 3, 2, -1], baseFret: 3 }}},
    { name: 'Sexta con novena', formula: '1 – 3 – 5 – 6 – 9', suffix: '6/9', voicing: { baseNote: 'G', diagram: { frets: [3, 5, 3, 4, 5, 5], baseFret: 3 }}},
];

function generateChordNotes(rootNote: string, formula: string): string {
    const rootValue = NOTE_MAP[rootNote];
    if (rootValue === undefined) return '';

    const formulaParts = formula.replace(/–/g, '').replace(/\s+/g, ' ').trim().split(' ');

    const notes = formulaParts.map(part => {
        const intervalValue = INTERVALS[part];
        if (intervalValue !== undefined) {
            return ALL_NOTES[(rootValue + intervalValue) % 12];
        }
        return '?';
    });

    return notes.join(' – ');
}

export function generateChordsForNote(rootNote: string): Chord[] {
    const rootValue = NOTE_MAP[rootNote];
    if (rootValue === undefined) return [];

    return CHORD_TEMPLATES.map(template => {
        const baseNoteValue = NOTE_MAP[template.voicing.baseNote];
        const shift = (rootValue - baseNoteValue + 12) % 12;

        const newDiagram: ChordDiagramData = {
            ...template.voicing.diagram,
            baseFret: (template.voicing.diagram.baseFret || 1) + shift,
            frets: template.voicing.diagram.frets.map(fret => (fret > 0 ? fret + shift : fret)) as [number,number,number,number,number,number],
            barres: template.voicing.diagram.barres?.map(barre => ({
                ...barre,
                fret: barre.fret + shift,
            })),
        };
        // Ensure baseFret is at least 1
        if (newDiagram.baseFret && newDiagram.baseFret < 1) newDiagram.baseFret = 1;


        return {
            name: template.name,
            formula: template.formula,
            cifrado: `${rootNote}${template.suffix}`,
            notes: generateChordNotes(rootNote, template.formula),
            diagram: newDiagram,
        };
    });
}
