import { Link } from 'react-router'
import { tools } from '../tools'

function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6 text-center">
      <h1 className="text-4xl font-bold text-purple-700">Understand any text</h1>
      <p>LinguaLink helps you simplify, translate, summarize and question complicated text.</p>
      <ul className="space-y-1">
        {tools.map((tool) => (
          <li key={tool.path}><b>{tool.name}:</b> {tool.description}</li>
        ))}
      </ul>
      <Link to="/dashboard" className="inline-block rounded-lg bg-purple-700 px-6 py-3 text-white">
        Get Started
      </Link>
    </main>
  )
}

export default Home
