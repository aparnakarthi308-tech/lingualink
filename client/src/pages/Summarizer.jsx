import ToolPage from '../components/ToolPage'

function Summarizer() {
  return (
    <ToolPage title="Smart Summarizer" inputLabel="Long text" buttonText="Generate Summary">
      <label className="block font-medium">
        Summary length
        <select className="ml-2 rounded border bg-white p-2">
          <option>Short</option>
          <option>Medium</option>
          <option>Detailed</option>
        </select>
      </label>
    </ToolPage>
  )
}

export default Summarizer
