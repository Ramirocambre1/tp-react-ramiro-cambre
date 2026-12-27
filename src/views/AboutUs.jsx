import "./AboutUs.css";

const AboutUs = () => (
  <main className="about-us">
    <div className="about-us-content">
      <h1>Sobre nosotros</h1>
      <p className="about-us-intro">Por que creé esta pagina.</p>
      <p>
        Hola me presento soy Ramiro, el que creador de esta pagina.Siempre desde
        chico me copo que Spiderman pueda estar peleando arriba de un edificio
        y, al rato, esté pensando en cómo pagar el alquiler.Es un personaje que
        muchos se pueden sentir relacionados con el, es un héroe imperfecto que
        sigue adelante a pesar de los errores y las pérdidas, algo con lo que
        cualquiera puede identificarse.
      </p>
      <p>
        Armé esta página porque me gustaría que más gente se enganche con los
        cómics de Spider-Man como me pasó a mí. Con tantos números dando
        vueltas, a veces cuesta saber por dónde arrancar. Si nunca leíste uno,
        acá podés encontrar el <strong>#1</strong> de{" "}
        <cite>The Amazing Spider-Man</cite> y empezar por ahí, o mirar el
        catálogo hasta que alguno te llame la atención.
      </p>
    </div>
  </main>
);

export { AboutUs };
