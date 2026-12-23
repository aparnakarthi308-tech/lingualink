import { Link } from 'react-router'

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-purple-700 px-4 py-3 text-white">
      <Link to="/" className="text-xl font-bold">LinguaLink</Link>
      <Link to="/dashboard" className="hover:underline">Dashboard</Link>
    </nav>
  )
}

export default Navbar
