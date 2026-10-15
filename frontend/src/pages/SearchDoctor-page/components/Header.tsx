import {Link, NavLink} from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm ${isActive ? 'font-bold text-brand' : 'font-medium text-ink-soft hover:text-brand'}`;


export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between">
      <Link to="/" className="flex items-center gap-2.5 text-[22px] font-extrabold tracking-tight text-ink">
        <span className="flex h-8.5 w-8.5 items-center justify-center rounded-[10px] bg-brand">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#fff" />
          </svg>
        </span>

        <span>
          Clinic<span className="text-brand">Flow</span>
        </span>
      </Link>

      <nav aria-label="Main" className="flex flex-wrap gap-7">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/" end className={linkClass}>Find a Doctor</NavLink>
        <NavLink to="/" end className={linkClass}>My Appointments</NavLink>
      </nav>

      <button type='button' className='h-8 rounder-[10px] bg-red-600 px-5 text-sm font-bold text-white hover:bg-red-700'>
        Logout
      </button>
    </header>
  );
}