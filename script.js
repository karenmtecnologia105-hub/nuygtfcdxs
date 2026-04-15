const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");
const motivo = document.getElementById("motivo");
const contador = document.getElementById("contador");

motivo.addEventListener("input", function () {
  contador.textContent = motivo.value.length + " / 100 caracteres";
});

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const edad = document.getElementById("edad");
  const curso = document.getElementById("curso");
  const telefono = document.getElementById("telefono");
  const terminos = document.getElementById("terminos");

  let valido = true;
  mensaje.textContent = "";

  if (nombre.value.trim() === "") {
    nombre.style.border = "2px solid red";
    mensaje.textContent = "El nombre es obligatorio";
    mensaje.style.color = "red";
    valido = false;
  } else {
    nombre.style.border = "2px solid green";
  }

  if (!correo.value.includes("@") || !correo.value.includes(".")) {
    correo.style.border = "2px solid red";
    mensaje.textContent = "El correo no es válido";
    mensaje.style.color = "red";
    valido = false;
  } else {
    correo.style.border = "2px solid green";
  }

  if (edad.value === "" || edad.value < 12) {
    edad.style.border = "2px solid red";
    mensaje.textContent = "Debes tener al menos 12 años";
    mensaje.style.color = "red";
    valido = false;
  } else {
    edad.style.border = "2px solid green";
  }

  if (curso.value === "") {
    curso.style.border = "2px solid red";
    mensaje.textContent = "Selecciona un curso";
    mensaje.style.color = "red";
    valido = false;
  } else {
    curso.style.border = "2px solid green";
  }

  if (motivo.value.length < 15) {
    motivo.style.border = "2px solid red";
    mensaje.textContent = "El motivo debe tener mínimo 15 caracteres";
    mensaje.style.color = "red";
    valido = false;
  } else {
    motivo.style.border = "2px solid green";
  }

  if (telefono.value === "" || isNaN(telefono.value)) {
    telefono.style.border = "2px solid red";
    mensaje.textContent = "El teléfono debe ser numérico";
    mensaje.style.color = "red";
    valido = false;
  } else {
    telefono.style.border = "2px solid green";
  }

  if (!terminos.checked) {
    mensaje.textContent = "Debes aceptar los términos";
    mensaje.style.color = "red";
    valido = false;
  }

  if (valido) {
    mensaje.textContent = "Inscripción realizada correctamente.";
    mensaje.style.color = "green";
  }
});
formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const edad = document.getElementById("edad");
  const curso = document.getElementById("curso");
  const telefono = document.getElementById("telefono");
  const terminos = document.getElementById("terminos");

  let valido = true;
  mensaje.textContent = "";

  // función para mostrar error dentro del input
  const mostrarError = (input, texto) => {
    input.value = "";
    input.placeholder = texto;
    input.style.border = "2px solid red";
    valido = false;
  };

  const correcto = (input) => {
    input.style.border = "2px solid green";
  };

  // NOMBRE
  if (nombre.value.trim() === "") {
    mostrarError(nombre, "Ingresa tu nombre");
    alert("El nombre es obligatorio");
  } else {
    correcto(nombre);
  }

  // CORREO
  if (!correo.value.includes("@") || !correo.value.includes(".")) {
    mostrarError(correo, "Correo no válido");
    alert("El correo no es válido");
  } else {
    correcto(correo);
  }

  if (edad.value === "" || edad.value < 12) {
    mostrarError(edad, "Mínimo 12 años");
    alert
  } else {
    correcto(edad);
  }

  if (curso.value === "") {
    curso.style.border = "2px solid red";
    mensaje.textContent = "Selecciona un curso";
    mensaje.style.color = "red";
    valido = false;
    alert("Selecciona un curso");
  } else {
    curso.style.border = "2px solid green";
  }

  if (motivo.value.length < 15) {
    mostrarError(motivo, "Mínimo 15 caracteres");
    alert  ("El motivo debe tener mínimo 15 caracteres");
  } else {
    correcto(motivo);
  }

  if (telefono.value === "" || isNaN(telefono.value)) {
    mostrarError(telefono, "Solo números");
    alert("El teléfono debe ser numérico");
  } else {
    correcto(telefono);
  }

  if (!terminos.checked) {
    mensaje.textContent = "Debes aceptar los términos";
    mensaje.style.color = "red";
    valido = false;
  }

  if (valido) {
    mensaje.textContent = "Inscripción realizada correctamente.";
    mensaje.style.color = "green";
  }
});