async function cargarCategorias() {
    const res = await fetch("https://dummyjson.com/products/categories");
    const categorias = await res.json();
    mostrarCategorias(categorias);
}

function mostrarCategorias(categorias) {
    const cont = document.getElementById("listaCategorias");
    let html = "";

    categorias.forEach(cat => {
        html += `
            <div class="col-md-4">
                <div class="card p-3 my-2 shadow-sm">
                    <h5>${cat.name}</h5>
                    <a href="inicio.html?cat=${cat.slug}" class="btn btn-primary mt-2">Ver productos</a>
                </div>
            </div>
        `;
    });

    cont.innerHTML = html;
}

cargarCategorias();
    