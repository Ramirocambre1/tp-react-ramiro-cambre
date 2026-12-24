import { useState, useEffect } from "react";

const Comics = () => {
  const [comics, setComics] = useState([]);

  useEffect(() => {
    const fetchingComics = async () => {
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
        alert("Hubo un error al consultar la API");
      }
    };

    fetchingComics();
  }, []);

  const handleDelete = (id) => {
    setComics((currentComics) =>
      currentComics.filter((comic) => comic.id !== id),
    );
  };
  return (
    <>
      <main>
        <form>
          <label>
            Título
            <input name="title" type="text" required />
          </label>

          <label>
            Número
            <input name="issueNumber" type="number" min="1" required />
          </label>

          <label>
            Fecha de publicación
            <input name="onSaleDate" type="date" required />
          </label>

          <button type="submit">Agregar cómic</button>
        </form>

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
            </li>
          ))}
        </ul>
      </main>
    </>
  );
};

export { Comics };
