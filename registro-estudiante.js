document.getElementById("formRegistro").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const dni = document.getElementById("dni").value;
  const curso = document.getElementById("curso").value;
  const correo = document.getElementById("correo").value;
  const contrasena = document.getElementById("contrasena").value;

  const res = await fetch("http://localhost:3001/registro-estudiante", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, dni, curso, correo, contrasena })
  });

  const data = await res.json();
  alert(data.message);
});
