document.addEventListener("DOMContentLoaded", () => {
  const enlace = document.createElement("a");

  enlace.href = "https://www.facebook.com/colegioguevara/?locale=es_LA"; 
  enlace.target = "_blank";
  enlace.classList.add("facebook-float");

  const img = document.createElement("img");
  img.src = "logo-facebook.jpg"; // usa tu icono
  img.alt = "Facebook";

  enlace.appendChild(img);
  document.body.appendChild(enlace);
});