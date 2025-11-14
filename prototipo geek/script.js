document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita el envío del formulario
    window.location.href = 'home.html'; // Redirige a la nueva página
});

document.getElementById('SingButton').addEventListener('click', function(event) {
    event.preventDefault(); // Evita el envío del formulario
    window.location.href = 'Crear.html'; // Redirige a la nueva página
});

