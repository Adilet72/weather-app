import "./WeatherCard.scss";

const WeatherCard = ({ weather }) => {
    return (
        <div className="weather-card">
            <h2>
                {weather.city}, {weather.country}
            </h2>
            <p className="temp">{Math.round(weather.temp)}°C</p>
            <p>{weather.description}</p>
            <p>💧 Влажность: {weather.humidity}%</p>
            <p>🌬 Ветер: {weather.wind} м/с</p>
        </div>
    );
};

export default WeatherCard;
