import { GameOfLifeGrid } from './grid.js';
import { RenderConfig, ColorScheme } from './types.js';

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private grid: GameOfLifeGrid;
  private config: RenderConfig;
  private offsetX: number = 0;
  private offsetY: number = 0;
  private zoom: number = 1;

  constructor(canvas: HTMLCanvasElement, grid: GameOfLifeGrid, config: RenderConfig) {
    this.canvas = canvas;
    this.grid = grid;
    this.config = config;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    this.ctx = ctx;

    this.setupCanvas();
  }

  private setupCanvas(): void {
    const width = this.grid.getWidth() * this.config.cellSize;
    const height = this.grid.getHeight() * this.config.cellSize;

    this.canvas.width = width;
    this.canvas.height = height;
  }

  public setConfig(config: Partial<RenderConfig>): void {
    this.config = { ...this.config, ...config };
    if (config.cellSize) {
      this.setupCanvas();
    }
  }

  public getConfig(): RenderConfig {
    return this.config;
  }

  public render(): void {
    this.clearCanvas();
    this.drawCells();
    if (this.config.showGrid) {
      this.drawGrid();
    }
  }

  private clearCanvas(): void {
    this.ctx.fillStyle = this.config.colorScheme.background;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawCells(): void {
    const cellSize = this.config.cellSize;
    const scheme = this.config.colorScheme;

    for (let y = 0; y < this.grid.getHeight(); y++) {
      for (let x = 0; x < this.grid.getWidth(); x++) {
        const cell = this.grid.getCell(x, y);

        if (cell.alive) {
          const pixelX = x * cellSize;
          const pixelY = y * cellSize;

          // Determine color based on age if gradient exists
          let cellColor = scheme.alive;
          if (scheme.ageGradient && cell.age > 1) {
            const ageIndex = Math.min(cell.age - 1, scheme.ageGradient.length - 1);
            cellColor = scheme.ageGradient[ageIndex];
          }

          // Draw cell with fade effect option
          if (this.config.fadeEffect && cell.age > 0) {
            // Gradient effect for older cells
            const gradient = this.ctx.createRadialGradient(
              pixelX + cellSize / 2,
              pixelY + cellSize / 2,
              0,
              pixelX + cellSize / 2,
              pixelY + cellSize / 2,
              cellSize / 2
            );
            gradient.addColorStop(0, cellColor);
            gradient.addColorStop(1, this.lightenColor(cellColor, 0.3));
            this.ctx.fillStyle = gradient;
          } else {
            this.ctx.fillStyle = cellColor;
          }

          // Draw rounded rectangle for softer look
          this.drawRoundedRect(
            pixelX + 1,
            pixelY + 1,
            cellSize - 2,
            cellSize - 2,
            2
          );
        }
      }
    }
  }

  private drawRoundedRect(x: number, y: number, width: number, height: number, radius: number): void {
    this.ctx.beginPath();
    this.ctx.moveTo(x + radius, y);
    this.ctx.lineTo(x + width - radius, y);
    this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    this.ctx.lineTo(x + width, y + height - radius);
    this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    this.ctx.lineTo(x + radius, y + height);
    this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    this.ctx.lineTo(x, y + radius);
    this.ctx.quadraticCurveTo(x, y, x + radius, y);
    this.ctx.closePath();
    this.ctx.fill();
  }

  private drawGrid(): void {
    const cellSize = this.config.cellSize;
    const gridColor = this.config.colorScheme.grid;

    this.ctx.strokeStyle = gridColor;
    this.ctx.lineWidth = 0.5;
    this.ctx.globalAlpha = 0.3;

    // Vertical lines
    for (let x = 0; x <= this.grid.getWidth(); x++) {
      const pixelX = x * cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(pixelX, 0);
      this.ctx.lineTo(pixelX, this.canvas.height);
      this.ctx.stroke();
    }

    // Horizontal lines
    for (let y = 0; y <= this.grid.getHeight(); y++) {
      const pixelY = y * cellSize;
      this.ctx.beginPath();
      this.ctx.moveTo(0, pixelY);
      this.ctx.lineTo(this.canvas.width, pixelY);
      this.ctx.stroke();
    }

    this.ctx.globalAlpha = 1.0;
  }

  private lightenColor(color: string, amount: number): string {
    // Convert hex to RGB
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    // Lighten
    const newR = Math.min(255, Math.floor(r + (255 - r) * amount));
    const newG = Math.min(255, Math.floor(g + (255 - g) * amount));
    const newB = Math.min(255, Math.floor(b + (255 - b) * amount));

    // Convert back to hex
    return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
  }

  // Convert mouse position to grid coordinates
  public screenToGrid(screenX: number, screenY: number): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    const x = Math.floor((screenX - rect.left) / this.config.cellSize);
    const y = Math.floor((screenY - rect.top) / this.config.cellSize);
    return { x, y };
  }
}
