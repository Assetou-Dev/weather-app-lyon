import { useState, useEffect } from "react";
// Import des briques visuelles
import { MainCard } from "../components/MainCard";
import { ContentBox } from "../components/ContentBox";
import { Header } from "../components/Header";
import { DateAndTime } from "../components/DateAndTime";
import { MetricsBox } from "../components/MetricsBox";
import { UnitSwitch } from "../components/UnitSwitch";
import { LoadingScreen } from "../components/LoadingScreen";
import { ErrorScreen } from "../components/ErrorScreen";
import styles from "../styles/Home.module.css";

// 1. Fonctions outils pour traduire les codes Open-Meteo
const mapMeteoToIcon = (code) => {
  if (code === 0) return "01d";
  if (code >= 1 && code <= 3) return "02d";
  if (code >= 51 && code <= 67) return "10d";
  if (code >= 71 && code <= 77) return "13d";
  if (code >= 80 && code <= 82) return "09d";
  if (code >= 95) return "11d";
  return "03d"; 
};

export const App = () => {
  const [weatherData, setWeatherData] = useState();
  const [unitSystem, setUnitSystem] = useState("metric");

  // 2. LE MOTEUR : Récupère la météo toutes les heures
  useEffect(() => {
    const getData = async () => {
      try {
        // A. On va lire le fichier de configuration
        const configRes = await fetch("/config.json");
        const config = await configRes.json();

        // B. On appelle l'API Open-Meteo
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${config.lat}&longitude=${config.lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;
        const res = await fetch(url);
        const data = await res.json();

        // C. On adapte les données (On ajoute ce qui manque pour éviter les erreurs)
        setWeatherData({
          name: config.city,
          sys: { 
            country: "FR",
            sunrise: Math.floor(Date.now() / 1000) - 36000, // Ajouté pour MetricsBox
            sunset: Math.floor(Date.now() / 1000) + 36000   // Ajouté pour MetricsBox
          },
          dt: Math.floor(Date.now() / 1000),
          timezone: data.utc_offset_seconds,
          weather: [{ 
            description: "Météo en temps réel", 
            icon: mapMeteoToIcon(data.current_weather.weathercode) 
          }],
          main: {
            temp: data.current_weather.temperature,
            humidity: data.hourly.relativehumidity_2m[0],
            feels_like: data.current_weather.temperature, // Ajouté pour MainCard
            temp_min: data.current_weather.temperature,   // Ajouté
            temp_max: data.current_weather.temperature,   // Ajouté
            pressure: 1013,                                // Ajouté
          },
          wind: { speed: data.current_weather.windspeed },
          visibility: 10000,                               // Ajouté
        });
      } catch (error) {
        console.error("Erreur de chargement", error);
      }
    };

    getData(); 
    
    const interval = setInterval(getData, 3600000);
    return () => clearInterval(interval); 
  }, []);

  const changeSystem = () =>
    unitSystem === "metric" ? setUnitSystem("imperial") : setUnitSystem("metric");

  // 3. L'AFFICHAGE
  return weatherData ? (
    <div className={styles.wrapper}>
      <MainCard
        city={weatherData.name}
        country={weatherData.sys.country}
        description={weatherData.weather[0].description}
        iconName={weatherData.weather[0].icon}
        unitSystem={unitSystem}
        weatherData={weatherData}
      />
      <ContentBox>
        <Header>
          <DateAndTime weatherData={weatherData} unitSystem={unitSystem} />
        </Header>
        <MetricsBox weatherData={weatherData} unitSystem={unitSystem} />
        <UnitSwitch onClick={changeSystem} unitSystem={unitSystem} />
      </ContentBox>
    </div>
  ) : (
    <LoadingScreen loadingMessage="Chargement des données transport..." />
  );
};

export default App;