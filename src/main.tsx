import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import './framework/theme.css'
import App from './App'
import { ErrorBoundary } from './ErrorBoundary'
import { LayoutProvider } from './contexts/LayoutContext'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <LayoutProvider>
        <HashRouter>
          <App />
        </HashRouter>
      </LayoutProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)
