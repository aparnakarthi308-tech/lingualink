function TextInput({ label, value, onChange, rows = 6 }) {
  return (
    <label className="block font-medium">
      {label}
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={5000}
        className="mt-1 w-full rounded-lg border border-purple-200 bg-white p-3 font-normal"
      />
    </label>
  )
}

export default TextInput
