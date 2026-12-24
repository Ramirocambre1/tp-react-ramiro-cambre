import { Link, NavLink } from "react-router-dom";

const Header = () => (
  <header className="header">
    <div className="header-content">
      <Link className="header-title" to="/">Archivo Spider-Man</Link>

      <nav aria-label="Navegación principal">
        <ul className="header-links">
          <li><NavLink to="/" end>Inicio</NavLink></li>
          <li><NavLink to="/comics">Cómics</NavLink></li>
          <li><NavLink to="/contacto">Contacto</NavLink></li>
          <li><NavLink to="/sobre-nosotros">Sobre nosotros</NavLink></li>
        </ul>
      </nav>
    </div>
  </header>
);

export { Header };
