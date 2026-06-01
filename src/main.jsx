import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: 'var(--font-body)',
            background: '#212529',
            color: '#f8f9fa',
            borderRadius: '6px',
            fontSize: '0.9rem',
          },
          success: { iconTheme: { primary: '#008080', secondary: '#f8f9fa' } },
          error:   { iconTheme: { primary: '#dc3545', secondary: '#f8f9fa' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
