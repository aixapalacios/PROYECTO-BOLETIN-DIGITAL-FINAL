document.getElementById('formBuscarAlumno').addEventListener('submit', async (e) => {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  if (!nombre) {
    alert('Por favor, ingresa un nombre.');
    return;
  }

  try {
    // 🔹 Usa la ruta correcta (la del archivo estudianteroutes.js)
    const res = await fetch(`http://localhost:3001/api/estudiante/boletin/${encodeURIComponent(nombre)}`);
    const data = await res.json();

    if (!res.ok || data.length === 0) {
      alert(data.message || 'No se encontró el boletín del alumno.');
      return;
    }

    // Guardamos el nombre del alumno en localStorage
    localStorage.setItem('boletinAlumno', JSON.stringify({ nombre }));

    // Redirigimos al boletín individual
    window.location.href = 'boletin-alumno.html';
  } catch (err) {
    console.error('❌ Error al buscar el boletín del alumno:', err);
    alert('Error al conectar con el servidor.');
  }
});
