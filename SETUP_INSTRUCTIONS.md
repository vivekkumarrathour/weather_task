# 🚀 Installation & Running Instructions

## Step-by-Step Setup

### 1. Navigate to Project Directory
Open PowerShell/Terminal and navigate to the weather folder:
```powershell
cd "c:\Users\Vivek kumar\OneDrive\Desktop\new_task\weather"
```

### 2. Install Dependencies
This will install React, ReactDOM, and Vite:
```powershell
npm install
```

**What gets installed:**
- react@18.2.0
- react-dom@18.2.0
- @vitejs/plugin-react@4.2.1
- vite (rolldown-vite)

### 3. Start Development Server
```powershell
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### 4. Open in Browser
Click the link or manually open: `http://localhost:5173`

---

## 🎯 Quick Test

Once the app loads:

1. **Add a weather card:**
   - City: "New York"
   - Country: "US"
   - Temperature: 22
   - Unit: Celsius
   - Condition: "Sunny"
   - Humidity: 65
   - Wind Speed: 15
   - Click "Add Weather Card"

2. **Verify it appears** in the grid below

3. **Refresh the page** - card should still be there (localStorage)

4. **Hover over the card** - should lift up smoothly

5. **Click the × button** - card should be removed

---

## 📸 Taking Screenshots

### Desktop Screenshot (1920x1080 or similar)
1. Add 3-6 weather cards
2. Make browser window full size
3. Take screenshot showing:
   - Header
   - Form
   - Grid of cards (3 columns)

### Mobile Screenshot (390x844 or similar)
1. Open Chrome DevTools (F12)
2. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
3. Select "iPhone 12 Pro" or similar
4. Take screenshot showing:
   - Header
   - Form (single column)
   - Cards (single column stack)

---

## 🎥 Screen Recording (30-45 seconds)

**Suggested script:**
1. Start with empty state visible (0-3s)
2. Fill form with weather data (3-10s)
3. Click "Add Weather Card" (10-12s)
4. Show card appearing in grid (12-15s)
5. Add 1-2 more cards quickly (15-25s)
6. Remove one card with × button (25-28s)
7. Refresh page to show persistence (28-35s)
8. Click "Clear All" and confirm (35-40s)
9. Show empty state again (40-45s)

**Tools for recording:**
- Windows: Xbox Game Bar (Win+G)
- OBS Studio (free)
- Screen to GIF (for GIF format)
- Loom (online tool)

---

## 🛠️ Troubleshooting

### Port 5173 already in use?
Vite will automatically use the next available port (5174, 5175, etc.)

### Module not found errors?
Run `npm install` again to ensure all dependencies are installed.

### React not rendering?
1. Check browser console for errors (F12)
2. Ensure main.jsx is loading (check Network tab)
3. Verify index.html points to main.jsx

### Styles not loading?
1. Check that weather.css exists in src/
2. Verify import in weather.jsx
3. Hard refresh browser (Ctrl+Shift+R)

---

## 📦 Building for Production

When ready to deploy:

```powershell
npm run build
```

This creates a `dist/` folder with optimized files:
- Minified JavaScript
- Optimized CSS
- Production-ready HTML

### Preview Production Build

```powershell
npm run preview
```

Opens the production build at `http://localhost:4173`

---

## 🔄 Making Changes

The app uses **Vite's Hot Module Replacement (HMR)**:
- Edit any .jsx or .css file
- Save
- Changes appear instantly in browser
- No manual refresh needed!

---

## 📁 Project Structure Overview

```
weather/
├── index.html              # HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite + React config
├── README.md              # Main documentation
├── REACT_GUIDE.md         # React-specific guide
├── IMPLEMENTATION_SUMMARY.md  # What was built
├── SETUP_INSTRUCTIONS.md  # This file
└── src/
    ├── main.jsx           # React entry (loads app)
    ├── weather.jsx        # Main Weather component
    ├── weather.css        # All component styles
    └── style-new.css      # Global app styles
```

---

## ✅ Verification Checklist

Before submitting, verify:

- [ ] App runs without errors
- [ ] Can add weather cards
- [ ] Can remove individual cards
- [ ] Can clear all cards
- [ ] Cards persist after refresh
- [ ] Validation shows error messages
- [ ] Responsive on mobile/desktop
- [ ] Hover effects work smoothly
- [ ] Weather icons display correctly
- [ ] Timestamp updates show "x min ago"
- [ ] Empty state displays when no cards
- [ ] Desktop screenshot taken
- [ ] Mobile screenshot taken
- [ ] Screen recording completed (30-45s)

---

## 🎓 Learning Resources

To understand the code better:

**React Concepts:**
- useState: State management in functional components
- useEffect: Side effects (localStorage, timers)
- Props: Passing data to child components
- Event handlers: onClick, onSubmit, onChange

**CSS Concepts:**
- CSS Grid: Responsive card layout
- Flexbox: Form and card internal layout
- Animations: @keyframes for smooth transitions
- Media queries: Responsive breakpoints
- CSS variables: Consistent theming

---

**Happy Coding! 🌤️**

Need help? Check README.md for detailed usage or REACT_GUIDE.md for React specifics.
