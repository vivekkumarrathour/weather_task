# 🌤️ Weather Cards Grid - Manual Entry

A beautiful, responsive weather card application that allows users to manually enter weather data and display it as elegant cards. Built with React and modern CSS, no external APIs or heavy libraries.

## ✨ Features

### Core Functionality
- **Manual Weather Entry**: Add weather information by filling out a simple form
- **Responsive Grid Layout**: Single column on mobile, 2-3 columns on larger screens
- **Local Persistence**: All cards are saved to localStorage and survive page refreshes
- **Real-time Updates**: "Time ago" timestamps update automatically
- **Card Management**: Remove individual cards or clear all at once
- **Empty State**: Helpful guidance when no cards exist

### Data Model
Each weather card includes:
- City name and country code
- Temperature with selectable unit (Celsius/Fahrenheit)
- "Feels like" temperature
- Weather condition with matching icon
- Humidity percentage
- Wind speed with unit selection (km/h, mph, m/s)
- Last updated timestamp ("x min ago")

### Weather Condition Icons
The app automatically displays appropriate emoji icons based on condition:
- ☀️ Clear/Sunny
- 🌧️ Rain
- ❄️ Snow
- ☁️ Cloudy
- ⛅ Partly Cloudy
- ⛈️ Thunderstorm
- 🌫️ Fog/Haze/Mist
- 💨 Windy

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Navigate to the project directory**:
   ```bash
   cd weather
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - The app will typically run at `http://localhost:5173`
   - The URL will be displayed in your terminal

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📱 Usage Guide

### Adding a Weather Card

1. Fill out the form at the top of the page:
   - **City** (Required): Enter the city name
   - **Country**: Optional 2-letter country code
   - **Temperature** (Required): Enter the temperature value
   - **Unit**: Select Celsius or Fahrenheit
   - **Feels Like**: Optional "feels like" temperature
   - **Condition**: Weather condition (e.g., Sunny, Rainy, Cloudy)
   - **Humidity**: Percentage between 0-100
   - **Wind Speed**: Wind speed value
   - **Wind Unit**: Select km/h, mph, or m/s

2. Click **"Add Weather Card"** button

3. The card will appear in the grid below

### Removing a Card

- Click the **×** button in the top-right corner of any card

### Clearing All Cards

1. Click the **"Clear All"** button
2. Confirm the action in the dialog

## ✅ Validation

The app includes comprehensive validation:
- City name is required
- Temperature must be a valid number
- Feels like must be a valid number
- Humidity must be between 0-100
- Wind speed must be a valid number
- Clear error messages for invalid input

## 🎨 Design Features

- **Modern UI**: Clean, contemporary design with soft shadows and rounded corners
- **Visual Hierarchy**: Large temperature display, readable city names, subtle metadata
- **Smooth Animations**: Hover effects with lift transition on cards
- **Consistent Typography**: Clear font hierarchy and spacing
- **Accessible**: Proper labels, good contrast, keyboard navigation support
- **Responsive**: Optimized for mobile, tablet, and desktop screens

## 🧪 Testing Scenarios

### Scenario 1: Basic Card Operations
1. Add 3 valid weather cards with different cities
2. Verify grid layout adjusts properly on different screen sizes
3. Remove the middle card
4. Confirm other cards remain intact

### Scenario 2: Persistence
1. Add several weather cards
2. Refresh the browser (F5 or Ctrl+R)
3. Verify all cards are still present

### Scenario 3: Validation
1. Try submitting with empty city name → See error message
2. Enter text in temperature field → See error message
3. Enter humidity > 100 → See error message
4. Verify error messages are clear and helpful

### Scenario 4: Clear All
1. Add multiple cards
2. Click "Clear All" button
3. Confirm in the dialog
4. Verify empty state is displayed

### Scenario 5: Edge Cases
1. Enter very long city names → Verify text wraps properly
2. Add card with minimal data (only required fields) → Verify display handles missing data
3. Test on mobile width (< 640px) → Verify single column layout
4. Test on desktop width (> 1024px) → Verify 3-column layout

## 📂 Project Structure

```
weather/
├── index.html          # Main HTML file
├── package.json        # Project dependencies & React
├── vite.config.js      # Vite configuration for React
├── README.md          # This file
├── public/            # Static assets
└── src/
    ├── main.jsx       # React app entry point
    ├── weather.jsx    # Main Weather component
    ├── weather.css    # Component styles
    └── style.css      # Global styles
```

## 🛠️ Technical Details

### Technologies Used
- **React 18**: Modern React with hooks (useState, useEffect)
- **CSS3**: Modern CSS with Grid, Flexbox, and animations
- **Vite**: Fast build tool and dev server with HMR
- **localStorage**: For persistent data storage

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ support required
- localStorage API required

## 🎯 Requirements Checklist

✅ Manual weather data entry  
✅ Beautiful card design with responsive grid  
✅ Local persistence (survives refresh)  
✅ Add, remove, and clear all operations  
✅ Empty state guidance  
✅ Validation with friendly error messages  
✅ Weather condition icons  
✅ "Time ago" timestamps  
✅ No external APIs or network calls  
✅ Fast load times  
✅ Accessible labels and controls  
✅ Smooth hover animations  
✅ Mobile responsive  

## 📸 Screenshots

### Desktop View
- See `screenshots/desktop.png` for full desktop layout
- Shows 3-column grid with multiple weather cards

### Mobile View
- See `screenshots/mobile.png` for mobile layout
- Shows single-column responsive design

### Screen Recording
- See `demo-video.mp4` for complete functionality demo
- Demonstrates add, remove, clear, and persistence features

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `src/style.css`:
```css
:root {
  --primary-color: #667eea;     /* Main accent color */
  --primary-hover: #5568d3;     /* Hover state */
  --bg-primary: #f8fafc;        /* Background */
  --bg-secondary: #ffffff;      /* Card background */
  /* ... more variables ... */
}
```

### Adding More Weather Icons
Edit the `weatherIcons` object in `src/main.js`:
```javascript
const weatherIcons = {
  yourCondition: '🌟',
  // Add more mappings
};
```

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Developer Notes

- No build step required for development (thanks to Vite)
- Hot module replacement for instant updates
- All data stored in browser localStorage
- Form automatically resets after successful submission
- Timestamps update every 60 seconds automatically

---

**Built with ❤️ using Vanilla JavaScript**
