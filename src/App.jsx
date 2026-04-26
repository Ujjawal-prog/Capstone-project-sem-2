import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { useSelector } from 'react-redux'
import { useState } from 'react'
import store from './store/store'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Saved from './pages/Saved'
import './index.css'

function AppContent() {
  const darkMode = useSelector(state => state.dict.darkMode)
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      <Navbar onHomeClick={() => { setQuery(''); setResult(null) }} />
      <Routes>
        <Route path="/" element={<Home query={query} setQuery={setQuery} result={result} setResult={setResult} />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </Provider>
  )
}

export default App