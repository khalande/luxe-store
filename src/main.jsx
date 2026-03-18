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
      <Toaster position="bottom-center" toastOptions={{
        style: { background:'#1e1a14', color:'#f7f6f2', borderRadius:'0', fontSize:'13px', fontFamily:"'DM Sans',sans-serif", letterSpacing:'0.02em', padding:'12px 20px', border:'1px solid #363024' },
        success: { iconTheme: { primary: '#d4a80a', secondary: '#1e1a14' } },
      }} />
    </BrowserRouter>
  </React.StrictMode>
)
