import { useState } from "react";

function WeatherApp() {
  const [city, setCity] = useState("Karachi");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      const apiKey = "84d2c7951bca41f3a3c220813252509"; // Tumhari WeatherAPI key
      const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;
      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        setError("❌ City not found");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("⚠ Something went wrong!");
      setWeather(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🌤 Weather App</h2>

        {/* Input + Button */}
        <div className="flex items-center gap-2 mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={fetchWeather}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
          >
            Search
          </button>
        </div>

        {/* Weather Info */}
        {error && <p className="text-red-500 font-medium">{error}</p>}

        {weather && weather.location && (
          <div className="bg-gradient-to-r from-indigo-500 to-blue-400 text-white p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">
              {weather.location.name}, {weather.location.country}
            </h3>
            <div className="flex flex-col items-center mt-4">
              <img
                src={weather.current.condition.icon}
                alt="weather icon"
                className="w-20 h-20"
              />
              <p className="text-4xl font-bold">{weather.current.temp_c}°C</p>
              <p className="text-lg mt-2">{weather.current.condition.text}</p>
            </div>
            <div className="mt-4 flex justify-around text-sm">
              <p>💨 Wind: {weather.current.wind_kph} kph</p>
              <p>💧 Humidity: {weather.current.humidity}%</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;
