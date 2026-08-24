import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { MaxWidthWrapper } from './components/MaxWidthWrapper.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MaxWidthWrapper>
      <App />
    </MaxWidthWrapper>
  </StrictMode>,
)
