document.getElementById('formCrearUsuario').addEventListener('submit', async (e) => {
  e.preventDefault();

  const datos = {
    nombre: document.getElementById('nombre').value,
    correo: document.getElementById('correo').value,
    contrasena: document.getElementById('contrasena').value,
    rol: document.getElementById('rol').value,
  };

  try {
    const respuesta = await fetch('http://localhost:3001/api/usuarios', {  // ✅ ruta correcta
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();
    alert(resultado.message || '✅ Usuario creado correctamente');
  } catch (error) {
    console.error('Error al crear usuario:', error);
    alert('❌ Ocurrió un error al crear el usuario');
  }
});
