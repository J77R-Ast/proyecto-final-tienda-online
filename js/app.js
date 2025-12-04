async function cargarProductos() {
    const params = new URLSearchParams(location.search);
    const categoria = params.get("cat");

    let url = "https://dummyjson.com/products/category/groceries";

    if (categoria) {
        url = `https://dummyjson.com/products/category/${categoria}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    mostrarProductos(data.products);
}

function mostrarProductos(lista) {
    const cont = document.getElementById("contenedorProductos");
    let html = "";

    lista.forEach(prod => {
        html += `
        <div class="col-md-4">
            <div class="card p-2 my-2">
                <img src="${prod.thumbnail}" class="card-img-top" style="height:180px; object-fit:cover;">
                <div class="card-body">
                    <h5 class="card-title">${prod.title}</h5>
                    <p class="card-text">$${prod.price}</p>

                    <a href="detalle.html?id=${prod.id}" class="btn btn-secondary w-100 mb-2">Ver detalles</a>

                    <button class="btn btn-primary w-100" onclick="agregarCarrito(${prod.id}, '${prod.title}', ${prod.price}, '${prod.thumbnail}')">Agregar</button>
                </div>
            </div>
        </div>`;
    });

    cont.innerHTML = html;
}

function agregarCarrito(id, nombre, precio, img) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push({ id, nombre, precio, img });
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
}

cargarProductos();
