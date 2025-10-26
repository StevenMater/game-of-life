# Conway's Game of Life - Beautiful TypeScript Implementation

A stunning, feature-rich implementation of Conway's Game of Life built with vanilla TypeScript and HTML5 Canvas. Features beautiful visual effects, extensive pattern library, and intuitive controls.

## Features

### Core Functionality
- **Classic Game of Life Rules**: Faithful implementation of Conway's cellular automaton
- **Interactive Drawing**: Click and drag to draw cells on the grid
- **Playback Controls**: Play/pause, step-by-step execution, speed control
- **Pattern Library**: 18+ pre-loaded patterns including oscillators, spaceships, and methuselahs
- **Statistics Tracking**: Real-time generation count and population display

### Visual Effects
- **5 Color Schemes**: Classic, Ocean, Fire, Purple Dream, and Neon themes
- **Cell Age Gradient**: Cells change color as they age (optional)
- **Fade Effects**: Beautiful radial gradients on cells
- **Grid Toggle**: Show/hide grid lines
- **Smooth Animations**: Optimized rendering with requestAnimationFrame

### Patterns Included

**Still Lifes**:
- Block, Beehive, Loaf, Boat, Tub

**Oscillators**:
- Blinker (period 2)
- Toad (period 2)
- Beacon (period 2)
- Pulsar (period 3)
- Pentadecathlon (period 15)

**Spaceships**:
- Glider
- Lightweight Spaceship (LWSS)
- Middleweight Spaceship (MWSS)
- Heavyweight Spaceship (HWSS)

**Methuselahs**:
- R-pentomino (1103 generations)
- Diehard (130 generations)
- Acorn (5206 generations)

**Guns**:
- Gosper Glider Gun

## Setup and Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation Steps

1. **Navigate to the game-of-life directory**:
   ```bash
   cd game-of-life
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Compile TypeScript**:
   ```bash
   npm run build
   ```

4. **Start the development server**:
   ```bash
   npm run serve
   ```

5. **Open in browser**:
   Navigate to `http://localhost:8080`

### Development Mode

For active development with automatic recompilation:

```bash
npm run watch
```

This watches for TypeScript changes and automatically recompiles.

## Usage

### Interactive Controls

**Mouse Controls**:
- Click to toggle individual cells
- Click and drag to draw multiple cells
- Drawing mode auto-detects (draw if empty, erase if filled)

**Buttons**:
- **Play/Pause**: Start or stop the simulation
- **Step**: Advance one generation (when paused)
- **Random**: Fill grid with random cells
- **Clear**: Reset the entire grid

**Speed Control**:
- Slider adjusts simulation speed from 1 to 20 generations per second

**Visual Settings**:
- Toggle grid lines on/off
- Enable/disable fade effects
- Choose from 5 color schemes

**Pattern Library**:
- Select any pattern from the dropdown
- Pattern will be placed at grid center

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause simulation |
| S | Step forward one generation |
| R | Random fill |
| C | Clear grid |

## Project Structure

```
game-of-life/
├── src/
│   ├── types.ts       # Type definitions, interfaces, color schemes
│   ├── grid.ts        # GameOfLifeGrid class - grid management and rules
│   ├── patterns.ts    # Pattern library with 18+ classic patterns
│   ├── renderer.ts    # GameRenderer class - canvas drawing with effects
│   ├── controls.ts    # MouseController and GameController classes
│   └── index.ts       # GameOfLifeApp - main application
├── dist/              # Compiled JavaScript (generated)
├── index.html         # HTML interface
├── style.css          # Beautiful CSS styling
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
└── README.md          # This file
```

## Technical Details

### Architecture

**GameOfLifeGrid** (`grid.ts`):
- Manages the 2D grid of cells
- Implements Conway's Game of Life rules
- Tracks cell age for visual effects
- Supports pattern placement
- Double-buffered grid for efficient updates

**GameRenderer** (`renderer.ts`):
- Canvas-based rendering with visual effects
- Cell age gradients
- Radial fade effects
- Grid line drawing
- Color scheme support

**GameController** (`controls.ts`):
- Game loop management
- Play/pause/step functionality
- Speed control
- Update callbacks

**MouseController** (`controls.ts`):
- Mouse event handling
- Click and drag drawing
- Auto-detect draw/erase mode
- Grid coordinate conversion

**Pattern Library** (`patterns.ts`):
- 18+ classic patterns
- Organized by category
- String-based pattern definition for easy additions

### Game of Life Rules

Classic Conway's Game of Life rules:

1. **Birth**: A dead cell with exactly 3 live neighbors becomes alive
2. **Survival**: A live cell with 2 or 3 live neighbors stays alive
3. **Death**: A live cell with < 2 neighbors dies (underpopulation)
4. **Death**: A live cell with > 3 neighbors dies (overpopulation)

### Visual Effects

**Cell Age Gradient**:
- Cells track how long they've been alive
- Color changes based on age using gradient arrays
- Creates beautiful evolving patterns

**Fade Effect**:
- Radial gradients on cells
- Lighter center, darker edges
- Creates depth and visual interest

**Color Schemes**:
- Each scheme defines: alive, dead, grid, background colors
- Optional age gradient arrays
- Easily extensible for new themes

## Customization

### Adding New Color Schemes

Edit `src/types.ts` and add to `COLOR_SCHEMES`:

```typescript
myScheme: {
  name: 'My Scheme',
  alive: '#ff0000',
  dead: '#1a0000',
  grid: '#3d0000',
  background: '#0d0000',
  ageGradient: ['#ff0000', '#ff4444', '#ff8888', '#ffcccc']
}
```

### Adding New Patterns

Edit `src/patterns.ts`:

```typescript
myPattern: {
  name: 'My Pattern',
  description: 'Description here',
  grid: parsePattern(`
O.O
.O.
O.O
  `),
  width: 3,
  height: 3
}
```

Use `O` for alive cells, `.` for dead cells.

### Adjusting Grid Size

Edit `DEFAULT_CONFIG` in `src/types.ts`:

```typescript
export const DEFAULT_CONFIG: GameConfig = {
  gridWidth: 80,     // Number of cells wide
  gridHeight: 60,    // Number of cells tall
  cellSize: 10,      // Pixel size of each cell
  updateInterval: 100,
  wrapEdges: false   // Toroidal grid if true
};
```

## Performance

- Optimized double-buffered grid updates
- Separate render loop from game logic loop
- Efficient neighbor counting
- Canvas rendering with minimal redraws
- Smooth 60fps rendering at up to 20 generations/second

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires ES2020 support and HTML5 Canvas.

## Educational Value

Perfect for learning:
- Cellular automata
- TypeScript and OOP design
- Canvas API and rendering
- Event handling and user interaction
- Game loops and timing
- Pattern recognition in complex systems

## Future Enhancements

Potential additions:
- Zoom and pan functionality
- Save/load grid states
- Undo/redo functionality
- Custom rule sets (Highlife, Seeds, etc.)
- Histogram view of population over time
- Pattern search and detection
- Export as GIF or video
- Touch gestures for mobile

## License

MIT License - Feel free to use and modify as you wish!

## Credits

Built with TypeScript, HTML5 Canvas, and a passion for cellular automata.

Inspired by John Conway's Game of Life (1970).

## Learn More

- [Wikipedia: Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life)
- [LifeWiki: Pattern Collection](https://conwaylife.com/wiki/Main_Page)
- [Cellular Automaton](https://en.wikipedia.org/wiki/Cellular_automaton)
