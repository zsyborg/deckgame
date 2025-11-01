# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this
repository.

## Development Commands

- `npm start` - Start development server using Vite
- `npm run build` - Build production bundle
- `npm run preview` - Preview production build locally
- `npm run prettier:write` - Format all files with Prettier

## Code Quality

**IMPORTANT**: Always run `npm run prettier:write` on files you have changed to ensure consistent
formatting.

## Architecture Overview

This is a React-based deck-building game built with TypeScript, XState for state management, and
Motion for animations. The game uses Vite as the build tool and Howler.js for audio.

### Core Architecture

- **State Management**: XState machine (`src/machines/app-machine/app-machine.ts`) controls the
  entire game flow with states like `CharacterCreation`, `PlayerChoosing`, `ApplyingCardEffects`,
  `Shopping`, etc.
- **Component Structure**: Modular React components in `src/components/` with CSS modules for
  styling
- **Asset Management**: Organized folder structure for cards, monsters, character classes, and items
  with automatic resolution via `import.meta.glob`

### Key Directories

- `src/cards/` - Card definitions with config.ts, artwork.png, and sfx.wav files
- `src/monsters/` - Monster definitions with similar structure
- `src/character-classes/` - Character class definitions with deck configurations
- `src/items/` - Consumable items (potions) with effects and sounds
- `src/components/` - React components with corresponding CSS modules
- `src/types/` - TypeScript type definitions
- `src/helpers/` - Utility functions for cards, monsters, items, etc.

### Asset Convention

Each game entity (card, monster, character class, item) follows a consistent folder structure:

```
entity-name/
├── config.ts (game data and stats)
├── artwork.png (visual asset)
└── sfx.wav (sound effects)
```

### Adding New Game Content

- **Cards**: Create folder in `src/cards/` with config.ts using `defineCard()` helper
- **Monsters**: Create folder in `src/monsters/` with config.ts using `defineMonster()` helper
- **Character Classes**: Create folder in `src/character-classes/` with config.ts using
  `defineCharacterClass()` helper
- **Items**: Create folder in `src/items/` with config.ts using `defineItem()` helper

Assets are automatically discovered and loaded via Vite's glob imports in the helper files.

### State Machine Flow

The XState machine handles complex game flow including:

- Asset loading → Character creation → Battle rounds
- Turn-based combat with card play, effects, and monster responses
- Shopping phases between battles
- Card destruction mechanics
- Inventory item usage

### Audio System

Uses Howler.js with the `getSound()` helper for audio management. Sound effects are automatically
loaded for each game entity and triggered by state machine actions.



# Gemini Project Brief: react-deckbuilder

This document provides a summary of the react-deckbuilder project to guide development with Gemini.

## Core Technologies

- **Framework:** React (v19) with Vite
- **Language:** TypeScript
- **State Management:** XState
- **Styling:** CSS Modules, `clsx` for conditional classes
- **Testing:** Vitest, React Testing Library
- **Linting/Formatting:** ESLint, Prettier, TypeScript Compiler (`tsc`)

## Project Structure

The `src/` directory is organized by feature/domain:

- `assets/`: Static assets like images and sounds.
- `components/`: Reusable React components.
- `cards/`: Configuration and assets for individual cards.
- `character-classes/`: Configuration for character classes.
- `helpers/`: Utility functions.
- `machines/`: XState state machine definitions.
- `monsters/`: Configuration and assets for monsters.
- `types/`: TypeScript type definitions.

## Key Scripts

- `npm start`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm test`: Runs the test suite.
- `npm run lint:types`: Checks for TypeScript errors.
- `npm run prettier:write`: Formats the codebase with Prettier.

## Development Workflow

1.  **Create/modify components** in the `src/components` directory.
2.  **Update or create new cards, classes, or monsters** in their respective directories.
3.  **Write tests** for new components and logic in the `__tests__` directories.
4.  **Ensure all tests pass** by running `npm test`.
5.  **Check for type errors** with `npm run lint:types`.
6.  **Format code** with `npm run prettier:write` before committing.
