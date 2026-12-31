import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Home from '../pages/Home'
import ProgramaDetalle from '../pages/ProgramaDetalle'
import './App.css'

function App() {
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = i18n.resolvedLanguage || 'es'
  }, [i18n.resolvedLanguage])

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programas/:slug" element={<ProgramaDetalle />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
