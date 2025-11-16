document.addEventListener("DOMContentLoaded", async () => {
  const correo = localStorage.getItem("nombre_estudiante");

  if (!correo) {
    alert("No hay sesión activa. Volviendo al inicio...");
    window.location.href = "roles.html";
    return;
  }

  // Pedir nombre del alumno antes de mostrar el boletín
  const nombreAlumno = prompt("Ingresa tu nombre completo para ver tu boletín:");
  if (!nombreAlumno) {
    alert("Debes ingresar tu nombre");
    return;
  }

  document.getElementById("nombreEstudiante").textContent = `Bienvenido/a, ${nombre}`;

  try {
    const res = await fetch(`http://localhost:3001/api/notas/alumno/${encodeURIComponent(nombreAlumno)}`);
    const data = await res.json();

    if (!res.ok || !Array.isArray(data)) throw new Error(data.message || "Error al obtener boletín");

    const tbody = document.querySelector("#tablaNotas tbody");
    tbody.innerHTML = "";

    data.forEach(nota => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${nota.materia}</td>
        <td>${nota.nota1 || "-"}</td>
        <td>${nota.nota2 || "-"}</td>
        <td>${nota.nota_final || "-"}</td>
        <td>${nota.nota1_cuatr || "-"}</td>
        <td>${nota.nota2_cuatr || "-"}</td>
        <td>${nota.nota_final_cuatr || "-"}</td>
      `;
      tbody.appendChild(fila);
    });

  } catch (err) {
    console.error(err);
    alert("Error al cargar el boletín del estudiante");
  }

  document.addEventListener("DOMContentLoaded", () => {
  const nombre = localStorage.getItem("nombre_estudiante");

  if (!nombre) {
    alert("No hay sesión activa");
    return window.location.href = "roles.html";
  }
  document.getElementById("nombreEstudiante").textContent = `Bienvenido/a, ${nombre}`;
});
});

