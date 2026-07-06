import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { registerSW } from 'virtual:pwa-register'

// Register the service worker for PWA support
registerSW({
  onNeedRefresh() {
    console.log('App update available');
  },
  onOfflineReady() {
    console.log('App is ready to work offline');
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
