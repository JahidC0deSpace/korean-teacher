import React from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import App from './App'
import './index.css'
navigator.storage?.persist?.()
createRoot(document.getElementById('root')!).render(<HashRouter><App/></HashRouter>)
