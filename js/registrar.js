function registrar() {
    const nombre = document.getElementById("nameReg").value;
    const email = document.getElementById("emailReg").value;
    const pass = document.getElementById("passReg").value;

    const msg = document.getElementById("msgReg");

    if (!nombre || !email || !pass) {
        msg.textContent = "Completa todos los campos";
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const existe = usuarios.some(u => u.email === email);

    if (existe) {
        msg.textContent = "Ese correo ya está registrado";
        return;
    }

    usuarios.push({
        nombre,
        email,
        pass
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    msg.style.color = "green";
    msg.textContent = "Cuenta creada correctamente";

    setTimeout(() => {
        location.href = "index.html";
    }, 1000);
}
