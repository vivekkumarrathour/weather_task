import React from 'react'
import ReactDOM from 'react-dom/client'
import Weather from './weather.jsx'
import './style.css'

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <Weather />
  </React.StrictMode>,
)

// Remove old vanilla JS code below
/*
// Local Storage Key
const STORAGE_KEY = 'weather-cards';

// Weather condition icons (using Unicode symbols)
const weatherIcons = {
  clear: '☀️',
  sunny: '☀️',
  rain: '🌧️',
  rainy: '🌧️',
  drizzle: '🌦️',
  snow: '❄️',
  snowy: '❄️',
  cloud: '☁️',
  cloudy: '☁️',
  partly: '⛅',
  storm: '⛈️',
  thunderstorm: '⛈️',
  thunder: '⛈️',
  fog: '🌫️',
  foggy: '🌫️',
  haze: '🌫️',
  mist: '🌫️',
  wind: '💨',
  windy: '💨',
  default: '☀️'
};

// Get icon based on condition text
function getWeatherIcon(condition) {
  if (!condition) return weatherIcons.default;
  const lower = condition.toLowerCase();
  for (const key in weatherIcons) {
    if (lower.includes(key)) {
      return weatherIcons[key];
    }
  }
  return weatherIcons.default;
}

// Load cards from localStorage
function loadCards() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error('Error loading cards:', e);
    return [];
  }
}

// Save cards to localStorage
function saveCards(cards) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (e) {
    console.error('Error saving cards:', e);
  }
}

// Format time as "x min ago" or "x hours ago"
function formatTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

// Validate form data
function validateForm(data) {
  const errors = [];

  if (!data.city || data.city.trim() === '') {
    errors.push('City is required');
  }

  if (data.temperature && isNaN(Number(data.temperature))) {
    errors.push('Temperature must be a number');
  }

  if (data.feelsLike && isNaN(Number(data.feelsLike))) {
    errors.push('Feels like must be a number');
  }

  if (data.humidity && (isNaN(Number(data.humidity)) || Number(data.humidity) < 0 || Number(data.humidity) > 100)) {
    errors.push('Humidity must be a number between 0 and 100');
  }

  if (data.windSpeed && isNaN(Number(data.windSpeed))) {
    errors.push('Wind speed must be a number');
  }

  return errors;
}

// Create a weather card element
function createCardElement(card, index) {
  const cardDiv = document.createElement('div');
  cardDiv.className = 'weather-card';
  cardDiv.setAttribute('data-index', index);

  const icon = getWeatherIcon(card.condition);
  const temp = card.temperature ? Math.round(Number(card.temperature)) : '--';
  const feelsLike = card.feelsLike ? Math.round(Number(card.feelsLike)) : '--';
  const humidity = card.humidity ? Number(card.humidity).toFixed(0) : '--';
  const windSpeed = card.windSpeed ? Number(card.windSpeed).toFixed(1) : '--';
  const timeAgo = formatTimeAgo(card.timestamp);

  cardDiv.innerHTML = `
    <button class="remove-btn" aria-label="Remove card" data-index="${index}">×</button>
    <div class="card-icon">${icon}</div>
    <div class="card-location">
      <h2>${card.city}${card.country ? `, ${card.country}` : ''}</h2>
    </div>
    <div class="card-temp">
      <span class="temp-value">${temp}</span>
      <span class="temp-unit">°${card.unit || 'C'}</span>
    </div>
    <div class="card-feels-like">Feels like ${feelsLike}°${card.unit || 'C'}</div>
    <div class="card-condition">${card.condition || 'N/A'}</div>
    <div class="card-details">
      <div class="detail-item">
        <span class="detail-label">Humidity</span>
        <span class="detail-value">${humidity}%</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">Wind</span>
        <span class="detail-value">${windSpeed} ${card.windUnit || 'km/h'}</span>
      </div>
    </div>
    <div class="card-timestamp">${timeAgo}</div>
  `;

  return cardDiv;
}

// Render cards
function renderCards() {
  const cards = loadCards();
  const container = document.getElementById('cards-container');
  const emptyState = document.getElementById('empty-state');

  if (cards.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'flex';
  } else {
    emptyState.style.display = 'none';
    container.innerHTML = '';
    cards.forEach((card, index) => {
      const cardElement = createCardElement(card, index);
      container.appendChild(cardElement);
    });
  }

  // Update timestamps every minute
  updateTimestamps();
}

// Update timestamps
function updateTimestamps() {
  const cards = loadCards();
  const cardElements = document.querySelectorAll('.weather-card');
  cardElements.forEach((element, index) => {
    if (cards[index]) {
      const timestampEl = element.querySelector('.card-timestamp');
      if (timestampEl) {
        timestampEl.textContent = formatTimeAgo(cards[index].timestamp);
      }
    }
  });
}

// Show error message
function showError(message) {
  const errorDiv = document.getElementById('error-message');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  setTimeout(() => {
    errorDiv.style.display = 'none';
  }, 5000);
}

// Add card
function addCard(event) {
  event.preventDefault();
  
  const formData = {
    city: document.getElementById('city').value.trim(),
    country: document.getElementById('country').value.trim(),
    temperature: document.getElementById('temperature').value.trim(),
    unit: document.getElementById('unit').value,
    feelsLike: document.getElementById('feels-like').value.trim(),
    condition: document.getElementById('condition').value.trim(),
    humidity: document.getElementById('humidity').value.trim(),
    windSpeed: document.getElementById('wind-speed').value.trim(),
    windUnit: document.getElementById('wind-unit').value,
    timestamp: Date.now()
  };

  // Validate
  const errors = validateForm(formData);
  if (errors.length > 0) {
    showError(errors.join('. '));
    return;
  }

  // Add to storage
  const cards = loadCards();
  cards.push(formData);
  saveCards(cards);

  // Reset form
  event.target.reset();

  // Re-render
  renderCards();
}

// Remove card
function removeCard(index) {
  const cards = loadCards();
  cards.splice(index, 1);
  saveCards(cards);
  renderCards();
}

// Clear all cards
function clearAllCards() {
  if (confirm('Are you sure you want to remove all weather cards? This action cannot be undone.')) {
    saveCards([]);
    renderCards();
  }
}

// Initialize app
function init() {
  // Create app HTML
  document.querySelector('#app').innerHTML = `
    <div class="container">
      <header class="header">
        <h1>🌤️ Weather Cards</h1>
        <p class="subtitle">Create beautiful weather cards with manual entry</p>
      </header>

      <form id="weather-form" class="weather-form">
        <div id="error-message" class="error-message"></div>
        
        <div class="form-grid">
          <div class="form-group">
            <label for="city">City *</label>
            <input type="text" id="city" name="city" placeholder="e.g., New York" required />
          </div>

          <div class="form-group">
            <label for="country">Country</label>
            <input type="text" id="country" name="country" placeholder="e.g., US" maxlength="2" />
          </div>

          <div class="form-group">
            <label for="temperature">Temperature *</label>
            <input type="number" id="temperature" name="temperature" placeholder="e.g., 25" step="0.1" />
          </div>

          <div class="form-group">
            <label for="unit">Unit</label>
            <select id="unit" name="unit">
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
            </select>
          </div>

          <div class="form-group">
            <label for="feels-like">Feels Like</label>
            <input type="number" id="feels-like" name="feels-like" placeholder="e.g., 23" step="0.1" />
          </div>

          <div class="form-group">
            <label for="condition">Condition</label>
            <input type="text" id="condition" name="condition" placeholder="e.g., Sunny, Rainy" />
          </div>

          <div class="form-group">
            <label for="humidity">Humidity (%)</label>
            <input type="number" id="humidity" name="humidity" placeholder="e.g., 65" min="0" max="100" />
          </div>

          <div class="form-group">
            <label for="wind-speed">Wind Speed</label>
            <input type="number" id="wind-speed" name="wind-speed" placeholder="e.g., 15" step="0.1" />
          </div>

          <div class="form-group">
            <label for="wind-unit">Wind Unit</label>
            <select id="wind-unit" name="wind-unit">
              <option value="km/h">km/h</option>
              <option value="mph">mph</option>
              <option value="m/s">m/s</option>
            </select>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Add Weather Card</button>
          <button type="button" id="clear-all-btn" class="btn btn-secondary">Clear All</button>
        </div>
      </form>

      <div id="empty-state" class="empty-state">
        <div class="empty-icon">🌍</div>
        <h2>No weather cards yet</h2>
        <p>Add your first weather card by filling out the form above. Enter details like city, temperature, and conditions to create beautiful weather cards.</p>
      </div>

      <div id="cards-container" class="cards-container"></div>
    </div>
  `;

  // Attach event listeners
  document.getElementById('weather-form').addEventListener('submit', addCard);
  document.getElementById('clear-all-btn').addEventListener('click', clearAllCards);
  
  // Event delegation for remove buttons
  document.getElementById('cards-container').addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
      const index = parseInt(e.target.getAttribute('data-index'));
      removeCard(index);
    }
  });

  // Initial render
  renderCards();

  // Update timestamps every minute
  setInterval(updateTimestamps, 60000);
}

// Start the app
init();
