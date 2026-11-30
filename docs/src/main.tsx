import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import '@fontsource/roboto-mono/400.css'
import '../../src/styles/tokens.css'
import '../../src/styles/typography.css'
import '../../src/styles/global.css'
import './docs.css'
import App from './App'

createRoot(document.getElementById('docs')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
