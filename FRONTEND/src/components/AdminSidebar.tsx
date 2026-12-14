import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  MessageSquare,
  Tags,
  ChartColumn,
  LogOut,
} from "lucide-react";

function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <Link to="/admin/dashboard" className="admin-logo">
        Suara Kita
      </Link>

      <nav className="sidebar-menu">
        <NavLink to="/admin/dashboard">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/aspirations">
          <MessageSquare size={20} />
          Aspirasi
        </NavLink>

        <NavLink to="/admin/categories">
          <Tags size={20} />
          Kategori
        </NavLink>

        <NavLink to="/admin/reports">
          <ChartColumn size={20} />
          Laporan
        </NavLink>
      </nav>

      <button className="sidebar-logout">
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}

export default AdminSidebar;
