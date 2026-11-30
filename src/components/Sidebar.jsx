
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">

            <h2 className="logo">
                KODIGO<span>MUSIC</span>
            </h2>

            <nav className="sidebar-nav">

                <p className="nav-title">MENÚ PRINCIPAL</p>

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <span>⌂</span>
                    Inicio
                </NavLink>

                <NavLink
                    to="/library"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <span>♫</span>
                    Mi biblioteca
                </NavLink>

                <NavLink
                    to="/add-song"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    <span>＋</span>
                    Agregar canción
                </NavLink>

            </nav>

            <div className="sidebar-footer">
                <p>Tu música, tu espacio.</p>
                <small>© 2026 Kodigo Music</small>
            </div>

        </aside>
    );
}

export default Sidebar;
