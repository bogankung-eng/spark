import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NewIdea from './pages/NewIdea'
import Detail from './pages/Detail'
import Starred from './pages/Starred'
import Dock from './components/Dock'
import { DraftContext, type DraftState } from './lib/draft'
import './index.css'

function App() {
  const [draft, setDraft] = useState<DraftState>({ save: null, canSave: false })

  return (
    <DraftContext.Provider value={{ draft, setDraft }}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewIdea />} />
          <Route path="/idea/:id" element={<Detail />} />
          <Route path="/starred" element={<Starred />} />
        </Routes>
        <Dock />
      </HashRouter>
    </DraftContext.Provider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
