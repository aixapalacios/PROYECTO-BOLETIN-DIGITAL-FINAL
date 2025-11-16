document.addEventListener("DOMContentLoaded", async () => {
  const datos = JSON.parse(localStorage.getItem("boletinAlumno"));

  if (!datos || !datos.nombre) {
    document.getElementById("tituloBoletin").textContent = "❌ No hay datos del alumno seleccionados.";
    return;
  }

  const nombreAlumno = datos.nombre;

  try {
    const res = await fetch(`http://localhost:3001/api/estudiante/boletin/${encodeURIComponent(nombreAlumno)}`);
    if (!res.ok) throw new Error("Error al obtener boletín del servidor");

    const notas = await res.json();

    if (notas.length === 0) {
      document.getElementById("tituloBoletin").textContent = `Boletín de ${nombreAlumno} — Sin registros.`;
      return;
    }

    // Mostrar título con nombre y curso
    const curso = notas[0].curso || "Sin curso";
    document.getElementById("tituloBoletin").textContent = `Boletín de ${nombreAlumno} — Curso: ${curso}`;

    // Mostrar las materias y notas
    const tbody = document.querySelector("#tablaBoletin tbody");
    tbody.innerHTML = "";

    notas.forEach((n) => {
      const promedioFinal = calcularPromedio(n.nota_final, n.nota_final_cuatr);
      const fila = `
        <tr>
          <td>${n.materia || "-"}</td>
          <td>${n.nota1 || "-"}</td>
          <td>${n.nota2 || "-"}</td>
          <td>${n.nota_final || "-"}</td>
          <td>${n.nota1_cuatr || "-"}</td>
          <td>${n.nota2_cuatr || "-"}</td>
          <td>${n.nota_final_cuatr || "-"}</td>
          <td>${promedioFinal}</td>
        </tr>
      `;
      tbody.insertAdjacentHTML("beforeend", fila);
    });
  } catch (err) {
    console.error("❌ Error al traer boletín:", err);
    alert("Error al conectar con el servidor");
  }
});

function calcularPromedio(final1, final2) {
  if (final1 && final2) {
    return ((parseFloat(final1) + parseFloat(final2)) / 2).toFixed(2);
  } else if (final1) return final1;
  else if (final2) return final2;
  else return "-";
}
