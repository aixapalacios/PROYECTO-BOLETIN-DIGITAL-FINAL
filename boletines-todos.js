document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("http://localhost:3001/api/alumnado/ver-boletines");
    const datos = await res.json();

    console.log("📦 Datos recibidos:", datos);

    if (!res.ok) {
      alert("Error al obtener notas");
      return;
    }

    const tbody = document.querySelector("#tablaGeneral tbody");
    tbody.innerHTML = "";

    // 🔹 Agrupar por curso
    const cursos = {};
    datos.forEach((n) => {
      const curso = n.curso || "Sin curso";
      if (!cursos[curso]) cursos[curso] = [];
      cursos[curso].push(n);
    });

    // 🔹 Mostrar tabla agrupada por curso
    Object.keys(cursos).forEach((curso) => {
      tbody.innerHTML += `
        <tr class="separador-curso">
          <td colspan="10">${curso}</td>
        </tr>
      `;

      cursos[curso].forEach((n) => {
        // Valores con fallback
        const nombre = n.nombre_alumno || "-";
        const materia = n.materia || "-";

        const nota1 = n.nota1 ?? "-";
        const nota2 = n.nota2 ?? "-";
        const final1 = n.nota_final ?? "-";

        const nota1C = n.nota1_cuatr ?? "-";
        const nota2C = n.nota2_cuatr ?? "-";
        const final2 = n.nota_final_cuatr ?? "-";

        // 🔹 Cálculo del promedio final
        let promedio = "-";
        if (n.nota_final && n.nota_final_cuatr) {
          promedio = (
            (parseFloat(n.nota_final) + parseFloat(n.nota_final_cuatr)) /
            2
          ).toFixed(2);
        } else if (n.nota_final) {
          promedio = n.nota_final;
        } else if (n.nota_final_cuatr) {
          promedio = n.nota_final_cuatr;
        }

        // 🔹 Insertar fila completa
        tbody.innerHTML += `
          <tr>
            <td>${nombre}</td>
            <td>${curso}</td>
            <td>${materia}</td>
            <td>${nota1}</td>
            <td>${nota2}</td>
            <td>${final1}</td>
            <td>${nota1C}</td>
            <td>${nota2C}</td>
            <td>${final2}</td>
            <td>${promedio}</td>
          </tr>
        `;
      });
    });
  } catch (err) {
    console.error("❌ Error al traer boletines:", err);
    alert("Error al conectar con el servidor");
  }
});
