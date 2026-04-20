import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css' // We might rename to styles.css or keep index.css
import './amplify-config.ts'; // Initialize Amplify
import '@aws-amplify/ui-react/styles.css'; // Amplify UI styles
import 'leaflet/dist/leaflet.css'; // Leaflet styles

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
