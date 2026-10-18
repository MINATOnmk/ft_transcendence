import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `text-sm ${isActive ? 'font-bold text-brand' : 'font-medium text-[#808080] hover:text-blue-600'}`

function NavSearchBar(){
    return (
        <nav aria-label="Main" className="flex flex-wrap gap-7">
            <NavLink to="/" end className={linkClass}>Home</NavLink>
            <NavLink to="/search" className={linkClass}>Find a Doctor</NavLink>
            <NavLink to="/appointments" className={linkClass}>My Appointments</NavLink>
            <NavLink to="/appointments" className={linkClass}>About</NavLink>
            <NavLink to="/appointments" className={linkClass}>Contact</NavLink>
        </nav>
    )
}

export default NavSearchBar