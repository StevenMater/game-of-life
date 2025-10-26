import { Grid, Cell, Position } from './types.js';

export class GameOfLifeGrid {
  private grid: Grid;
  private nextGrid: Grid;
  private width: number;
  private height: number;
  private wrapEdges: boolean;
  private generation: number = 0;

  constructor(width: number, height: number, wrapEdges: boolean = false) {
    this.width = width;
    this.height = height;
    this.wrapEdges = wrapEdges;
    this.grid = this.createEmptyGrid();
    this.nextGrid = this.createEmptyGrid();
  }

  private createEmptyGrid(): Grid {
    return Array.from({ length: this.height }, () =>
      Array.from({ length: this.width }, () => ({ alive: false, age: 0 }))
    );
  }

  public getWidth(): number {
    return this.width;
  }

  public getHeight(): number {
    return this.height;
  }

  public getGeneration(): number {
    return this.generation;
  }

  public getCell(x: number, y: number): Cell {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return { alive: false, age: 0 };
    }
    return this.grid[y][x];
  }

  public setCell(x: number, y: number, alive: boolean): void {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      this.grid[y][x].alive = alive;
      this.grid[y][x].age = alive ? 1 : 0;
    }
  }

  public toggleCell(x: number, y: number): void {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      const cell = this.grid[y][x];
      cell.alive = !cell.alive;
      cell.age = cell.alive ? 1 : 0;
    }
  }

  public clear(): void {
    this.grid = this.createEmptyGrid();
    this.generation = 0;
  }

  public randomize(density: number = 0.3): void {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const alive = Math.random() < density;
        this.grid[y][x].alive = alive;
        this.grid[y][x].age = alive ? 1 : 0;
      }
    }
    this.generation = 0;
  }

  public step(): void {
    // Calculate next generation
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const neighbors = this.countNeighbors(x, y);
        const currentCell = this.grid[y][x];
        const nextCell = this.nextGrid[y][x];

        if (currentCell.alive) {
          // Cell is alive
          if (neighbors === 2 || neighbors === 3) {
            // Survives
            nextCell.alive = true;
            nextCell.age = currentCell.age + 1;
          } else {
            // Dies
            nextCell.alive = false;
            nextCell.age = 0;
          }
        } else {
          // Cell is dead
          if (neighbors === 3) {
            // Birth
            nextCell.alive = true;
            nextCell.age = 1;
          } else {
            // Stays dead
            nextCell.alive = false;
            nextCell.age = 0;
          }
        }
      }
    }

    // Swap grids
    [this.grid, this.nextGrid] = [this.nextGrid, this.grid];
    this.generation++;
  }

  private countNeighbors(x: number, y: number): number {
    let count = 0;

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;

        let nx = x + dx;
        let ny = y + dy;

        if (this.wrapEdges) {
          // Wrap around edges (toroidal grid)
          nx = (nx + this.width) % this.width;
          ny = (ny + this.height) % this.height;
        } else {
          // Check boundaries
          if (nx < 0 || nx >= this.width || ny < 0 || ny >= this.height) {
            continue;
          }
        }

        if (this.grid[ny][nx].alive) {
          count++;
        }
      }
    }

    return count;
  }

  public getPopulation(): number {
    let count = 0;
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (this.grid[y][x].alive) {
          count++;
        }
      }
    }
    return count;
  }

  public placePattern(pattern: boolean[][], centerX: number, centerY: number): void {
    const startX = Math.floor(centerX - pattern[0].length / 2);
    const startY = Math.floor(centerY - pattern.length / 2);

    for (let y = 0; y < pattern.length; y++) {
      for (let x = 0; x < pattern[y].length; x++) {
        if (pattern[y][x]) {
          this.setCell(startX + x, startY + y, true);
        }
      }
    }
  }

  public getGrid(): Grid {
    return this.grid;
  }
}
