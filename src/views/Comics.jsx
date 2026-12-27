import { useState, useEffect, useRef } from "react";
import "./Comics.css";

const COMICS_PER_PAGE = 20;

const Comics = () => {
  const [comics, setComics] = useState([]);
  const [editingComic, setEditingComic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchNumber, setSearchNumber] = useState("");
  const [page, setPage] = useState(1);
  const comicsList = useRef(null);

  const search = searchNumber.trim();
  const filteredComics = comics.filter((comic) =>
    String(comic.issueNumber).startsWith(search),
  );
  const totalPages = Math.ceil(filteredComics.length / COMICS_PER_PAGE);
  const currentPage = Math.min(page, Math.max(1, totalPages));
  const firstComic = (currentPage - 1) * COMICS_PER_PAGE;
  const pageComics = filteredComics.slice(firstComic, firstComic + COMICS_PER_PAGE);

  useEffect(() => {
    const fetchingComics = async () => {
      try {
        const response = await fetch(
          "https://marvel.emreparker.com/v1/series/1987/issues?limit=500",
          { method: "GET" },
        );

        if (response.ok) {
          const data = await response.json();
          const sortedComics = [...data.items].sort(
            (a, b) => Number(a.issueNumber) - Number(b.issueNumber),
          );

          setComics(sortedComics);
        } else {
          throw new Error(`La API respondió con el código ${response.status}`);
        }
      } catch {
        alert("Hubo un error al consultar la API");
      } finally {
        setLoading(false);
      }
    };

    fetchingComics();
  }, []);

  const handleSearch = (event) => {
    setSearchNumber(event.target.value);
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    comicsList.current?.focus({ preventScroll: true });
    comicsList.current?.scrollIntoView({ block: "start" });
  };

  const handleDelete = (id) => {
    setComics((currentComics) =>
      currentComics.filter((comic) => comic.id !== id),
    );

    const remainingPages = Math.ceil((filteredComics.length - 1) / COMICS_PER_PAGE);
    setPage(Math.min(currentPage, Math.max(1, remainingPages)));
  };

  const handleSave = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const fields = new FormData(form);
    const title = fields.get("title").trim();
    const issueNumber = fields.get("issueNumber");

    if (!title) {
      alert("Ingresá un título");
      return;
    }

    const alreadyExists = comics.some(
      (comic) =>
        comic.id !== editingComic?.id &&
        Number(comic.issueNumber) === Number(issueNumber),
    );

    if (alreadyExists) {
      alert(`Ya existe un cómic con el número ${issueNumber}.`);
      return;
    }

    const savedComic = {
      ...editingComic,
      id: editingComic?.id ?? crypto.randomUUID(),
      title,
      issueNumber,
      onSaleDate: fields.get("onSaleDate"),
      detailUrl: fields.get("detailUrl").trim(),
    };

    setComics((currentComics) => {
      const updatedComics = editingComic
        ? currentComics.map((comic) =>
            comic.id === savedComic.id ? savedComic : comic,
          )
        : [...currentComics, savedComic];

      return updatedComics.sort(
        (a, b) => Number(a.issueNumber) - Number(b.issueNumber),
      );
    });

    form.reset();
    setEditingComic(null);
  };

  return (
    <main className="comics">
      <div className="comics-content">
        <h1>Cómics de Spider-Man</h1>

        <form
          className="comics-form"
          key={editingComic?.id ?? "new"}
          onSubmit={handleSave}
        >
          <label>
            Título
            <input
              name="title"
              type="text"
              defaultValue={editingComic?.title ?? ""}
              required
            />
          </label>

          <label>
            Número
            <input
              name="issueNumber"
              type="number"
              min="1"
              defaultValue={editingComic?.issueNumber ?? ""}
              required
            />
          </label>

          <label>
            Fecha de publicación
            <input
              name="onSaleDate"
              type="date"
              required
              defaultValue={editingComic?.onSaleDate?.slice(0, 10) ?? ""}
            />
          </label>

          <label className="comics-url">
            Enlace de Marvel (opcional)
            <input
              name="detailUrl"
              type="url"
              pattern="https?://.+"
              title="Ingresá un enlace que empiece con https:// o http://"
              placeholder="https://www.marvel.com/…"
              defaultValue={editingComic?.detailUrl ?? ""}
            />
          </label>

          <button type="submit" disabled={loading}>
            {editingComic ? "Guardar cambios" : "Agregar cómic"}
          </button>
        </form>

        {loading && <p role="status">Cargando cómics…</p>}

        <label className="comics-search">
          Busca un Comic
          <input
            type="search"
            inputMode="numeric"
            placeholder="#Numero"
            value={searchNumber}
            onChange={handleSearch}
          />
        </label>

        {!loading && search && filteredComics.length === 0 && (
          <p>No encontramos cómics con ese número.</p>
        )}

        <ul className="comics-list" ref={comicsList} tabIndex={-1}>
          {pageComics.map((comic) => (
            <li key={comic.id} className="comic-card">
              <h2>{comic.title}</h2>
              <p>Número: {comic.issueNumber ?? "Sin número"}</p>
              <p>
                Fecha de publicación:{" "}
                {comic.onSaleDate
                  ? comic.onSaleDate.slice(0, 10)
                  : "Sin fecha disponible"}
              </p>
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
              <div className="comics-actions">
                <button type="button" onClick={() => setEditingComic(comic)}>
                  Editar
                </button>
                <button
                  className="comics-delete"
                  type="button"
                  onClick={() => handleDelete(comic.id)}
                >
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>

        {totalPages > 1 && (
          <nav className="comics-pagination" aria-label="Páginas de cómics">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Anterior
            </button>
            <span aria-live="polite">Página {currentPage} de {totalPages}</span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Siguiente
            </button>
          </nav>
        )}
      </div>
    </main>
  );
};

export { Comics };
