function toggleMenu() {
  document.querySelector(".sidebar").classList.toggle("active");
}

document.addEventListener("DOMContentLoaded", () => {
  const carritoBtn = document.querySelector(".carrito"); 
  const miniCarrito = document.getElementById("mini-carrito");
  const listaCarrito = document.getElementById("lista-carrito");
  const totalElement = document.getElementById("total");

  let carrito = [];
  let total = 0;

  
  carritoBtn.addEventListener("click", () => {
    miniCarrito.style.display = 
      miniCarrito.style.display === "block" ? "none" : "block";
  });

  /*AÑADE EL ARTICULO*/
  document.querySelectorAll(".btn-carrito").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      const card = e.target.closest(".card");
      const nombre = card.querySelector("h3").textContent;
      const precio = parseInt(card.querySelector(".price").textContent.replace("$","").replace(/\./g,""));

      const producto = carrito.find(p => p.id === id);
      if(producto){
        producto.cantidad++;
      } else {
        carrito.push({id, nombre, precio, cantidad: 1});
      }

      actualizarCarrito();
    });
  });

  
  function actualizarCarrito(){
    listaCarrito.innerHTML = "";
    total = 0;

    carrito.forEach(prod => {
      total += prod.precio * prod.cantidad;

      const li = document.createElement("li");
      li.innerHTML = `
        <span>${prod.nombre} x${prod.cantidad} - $${(prod.precio * prod.cantidad).toLocaleString("es-CO")}</span>
        <button class="eliminar" data-id="${prod.id}">❌</button>
      `;
      listaCarrito.appendChild(li);
    });

    totalElement.textContent = total.toLocaleString("es-CO");

    /*FUNCION DE ELIMINAR ITEM(LA X)*/ 
    document.querySelectorAll(".eliminar").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        eliminarProducto(id);
      });
    });
  }


  function eliminarProducto(id){
    const producto = carrito.find(p => p.id === id);
    if(producto){
      if(producto.cantidad > 1){
        producto.cantidad--;
      } else {
        carrito = carrito.filter(p => p.id !== id);
      }
    }
    actualizarCarrito();
  }
});
