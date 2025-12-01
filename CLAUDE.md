# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a collaborative Pomodoro timer application built with React 18, TypeScript, and a serverless backend architecture. The app features real-time collaboration, detailed statistics, achievement systems, and a modern UI built with Tailwind CSS.

## Development Commands

### Core Development
```bash
npm run dev          # Start development server (port 3000)
npm run build        # Build for production (runs TypeScript check + Vite build)
npm run preview      # Preview production build
npm run type-check   # Run TypeScript type checking
npm run lint         # Run ESLint with React/TypeScript rules
```

### Development Workflow
- The app uses Vite as the build tool with hot reload
- API routes are proxied from `/api` to `http://localhost:8888` during development
- TypeScript strict mode is enabled - all code must be properly typed

## Architecture

### Frontend Architecture
- **React 18** with Hooks and functional components
- **React Router** for client-side routing (`/`, `/stats`, `/settings`, `/about`)
- **Context-based state management** with three main contexts:
  - `TimerContext` - Manages Pomodoro timer state and sessions
  - `GroupContext` - Handles group collaboration features
  - `UserContext` - User data and settings
- **Custom Hooks** in `src/hooks/` for business logic:
  - `useTimer` - Core timer functionality with auto-session management
  - `useGroup` - Group collaboration and real-time sync

### Backend Architecture
- **Serverless** using Vercel Edge Functions (Node.js 18.x)
- **API structure**:
  - `/api/timer/` - Timer session management (start, complete)
  - `/api/group/` - Group operations (join, status updates)
  - `/api/websocket.ts` - Real-time communication endpoint
- **CORS-enabled** with headers configured for cross-origin requests

### Data Layer
- **In-memory storage** - Currently simulates database operations
- **Local storage** for user preferences, statistics, and session data
- **TypeScript types** defined in `src/types/index.ts` with comprehensive interfaces

## Key Implementation Details

### Timer System
The timer uses a sophisticated session management system:
- Automatic session progression: Work → Break → Work → Long Break (every 4 sessions)
- Keyboard shortcuts (Space to start/pause)
- Page visibility handling (pauses when tab is hidden)
- Session tracking with detailed metadata (start/end times, status)

### Group Collaboration
- Real-time status synchronization between group members
- WebSocket-based communication for live updates
- Group-based session tracking and achievements
- Invite code system for private groups

### Achievement System
- Multiple achievement categories: milestone, streak, time-based, social
- Progress tracking with automatic unlocking
- Visual feedback with icons and notifications

### UI Components
- **Tailwind CSS** for styling with utility-first approach
- **Responsive design** optimized for mobile and desktop
- **Theme system** supporting 6 different color themes
- **Animation library** (Anime.js) for smooth transitions
- **Data visualization** using ECharts for statistics

## TypeScript Configuration

- **Path aliases**: `@/` maps to `src/` directory
- **Strict mode** enabled with comprehensive type checking
- **Component props** are fully typed with interfaces
- **API contracts** defined with request/response types

## Deployment

- **Vercel** is the primary deployment platform
- **Serverless functions** auto-deploy from `api/` directory
- **Static assets** served from build output
- **Environment variables** managed through Vercel dashboard

## File Organization

```
src/
├── components/     # Reusable UI components
├── contexts/       # React Context providers
├── hooks/          # Custom React hooks
├── pages/          # Route-level page components
├── types/          # TypeScript type definitions
└── main.tsx        # App entry point

api/                # Serverless functions
├── timer/          # Timer-related endpoints
├── group/          # Group collaboration endpoints
└── websocket.ts    # Real-time communication
```

## Development Best Practices

- All new components must be TypeScript functional components with proper typing
- Use the established Context pattern for state management
- Follow the existing API response format (`ApiResponse<T>`)
- Implement proper error handling with user-friendly messages
- Use the existing achievement system for new gamification features
- Maintain consistency with the established theme and styling patterns