// src/main.ts

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'     // 1. Імпортуємо твій головний компонент
import './index.css'   // 2. Імпортуємо твої стилі Tailwind

// 3. Це стандартний спосіб React "ввімкнути" твій додаток
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)