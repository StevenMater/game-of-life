import { Pattern } from './types.js';

// Helper to convert string patterns to boolean grids
function parsePattern(pattern: string): boolean[][] {
  const lines = pattern.trim().split('\n');
  return lines.map(line =>
    line.split('').map(char => char === 'O')
  );
}

export const PATTERNS: Record<string, Pattern> = {
  glider: {
    name: 'Glider',
    description: 'A small spaceship that travels diagonally',
    grid: parsePattern(`
.O.
..O
OOO
    `),
    width: 3,
    height: 3
  },

  blinker: {
    name: 'Blinker',
    description: 'Period 2 oscillator',
    grid: parsePattern(`
OOO
    `),
    width: 3,
    height: 1
  },

  toad: {
    name: 'Toad',
    description: 'Period 2 oscillator',
    grid: parsePattern(`
.OOO
OOO.
    `),
    width: 4,
    height: 2
  },

  beacon: {
    name: 'Beacon',
    description: 'Period 2 oscillator',
    grid: parsePattern(`
OO..
OO..
..OO
..OO
    `),
    width: 4,
    height: 4
  },

  pulsar: {
    name: 'Pulsar',
    description: 'Period 3 oscillator',
    grid: parsePattern(`
..OOO...OOO..
.............
O....O.O....O
O....O.O....O
O....O.O....O
..OOO...OOO..
.............
..OOO...OOO..
O....O.O....O
O....O.O....O
O....O.O....O
.............
..OOO...OOO..
    `),
    width: 13,
    height: 13
  },

  pentadecathlon: {
    name: 'Pentadecathlon',
    description: 'Period 15 oscillator',
    grid: parsePattern(`
..O....O..
OO.OOOO.OO
..O....O..
    `),
    width: 10,
    height: 3
  },

  gliderGun: {
    name: 'Gosper Glider Gun',
    description: 'Creates a stream of gliders',
    grid: parsePattern(`
........................O...........
......................O.O...........
............OO......OO............OO
...........O...O....OO............OO
OO........O.....O...OO..............
OO........O...O.OO....O.O...........
..........O.....O.......O...........
...........O...O....................
............OO......................
    `),
    width: 36,
    height: 9
  },

  lightweight: {
    name: 'Lightweight Spaceship (LWSS)',
    description: 'A small spaceship',
    grid: parsePattern(`
.OOOO
O...O
....O
O..O.
    `),
    width: 5,
    height: 4
  },

  middleweight: {
    name: 'Middleweight Spaceship (MWSS)',
    description: 'A medium spaceship',
    grid: parsePattern(`
..O..
.....O
O....O
.OOOOO
    `),
    width: 6,
    height: 4
  },

  heavyweight: {
    name: 'Heavyweight Spaceship (HWSS)',
    description: 'A large spaceship',
    grid: parsePattern(`
..OO..
......O
O.....O
.OOOOOO
    `),
    width: 7,
    height: 4
  },

  rPentomino: {
    name: 'R-pentomino',
    description: 'Methuselah pattern - evolves for 1103 generations',
    grid: parsePattern(`
.OO
OO.
.O.
    `),
    width: 3,
    height: 3
  },

  diehard: {
    name: 'Diehard',
    description: 'Methuselah pattern - dies after 130 generations',
    grid: parsePattern(`
......O.
OO......
.O...OOO
    `),
    width: 8,
    height: 3
  },

  acorn: {
    name: 'Acorn',
    description: 'Methuselah pattern - stabilizes after 5206 generations',
    grid: parsePattern(`
.O.....
...O...
OO..OOO
    `),
    width: 7,
    height: 3
  },

  block: {
    name: 'Block',
    description: 'Still life - never changes',
    grid: parsePattern(`
OO
OO
    `),
    width: 2,
    height: 2
  },

  beehive: {
    name: 'Beehive',
    description: 'Still life - never changes',
    grid: parsePattern(`
.OO.
O..O
.OO.
    `),
    width: 4,
    height: 3
  },

  loaf: {
    name: 'Loaf',
    description: 'Still life - never changes',
    grid: parsePattern(`
.OO.
O..O
.O.O
..O.
    `),
    width: 4,
    height: 4
  },

  boat: {
    name: 'Boat',
    description: 'Still life - never changes',
    grid: parsePattern(`
OO.
O.O
.O.
    `),
    width: 3,
    height: 3
  },

  tub: {
    name: 'Tub',
    description: 'Still life - never changes',
    grid: parsePattern(`
.O.
O.O
.O.
    `),
    width: 3,
    height: 3
  }
};

// Get patterns organized by category
export function getPatternsByCategory(): Record<string, Pattern[]> {
  return {
    'Still Lifes': [
      PATTERNS.block,
      PATTERNS.beehive,
      PATTERNS.loaf,
      PATTERNS.boat,
      PATTERNS.tub
    ],
    'Oscillators': [
      PATTERNS.blinker,
      PATTERNS.toad,
      PATTERNS.beacon,
      PATTERNS.pulsar,
      PATTERNS.pentadecathlon
    ],
    'Spaceships': [
      PATTERNS.glider,
      PATTERNS.lightweight,
      PATTERNS.middleweight,
      PATTERNS.heavyweight
    ],
    'Methuselahs': [
      PATTERNS.rPentomino,
      PATTERNS.diehard,
      PATTERNS.acorn
    ],
    'Guns': [
      PATTERNS.gliderGun
    ]
  };
}
