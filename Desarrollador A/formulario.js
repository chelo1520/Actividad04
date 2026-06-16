const formulario = document.getElementById("formRegistro");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const error = document.getElementById("error");
  const nombre = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const edad = document.getElementById("edad").value;
  const pais = document.getElementById("pais").value;
  const terminos = document.getElementById("terminos").checked;

  // Nombre mínimo 5 caracteres
  if (nombre.length < 5) {
    error.textContent = "El nombre debe tener al menos 5 caracteres";
    return;
  }

  // Email válido
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(email)) {
    error.textContent = "Ingrese un email válido";
    return;
  }

  // Edad entre 18 y 60
  if (edad < 18 || edad > 60) {
    error.textContent = "La edad debe estar entre 18 y 60 años";
    return;
  }

  // País seleccionado
  if (pais === "") {
    error.textContent = "Debe seleccionar un país";
    return;
  }

  // Términos aceptados
  if (!terminos) {
    error.textContent = "Debe aceptar los términos y condiciones";
    return;
  }
  error.textContent = "";

  const url =
    `resultado.html?nombre=${encodeURIComponent(nombre)}` +
    `&email=${encodeURIComponent(email)}` +
    `&edad=${edad}` +
    `&pais=${encodeURIComponent(pais)}`;

  window.location.href = url;
});
