
// Espera que el documento esté completamente cargado
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formulario-usuario");
  const respuesta = document.getElementById("respuesta");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Evita que se envíe el formulario

    const correo_electronico = document.getElementById("nombre").value.trim();
    const contraseña = document.getElementById("email").value.trim();

    // Validación simple
    if (correo_electronico === "" || contraseña === "") {
      respuesta.style.color = "red";
      respuesta.textContent = "Por favor completa todos los campos.";
    } else {
      respuesta.style.color = "green";
      respuesta.textContent = `Let's Go, ¡A rodar!`;

      // Limpiar el formulario
      form.reset();
    }
  });
});

function mostrarFormulario() {
    const form = document.getElementById('formulario-usuario');
    form.style.display = form.style.display = 'none' ? 'block' : 'none' ;
}

