import { NavLink } from 'react-router-dom'
import './Layout.css'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <div className="shell-glow" aria-hidden="true" />
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">Lumina</span>
        </NavLink>
        <nav className="nav" aria-label="Primary">
          <NavLink to="/levels" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Practice
          </NavLink>
          <NavLink to="/tips" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Tips
          </NavLink>
          <NavLink to="/progress" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Progress
          </NavLink>
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>CEFR reading practice · A1 to C1</p>
      </footer>
    </div>
  )
}
