import React from 'react'
import { createRoot } from 'react-dom/client' // Import createRoot directly
import { BrowserRouter } from "react-router"
import App from './App.jsx'
import './index.css'

// Now this line will work perfectly
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)