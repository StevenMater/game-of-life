import { GameOfLifeGrid } from './grid.js';
import { GameRenderer } from './renderer.js';
import { MouseController, GameController } from './controls.js';
import { DEFAULT_CONFIG, COLOR_SCHEMES, RenderConfig } from './types.js';
import { PATTERNS, getPatternsByCategory } from './patterns.js';

class GameOfLifeApp {
  private grid: GameOfLifeGrid;
  private renderer: GameRenderer;
  private gameController: GameController;
  private mouseController: MouseController;

  // UI Elements
  private canvas: HTMLCanvasElement;
  private playPauseBtn: HTMLButtonElement;
  private stepBtn: HTMLButtonElement;
  private clearBtn: HTMLButtonElement;
  private randomBtn: HTMLButtonElement;
  private speedSlider: HTMLInputElement;
  private speedValue: HTMLElement;
  private generationDisplay: HTMLElement;
  private populationDisplay: HTMLElement;
  private gridToggle: HTMLInputElement;
  private fadeToggle: HTMLInputElement;
  private colorSchemeSelect: HTMLSelectElement;
  private patternSelect: HTMLSelectElement;

  constructor() {
    // Get canvas
    this.canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    if (!this.canvas) {
      throw new Error('Canvas not found');
    }

    // Initialize game
    this.grid = new GameOfLifeGrid(
      DEFAULT_CONFIG.gridWidth,
      DEFAULT_CONFIG.gridHeight,
      DEFAULT_CONFIG.wrapEdges
    );

    const renderConfig: RenderConfig = {
      showGrid: true,
      fadeEffect: true,
      colorScheme: COLOR_SCHEMES.ocean,
      cellSize: DEFAULT_CONFIG.cellSize
    };

    this.renderer = new GameRenderer(this.canvas, this.grid, renderConfig);
    this.gameController = new GameController(this.grid, DEFAULT_CONFIG.updateInterval);
    this.mouseController = new MouseController(this.canvas, this.grid, this.renderer);

    // Get UI elements
    this.playPauseBtn = document.getElementById('play-pause') as HTMLButtonElement;
    this.stepBtn = document.getElementById('step') as HTMLButtonElement;
    this.clearBtn = document.getElementById('clear') as HTMLButtonElement;
    this.randomBtn = document.getElementById('random') as HTMLButtonElement;
    this.speedSlider = document.getElementById('speed') as HTMLInputElement;
    this.speedValue = document.getElementById('speed-value') as HTMLElement;
    this.generationDisplay = document.getElementById('generation') as HTMLElement;
    this.populationDisplay = document.getElementById('population') as HTMLElement;
    this.gridToggle = document.getElementById('grid-toggle') as HTMLInputElement;
    this.fadeToggle = document.getElementById('fade-toggle') as HTMLInputElement;
    this.colorSchemeSelect = document.getElementById('color-scheme') as HTMLSelectElement;
    this.patternSelect = document.getElementById('pattern-select') as HTMLSelectElement;

    this.setupEventListeners();
    this.setupColorSchemes();
    this.setupPatterns();
    this.setupUpdateCallback();
    this.startRenderLoop();
    this.updateStats();

    console.log('Game of Life initialized!');
    console.log('Click and drag to draw cells');
    console.log('Use controls to play/pause, step, clear, or randomize');
  }

  private setupEventListeners(): void {
    // Play/Pause
    this.playPauseBtn.addEventListener('click', () => {
      if (this.gameController.isPlaying()) {
        this.gameController.pause();
        this.playPauseBtn.textContent = '▶ Play';
        this.playPauseBtn.classList.remove('playing');
      } else {
        this.gameController.start();
        this.playPauseBtn.textContent = '⏸ Pause';
        this.playPauseBtn.classList.add('playing');
      }
    });

    // Step
    this.stepBtn.addEventListener('click', () => {
      this.gameController.step();
    });

    // Clear
    this.clearBtn.addEventListener('click', () => {
      this.gameController.clear();
    });

    // Random
    this.randomBtn.addEventListener('click', () => {
      this.gameController.randomize(0.3);
    });

    // Speed slider
    this.speedSlider.addEventListener('input', () => {
      const speed = parseInt(this.speedSlider.value);
      this.gameController.setSpeed(speed);
      this.updateSpeedDisplay(speed);
    });

    // Grid toggle
    this.gridToggle.addEventListener('change', () => {
      const config = this.renderer.getConfig();
      this.renderer.setConfig({ ...config, showGrid: this.gridToggle.checked });
    });

    // Fade toggle
    this.fadeToggle.addEventListener('change', () => {
      const config = this.renderer.getConfig();
      this.renderer.setConfig({ ...config, fadeEffect: this.fadeToggle.checked });
    });

    // Color scheme
    this.colorSchemeSelect.addEventListener('change', () => {
      const schemeName = this.colorSchemeSelect.value;
      const config = this.renderer.getConfig();
      this.renderer.setConfig({ ...config, colorScheme: COLOR_SCHEMES[schemeName] });
    });

    // Pattern selection
    this.patternSelect.addEventListener('change', () => {
      const patternKey = this.patternSelect.value;
      if (patternKey && PATTERNS[patternKey]) {
        this.placePattern(patternKey);
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        this.playPauseBtn.click();
      } else if (e.code === 'KeyS' && !this.gameController.isPlaying()) {
        e.preventDefault();
        this.stepBtn.click();
      } else if (e.code === 'KeyC') {
        e.preventDefault();
        this.clearBtn.click();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        this.randomBtn.click();
      }
    });
  }

  private setupColorSchemes(): void {
    // Populate color scheme dropdown
    Object.keys(COLOR_SCHEMES).forEach(key => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = COLOR_SCHEMES[key].name;
      this.colorSchemeSelect.appendChild(option);
    });
    this.colorSchemeSelect.value = 'ocean';
  }

  private setupPatterns(): void {
    const categories = getPatternsByCategory();

    Object.entries(categories).forEach(([category, patterns]) => {
      const optgroup = document.createElement('optgroup');
      optgroup.label = category;

      patterns.forEach(pattern => {
        const option = document.createElement('option');
        const key = Object.keys(PATTERNS).find(k => PATTERNS[k] === pattern);
        if (key) {
          option.value = key;
          option.textContent = pattern.name;
          optgroup.appendChild(option);
        }
      });

      this.patternSelect.appendChild(optgroup);
    });
  }

  private placePattern(patternKey: string): void {
    const pattern = PATTERNS[patternKey];
    if (pattern) {
      const centerX = Math.floor(this.grid.getWidth() / 2);
      const centerY = Math.floor(this.grid.getHeight() / 2);
      this.grid.placePattern(pattern.grid, centerX, centerY);

      // Reset pattern selector
      this.patternSelect.value = '';
    }
  }

  private setupUpdateCallback(): void {
    this.gameController.setOnUpdate(() => {
      this.updateStats();
    });
  }

  private startRenderLoop(): void {
    const loop = () => {
      this.renderer.render();
      requestAnimationFrame(loop);
    };
    loop();
  }

  private updateStats(): void {
    this.generationDisplay.textContent = this.grid.getGeneration().toString();
    this.populationDisplay.textContent = this.grid.getPopulation().toString();
  }

  private updateSpeedDisplay(speed: number): void {
    const fps = Math.round(1000 / speed);
    this.speedValue.textContent = `${fps} gen/s`;
  }
}

// Initialize app when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  new GameOfLifeApp();
});
