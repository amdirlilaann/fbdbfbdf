document.addEventListener("DOMContentLoaded", function () {

    // 1. Atrapamos los elementos del DOM
    const nombreProducto = document.getElementById("nombreProducto");
    const inputCantidad = document.getElementById("inputCantidad");
    const inputMonto = document.getElementById("inputMonto");
    const btnAnadir = document.getElementById("btnAnadir");
    const itemsTabla = document.getElementById("itemsTabla");
    const totalGlobalSpan = document.getElementById("totalGlobal");

    let totalGlobal = 0;

    // 2. Función para añadir una nueva fila con cálculos y botón eliminar
    function agregarFila() {
        const nombre = nombreProducto.value.trim();
        const cantidad = parseInt(inputCantidad.value);
        const monto = parseInt(inputMonto.value);

        // Validación básica
        if (isNaN(cantidad) || isNaN(monto) || cantidad <= 0 || monto < 0) {
            alert("Por favor ingresa valores válidos numéricos.");
            return;
        }

        if (nombre === "") {
            alert("Ingresa un nombre de Producto.")
            return;
        }

        const subtotal = cantidad * monto;

        // Crear la etiqueta de la fila (tr)
        const nuevaFila = document.createElement("tr");

        // Inyectamos las celdas directamente incluyendo el botón eliminar dinámico
        nuevaFila.innerHTML = `
            <td>${nombre}</td>
            <td>${cantidad}</td>
            <td>$${monto}</td>
            <td class="subtotal-fila">${subtotal}</td>
            <td><button class="btn-eliminar">Eliminar</button></td>
        `;

        // 3. Lógica del botón eliminar propio de esta fila (Unión del ejercicio 1)
        const btnEliminar = nuevaFila.querySelector(".btn-eliminar");
        btnEliminar.addEventListener("click", function () {
            // Restamos el subtotal de esta fila específica antes de destruirla
            totalGlobal = totalGlobal - subtotal;
            totalGlobalSpan.textContent = totalGlobal;

            // Removemos la fila de la tabla
            itemsTabla.removeChild(nuevaFila);
        });

        // 4. Actualizamos el total acumulado general (Unión del ejercicio 2)
        totalGlobal = totalGlobal + subtotal;
        totalGlobalSpan.textContent = totalGlobal;

        // Añadimos la fila completa al tbody
        itemsTabla.appendChild(nuevaFila);

        // Reseteamos los inputs de arriba para una nueva entrada
        nombreProducto.value = "";
        inputCantidad.value = 1;
        inputMonto.value = 0;
    }

    // Escuchador del botón principal
    btnAnadir.addEventListener("click", agregarFila);




    // Atrapamos el switch modo oscuro
    const checkboxModo = document.getElementById("checkboxModo");

    // Escuchamos cuando cambia de estado
    checkboxModo.addEventListener('change', () => {
        if (checkboxModo.checked) {
            document.body.style.backgroundColor = "#1e1e1e";
            document.body.style.color = "#bebdbd";
            document.querySelector(".contenedor").style.backgroundColor = "#3e3f3e";
        } else {
            document.body.style.backgroundColor = "#f4f4f4";
            document.body.style.color = "#000000";
            document.querySelector(".contenedor").style.backgroundColor = "#ffffff";
        }
    });
});