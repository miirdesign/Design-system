import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './tokens/tokens.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <p>Design system. Run <code>pnpm storybook</code> to browse components.</p>
  </StrictMode>,
)
