import { useState } from "react";
import Weather from "./Weather";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "dcc44838e65f4b06f10d12a41e21fe22"; // replace with your key

  // Fetch weather function
  const fetchWeather = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  // Dynamic background based on weather
  const getBackgroundColor = () => {
    if (!weather) return "#B3E5FC"; // default dark
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("cloud")) return "#B0BEC5";
    if (main.includes("rain") || main.includes("drizzle") || main.includes("thunder")) return "#4A90E2";
    if (main.includes("snow")) return "#E0F7FA";
    if (main.includes("clear")) return "#FFD93D";
    if (main.includes("mist") || main.includes("fog")) return "#90A4AE";
    return "#263238";
  };

  return (
    <div
      style={{
        textAlign: "center",
        minHeight: "100vh",
        paddingTop: "50px",
        backgroundColor: getBackgroundColor(),
        transition: "background-color 0.5s ease",
        color: "#333"
      }}
    >
      <h1>Weather App</h1>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
        style={{ padding: "8px", marginRight: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button
        onClick={fetchWeather}
        style={{ padding: "8px 12px", borderRadius: "5px", border: "none", backgroundColor: "#4A90E2", color: "#fff", cursor: "pointer" }}
      >
        Get Weather
      </button>

      <Weather weatherData={weather} />
    </div>
  );
}

export default App;
