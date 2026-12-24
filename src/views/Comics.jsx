import { useState, useEffect } from "react";

const Comics = () => {
  const [comics, setComics] = useState([]);
  const [editingComic, setEditingComic] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const handleDelete = (id) => {
    setComics((currentComics) =>
      currentComics.filter((comic) => comic.id !== id),
    );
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
    <>
      <main>
        <form key={editingComic?.id ?? "new"} onSubmit={handleSave}>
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

          <button type="submit" disabled={loading}>
            {editingComic ? "Guardar cambios" : "Agregar cómic"}
          </button>
        </form>

        {loading && <p role="status">Cargando cómics…</p>}

        <h1>Cómics de Spider-Man</h1>

        <ul className="comics-list">
          {comics.map((comic) => (
            <li key={comic.id} className="comic-card">
              <h2>{comic.title}</h2>
              <p>Número: {comic.issueNumber ?? "Sin número"}</p>
              <p>
                Fecha de publicación:{" "}
                {comic.onSaleDate
                  ? comic.onSaleDate.slice(0, 10)
                  : "Sin fecha disponible"}
              </p>
              <button onClick={() => handleDelete(comic.id)}>Borrar</button>
              <button type="button" onClick={() => setEditingComic(comic)}>
                Editar
              </button>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export { Comics };
