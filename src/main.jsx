import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EightMinistersGame from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EightMinistersGame />
  </StrictMode>,
)
