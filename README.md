# Math Mentor - Educational Web Application

A modern, interactive mathematics education platform designed to help students build math mastery through personalized learning, adaptive drills, and real-time progress tracking.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [API Endpoints](#api-endpoints)
- [Configuration](#configuration)
- [Development](#development)
- [Building for Production](#building-for-production)

## 🎯 Overview

Math Mentor is a full-stack web application that provides:
- **Personalized Learning Dashboard**: Track mastery scores, weekly minutes, accuracy, and learning streaks
- **Topic-Based Learning**: Structured learning paths for Algebra, Geometry, Calculus, Statistics, and more
- **Adaptive Practice Drills**: Tailored exercises that adjust to student performance
- **Progress Tracking**: Real-time activity feed and progress visualization
- **Interactive Features**: Quick quizzes, warm-up generators, and live coaching sessions

## ✨ Features

### Dashboard
- **Statistics Overview**: Mastery score, weekly minutes, accuracy percentage, and daily streak
- **Focus Topics**: Visual progress cards for each learning topic with completion percentages
- **Practice Drills**: Quick access to adaptive practice sessions
- **Activity Feed**: Real-time updates on learning activities and achievements
- **Coaching Notes**: Personalized recommendations and learning insights

### Learning Features
- **Topic Cards**: Browse and continue practice on specific math topics
- **Drill System**: Start practice sessions with estimated completion times
- **Warm-up Generator**: Generate quick 8-minute warm-up sessions
- **Quick Quiz**: Launch diagnostic quizzes to assess current skill level
- **Custom Practice Sets**: Create personalized practice sessions
- **Learning Plans**: Generate structured learning roadmaps

### Interactive Elements
- **Live Coaching Sessions**: Join real-time coaching sessions
- **Progress Sharing**: Share progress reports with teachers or parents
- **Toast Notifications**: Real-time feedback for user actions
- **Responsive Design**: Modern, dark-themed UI optimized for all devices

## 🛠 Tech Stack

### Frontend
- **React 18.2.0**: UI library
- **TypeScript 4.9.5**: Type-safe JavaScript
- **React Scripts 5.0.1**: Build tooling (Create React App)
- **CSS3**: Custom styling with CSS variables and modern design patterns
- **PWA Support**: Progressive Web App capabilities

### Backend
- **Express.js 4.19.2**: RESTful API server
- **CORS**: Cross-origin resource sharing enabled
- **Node.js**: Runtime environment

### Development Tools
- **Concurrently**: Run frontend and backend simultaneously
- **Nodemon**: Auto-restart server during development
- **Testing Library**: React Testing Library for component testing

## 📁 Project Structure

```
math-edu-site/
├── public/                 # Static assets
│   ├── index.html         # HTML template
│   └── manifest.json      # PWA manifest
├── src/                   # Frontend source code
│   ├── api/              # API integration
│   │   └── dashboard.ts  # Dashboard API calls
│   ├── types.ts          # TypeScript type definitions
│   ├── App.tsx           # Main application component
│   ├── App.css           # Application styles
│   ├── index.tsx         # Application entry point
│   └── index.css         # Global styles
├── server/               # Backend server
│   └── server.js         # Express API server
├── build/                # Production build output
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
└── .gitignore           # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd math-edu-site
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development servers**:
   ```bash
   npm run dev
   ```

   This will start both the frontend (React) and backend (Express) servers concurrently.

4. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:4000

## 📜 Available Scripts

### Development
- `npm start` - Start the React development server (frontend only)
- `npm run dev` - Start both frontend and backend servers concurrently
- `npm run server` - Start the Express backend server only
- `npm run server:dev` - Start the backend server with auto-reload (nodemon)

### Production
- `npm run build` - Create an optimized production build
- `npm test` - Run the test suite
- `npm run eject` - Eject from Create React App (irreversible)

## 🔌 API Endpoints

### GET `/api/dashboard`
Returns the complete dashboard data including:
- User meta information (mastery, accuracy, streak, weekly minutes)
- Learning topics with progress
- Available practice drills
- Recent activity feed

**Response Example:**
```json
{
  "meta": {
    "weeklyMinutes": 215,
    "accuracy": 92,
    "streak": 12,
    "mastery": 68
  },
  "topics": [...],
  "drills": [...],
  "activities": [...]
}
```

### POST `/api/attempt`
Records a practice attempt and updates user progress.

**Request Body:**
```json
{
  "topicId": "algebra",
  "score": 8,
  "total": 10
}
```

**Response:**
Returns updated dashboard data with recalculated metrics.

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory to configure:

- `REACT_APP_API_URL`: Backend API URL (default: `http://localhost:4000`)
- `PORT`: Backend server port (default: `4000`)

Example `.env`:
```
REACT_APP_API_URL=http://localhost:4000
PORT=4000
```

### TypeScript Configuration

The project uses TypeScript with:
- Target: ES5
- Module: ESNext
- JSX: React JSX
- Strict mode: Disabled (can be enabled in `tsconfig.json`)

## 💻 Development

### Frontend Development

The React app uses:
- **Functional Components** with React Hooks
- **TypeScript** for type safety
- **CSS Modules** for component styling
- **Service Worker** support (currently unregistered)

### Backend Development

The Express server:
- Uses CORS for cross-origin requests
- Serves mock data (can be extended with a database)
- Updates dashboard metrics based on practice attempts
- Returns JSON responses

### Adding New Features

1. **New API Endpoints**: Add routes in `server/server.js`
2. **New Components**: Create in `src/` directory
3. **New Types**: Add to `src/types.ts`
4. **API Integration**: Add functions to `src/api/dashboard.ts`

## 🏗 Building for Production

1. **Build the frontend**:
   ```bash
   npm run build
   ```

2. **The production build** will be in the `build/` directory

3. **Serve the production build**:
   - The Express server can be configured to serve static files from `build/`
   - Or use a service like Netlify, Vercel, or AWS S3

## 🎨 Design System

The application uses a modern dark theme with:
- **Primary Color**: `#6c63ff` (Purple)
- **Accent Color**: `#2dd4bf` (Teal)
- **Background**: Dark blue gradient (`#0b1021`)
- **Cards**: Semi-transparent with glassmorphism effect
- **Typography**: Inter font family

## 📝 Notes

- The application includes fallback mock data, so it works even if the backend server is not running
- Service worker is currently unregistered (can be enabled in `src/index.tsx`)
- The backend uses in-memory data storage (consider adding a database for production)
- All API calls include error handling with fallback to mock data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ for math education**

