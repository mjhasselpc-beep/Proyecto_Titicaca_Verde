/* =========================================
   TITICACA VERDE
   PARTICIPACION CIUDADANA
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const pagina = document.querySelector(".par-pagina");

    if (!pagina) return;

    const quiz = document.getElementById("quiz");

    const compromisos =
        document.getElementById("compromisos");

    const progresoQuiz =
        document.getElementById("par-quiz-progreso");

    const contadorQuiz =
        document.getElementById("par-quiz-contador");

    const progresoComp =
        document.getElementById("par-comp-progreso");

    const contadorComp =
        document.getElementById("par-comp-contador");

    const resultadoQuiz =
        document.getElementById("resultado-quiz");

    const resultadoComp =
        document.getElementById("resultado-compromiso");

    /* PROGRESO DEL CUESTIONARIO */

    function actualizarQuiz() {

        const respondidas = quiz.querySelectorAll(
            'input[type="radio"]:checked'
        ).length;

        progresoQuiz.value = respondidas;

        contadorQuiz.textContent =
            respondidas + " de 3 respondidas";

    }

    /* PROGRESO DE COMPROMISOS */

    function actualizarCompromisos() {

        const seleccionados =
            compromisos.querySelectorAll(
                'input[type="checkbox"]:checked'
            ).length;

        progresoComp.value = seleccionados;

        contadorComp.textContent =
            seleccionados + " de 5";

    }

    /* EVENTOS */

    quiz.addEventListener("change", () => {

        actualizarQuiz();

        resultadoQuiz.textContent = "";

    });

    quiz.addEventListener("reset", () => {

        requestAnimationFrame(() => {

            actualizarQuiz();

            resultadoQuiz.textContent = "";

        });

    });

    compromisos.addEventListener("change", () => {

        actualizarCompromisos();

        resultadoComp.textContent = "";

    });

    /* ANIMACION DE RESULTADOS */

    function animarResultado(elemento) {

        if (!elemento.textContent.trim()) return;

        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) return;

        if (typeof elemento.animate !== "function") return;

        elemento.animate(
            [
                {
                    opacity: 0,
                    transform: "translateY(12px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 450,
                easing: "ease-out"
            }
        );

    }

    const observador = new MutationObserver(() => {

        animarResultado(resultadoQuiz);

    });

    observador.observe(resultadoQuiz, {
        childList: true,
        characterData: true,
        subtree: true
    });

    const observadorComp = new MutationObserver(() => {

        animarResultado(resultadoComp);

    });

    observadorComp.observe(resultadoComp, {
        childList: true,
        characterData: true,
        subtree: true
    });

    /* INICIALIZACION */

    actualizarQuiz();

    actualizarCompromisos();

    window.addEventListener("load", () => {

        actualizarQuiz();

        actualizarCompromisos();

    });

});