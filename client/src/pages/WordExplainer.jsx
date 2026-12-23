import ToolPage from '../components/ToolPage'

function WordExplainer() {
  return (
    <ToolPage title="Word Explainer" inputLabel="Difficult word" buttonText="Explain">
      <label className="block font-medium">
        Sentence it appears in (optional)
        <input className="mt-1 w-full rounded-lg border border-purple-200 bg-white p-3 font-normal" />
      </label>
    </ToolPage>
  )
}

export default WordExplainer
