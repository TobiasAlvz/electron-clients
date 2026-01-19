import { LinkContent } from './link'

export function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <span className="menu-title">MENU</span>

        <LinkContent to="/">Clientes</LinkContent>
        <LinkContent to="/create">Cadastrar cliente</LinkContent>
        <LinkContent to="/about">Sobre</LinkContent>
      </nav>
    </aside>
  )
}
