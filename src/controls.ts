import { GameOfLifeGrid } from './grid.js';
import { GameRenderer } from './renderer.js';

export class MouseController {
  private canvas: HTMLCanvasElement;
  private grid: GameOfLifeGrid;
  private renderer: GameRenderer;
  private isDrawing: boolean = false;
  private lastCell: { x: number; y: number } | null = null;
  private drawMode: boolean = true;  // true = draw, false = erase

  constructor(canvas: HTMLCanvasElement, grid: GameOfLifeGrid, renderer: GameRenderer) {
    this.canvas = canvas;
    this.grid = grid;
    this.renderer = renderer;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
    this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.canvas.addEventListener('mouseup', () => this.handleMouseUp());
    this.canvas.addEventListener('mouseleave', () => this.handleMouseUp());

    // Prevent context menu on right click
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private handleMouseDown(event: MouseEvent): void {
    this.isDrawing = true;
    const { x, y } = this.renderer.screenToGrid(event.clientX, event.clientY);

    // Determine draw mode based on current cell state
    const cell = this.grid.getCell(x, y);
    this.drawMode = !cell.alive;

    this.grid.setCell(x, y, this.drawMode);
    this.lastCell = { x, y };
  }

  private handleMouseMove(event: MouseEvent): void {
    if (!this.isDrawing) return;

    const { x, y } = this.renderer.screenToGrid(event.clientX, event.clientY);

    // Only update if we've moved to a different cell
    if (this.lastCell && (this.lastCell.x !== x || this.lastCell.y !== y)) {
      this.grid.setCell(x, y, this.drawMode);
      this.lastCell = { x, y };
    }
  }

  private handleMouseUp(): void {
    this.isDrawing = false;
    this.lastCell = null;
  }
}

export class GameController {
  private grid: GameOfLifeGrid;
  private isRunning: boolean = false;
  private updateInterval: number = 100;
  private lastUpdateTime: number = 0;
  private animationFrameId: number | null = null;
  private onUpdate?: () => void;

  constructor(grid: GameOfLifeGrid, updateInterval: number = 100) {
    this.grid = grid;
    this.updateInterval = updateInterval;
  }

  public setOnUpdate(callback: () => void): void {
    this.onUpdate = callback;
  }

  public start(): void {
    if (!this.isRunning) {
      this.isRunning = true;
      this.lastUpdateTime = Date.now();
      this.loop();
    }
  }

  public pause(): void {
    this.isRunning = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  public step(): void {
    this.grid.step();
    if (this.onUpdate) {
      this.onUpdate();
    }
  }

  public isPlaying(): boolean {
    return this.isRunning;
  }

  public setSpeed(interval: number): void {
    this.updateInterval = interval;
  }

  public getSpeed(): number {
    return this.updateInterval;
  }

  private loop(): void {
    if (!this.isRunning) return;

    const now = Date.now();
    const delta = now - this.lastUpdateTime;

    if (delta >= this.updateInterval) {
      this.grid.step();
      this.lastUpdateTime = now;

      if (this.onUpdate) {
        this.onUpdate();
      }
    }

    this.animationFrameId = requestAnimationFrame(() => this.loop());
  }

  public clear(): void {
    const wasRunning = this.isRunning;
    this.pause();
    this.grid.clear();
    if (this.onUpdate) {
      this.onUpdate();
    }
    if (wasRunning) {
      this.start();
    }
  }

  public randomize(density: number = 0.3): void {
    const wasRunning = this.isRunning;
    this.pause();
    this.grid.randomize(density);
    if (this.onUpdate) {
      this.onUpdate();
    }
    if (wasRunning) {
      this.start();
    }
  }
}
