document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formNotas');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
      nombre_alumno: document.getElementById('nombre_alumno').value,
      curso: document.getElementById('curso').value,
      materia: document.getElementById('materia').value,
      nota1: document.getElementById('nota1').value,
      nota2: document.getElementById('nota2').value,
      nota_final: document.getElementById('nota_final').value,
      nota1_cuatr: document.getElementById('nota1_cuatr').value,
      nota2_cuatr: document.getElementById('nota2_cuatr').value,
      nota_final_cuatr: document.getElementById('nota_final_cuatr').value,
    };

    try {
      const res = await fetch('http://localhost:3001/api/notas/cargar-notas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      const json = await res.json();

      if (!res.ok) {
        alert(json.message || 'Error al guardar la nota');
        return;
      }

      // ✅ Si todo va bien, redirige al cartel
      window.location.href = 'nota-cargada.html';
    } catch (err) {
      console.error('Error al enviar datos:', err);
      alert('Error al enviar los datos al servidor');
    }
  });
});