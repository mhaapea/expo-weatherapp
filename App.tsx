import { StatusBar } from 'expo-status-bar';
import { Text, View, Image, TextInput, Button } from 'react-native';
import styles from './styles';
import type { WeatherResponse } from './types/weatherTypes';
import { useState, useEffect } from 'react';

const api_key = process.env.EXPO_PUBLIC_API_KEY
//const api_key = '';

export default function App() {

  const [weather, setWeather] = useState<WeatherResponse>();
  const [loading, setLoading] = useState<Boolean>(true);
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);


  // sivun latauksen yhteydessä lataa tiedot esimerkkikaupungista Zocca

  useEffect(() => {
    async function getWeather(): Promise<void> {
      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=${api_key}&units=metric`
        )
        if (!response.ok) {
          setError('Error fetching data');
          console.error(`Error fetching data: ${response.status} ${response.statusText}`)
          return;
        }

        const data: WeatherResponse = await response.json();
        setWeather(data);
        setError('');
      } catch (error) {
        setError('Error fetching data');
      }
      setLoading(false);
    }
    getWeather();
  }, []);

  // ladataan muu kaupunki input hakukentässä
  async function handleFetch(city: string) {
    const cityName=city.trim();
    if (!cityName) {
      setError('Anna sijainti');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${api_key}&units=metric`
      );
      if (!response.ok) {
        setError('Error getting location');
        console.error(`Error getting location: ${response.status} ${response.statusText}`);
        return;
      }

      const data: WeatherResponse = await response.json();
      setWeather(data);
    } catch (error) {
      console.error('Error getting data', error);
      setError(error instanceof Error ? error.message: 'Could not fetch data');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Ladataan...</Text>
      </View>
    )
  }
  
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Sää sovellus</Text>
      <Text style={styles.description}>
        Kirjoita kaupungin nimi hakukenttään hakeaksesi säätiedot
      </Text>
      <View style={styles.row}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder = 'Sijainti'
      />
      <Button title='Hae' onPress={() => handleFetch(input)}></Button>
      </View>
      <Text style={styles.text}>Sää paikassa {weather?.name}</Text>
      <Text style={styles.text}>Lämpötila: {weather?.main.temp}</Text>
      <Text style={styles.text}>Tuntuu: {weather?.main.feels_like}</Text>
      <Text style={styles.text}>Tuuli {weather?.wind.speed} m/s</Text>
      <Text style={styles.description}>
        ({weather?.weather[0].description})
        </Text>
    </View>
  );
}
