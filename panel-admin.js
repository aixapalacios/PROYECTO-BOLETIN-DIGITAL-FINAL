document.addEventListener("DOMContentLoaded", async () => {
  try {
    const [usuariosRes, materiasRes, notasRes] = await Promise.all([
      fetch("http://localhost:3001/admin/usuarios"),
      fetch("http://localhost:3001/admin/materias"),
      fetch("http://localhost:3001/admin/notas")
    ]);

    const usuariosData = await usuariosRes.json();
    const materiasData = await materiasRes.json();
    const notasData = await notasRes.json();

    document.getElementById("usuariosCount").textContent = usuariosData.total + " usuarios";
    document.getElementById("materiasCount").textContent = materiasData.total + " materias";
    document.getElementById("notasCount").textContent = notasData.total + " notas cargadas";
  } catch (error) {
    console.error("Error al cargar los datos del panel:", error);
  }
});