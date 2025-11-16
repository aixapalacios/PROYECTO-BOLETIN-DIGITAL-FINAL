function loginEstudiante(e) {
  e.preventDefault();
  const correo = e.target.correo.value;
  const contrasena = e.target.contrasena.value;

  alert(`(Ejemplo) Bienvenido Estudiante\nCorreo: ${correo}`);
  // Acá iría el fetch real al backend
  return false;
}

function loginAlumnado(e) {
  e.preventDefault();
  const correo = e.target.correo.value;
  const contrasena = e.target.contrasena.value;

  alert(`(Ejemplo) Bienvenido Departamento de Alumnos\nCorreo: ${correo}`);
  // Acá iría el fetch real al backend
  return false;
}

function loginAdmin(e) {
  e.preventDefault();
  const correo = e.target.correo.value;
  const contrasena = e.target.contrasena.value;

  alert(`(Ejemplo) Bienvenido Administrador del Sistema\nCorreo: ${correo}`);
  // Acá iría el fetch real al backend
  return false;
}
