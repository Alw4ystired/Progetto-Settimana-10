# 🌤️ Progetto settimana 10 - EpiMeteo

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.0-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-8.5.4-CA4245?logo=reactrouter&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-2.10.10-41E0FD?logo=reactbootstrap&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.6.3-FF6384?logo=chartdotjs&logoColor=white)
![React Icons](https://img.shields.io/badge/React%20Icons-5.7.0-E91E63?logo=react&logoColor=white)
![OpenWeatherMap](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B)

**App meteo in React**: cerca il meteo di qualsiasi città del mondo con i dati di **OpenWeatherMap**. Ha una ricerca con i suggerimenti delle città, le città preferite in home e una pagina di dettaglio con meteo attuale, alba e tramonto, statistiche, grafico delle temperature e previsioni dei prossimi giorni.

Progetto settimanale del modulo React (Settimana 10) del corso AI Full-Stack Developer FS0326 di Epicode.

---

## 📸 Screenshots

### 🏠 Homepage

Le città preferite caricano ognuna il proprio meteo, con colori e icone che cambiano in base al tempo (qui di sera: cielo sereno con la luna e poche nuvole).

<p align="center">
  <img src="src/assets/img/homepage.png" alt="Homepage di EpiMeteo con l'header e le card delle città preferite" width="100%">
</p>

### 🔍 Ricerca con suggerimenti

Mentre si scrive compare il menu delle città con lo stesso nome, con regione e paese: niente più Roma, Texas al posto di Roma, Italia.

<p align="center">
  <img src="src/assets/img/ricerca.png" alt="Menu a tendina con i suggerimenti per Roma: Italia, Texas, Australia, Romania e Argentina" width="100%">
</p>

### 🌡️ Pagina di dettaglio

Meteo attuale con l'ora locale della città, alba e tramonto, quattro statistiche con la variazione prevista nelle prossime 3 ore e, in basso, grafico e prossimi giorni.

<p align="center">
  <img src="src/assets/img/dettaglio.png" alt="Pagina di dettaglio di Cecina con card principale, alba e tramonto, statistiche, grafico e prossimi giorni" width="100%">
</p>

### 📈 Grafico delle temperature e prossimi giorni

A sinistra la temperatura prevista alla stessa ora nei prossimi giorni (Chart.js); a destra minima, massima e probabilità di pioggia, con le barre su una scala comune per confrontare i giorni a colpo d'occhio.

<p align="center">
  <img src="src/assets/img/grafici.png" alt="Grafico a linea delle temperature e lista dei prossimi giorni con le barre minima-massima" width="100%">
</p>

### ⚠️ Città non trovata dalla ricerca

Se la città cercata non esiste si resta sulla pagina in cui si era, e sopra compare un avviso che si può chiudere.

<p align="center">
  <img src="src/assets/img/citta%20non%20trovata.png" alt="Avviso rosso Città non trovata sotto l'header" width="100%">
</p>

### 🧭 Città inesistente nell'indirizzo

Aprendo direttamente un indirizzo come `/meteo/pippo`, la pagina di dettaglio mostra l'errore con il bottone «Riprova» e il link per tornare alla home, invece di uno schermo bianco.

<p align="center">
  <img src="src/assets/img/404.png" alt="Messaggio di errore Città non trovata con i bottoni Riprova e Torna alla home" width="100%">
</p>

---

## 📑 Indice

- [Tecnologie](#-tecnologie)
- [Avvio del progetto](#-avvio-del-progetto)
- [Rotte](#️-rotte)
- [Funzionalità](#-funzionalità)
- [Il grafico con Chart.js](#-il-grafico-con-chartjs)
- [Gestione degli errori](#️-gestione-degli-errori)
- [Struttura del progetto](#-struttura-del-progetto)
- [Note tecniche](#-note-tecniche)
- [Autore](#-autore)

---

## 🧰 Tecnologie

| Strumento | Uso |
|---|---|
| **React 19** | Interfaccia a componenti funzione con gli hook (`useState`, `useEffect`, `useRef`) |
| **Vite 8** | Server di sviluppo e build |
| **React Router 8** | Rotte, rotta dinamica `/meteo/:cityName`, layout condiviso con `<Outlet />`, `Link`, `NavLink`, `useNavigate`, `useParams`, `useLocation` |
| **React Bootstrap / Bootstrap 5.3** | Griglia, Form, Button, Alert, Spinner, ListGroup e Card (tema scuro con `data-bs-theme="dark"`) |
| **Chart.js** | Grafico a linea delle temperature dei prossimi giorni |
| **react-icons** | Icone del meteo (Weather Icons) e dell'interfaccia (Feather) |
| **OpenWeatherMap API** | Meteo attuale (`/weather`), previsioni a 5 giorni (`/forecast`) e suggerimenti delle città (Geocoding API) |
| **oxlint** | Linter |

---

## 🚀 Avvio del progetto

1. **Installa le dipendenze**
   ```bash
   npm install
   ```

2. **Crea il file `.env`** nella cartella principale del progetto (accanto a `package.json`) con la tua chiave di OpenWeatherMap:
   ```
   VITE_WEATHER_API_KEY=la_tua_chiave
   ```
   La chiave si ottiene gratis registrandosi su [openweathermap.org](https://openweathermap.org/api). Una chiave appena creata può impiegare fino a un paio d'ore ad attivarsi: nel frattempo l'app mostra il messaggio "Chiave API non valida o non ancora attiva".
   Il file `.env` è escluso da Git tramite `.gitignore`, quindi la chiave non viene pubblicata. Dopo ogni modifica al `.env` va riavviato il server di sviluppo.

3. **Avvia il server di sviluppo**
   ```bash
   npm run dev
   ```
   L'app è disponibile su `http://localhost:5173`.

Altri comandi:

| Comando | Cosa fa |
|---|---|
| `npm run build` | Crea la versione ottimizzata nella cartella `dist` |
| `npm run preview` | Serve in locale la build, per controllarla prima di pubblicarla |
| `npm run lint` | Controlla il codice con oxlint |

---

## 🗺️ Rotte

| Indirizzo | Pagina |
|---|---|
| `/` | Home con le città preferite |
| `/meteo/:cityName` | Dettaglio della città (es. `/meteo/Palermo`) |
| `*` | Pagina 404 con i link "Torna al meteo" e "Vai alla home" |

Header e footer sono condivisi da tutte le pagine: la rotta genitore mostra il `Layout` e la pagina corrente compare al posto di `<Outlet />`.

---

## ✅ Funzionalità

### 🧭 Header (su tutte le pagine)

- Logo **EpiMeteo** con icona del sole e la data di oggi; cliccandolo si torna alla home.
- **Header sticky**: resta in alto mentre si scorre la pagina, con uno sfondo semitrasparente che sfoca il contenuto che gli passa sotto (effetto vetro).
- Barra di ricerca sempre disponibile (vedi [Ricerca](#-ricerca)).
- Scorciatoie alle città preferite: la città aperta viene evidenziata in automatico con `NavLink`.

### 🔍 Ricerca

- La ricerca parte con **Invio** o con il bottone **Cerca**, mai a ogni lettera.
- **Suggerimenti mentre si scrive**: dalla seconda lettera compare un menu a tendina con fino a 5 città dallo stesso nome, con regione e paese (es. *Roma — Lazio, Italia* e *Rome — Georgia, Stati Uniti*). Scegliendone una si cerca "nome,paese", così non ci sono ambiguità.
- La richiesta dei suggerimenti parte solo quando si smette di scrivere per 300 ms, e quella precedente viene annullata.
- Il menu si chiude con **Esc**, cliccando fuori o scegliendo una città.
- **X dentro il campo** per cancellare il testo: compare solo quando c'è qualcosa da cancellare e lascia il cursore nel campo.
- Prima di cambiare pagina l'app controlla che la città esista: se non esiste si resta sulla pagina attuale e compare un avviso (vedi [Gestione degli errori](#️-gestione-degli-errori)).

### 🏠 Home

- Griglia delle **città preferite**: ogni card carica il proprio meteo in modo indipendente e mostra temperatura, descrizione, minima e massima e l'icona del meteo.
- Il colore della card cambia in base al meteo: sereno, nuvoloso, pioggia, temporale, neve, nebbia o notte.
- Le card si alzano al passaggio del mouse e portano alla pagina di dettaglio.
- Se il meteo di una città non si carica, solo quella card mostra "Meteo non disponibile", le altre funzionano normalmente.

### 🌡️ Pagina di dettaglio

- **Card principale** colorata in base al meteo: nome della città, paese, **ora locale della città**, temperatura, descrizione, minima, massima e temperatura percepita.
- **Alba e tramonto** nell'ora locale della città, con quanto manca o quanto è passato ("tra 40 minuti", "8 ore fa").
- **Quattro statistiche**: vento (in km/h), probabilità di pioggia, temperatura e umidità, ognuna con la variazione prevista nelle prossime 3 ore (↑ ↓ =).
- **Grafico delle temperature** con Chart.js: per ognuno dei prossimi giorni, la temperatura prevista all'ora attuale della città.
- **Prossimi giorni**: per ogni giorno icona, probabilità di pioggia, minima e massima, con una barra che mostra l'intervallo di temperatura su una scala comune a tutti i giorni, così i giorni si confrontano a colpo d'occhio.

### 🚫 Pagina 404

- Per ogni indirizzo che non esiste, con i link "Torna al meteo" e "Vai alla home".

### 📱 Responsive

- Griglia delle città preferite: 2 card per riga su telefono, 3 su tablet, 5 su desktop.
- Nella pagina di dettaglio le card si affiancano su desktop e vanno una sotto l'altra sugli schermi più piccoli.
- Su desktop alba e tramonto si adattano all'altezza della card principale, e il grafico all'altezza dei prossimi giorni: le card affiancate hanno sempre la stessa altezza, senza spazi vuoti.

---

## 📈 Il grafico con Chart.js

Nella pagina di dettaglio il componente `TemperatureChart` disegna con **Chart.js** un grafico a linea delle temperature dei prossimi giorni.

### 🎯 Cosa mostra

- **Un punto per ognuno dei prossimi giorni**: per ogni giorno viene presa la previsione più vicina all'**ora attuale della città** (se a Cecina sono le 17:39, il grafico confronta le 17:39 circa di domani, dopodomani e così via). Per questo il titolo dice «Temperature intorno alle 17:39 nei prossimi giorni».
- **Asse orizzontale** con le date (`13/12`, `14/12`…) e **asse verticale** con le temperature in gradi (`12°`, `13°`…), arrotondate a un decimale.
- **Nessuna chiamata in più**: il grafico usa le previsioni che la pagina di dettaglio ha già scaricato insieme al meteo attuale (`Promise.all`) e le riceve come prop. La scelta dei punti la fa la funzione `sameHourNextDays` in `utils/format.js`, che tiene conto del fuso orario della città.

### 🎨 Aspetto

| Opzione | Effetto |
|---|---|
| `type: 'line'` | Grafico a linea |
| `tension: 0.4` | Linea morbida e curva invece che spezzata |
| `fill: true` + sfumatura | Area sotto la linea riempita con una sfumatura dall'ambra al turchese, creata con `createLinearGradient` del canvas |
| `pointRadius` / `pointHoverRadius` | Punti ambra con bordo scuro, che si ingrandiscono al passaggio del mouse |
| `grace: '15%'` | Un po' di spazio sopra e sotto la linea, così i punti non toccano i bordi |
| `grid` | Solo le righe orizzontali, molto tenui; niente griglia verticale |
| `ticks` | Etichette degli assi chiare, adatte al tema scuro, con il simbolo `°` sulle temperature |

I colori sono gli stessi del resto dell'app (ambra e turchese), così il grafico si integra con le card intorno.

### 🖱️ Interazione

- **Tooltip** al passaggio del mouse con la temperatura del giorno (es. `13.5 °C`).
- Con `interaction: { mode: 'index', intersect: false }` il tooltip compare passando il mouse **in qualsiasi punto della colonna** di quel giorno, non solo esattamente sopra il pallino: è molto più comodo da usare, anche da telefono.

### 📐 Dimensioni e responsive

- `responsive: true`: il grafico si ridisegna quando cambia la larghezza della finestra.
- `maintainAspectRatio: false`: il grafico non mantiene proporzioni fisse ma riempie il suo contenitore (`.chart-area`). Su desktop si allunga fino all'altezza della lista dei prossimi giorni accanto; su tablet e telefono ha un'altezza minima propria.

### ⚛️ Chart.js dentro React

Chart.js non è una libreria React: vuole un vero elemento `<canvas>` su cui disegnare e va «spento» quando non serve più. Il collegamento è fatto così:

```jsx
const canvasRef = useRef(null) // riferimento al <canvas> vero della pagina

useEffect(() => {
  // ...calcolo dei punti...
  const chart = new Chart(canvasRef.current, { type: 'line', data, options })
  return () => chart.destroy() // cleanup: distrugge il grafico vecchio
}, [previsioni, timezone])

return <canvas ref={canvasRef} />
```

- **`useRef`** dà accesso al `<canvas>` reale, che esiste solo dopo il render: per questo il grafico si crea dentro **`useEffect`**.
- **La cleanup `chart.destroy()`** viene eseguita prima di ridisegnare (nuova città o «Riprova») e quando si lascia la pagina. Senza, Chart.js darebbe l'errore *«Canvas is already in use»*.
- **Dipendenze `[previsioni, timezone]`**: quando arrivano le previsioni di un'altra città, il grafico vecchio viene distrutto e ne viene creato uno nuovo con i dati giusti.
- Se non ci sono previsioni, al posto del canvas compare il messaggio «Nessuna previsione disponibile».

### 🧩 Moduli registrati

Chart.js è diviso in moduli e ne vengono registrati **solo quelli usati**, così nel pacchetto finale dell'app non finisce codice inutile:

```js
Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip)
```

| Modulo | A cosa serve |
|---|---|
| `LineController` | Il tipo di grafico «linea» |
| `LineElement` | La linea che unisce i punti |
| `PointElement` | I pallini dei singoli giorni |
| `CategoryScale` | L'asse orizzontale con le date |
| `LinearScale` | L'asse verticale con le temperature |
| `Filler` | L'area colorata sotto la linea |
| `Tooltip` | Il riquadro con la temperatura al passaggio del mouse |

---

## ⚠️ Gestione degli errori

| Situazione | Cosa succede |
|---|---|
| Ricerca vuota | Nessuna azione |
| Città inesistente | Avviso "Città non trovata" sopra la pagina, che resta quella di prima. L'avviso si chiude con la X o cambiando pagina |
| Errore di rete o del server | Messaggio di errore con il bottone **Riprova** e il link alla home |
| Chiave API mancante o non valida | Messaggio che spiega come sistemare il file `.env` |
| Cambio di pagina durante un caricamento | La richiesta precedente viene annullata: non compaiono mai i dati della città sbagliata |

Ogni pagina gestisce i tre stati (**caricamento**, **errore**, **dati**) e controlla i dati prima di usarli, così non resta mai lo schermo bianco.

---

## 📁 Struttura del progetto

```
src/
├── main.jsx                    # punto di ingresso: CSS di Bootstrap, index.css, BrowserRouter
├── App.jsx                     # rotte: Layout con Home, CityDetail e NotFound annidate
├── index.css                   # variabili CSS (colori), sfondo e font
├── App.css                     # stile di header, card, statistiche, grafico e prossimi giorni
├── pages/
│   ├── Home.jsx                # griglia delle città preferite
│   ├── CityDetail.jsx          # dettaglio: meteo attuale + previsioni, statistiche, grafico
│   └── NotFound.jsx            # pagina 404
├── components/
│   ├── Layout.jsx              # header, avviso di ricerca, <Outlet /> e footer
│   ├── Header.jsx              # logo EpiMeteo, ricerca e scorciatoie alle città
│   ├── SearchBar.jsx           # ricerca con suggerimenti e X per cancellare
│   ├── FavoriteCityCard.jsx    # card di una città preferita (fetch indipendente)
│   ├── SunCard.jsx             # alba e tramonto
│   ├── StatCard.jsx            # card di una statistica (usata 4 volte)
│   ├── TemperatureChart.jsx    # grafico Chart.js
│   ├── ForecastList.jsx        # prossimi giorni con barra min/max
│   ├── WeatherIcon.jsx         # icona del meteo a partire dal codice di OpenWeather
│   ├── ErrorMessage.jsx        # messaggio di errore con Riprova
│   └── Loader.jsx              # spinner di caricamento
├── services/
│   └── weatherApi.js           # chiamate a OpenWeatherMap (getMeteo, cercaCitta)
├── utils/
│   └── format.js               # date, ora locale, fuso orario e riepilogo dei giorni
└── data/
    └── favoriteCities.js       # elenco delle città preferite
```

**Flusso dei dati**
- La città da mostrare nel dettaglio arriva **dall'URL** (`useParams`), non da uno stato: per questo ricaricare la pagina o condividere il link mostra sempre la stessa città.
- L'errore della ricerca vive nel `Layout`, l'antenato comune tra la barra di ricerca (che lo imposta) e la zona sopra la pagina (dove si vede). Scende fino alla `SearchBar` come callback `onSearchError`.
- Ogni card preferita e la pagina di dettaglio fanno le proprie fetch in `useEffect` e gestiscono i propri stati di caricamento ed errore.

---

## 📝 Note tecniche

- **Due chiamate insieme**: nel dettaglio meteo attuale e previsioni partono in parallelo con `Promise.all`. Se una delle due fallisce si mostra un solo errore, mai una pagina a metà.
- **Richieste annullabili**: ogni fetch dentro `useEffect` ha un `AbortController`, e la funzione di cleanup annulla la richiesta quando si cambia città o pagina. L'`AbortError` viene ignorato perché non è un vero errore.
- **Il bottone Riprova** non richiama nessuna funzione di fetch: incrementa un contatore (`tentativo`) che sta tra le dipendenze dell'effetto, e l'effetto riparte da solo.
- **Ora locale della città**: OpenWeather fornisce gli orari in UTC e il fuso della città in secondi. Sommando il fuso e formattando con `timeZone: 'UTC'` si ottiene l'ora della città e non quella del computer.
- **Riepilogo dei giorni**: le previsioni arrivano ogni 3 ore (40 elementi). In `utils/format.js` vengono raggruppate per giorno locale della città, e per ogni giorno si ricavano minima, massima, icona di mezzogiorno e probabilità di pioggia.
- **Icone del meteo**: OpenWeather manda un codice (es. `01d` sereno di giorno, `10n` pioggia di notte). `WeatherIcon` lo collega all'icona di react-icons corrispondente, quindi tutta l'app usa lo stesso stile di icone.
- **Chart.js in React**: il `<canvas>` si ottiene con `useRef`, il grafico si crea in `useEffect` e viene distrutto nella cleanup. Vengono registrati solo i moduli di Chart.js che servono.
- **Valori calcolati nel render**: vento in km/h, variazioni, giorni e ora locale non sono stati: si calcolano a ogni render a partire dai dati.
- **Chiave API** letta dal file `.env` con `import.meta.env.VITE_WEATHER_API_KEY`.

---

## 👤 Autore

Scritto da Alessandro Lainà.