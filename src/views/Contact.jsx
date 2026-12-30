import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      setNotice("El envío todavía no está configurado.");
      return;
    }

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const message = fields.get("message").trim();

    if (!name || !message) {
      setNotice("Completá tu nombre y escribí un mensaje.");
      return;
    }

    fields.set("name", name);
    fields.set("message", message);
    fields.set("access_key", accessKey);
    setSending(true);
    setNotice("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fields,
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Web3Forms rechazó el envío");
      }

      form.reset();
      setNotice("Mensaje enviado. ¡Gracias por escribir!");
    } catch {
      setNotice("No pudimos enviar el mensaje. Intentá de nuevo.");
    } finally {
      setSending(false);
    }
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

          <button type="submit" disabled={sending}>
            {sending ? "Enviando…" : "Enviar mensaje"}
          </button>
          {notice && <p role="status">{notice}</p>}
        </form>
      </div>
    </main>
  );
};

export { Contact };
