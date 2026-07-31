import { useEffect, useState } from 'react'
import { weatherApi, WeatherData } from '../../api/weather'

// Icônes OpenWeather -> emoji (évite une dépendance externe pour un simple pictogramme)
const ICON_MAP: Record<string, string> = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '❄️', '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️',
}

export function WeatherWidget({ city = 'Dakar' }: { city?: string }) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    weatherApi
      .get(city)
      .then(data => { if (!cancelled) setWeather(data) })
      .catch(err => { if (!cancelled) setError(err.message || 'Météo indisponible') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [city])

  return (
    <div className="glass rounded-2xl p-5">
      <h3 className="font-display text-sm font-semibold text-white mb-4">Météo · {city}</h3>

      {loading && <div className="text-ink-500 text-xs font-body">Chargement…</div>}

      {!loading && error && (
        <div className="text-ink-500 text-xs font-body">
          Météo indisponible pour le moment.
          <div className="text-ink-600 mt-1">{error}</div>
        </div>
      )}

      {!loading && weather && (
        <div>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{ICON_MAP[weather.icon] ?? '🌤️'}</span>
            <div>
              <div className="font-display text-2xl font-bold text-white">{weather.temperature}°C</div>
              <div className="text-ink-400 text-xs font-body capitalize">{weather.description}</div>
            </div>
          </div>
          <div className="flex gap-4 mt-3 text-xs font-body text-ink-500">
            <span>Ressenti {weather.feelsLike}°C</span>
            <span>Humidité {weather.humidity}%</span>
          </div>
          <p className="text-lime-200/80 text-xs font-body mt-3 border-t border-white/5 pt-3">
            💡 {weather.suggestion}
          </p>
        </div>
      )}
    </div>
  )
}
