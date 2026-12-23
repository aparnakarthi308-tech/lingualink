import { Link } from 'react-router'
import { tools } from '../tools'

function Dashboard() {
  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="mb-4 text-2xl font-bold text-purple-700">Choose a tool</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link key={tool.path} to={tool.path} className="rounded-xl bg-white p-5 shadow hover:shadow-lg">
            <h2 className="font-semibold text-purple-700">{tool.name}</h2>
            <p>{tool.description}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default Dashboard
