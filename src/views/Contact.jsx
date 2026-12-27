import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [showNotice, setShowNotice] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowNotice(true);
  };

  return (
    <main className="contact">
      <div className="contact-content">
        <h1>Contacto</h1>
        <p>¿Tenés alguna sugerencia para el catálogo? Dejala acá.</p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Nombre
            <input name="name" type="text" autoComplete="name" required />
          </label>

          <label>
            Correo electrónico
            <input name="email" type="email" autoComplete="email" required />
          </label>

          <label>
            Mensaje
            <textarea name="message" rows={5} required />
          </label>

          <button type="submit">Enviar mensaje</button>
          {showNotice && <p role="status">El envío todavía no está habilitado.</p>}
        </form>
      </div>
    </main>
  );
};

export { Contact };
