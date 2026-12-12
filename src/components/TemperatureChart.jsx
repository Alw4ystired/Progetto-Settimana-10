import { useEffect, useRef } from 'react'
import { Card } from 'react-bootstrap'
import {
  CategoryScale,
  Chart,
  Filler,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js'
import { cityDate, formatShortDate, round1, sameHourNextDays } from '../utils/format'

// Registra solo i pezzi di Chart.js che servono (grafico a linea)
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)

// Grafico a linea delle temperature (https://www.chartjs.org/docs/latest/)
// useRef dà il riferimento al <canvas> su cui Chart.js disegna.
const TemperatureChart = ({ previsioni, timezone, title }) => {
  const canvasRef = useRef(null)

  useEffect(() => {
    // Per ogni giorno prossimo, la previsione più vicina all'ora attuale della città
    const now = Math.floor(Date.now() / 1000)
    const todayKey = cityDate(now, timezone).toISOString().slice(0, 10)
    const punti = sameHourNextDays(previsioni, timezone, now, todayKey)
    if (!canvasRef.current || punti.length === 0) return // niente canvas o niente dati: non disegno

    const chart = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: punti.map((p) => formatShortDate(p.dt, timezone)), // "12/12", "13/12"…
        datasets: [
          {
            label: 'Temperatura',
            data: punti.map((p) => round1(p.main.temp)),
            borderColor: '#ffb547',
            borderWidth: 3,
            tension: 0.4, // linea morbida invece che spezzata
            fill: true,
            pointBackgroundColor: '#ffb547',
            pointBorderColor: '#101a2c',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
            // Sfumatura sotto la linea. Al primo disegno chartArea non esiste ancora.
            backgroundColor: (context) => {
              const { ctx, chartArea } = context.chart
              if (!chartArea) return 'rgba(255,181,71,0.2)'
              const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
              gradient.addColorStop(0, 'rgba(255,181,71,0.45)')
              gradient.addColorStop(1, 'rgba(61,214,198,0.02)')
              return gradient
            },
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false, // usa l'altezza del contenitore
        interaction: { mode: 'index', intersect: false },
        plugins: {
          tooltip: { callbacks: { label: (item) => ` ${item.formattedValue} °C` } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: 'rgba(230,236,245,0.7)' } },
          y: {
            grace: '15%', // un po' di spazio sopra e sotto la linea
            grid: { color: 'rgba(255,255,255,0.07)' },
            ticks: { color: 'rgba(230,236,245,0.7)', callback: (v) => `${v}°` },
          },
        },
      },
    })

    // Cleanup: distrugge il grafico quando cambiano i dati o si esce dalla pagina
    return () => chart.destroy()
  }, [previsioni, timezone])

  return (
    <Card className="h-100">
      {/* colonna flex: titolo in alto, il grafico prende tutto il resto dell'altezza */}
      <Card.Body className="d-flex flex-column">
        <Card.Title as="h2" className="h5">
          {title}
        </Card.Title>
        {/* Con maintainAspectRatio: false il contenitore DEVE avere un'altezza: la decide .chart-area in App.css */}
        <div className="chart-area">
          {previsioni.length > 0 ? <canvas ref={canvasRef} /> : <p className="mb-0">Nessuna previsione disponibile.</p>}
        </div>
      </Card.Body>
    </Card>
  )
}

export default TemperatureChart