# Quick Start Guide - React Weather Cards App

## Installation Steps

1. **Install dependencies** (This will install React and Vite):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   - The app will run at `http://localhost:5173` (or another port if 5173 is busy)
   - The URL will be shown in your terminal

## React Components

### Main Component: `weather.jsx`
- Manages all state using React hooks
- Handles form submission and validation
- Manages localStorage persistence
- Renders weather cards dynamically

### Key Features:
- **useState**: Manages cards and form data
- **useEffect**: Handles localStorage sync and timestamp updates
- **Component-based**: WeatherCard and EmptyState as separate components
- **Event Handling**: Form submission, card removal, clear all

## State Management

The app uses React's built-in state management:
- `cards` - Array of weather card objects
- `formData` - Current form input values
- `error` - Error message display

## Data Flow

1. User fills form → `formData` state updates
2. Submit → Validation → Add to `cards` state
3. `cards` state changes → triggers useEffect
4. useEffect → saves to localStorage
5. Component re-renders with new cards

## Styling

- `weather.css` - All component styles
- `style-new.css` - Global app styles
- CSS Grid & Flexbox for responsive layout
- CSS animations for smooth transitions

## Build for Production

```bash
npm run build
```

Creates optimized bundle in `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## React DevTools

Install React DevTools browser extension for debugging:
- View component tree
- Inspect props and state
- Track re-renders
