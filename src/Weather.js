function Weather({ weatherData }) {
  if (!weatherData || weatherData.cod !== 200) return null;

  return (
    <div>
      <h2>{weatherData.name}</h2>
      <p>{weatherData.weather[0].description}</p>
      <p>{Math.round(weatherData.main.temp)}°C</p>
      <img
        src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
        alt="weather icon"
      />
    </div>
  );
}

export default Weather;