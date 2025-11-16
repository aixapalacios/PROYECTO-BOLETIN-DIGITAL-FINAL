// Esperar a que cargue el DOM
document.addEventListener("DOMContentLoaded", () => {
  const btnIngresar = document.getElementById("btnIngresar");

  btnIngresar.addEventListener("click", () => {
    // Redirige a roles.html cuando se hace clic
    window.location.href = "roles.html";
  });
});