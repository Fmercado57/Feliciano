export interface ChordDiagramData {
  // Frets for strings 6 (low E) through 1 (high e).
  // -1 means muted string, 0 means open string.
  frets: [number, number, number, number, number, number];
  // Fret where the diagram starts. Defaults to 1.
  baseFret?: number;
  // Barre chord info.
  barres?: Array<{
    fret: number;
    fromString: number; // 6 (low E) to 1 (high e)
    toString: number; // 6 (low E) to 1 (high e)
  }>;
}

export interface Chord {
  name: string;
  formula: string;
  notes: string;
  cifrado: string;
  diagram: ChordDiagramData;
}
