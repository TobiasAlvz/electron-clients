import "../styles/header.css";

export function Header({ isSidebarOpen, onToggleSidebar }) {
  const isMacOS = navigator.platform.toUpperCase().includes("MAC");

  return (
    <div
      id="header"
      className={`header
        ${!isSidebarOpen ? "header-collapsed" : ""}
        ${!isSidebarOpen && isMacOS ? "header-macos" : ""}
      `}
    >
      {!isSidebarOpen && (
        <button
          className="sidebar-trigger"
          onClick={onToggleSidebar}
          aria-label="Abrir menu"
        >
          ▶
        </button>
      )}

      <h1>Dev Clientes</h1>
    </div>
  );
}
