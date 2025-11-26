import { Link, NavLink } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import "../styles/navb.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container">
        <Link to="/" className="navbar-logo">
          <FaGraduationCap className="logo-icon" />
          <span>Programación2</span>
        </Link>

        <ul className="navbar-menu">
        <li><NavLink to="/" end>Inicio</NavLink></li>
        <li><NavLink to="/java">Java</NavLink></li>
        <li><NavLink to="/python">Python</NavLink></li>
        <li><NavLink to="/recursos">Recursos</NavLink></li>
        <li><NavLink to="/como-instalar">Instalar</NavLink></li>
        <li><a href="/juego.html" target="_blank" rel="noopener noreferrer">Juego</a></li>
        </ul>
      </nav>
    </header>
  );
}
