import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NewIdea from './pages/NewIdea'
import Detail from './pages/Detail'
import Starred from './pages/Starred'
import Dock from './components/Dock'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<NewIdea />} />
        <Route path="/idea/:id" element={<Detail />} />
        <Route path="/starred" element={<Starred />} />
      </Routes>
      <Dock />
    </HashRouter>
  </React.StrictMode>,
)
