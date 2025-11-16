// ✅ Cargar la lista de usuarios al entrar
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const respuesta = await fetch('http://localhost:3001/api/usuarios/listar');
    const usuarios = await respuesta.json();

    const lista = document.getElementById('listaUsuarios');
    lista.innerHTML = '<option value="" disabled selected>Seleccionar usuario...</option>';

    // Agregamos cada usuario al select
    usuarios.forEach(u => {
      const option = document.createElement('option');
      option.value = u.id_usuario;
      option.textContent = `${u.id_usuario} - ${u.nombre} (${u.rol})`;
      lista.appendChild(option);
    });

    // Cuando se selecciona un usuario, se completa el campo de ID
    lista.addEventListener('change', () => {
      const idInput = document.getElementById('id_usuario');
      idInput.value = lista.value;
    });
  } catch (error) {
    console.error('❌ Error al cargar usuarios:', error);
    alert('No se pudieron cargar los usuarios');
  }
});

// ✅ Eliminar usuario (tu código original, sin cambios)
document.getElementById('formEliminarUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = document.getElementById('id_usuario').value;
  if (!id) return alert('Por favor seleccioná un usuario antes de eliminar');

  if (!confirm('¿Estás seguro de eliminar este usuario?')) return;

  try {
    const respuesta = await fetch(`http://localhost:3001/api/usuarios/${id}`, {
      method: 'DELETE'
    });

    const resultado = await respuesta.json();
    alert(resultado.message || '✅ Usuario eliminado correctamente');

    // 🔄 Opcional: recargar lista después de eliminar
    window.location.reload();
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    alert('❌ Ocurrió un error al eliminar el usuario');
  }
});
