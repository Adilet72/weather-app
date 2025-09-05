import { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "./App.scss";

const mockWeather = {
  city: "Bishkek",
  country: "KG",
  temp: 22,
  description: "Ясно",
  humidity: 40,
  wind: 3,
};

const App = () => {
  const [city, setCity] = useState("Bishkek");
  const [weather, setWeather] = useState(mockWeather);

  const handleSearch = () => {
    // Тут пока просто заглушка
    setWeather({ ...mockWeather, city });
  };

  return (
    <div className="app">
      <h1>🌦 Weather App</h1>
      <div className="search">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Введите город..."
        />
        <button onClick={handleSearch}>Найти</button>
      </div>

      <WeatherCard weather={weather} />
    </div>
  );
};

export default App;
