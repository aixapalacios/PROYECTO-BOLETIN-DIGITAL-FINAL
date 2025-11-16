// ✅ Al cargar la página, traemos todos los usuarios y llenamos el selector
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const respuesta = await fetch('http://localhost:3001/api/usuarios/listar');
    const usuarios = await respuesta.json();

    const lista = document.getElementById('listaUsuarios');
    lista.innerHTML = '<option value="" disabled selected>Seleccionar usuario...</option>';

    // Agregamos los usuarios como opciones
    usuarios.forEach(u => {
      const option = document.createElement('option');
      option.value = u.id_usuario;
      option.textContent = `${u.id_usuario} - ${u.nombre} (${u.rol})`;
      lista.appendChild(option);
    });

    // Cuando el admin selecciona un usuario, se muestra el ID en el input
    lista.addEventListener('change', () => {
      const idInput = document.getElementById('id_usuario');
      idInput.value = lista.value;
    });
  } catch (error) {
    console.error('❌ Error al cargar usuarios:', error);
    alert('No se pudieron cargar los usuarios');
  }
});

// ✅ Cuando se envía el formulario, se envían los cambios
document.getElementById('formModificarUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('id_usuario').value;
  const datos = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    contrasena: document.getElementById('contrasena').value,
    rol: document.getElementById('rol').value
  };

  try {
    const respuesta = await fetch(`http://localhost:3001/api/usuarios/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();
    alert(resultado.message || '✅ Usuario modificado correctamente');
  } catch (error) {
    console.error('Error al modificar usuario:', error);
    alert('❌ Ocurrió un error al modificar el usuario');
  }
});
