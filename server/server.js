import express from 'express'

const app = express()
const PORT = 5000

app.use(express.json()) // lets Express read JSON sent by React

app.get('/api/health', (req, res) => {
  res.json({ success: true, result: 'LinguaLink server is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})