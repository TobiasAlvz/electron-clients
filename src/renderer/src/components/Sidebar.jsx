import { LinkContent } from './link'
import '../styles/sidebar.css'

export function Sidebar({ isOpen, onClose }) {
  const isMacOS = navigator.platform.toUpperCase().includes('MAC')

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <button className={`sidebar-close ${isMacOS ? 'mac' : ''}`} onClick={onClose}>
        ←
      </button>

      <nav className="sidebar-nav">
        <span className="menu-title">MENU</span>

        <LinkContent to="/">Clientes</LinkContent>
        <LinkContent to="/create">Cadastrar cliente</LinkContent>
        <LinkContent to="/about">Sobre</LinkContent>
      </nav>
    </aside>
  )
}
