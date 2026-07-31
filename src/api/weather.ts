import { api } from './client'

export interface WeatherData {
  city: string
  country?: string
  temperature: number
  feelsLike: number
  condition: string
  description: string
  icon: string
  humidity: number
  windSpeed: number
  suggestion: string
}

export const weatherApi = {
  // Le backend fait office de proxy vers OpenWeather (API externe) :
  // la clé API n'est ainsi jamais exposée côté client.
  get: (city = 'Dakar') => api.get<WeatherData>(`/weather?city=${encodeURIComponent(city)}`),
}
