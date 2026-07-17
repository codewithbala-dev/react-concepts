import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)


//react Router Properties

// 1.BrowserROuter
// 2.Routes
// 3.Route
// 4.link
// 5.outlet - for nested react router--tells which place to print