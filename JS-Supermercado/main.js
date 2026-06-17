const productos = [
    { id: 1, nombre: "Manzanas", precio: 2.50, categoria: "Frutas" },
    { id: 2, nombre: "Leche", precio: 3.20, categoria: "Lácteos" },
    { id: 3, nombre: "Pan", precio: 1.80, categoria: "Panadería" },
    { id: 4, nombre: "Queso", precio: 5.00, categoria: "Lácteos" },
    { id: 5, nombre: "Tomates", precio: 2.00, categoria: "Verduras" },
    { id: 6, nombre: "Huevos", precio: 4.50, categoria: "Lácteos" },
    { id: 7, nombre: "Arroz", precio: 3.00, categoria: "Granos" },
    { id: 8, nombre: "Aceite", precio: 6.00, categoria: "Aceites" }
    ];


    let carrito = [];

    function mostrarProductos() {
        const contenedor = document.getElementById("productosLista");
        contenedor.innerHTML = "";
      
        productos.forEach(function(producto) {
          const card = document.createElement("div");
          card.className = "producto-card";
      
          card.innerHTML =
            "<h3>" + producto.nombre + "</h3>" +
            "<p class='producto-precio'>$" + producto.precio.toFixed(2) + "</p>" +
            "<button onclick='agregarAlCarrito(" + producto.id + ")'>Agregar</button>";
      
          contenedor.appendChild(card);
        });
      }
      
      function agregarAlCarrito(idProducto) {
        const producto = productos.find(function(p) {
          return p.id === idProducto;
        });
      
        const itemExistente = carrito.find(function(item) {
          return item.id === idProducto;
        });
      
        if (itemExistente) {
          itemExistente.cantidad++;
        } else {
          carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
          });
        }
      
        actualizarCarrito();
      }
      
      function actualizarCarrito() {
        const contenedor = document.getElementById("carritoLista");
      
        if (carrito.length === 0) {
          contenedor.innerHTML = "<p>El carrito esta vacio</p>";
          document.getElementById("totalPrecio").textContent = "0.00";
          document.getElementById("totalCantidad").textContent = "0";
          return;
        }
      
        contenedor.innerHTML = "";
      
        carrito.forEach(function(item) {
          const div = document.createElement("div");
          div.className = "carrito-item";
      
          div.innerHTML =
            "<div class='carrito-item-info'>" +
              "<strong>" + item.nombre + "</strong>" +
              "<p>$" + item.precio.toFixed(2) + " x " + item.cantidad + "</p>" +
            "</div>" +
            "<button onclick='eliminarDelCarrito(" + item.id + ")'>Eliminar</button>";
      
          contenedor.appendChild(div);
        });
      
        calcularTotales();
      }
      
      function calcularTotales() {
        const totalPrecio = carrito.reduce(function(acumulado, item) {
          return acumulado + (item.precio * item.cantidad);
        }, 0);
      
        const totalCantidad = carrito.reduce(function(acumulado, item) {
          return acumulado + item.cantidad;
        }, 0);
      
        document.getElementById("totalPrecio").textContent = totalPrecio.toFixed(2);
        document.getElementById("totalCantidad").textContent = totalCantidad;
      }
      
      function eliminarDelCarrito(idProducto) {
        carrito = carrito.filter(function(item) {
          return item.id !== idProducto;
        });
      
        actualizarCarrito();
      }
      
      function limpiarCarrito() {
        carrito = [];
        actualizarCarrito();
      }
      
      document.addEventListener("DOMContentLoaded", function() {
        mostrarProductos();
        actualizarCarrito();
      
        const boton = document.getElementById("limpiarCarrito");
        boton.addEventListener("click", limpiarCarrito);
      });