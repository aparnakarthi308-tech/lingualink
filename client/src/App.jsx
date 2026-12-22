import { useEffect, useState } from 'react'
import { checkHealth } from './services/aiService'

function App() {
  const [status, setStatus] = useState('Connecting...')

  // Runs when the page loads
  useEffect(() => {
    checkHealth()
      .then((data) => setStatus(data.result))
      .catch(() => setStatus('Cannot reach the server. Is it running?'))
  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold text-purple-700">LinguaLink</h1>
      <p className="rounded-lg bg-purple-100 px-4 py-2 text-purple-900">{status}</p>
    </main>
  )
}

export default App