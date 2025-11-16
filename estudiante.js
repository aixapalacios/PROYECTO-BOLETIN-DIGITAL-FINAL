document.addEventListener("DOMContentLoaded", async () => {
  const nombreEstudiante = sessionStorage.getItem("nombre_estudiante");

  if (!nombreEstudiante) {
    alert("Debes iniciar sesión para ver tu boletín.");
    window.location.href = "login-estudiante.html";
    return;
  }

  try {
    const res = await fetch('http://localhost:3001/api/notas/alumno/${encodeURIComponent(nombreEstudiante)}');
    const datos = await res.json();

    if (!res.ok) {
      throw new Error(datos.message || "Error al obtener el boletín");
    }

    const contenedor = document.getElementById("boletinContainer");
    contenedor.innerHTML = `
      <h2>Boletín de ${nombreEstudiante}</h2>
      <table border="1" class="tabla-boletin">
        <tr>
          <th>Materia</th>
          <th>1° Cuatr. - Nota 1</th>
          <th>1° Cuatr. - Nota 2</th>
          <th>1° Cuatr. - Final</th>
        </tr>
        ${datos.map(n => `
          <tr>
            <td>${n.materia}</td>
            <td>${n.nota1 || "-"}</td>
            <td>${n.nota2 || "-"}</td>
            <td>${n.nota_final || "-"}</td>
          </tr>
        `).join("")}
      </table>
    `;
  } catch (error) {
    console.error("Error:", error);
    alert("No se pudo cargar el boletín.");
  }
});