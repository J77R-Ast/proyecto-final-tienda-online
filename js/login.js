function login() {
    const email = document.getElementById("emailLogin").value;
    const pass = document.getElementById("passLogin").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const user = usuarios.find(u => u.email === email);

    if (!user) {
        document.getElementById("msgLogin").textContent = "El correo no existe";
        return;
    }

    if (user.pass !== pass) {
        document.getElementById("msgLogin").textContent = "Contraseña incorrecta";
        return;
    }

    localStorage.setItem("sesion", JSON.stringify(user));
    location.href = "inicio.html";
}
