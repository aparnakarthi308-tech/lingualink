import { BrowserRouter, Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Simplifier from './pages/Simplifier'
import Translator from './pages/Translator'
import DocumentQA from './pages/DocumentQA'
import Summarizer from './pages/Summarizer'
import WordExplainer from './pages/WordExplainer'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-purple-50 text-gray-800">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/simplify" element={<Simplifier />} />
          <Route path="/translate" element={<Translator />} />
          <Route path="/ask" element={<DocumentQA />} />
          <Route path="/summarize" element={<Summarizer />} />
          <Route path="/explain" element={<WordExplainer />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
