function cargarCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const lista = document.getElementById("listaCarrito");
    let html = "";
    let total = 0;

    carrito.forEach(item => {
        total += item.precio;

        html += `
        <div class="card p-2 my-2 d-flex flex-row align-items-center">
            <img src="${item.img}" style="width:80px; height:80px; object-fit:cover;" class="me-3">
            <div>
                <h5>${item.nombre}</h5>
                <p class="m-0">$${item.precio}</p>
            </div>
        </div>`;
    });

    lista.innerHTML = html;
    document.getElementById("totalCarrito").textContent = Math.ceil(total * 100) / 100;

}

document.getElementById("vaciarBtn").addEventListener("click", () => {
    localStorage.removeItem("carrito");
    cargarCarrito();
});

document.getElementById("comprarBtn").addEventListener("click", () => {
    localStorage.removeItem("carrito");
    cargarCarrito();
    alert("Gracias por su compra!");
});

cargarCarrito();
    