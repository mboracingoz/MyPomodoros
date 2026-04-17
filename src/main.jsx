import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import { TimerProvider } from './context/TimerContext.jsx'
import { MusicProvider } from './context/MusicContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MusicProvider>
      <TimerProvider>
        <App />
      </TimerProvider>
    </MusicProvider>
  </StrictMode>,
)
