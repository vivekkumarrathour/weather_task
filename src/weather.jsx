import React, { useState, useEffect } from 'react';
import './weather.css';

// Weather condition icons mapping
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

// Get weather icon based on condition
const getWeatherIcon = (condition) => {
  if (!condition) return weatherIcons.default;
  const lower = condition.toLowerCase();
  for (const key in weatherIcons) {
    if (lower.includes(key)) {
      return weatherIcons[key];
    }
  }
  return weatherIcons.default;
};

// Format time ago
const formatTimeAgo = (timestamp) => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  return `${days} day${days > 1 ? 's' : ''} ago`;
};

// Weather Card Component
const WeatherCard = ({ card, index, onRemove }) => {
  const [timeAgo, setTimeAgo] = useState(formatTimeAgo(card.timestamp));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeAgo(formatTimeAgo(card.timestamp));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [card.timestamp]);

  const icon = getWeatherIcon(card.condition);
  const temp = card.temperature ? Math.round(Number(card.temperature)) : '--';
  const feelsLike = card.feelsLike ? Math.round(Number(card.feelsLike)) : '--';
  const humidity = card.humidity ? Number(card.humidity).toFixed(0) : '--';
  const windSpeed = card.windSpeed ? Number(card.windSpeed).toFixed(1) : '--';

  return (
    <div className="weather-card">
      <button 
        className="remove-btn" 
        onClick={() => onRemove(index)}
        aria-label="Remove card"
      >
        ×
      </button>
      <div className="card-icon">{icon}</div>
      <div className="card-location">
        <h2>{card.city}{card.country ? `, ${card.country}` : ''}</h2>
      </div>
      <div className="card-temp">
        <span className="temp-value">{temp}</span>
        <span className="temp-unit">°{card.unit || 'C'}</span>
      </div>
      <div className="card-feels-like">
        Feels like {feelsLike}°{card.unit || 'C'}
      </div>
      <div className="card-condition">{card.condition || 'N/A'}</div>
      <div className="card-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{windSpeed} {card.windUnit || 'km/h'}</span>
        </div>
      </div>
      <div className="card-timestamp">{timeAgo}</div>
    </div>
  );
};

// Empty State Component
const EmptyState = () => (
  <div className="empty-state">
    <div className="empty-icon">🌍</div>
    <h2>No weather cards yet</h2>
    <p>
      Add your first weather card by filling out the form above. 
      Enter details like city, temperature, and conditions to create beautiful weather cards.
    </p>
  </div>
);

// Main Weather App Component
const Weather = () => {
  const [cards, setCards] = useState([]);
  const [formData, setFormData] = useState({
    city: '',
    country: '',
    temperature: '',
    unit: 'C',
    feelsLike: '',
    condition: '',
    humidity: '',
    windSpeed: '',
    windUnit: 'km/h'
  });
  const [error, setError] = useState('');

  // Load cards from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('weather-cards');
      if (stored) {
        setCards(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading cards:', e);
    }
  }, []);

  // Save cards to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('weather-cards', JSON.stringify(cards));
    } catch (e) {
      console.error('Error saving cards:', e);
    }
  }, [cards]);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Validate form data
  const validateForm = () => {
    const errors = [];

    if (!formData.city || formData.city.trim() === '') {
      errors.push('City is required');
    }

    if (formData.temperature && isNaN(Number(formData.temperature))) {
      errors.push('Temperature must be a number');
    }

    if (formData.feelsLike && isNaN(Number(formData.feelsLike))) {
      errors.push('Feels like must be a number');
    }

    if (formData.humidity && (isNaN(Number(formData.humidity)) || Number(formData.humidity) < 0 || Number(formData.humidity) > 100)) {
      errors.push('Humidity must be a number between 0 and 100');
    }

    if (formData.windSpeed && isNaN(Number(formData.windSpeed))) {
      errors.push('Wind speed must be a number');
    }

    return errors;
  };

  // Show error message
  const showError = (message) => {
    setError(message);
    setTimeout(() => {
      setError('');
    }, 5000);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate
    const errors = validateForm();
    if (errors.length > 0) {
      showError(errors.join('. '));
      return;
    }

    // Create new card
    const newCard = {
      ...formData,
      city: formData.city.trim(),
      country: formData.country.trim(),
      timestamp: Date.now()
    };

    // Add card
    setCards(prev => [...prev, newCard]);

    // Reset form
    setFormData({
      city: '',
      country: '',
      temperature: '',
      unit: 'C',
      feelsLike: '',
      condition: '',
      humidity: '',
      windSpeed: '',
      windUnit: 'km/h'
    });
  };

  // Remove a card
  const removeCard = (index) => {
    setCards(prev => prev.filter((_, i) => i !== index));
  };

  // Clear all cards
  const clearAllCards = () => {
    if (window.confirm('Are you sure you want to remove all weather cards? This action cannot be undone.')) {
      setCards([]);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🌤️ Weather Cards</h1>
        <p className="subtitle">Create beautiful weather cards with manual entry</p>
      </header>

      <form className="weather-form" onSubmit={handleSubmit}>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="city">City *</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="e.g., New York"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleInputChange}
              placeholder="e.g., US"
              maxLength="2"
            />
          </div>

          <div className="form-group">
            <label htmlFor="temperature">Temperature *</label>
            <input
              type="number"
              id="temperature"
              name="temperature"
              value={formData.temperature}
              onChange={handleInputChange}
              placeholder="e.g., 25"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="unit">Unit</label>
            <select
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleInputChange}
            >
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="feelsLike">Feels Like</label>
            <input
              type="number"
              id="feelsLike"
              name="feelsLike"
              value={formData.feelsLike}
              onChange={handleInputChange}
              placeholder="e.g., 23"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="condition">Condition</label>
            <input
              type="text"
              id="condition"
              name="condition"
              value={formData.condition}
              onChange={handleInputChange}
              placeholder="e.g., Sunny, Rainy"
            />
          </div>

          <div className="form-group">
            <label htmlFor="humidity">Humidity (%)</label>
            <input
              type="number"
              id="humidity"
              name="humidity"
              value={formData.humidity}
              onChange={handleInputChange}
              placeholder="e.g., 65"
              min="0"
              max="100"
            />
          </div>

          <div className="form-group">
            <label htmlFor="windSpeed">Wind Speed</label>
            <input
              type="number"
              id="windSpeed"
              name="windSpeed"
              value={formData.windSpeed}
              onChange={handleInputChange}
              placeholder="e.g., 15"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label htmlFor="windUnit">Wind Unit</label>
            <select
              id="windUnit"
              name="windUnit"
              value={formData.windUnit}
              onChange={handleInputChange}
            >
              <option value="km/h">km/h</option>
              <option value="mph">mph</option>
              <option value="m/s">m/s</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Add Weather Card
          </button>
          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={clearAllCards}
          >
            Clear All
          </button>
        </div>
      </form>

      {cards.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="cards-container">
          {cards.map((card, index) => (
            <WeatherCard
              key={`${card.city}-${card.timestamp}`}
              card={card}
              index={index}
              onRemove={removeCard}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Weather;
