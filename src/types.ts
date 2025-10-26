// Types and interfaces for Game of Life

export interface Cell {
  alive: boolean;
  age: number;  // How long the cell has been alive
}

export type Grid = Cell[][];

export interface Position {
  x: number;
  y: number;
}

export interface Pattern {
  name: string;
  description: string;
  grid: boolean[][];
  width: number;
  height: number;
}

export interface GameConfig {
  gridWidth: number;
  gridHeight: number;
  cellSize: number;
  updateInterval: number;
  wrapEdges: boolean;
}

export interface RenderConfig {
  showGrid: boolean;
  fadeEffect: boolean;
  colorScheme: ColorScheme;
  cellSize: number;
}

export interface ColorScheme {
  name: string;
  alive: string;
  dead: string;
  grid: string;
  background: string;
  ageGradient?: string[];  // Optional gradient for cell age
}

export const DEFAULT_CONFIG: GameConfig = {
  gridWidth: 80,
  gridHeight: 60,
  cellSize: 10,
  updateInterval: 100,  // ms between updates
  wrapEdges: false
};

export const COLOR_SCHEMES: Record<string, ColorScheme> = {
  classic: {
    name: 'Classic',
    alive: '#00ff00',
    dead: '#000000',
    grid: '#1a1a1a',
    background: '#000000'
  },
  ocean: {
    name: 'Ocean',
    alive: '#00d4ff',
    dead: '#001a2e',
    grid: '#003d5c',
    background: '#000d1a',
    ageGradient: ['#0088cc', '#00aaff', '#00ccff', '#00eeff']
  },
  fire: {
    name: 'Fire',
    alive: '#ff4500',
    dead: '#1a0500',
    grid: '#3d1100',
    background: '#0d0200',
    ageGradient: ['#ff6600', '#ff8800', '#ffaa00', '#ffdd00']
  },
  purple: {
    name: 'Purple Dream',
    alive: '#a855f7',
    dead: '#1a0f2e',
    grid: '#2e1a4d',
    background: '#0f0518',
    ageGradient: ['#9333ea', '#a855f7', '#c084fc', '#e9d5ff']
  },
  neon: {
    name: 'Neon',
    alive: '#39ff14',
    dead: '#0a0a0a',
    grid: '#1a1a1a',
    background: '#000000',
    ageGradient: ['#39ff14', '#00ff99', '#00ffff', '#00ccff']
  }
};
