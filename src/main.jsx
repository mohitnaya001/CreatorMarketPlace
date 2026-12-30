import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AppProvider } from './context/AppContext.jsx';
import './index.css';

const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const applySystemTheme = () => document.documentElement.classList.toggle('dark', systemTheme.matches);
applySystemTheme();
systemTheme.addEventListener('change', applySystemTheme);


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>
);
