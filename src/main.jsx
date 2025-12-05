import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './Header'
import Hero from './Hero'
import SWO from './SWO'
import LeadingC from './LeadingC'
import Bawahnya from './Bawahnya'
import Sponsor from './Sponsor'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Hero />
    <SWO />
    <LeadingC />
    <Bawahnya />
    <Sponsor />
  </StrictMode>,
)
