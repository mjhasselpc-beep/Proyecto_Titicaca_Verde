/* =========================================
   TITICACA VERDE
   GALERIA FOTOGRAFICA INTERACTIVA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const pagina = document.querySelector(".gal-pagina");

    if (!pagina) return;

    const filtros = pagina.querySelectorAll(".gal-filtro");
    const tarjetas = [...pagina.querySelectorAll(".gal-item")];
    const grid = pagina.querySelector(".gal-grid");

    const contador = document.getElementById("gal-contador");

    const visor = document.getElementById("gal-visor");
    const imagen = document.getElementById("gal-imagen-ampliada");
    const titulo = document.getElementById("gal-titulo");
    const licencia = document.getElementById("gal-licencia");
    const posicion = document.getElementById("gal-posicion");

    const cerrar = document.getElementById("gal-cerrar");
    const anterior = document.getElementById("gal-anterior");
    const siguiente = document.getElementById("gal-siguiente");

    let visibles = [...tarjetas];
    let indice = 0;
    let ultimoBoton = null;

    function numero(valor) {
        return String(valor).padStart(2, "0");
    }

    /* FILTRAR FOTOGRAFIAS */

    filtros.forEach(filtro => {

        filtro.addEventListener("click", () => {

            const categoria = filtro.dataset.filtro;

            filtros.forEach(boton => {

                const activo = boton === filtro;

                boton.classList.toggle("activo", activo);
                boton.setAttribute("aria-pressed", activo);

            });

            visibles = [];

            tarjetas.forEach(tarjeta => {

                const mostrar =
                    categoria === "todos" ||
                    tarjeta.dataset.categoria === categoria;

                tarjeta.hidden = !mostrar;

                if (mostrar) {

                    visibles.push(tarjeta);

                    tarjeta.style.animation = "none";

                    requestAnimationFrame(() => {
                        tarjeta.style.animation = "";
                    });

                }

            });

            grid.classList.toggle(
                "gal-filtrada",
                categoria !== "todos"
            );

            contador.textContent =
                numero(visibles.length) +
                (visibles.length === 1
                    ? " fotografía"
                    : " fotografías");

        });

    });

    /* MOSTRAR FOTOGRAFIA */

    function mostrarFotografia() {

        if (!visibles.length) return;

        const tarjeta = visibles[indice];

        const foto = tarjeta.querySelector("img");
        const nombre = tarjeta.querySelector(".gal-info strong");
        const fuente = tarjeta.querySelector(".gal-fuente");

        imagen.src = foto.currentSrc || foto.src;
        imagen.alt = foto.alt;

        titulo.textContent = nombre.textContent;

        licencia.href = fuente.href;

        posicion.textContent =
            numero(indice + 1) +
            " / " +
            numero(visibles.length);

        anterior.disabled = visibles.length <= 1;
        siguiente.disabled = visibles.length <= 1;

    }

    /* ABRIR VISOR */

    tarjetas.forEach(tarjeta => {

        const boton = tarjeta.querySelector(".gal-abrir");

        boton.addEventListener("click", () => {

            indice = visibles.indexOf(tarjeta);

            if (indice < 0) return;

            ultimoBoton = boton;

            mostrarFotografia();

            if (!visor.open) {
                visor.showModal();
            }

            cerrar.focus();

        });

    });

    /* NAVEGACION */

    function avanzar() {

        if (visibles.length <= 1) return;

        indice = (indice + 1) % visibles.length;

        mostrarFotografia();

    }

    function retroceder() {

        if (visibles.length <= 1) return;

        indice =
            (indice - 1 + visibles.length) %
            visibles.length;

        mostrarFotografia();

    }

    siguiente.addEventListener("click", avanzar);
    anterior.addEventListener("click", retroceder);

    /* CERRAR VISOR */

    cerrar.addEventListener("click", () => {
        visor.close();
    });

    visor.addEventListener("click", evento => {

        if (evento.target === visor) {

            const rect = visor.getBoundingClientRect();

            const fuera =
                evento.clientX < rect.left ||
                evento.clientX > rect.right ||
                evento.clientY < rect.top ||
                evento.clientY > rect.bottom;

            if (fuera) visor.close();

        }

    });

    visor.addEventListener("close", () => {

        imagen.removeAttribute("src");

        if (ultimoBoton) {
            ultimoBoton.focus();
        }

    });

    /* CONTROL POR TECLADO */

    visor.addEventListener("keydown", evento => {

        if (!visor.open) return;

        if (evento.key === "ArrowRight") {

            evento.preventDefault();
            avanzar();

        }

        if (evento.key === "ArrowLeft") {

            evento.preventDefault();
            retroceder();

        }

    });

    /* CONTROL TACTIL */

    let inicioX = 0;
    let inicioY = 0;

    imagen.addEventListener("touchstart", evento => {

        inicioX = evento.changedTouches[0].screenX;
        inicioY = evento.changedTouches[0].screenY;

    }, { passive: true });

    imagen.addEventListener("touchend", evento => {

        const diferenciaX =
            evento.changedTouches[0].screenX - inicioX;

        const diferenciaY =
            evento.changedTouches[0].screenY - inicioY;

        if (Math.abs(diferenciaX) <= Math.abs(diferenciaY)) {
            return;
        }

        if (diferenciaX < -60) avanzar();

        if (diferenciaX > 60) retroceder();

    }, { passive: true });

});