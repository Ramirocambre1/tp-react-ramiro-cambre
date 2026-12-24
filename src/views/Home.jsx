import { Link } from "react-router-dom";
import spidermanHero from "../assets/3fBDYDq-spider-man-comic-wallpapers.jpg";
import "./Home.css";

const Home = () => (
  <main className="home">
    <img className="home-image" src={spidermanHero} alt="" />
    <div className="home-content">
      <h1>
        Bienvenido a los inicios de nuestro heroe <span>Aracnido</span>
      </h1>
      <p>
        Explorá <cite>The Amazing Spider-Man</cite>, la serie clásica de 1963 a
        1998. Consultá los números y sus fechas de publicación.
      </p>
      <Link className="home-link" to="/comics">
        Explorar cómics
      </Link>
    </div>
  </main>
);

export { Home };
