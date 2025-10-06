
import React, { useEffect, useState } from "react";

export default function Api() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const lat = -24.7859;
    const lon = -65.4117;

    
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error al cargar datos:", err));
  }, []);

  const getWeatherIcon = (code) => {
    
    if (code === 0) return "☀️";
    if (code === 1 || code === 2) return "🌤️";
    if (code === 3) return "☁️";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌦️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌧️";
    if (code >= 95) return "⛈️";
    return "🌡️";
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>🌍 Clima actual en Salta Capital</h2>
      {loading ? (
        <p>Cargando datos...</p>
      ) : (
        <>
          <p style={{ fontSize: "50px" }}>{getWeatherIcon(data.current.weather_code)}</p>
          <p><strong>Temperatura:</strong> {data.current.temperature_2m} °C</p>
          <p><strong>Humedad:</strong> {data.current.relative_humidity_2m} %</p>
          <p><strong>Viento:</strong> {data.current.wind_speed_10m} km/h</p>
          <p style={{ fontSize: "12px", color: "gray" }}>
            Fuente: <a href="https://open-meteo.com" target="_blank" rel="noreferrer">Open-Meteo</a>
          </p>
        </>
      )}
    </div>
  );
}
