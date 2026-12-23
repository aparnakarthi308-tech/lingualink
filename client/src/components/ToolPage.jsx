import { useState } from 'react'
import Sidebar from './Sidebar'
import TextInput from './TextInput'
import ResultPanel from './ResultPanel'

// Shared layout for all five tools. "children" holds each tool's extra fields.
function ToolPage({ title, inputLabel, buttonText, children }) {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  function handleSubmit() {
    if (!text.trim()) {
      setError('Please enter some text first.')
      setResult('')
      return
    }
    setError('')
    setResult('Sample result. Real AI answers arrive in later phases.')
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 p-4 md:flex-row">
      <Sidebar />
      <main className="flex-1 space-y-4">
        <h1 className="text-2xl font-bold text-purple-700">{title}</h1>
        <TextInput label={inputLabel} value={text} onChange={setText} />
        {children}
        {error && <p className="text-red-600">{error}</p>}
        <button onClick={handleSubmit} className="rounded-lg bg-purple-700 px-5 py-2 text-white">
          {buttonText}
        </button>
        <ResultPanel result={result} />
      </main>
    </div>
  )
}

export default ToolPage
