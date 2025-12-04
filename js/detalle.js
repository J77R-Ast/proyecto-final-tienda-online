async function cargarDetalle() {
    const params = new URLSearchParams(location.search);
    const id = params.get("id");

    const res = await fetch("https://dummyjson.com/products/" + id);
    const data = await res.json();
    mostrarDetalle(data);
}

function mostrarDetalle(prod) {
    const cont = document.getElementById("contenedorDetalle");

    cont.innerHTML = `
        <div class="card p-3">
            <img src="${prod.thumbnail}" class="mx-auto" style="width:280px; height:280px; object-fit:cover;">
            
            <h2 class="mt-3">${prod.title}</h2>
            <p class="text-muted">${prod.description}</p>

            <h3 class="mt-3">$${prod.price}</h3>

            <button class="btn btn-primary mt-3" onclick="agregarCarrito(${prod.id}, '${prod.title}', ${prod.price}, '${prod.thumbnail}')">
                Agregar al carrito
            </button>
        </div>
    `;
}

function agregarCarrito(id, nombre, precio, img) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push({ id, nombre, precio, img });
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito");
}

cargarDetalle();
