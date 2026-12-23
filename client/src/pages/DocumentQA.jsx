import ToolPage from '../components/ToolPage'

function DocumentQA() {
  return (
    <ToolPage title="Document Q&A" inputLabel="Document text" buttonText="Ask">
      <label className="block font-medium">
        Your question
        <input className="mt-1 w-full rounded-lg border border-purple-200 bg-white p-3 font-normal" />
      </label>
    </ToolPage>
  )
}

export default DocumentQA
