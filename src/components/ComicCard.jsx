// La ficha recibe los datos del cómic y las funciones para editarlo y borrarlo.
const ComicCard = ({ comic, onEdit, onDelete }) => (
  <li className="comic-card">
    <h2>{comic.title}</h2>
    <p>Número: {comic.issueNumber ?? "Sin número"}</p>
    <p>
      Fecha de publicación:{" "}
      {comic.onSaleDate
        ? comic.onSaleDate.slice(0, 10)
        : "Sin fecha disponible"}
    </p>

    {/* Mostramos el enlace solo si el cómic tiene una URL. */}
    {comic.detailUrl && (
      <a
        className="comics-link"
        href={comic.detailUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver en Marvel ${comic.title} (abre en otra pestaña)`}
      >
        Ver en Marvel
      </a>
    )}

    {/* Los botones le indican a la página qué cómic editar o borrar. */}
    <div className="comics-actions">
      <button type="button" onClick={() => onEdit(comic)}>
        Editar
      </button>
      <button
        className="comics-delete"
        type="button"
        onClick={() => onDelete(comic.id)}
      >
        Borrar
      </button>
    </div>
  </li>
);

export { ComicCard };
