function ResultPanel({ result }) {
  return (
    <section className="rounded-lg border border-purple-200 bg-white p-4" aria-live="polite">
      <h2 className="font-semibold text-purple-700">Result</h2>
      <p className="whitespace-pre-wrap">{result || 'Your result will appear here.'}</p>
    </section>
  )
}

export default ResultPanel
