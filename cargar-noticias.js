document.addEventListener("DOMContentLoaded", async () => {
  const contenedor = document.getElementById("contenedor-noticias");

  try {
    const respuesta = await fetch("./data/noticias.json");
    const noticias = await respuesta.json();

    noticias.forEach(noticia => {
      const card = document.createElement("div");
      card.classList.add("noticia");

      const titulo = document.createElement("h2");
      titulo.textContent = noticia.titulo;

      const descripcion = document.createElement("p");
      descripcion.textContent = noticia.descripcion;

      card.appendChild(titulo);
      card.appendChild(descripcion);
      contenedor.appendChild(card);
    });
  } catch (error) {
    contenedor.innerHTML = "<p>Error al cargar las noticias.</p>";
  }
});