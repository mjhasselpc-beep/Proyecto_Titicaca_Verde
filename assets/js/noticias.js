/* =========================================
   TITICACA VERDE
   REVISTA DIGITAL INTERACTIVA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const pagina = document.querySelector(".not-pagina");

    if (!pagina) return;

    const grid = document.getElementById("not-grid");
    const buscador = document.getElementById("not-buscar");
    const limpiar = document.getElementById("not-limpiar");
    const ordenar = document.getElementById("not-ordenar");
    const contador = document.getElementById("not-contador");
    const vacio = document.getElementById("not-vacio");

    const restablecer =
        document.getElementById("not-restablecer");

    const filtros = [...pagina.querySelectorAll(".not-filtro")];

    const articulos = [
        ...pagina.querySelectorAll(".not-articulo")
    ];

    let categoriaActual = "todas";

    /* NORMALIZAR TEXTO */

    function normalizar(texto) {

        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();

    }

    /* BUSQUEDA Y FILTRADO */

    function actualizarPublicaciones() {

        const consulta = normalizar(buscador.value);

        const visibles = [];

        articulos.forEach(articulo => {

            const titulo = normalizar(
                articulo.dataset.titulo
            );

            const contenido = normalizar(
                articulo.textContent
            );

            const categorias =
                articulo.dataset.categorias
                    .split("|")
                    .map(normalizar);

            const coincideTexto =
                titulo.includes(consulta) ||
                contenido.includes(consulta);

            const coincideCategoria =
                categoriaActual === "todas" ||
                categorias.includes(
                    normalizar(categoriaActual)
                );

            const mostrar =
                coincideTexto && coincideCategoria;

            articulo.hidden = !mostrar;

            articulo.classList.remove("not-destacado");

            if (mostrar) {
                visibles.push(articulo);
            }

        });

        /* ORDENAR PUBLICACIONES */

        visibles.sort((a, b) => {

            if (ordenar.value === "antiguas") {

                return Number(a.dataset.fecha) -
                       Number(b.dataset.fecha);

            }

            if (ordenar.value === "titulo") {

                return a.dataset.titulo.localeCompare(
                    b.dataset.titulo,
                    "es",
                    { sensitivity: "base" }
                );

            }

            return Number(b.dataset.fecha) -
                   Number(a.dataset.fecha);

        });

        /* ACTUALIZAR DISTRIBUCION */

        visibles.forEach(articulo => {

            grid.appendChild(articulo);

        });

        if (visibles.length > 0) {

            visibles[0].classList.add("not-destacado");

        }

        /* ACTUALIZAR ETIQUETA DESTACADA */

        articulos.forEach(articulo => {

            const etiqueta = articulo.querySelector(
                ".not-destacado-etiqueta"
            );

            if (etiqueta) etiqueta.remove();

        });

        if (visibles.length > 0) {

            const etiqueta = document.createElement("span");

            etiqueta.className = "not-destacado-etiqueta";

            etiqueta.textContent = "PUBLICACIÓN DESTACADA";

            visibles[0]
                .querySelector(".not-articulo-visual")
                .appendChild(etiqueta);

        }

        /* CONTADOR */

        contador.textContent =
            visibles.length +
            (visibles.length === 1
                ? " publicación"
                : " publicaciones");

        vacio.hidden = visibles.length !== 0;

        limpiar.hidden = buscador.value.length === 0;

    }

    /* BUSCADOR */

    buscador.addEventListener(
        "input",
        actualizarPublicaciones
    );

    limpiar.addEventListener("click", () => {

        buscador.value = "";

        actualizarPublicaciones();

        buscador.focus();

    });

    /* ORDEN */

    ordenar.addEventListener(
        "change",
        actualizarPublicaciones
    );

    /* CATEGORIAS */

    filtros.forEach(filtro => {

        filtro.addEventListener("click", () => {

            categoriaActual = filtro.dataset.categoria;

            filtros.forEach(boton => {

                const activo = boton === filtro;

                boton.classList.toggle("activo", activo);

                boton.setAttribute(
                    "aria-pressed",
                    String(activo)
                );

            });

            actualizarPublicaciones();

        });

    });

    /* RESTABLECER */

    restablecer.addEventListener("click", () => {

        buscador.value = "";

        categoriaActual = "todas";

        ordenar.value = "recientes";

        filtros.forEach(boton => {

            const activo =
                boton.dataset.categoria === "todas";

            boton.classList.toggle("activo", activo);

            boton.setAttribute(
                "aria-pressed",
                String(activo)
            );

        });

        actualizarPublicaciones();

    });

    /* INICIALIZAR */

    actualizarPublicaciones();

});
