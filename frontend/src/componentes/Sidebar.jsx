import { NavLink } from "react-router-dom";
import "../styles/layout.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-box">M</span>
        <div className="logo-text">
          <strong>MedObras</strong>
          <span>Sistema de Medições</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            "sidebar-item" + (isActive ? " active" : "")
          }
        >
          <span>🏠</span>
          <span>Início</span>
        </NavLink>

        <NavLink
          to="/clientes"
          className={({ isActive }) =>
            "sidebar-item" + (isActive ? " active" : "")
          }
        >
          <span>👤</span>
          <span>Clientes</span>
        </NavLink>

        <NavLink
          to="/enderecos"
          className={({ isActive }) =>
            "sidebar-item" + (isActive ? " active" : "")
          }
        >
          <span>📍</span>
          <span>Endereços</span>
        </NavLink>

        <NavLink
          to="/medicoes"
          className={({ isActive }) =>
            "sidebar-item" + (isActive ? " active" : "")
          }
        >
          <span>📏</span>
          <span>Medições</span>
        </NavLink>
      </nav>
    </aside>
  );
}