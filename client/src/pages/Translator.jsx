import ToolPage from '../components/ToolPage'

function Translator() {
  return (
    <ToolPage title="Translator" inputLabel="Text to translate" buttonText="Translate">
      <label className="block font-medium">
        Translate to
        <select className="ml-2 rounded border bg-white p-2">
          <option>English</option>
          <option>Tamil</option>
          <option>Hindi</option>
        </select>
      </label>
    </ToolPage>
  )
}

export default Translator
