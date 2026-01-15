import { Outlet } from 'react-router-dom'
import { useState } from 'react'

import '../styles/layout.css'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="layout">
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(false)} />

      <div className="layout-content">
        <Header
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <main className="layout-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
