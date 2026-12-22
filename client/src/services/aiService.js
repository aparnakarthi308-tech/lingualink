export async function checkHealth() {
  const response = await fetch('/api/health')
  if (!response.ok) throw new Error('Server request failed')
  return response.json()
}