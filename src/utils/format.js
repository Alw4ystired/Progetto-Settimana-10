// Funzioni di supporto per date, orari e valori meteo.
// Sono funzioni con lo stesso input e lo stesso output, non toccano lo stato.

const rtf = new Intl.RelativeTimeFormat('it', { numeric: 'auto' })

// ---------- Fuso orario della città ----------

// OpenWeather dà gli orari in secondi Unix (UTC) e il fuso della città come
// offset in secondi (es. Tokyo = 32400 = +9 ore). Se si somma l'offset e
// si formatta come se fosse UTC si ottiene l'ora locale della città stessa. Esempio: 1670841600 (UTC) + 32400 (Tokyo) = 1670874000 → 2022-12-12 12:00 a Tokyo.
export function cityDate(unixSeconds, tzOffset = 0) {
  return new Date((unixSeconds + tzOffset) * 1000)
}

export function formatCityTime(unixSeconds, tzOffset) {
  return cityDate(unixSeconds, tzOffset).toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  })
}

export function formatCityDay(unixSeconds, tzOffset, options = { weekday: 'short' }) {
  return cityDate(unixSeconds, tzOffset).toLocaleDateString('it-IT', { ...options, timeZone: 'UTC' })
}

export function formatShortDate(unixSeconds, tzOffset) {
  return cityDate(unixSeconds, tzOffset).toLocaleDateString('it-IT', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'UTC',
  })
}

// "6 ore fa", "tra 4 ore", "tra 25 minuti"
export function relativeFromNow(unixSeconds) {
  const diffMin = Math.round((unixSeconds * 1000 - Date.now()) / 60000)
  if (Math.abs(diffMin) < 60) return rtf.format(diffMin, 'minute')
  return rtf.format(Math.round(diffMin / 60), 'hour')
}

// "IT" → "Italia"
export function countryName(code) {
  if (!code) return ''
  try {
    return new Intl.DisplayNames(['it'], { type: 'region' }).of(code) ?? code
  } catch {
    return code
  }
}

export function capitalize(text = '') {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export const round1 = (n) => Math.round(n * 10) / 10
export const msToKmh = (ms) => round1(ms * 3.6) // OpenWeather dà il vento in m/s

// Tema di colore in base al codice meteo OpenWeather
export function weatherTheme(id, icon = '') {
  const night = icon.endsWith('n')
  if (id >= 200 && id < 300) return 'storm'
  if (id >= 300 && id < 600) return 'rain'
  if (id >= 600 && id < 700) return 'snow'
  if (id >= 700 && id < 800) return 'mist'
  if (id === 800) return night ? 'night' : 'clear'
  return night ? 'night' : 'clouds'
}

// ---------- Previsioni ----------

// Raggruppa le previsioni (una ogni 3 ore) per giorno locale della città
export function groupByDay(list, tzOffset) {
  const days = new Map()
  list.forEach((item) => {
    const key = cityDate(item.dt, tzOffset).toISOString().slice(0, 10) // "2026-12-12"
    if (!days.has(key)) days.set(key, [])
    days.get(key).push(item)
  })
  return [...days.entries()].map(([key, items]) => ({ key, items }))
}

// Riassunto di ogni giorno: min, max, icona di mezzogiorno, probabilità di pioggia
export function dailySummary(list, tzOffset, todayKey) {
  return groupByDay(list, tzOffset)
    .filter((day) => day.key !== todayKey) // oggi lo mostra già la card principale
    .slice(0, 5)
    .map(({ key, items }) => {
      // tra le previsioni del giorno prendo quella più vicina alle 12
      const midday = items.reduce((best, item) => {
        const h = cityDate(item.dt, tzOffset).getUTCHours()
        const bh = cityDate(best.dt, tzOffset).getUTCHours()
        return Math.abs(h - 12) < Math.abs(bh - 12) ? item : best
      })
      return {
        key,
        dt: midday.dt,
        min: Math.min(...items.map((i) => i.main.temp_min)),
        max: Math.max(...items.map((i) => i.main.temp_max)),
        icon: midday.weather[0].icon,
        description: midday.weather[0].description,
        pop: Math.round(Math.max(...items.map((i) => i.pop ?? 0)) * 100),
      }
    })
}

// Per ogni giorno successivo, la previsione più vicina all'ora attuale della città
export function sameHourNextDays(list, tzOffset, nowUnix, todayKey) {
  const targetHour = cityDate(nowUnix, tzOffset).getUTCHours()
  return groupByDay(list, tzOffset)
    .filter((day) => day.key !== todayKey)
    .slice(0, 5)
    .map(({ items }) =>
      items.reduce((best, item) => {
        const h = cityDate(item.dt, tzOffset).getUTCHours()
        const bh = cityDate(best.dt, tzOffset).getUTCHours()
        return Math.abs(h - targetHour) < Math.abs(bh - targetHour) ? item : best
      }),
    )
}