// 🟢 Cargar lista de usuarios
async function cargarUsuarios() {
  const res = await fetch("http://localhost:3001/api/usuarios");
  const data = await res.json();

  const tabla = document.getElementById("listaUsuarios");
  tabla.innerHTML = "";
  data.forEach(u => {
    tabla.innerHTML += `
      <tr>
        <td>${u.id_usuario}</td>
        <td>${u.nombre}</td>
        <td>${u.rol}</td>
        <td>
          <button onclick="editar(${u.id_usuario}, '${u.nombre}', '${u.rol}')">Editar</button>
          <button onclick="eliminar(${u.id_usuario})">Eliminar</button>
        </td>
      </tr>`;
  });
}

// 🟢 Crear o editar usuario
async function guardarUsuario() {
  const id = document.getElementById("id_usuario").value;
  const nombre = document.getElementById("nombre").value;
  const rol = document.getElementById("rol").value;

  const metodo = id ? "PUT" : "POST";
  const cuerpo = id
    ? { id_usuario: id, nombre, rol }
    : { nombre, rol };

  await fetch("http://localhost:3001/api/usuarios", {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cuerpo)
  });

  document.getElementById("id_usuario").value = "";
  document.getElementById("nombre").value = "";
  cargarUsuarios();
}

// 🟢 Editar usuario
function editar(id, nombre, rol) {
  document.getElementById("id_usuario").value = id;
  document.getElementById("nombre").value = nombre;
  document.getElementById("rol").value = rol;
}

// 🟢 Eliminar usuario
async function eliminar(id) {
  if (!confirm("¿Seguro que querés eliminar este usuario?")) return;
  await fetch(`http://localhost:3001/api/usuarios/${id}`, { method: "DELETE" });
  cargarUsuarios();
}

cargarUsuarios();
