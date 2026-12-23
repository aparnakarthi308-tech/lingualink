import { NavLink } from 'react-router'
import { tools } from '../tools'

function Sidebar() {
  return (
    <aside className="flex flex-wrap gap-2 md:w-48 md:flex-col">
      {tools.map((tool) => (
        <NavLink
          key={tool.path}
          to={tool.path}
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 ${isActive ? 'bg-purple-700 text-white' : 'bg-white'}`
          }
        >
          {tool.name}
        </NavLink>
      ))}
    </aside>
  )
}

export default Sidebar
