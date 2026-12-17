---
layout: default
title: Participación ambiental
permalink: /participacion/
---

<div class="par-pagina">

<!-- PORTADA -->

<section class="par-portada">

    <span class="par-palabra" aria-hidden="true">
        ACTÚA
    </span>

    <div class="par-portada-texto">

        <span class="par-etiqueta">
            TITICACA VERDE · GENERACIÓN DEL CAMBIO
        </span>

        <h1>
            PEQUEÑAS
            ACCIONES.
            <em>Grandes cambios.</em>
        </h1>

        <p>
            El futuro del Titicaca también depende
            de nuestras decisiones. Aprende,
            participa y transforma tu entorno.
        </p>

        <a class="par-boton" href="#reto">
            Comenzar el reto ↓
        </a>

    </div>

    <div class="par-universo" aria-hidden="true">

        <div class="par-orbita par-orbita-uno"></div>
        <div class="par-orbita par-orbita-dos"></div>

        <div class="par-centro">🌱</div>

        <span class="par-satelite par-s1">💧</span>
        <span class="par-satelite par-s2">♻️</span>
        <span class="par-satelite par-s3">🌎</span>
        <span class="par-satelite par-s4">🌿</span>

    </div>

    <div class="par-portada-pie">
        <span>APRENDE · PARTICIPA · TRANSFORMA</span>
        <span>PUNO · PERÚ</span>
    </div>

</section>

<!-- INTRODUCCION -->

<section class="par-intro">

    <span class="par-etiqueta">
        EL CAMBIO EMPIEZA HOY
    </span>

    <h2>
        No solo observes.
        <em>Sé parte del cambio.</em>
    </h2>

    <p>
        Pon a prueba tus conocimientos sobre
        el Titicaca y elige acciones ambientales
        que puedas incorporar a tu vida cotidiana.
    </p>

</section>

<!-- INDICADORES -->

<section class="par-indicadores">

    <div>
        <strong>03</strong>
        <span>Preguntas ambientales</span>
    </div>

    <div>
        <strong>05</strong>
        <span>Acciones ecológicas</span>
    </div>

    <div>
        <strong>01</strong>
        <span>Planeta que proteger</span>
    </div>

</section>

<!-- RETO -->

<section id="reto" class="par-seccion">

    <span class="par-etiqueta">
        01 / APRENDE
    </span>

    <h2>Reto de conocimientos.</h2>

    <p>
        Descubre cuánto sabes sobre nuestro lago.
    </p>

    <div class="par-progreso-cabecera">

        <span>Tu progreso</span>

        <strong id="par-quiz-contador">
            0 de 3 respondidas
        </strong>

    </div>

    <progress id="par-quiz-progreso"
              class="par-progreso"
              max="3"
              value="0"
              aria-label="Preguntas respondidas">
    </progress>

    <form id="quiz" class="par-formulario">

        <fieldset class="par-pregunta">

            <legend>
                <span>01</span>
                ¿Qué planta es representativa del Titicaca?
            </legend>

            <label class="par-opcion">
                <input required type="radio"
                       name="q1" value="1">
                <span>🌿 Totora</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q1" value="0">
                <span>🌵 Cactus</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q1" value="0">
                <span>🌲 Pino</span>
            </label>

        </fieldset>

        <fieldset class="par-pregunta">

            <legend>
                <span>02</span>
                ¿Qué países comparten el lago?
            </legend>

            <label class="par-opcion">
                <input required type="radio"
                       name="q2" value="0">
                <span>Perú y Chile</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q2" value="1">
                <span>Perú y Bolivia</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q2" value="0">
                <span>Perú y Ecuador</span>
            </label>

        </fieldset>

        <fieldset class="par-pregunta">

            <legend>
                <span>03</span>
                ¿Qué acción ayuda a conservar el lago?
            </legend>

            <label class="par-opcion">
                <input required type="radio"
                       name="q3" value="0">
                <span>Arrojar basura</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q3" value="1">
                <span>Reducir residuos</span>
            </label>

            <label class="par-opcion">
                <input type="radio"
                       name="q3" value="0">
                <span>Desperdiciar agua</span>
            </label>

        </fieldset>

        <div class="par-botones">

            <button class="par-boton" type="submit">
                Ver mi puntuación →
            </button>

            <button class="par-boton par-secundario"
                    type="reset">
                Volver a intentar
            </button>

        </div>

        <p id="resultado-quiz"
           class="par-resultado"
           role="status"></p>

    </form>

</section>

<!-- COMPROMISOS -->

<section class="par-seccion par-compromiso">

    <span class="par-etiqueta">
        02 / ACTÚA
    </span>

    <h2>
        Mi compromiso
        <em>ambiental.</em>
    </h2>

    <p>
        Selecciona las acciones que deseas
        incorporar a tu vida cotidiana.
    </p>

    <div class="par-progreso-cabecera">

        <span>Acciones seleccionadas</span>

        <strong id="par-comp-contador">
            0 de 5
        </strong>

    </div>

    <progress id="par-comp-progreso"
              class="par-progreso"
              max="5"
              value="0"
              aria-label="Compromisos seleccionados">
    </progress>

    <div id="compromisos" class="par-comp-grid">

        <label class="par-accion">

            <input type="checkbox" id="c1">

            <span class="par-icono">♻️</span>

            <span class="par-accion-texto">
                <strong>Reducir el plástico.</strong>
                <small>
                    Utilizar alternativas reutilizables.
                </small>
            </span>

        </label>

        <label class="par-accion">

            <input type="checkbox" id="c2">

            <span class="par-icono">💧</span>

            <span class="par-accion-texto">
                <strong>Ahorrar agua.</strong>
                <small>
                    Usar responsablemente este recurso.
                </small>
            </span>

        </label>

        <label class="par-accion">

            <input type="checkbox" id="c3">

            <span class="par-icono">🗑️</span>

            <span class="par-accion-texto">
                <strong>Separar los residuos.</strong>
                <small>
                    Facilitar su correcta disposición.
                </small>
            </span>

        </label>

        <label class="par-accion">

            <input type="checkbox" id="c4">

            <span class="par-icono">📚</span>

            <span class="par-accion-texto">
                <strong>Compartir información ambiental.</strong>
                <small>
                    Promover la educación ambiental.
                </small>
            </span>

        </label>

        <label class="par-accion">

            <input type="checkbox" id="c5">

            <span class="par-icono">🌱</span>

            <span class="par-accion-texto">
                <strong>Cuidar los espacios naturales.</strong>
                <small>
                    Respetar los ecosistemas y sus especies.
                </small>
            </span>

        </label>

        <div class="par-guardar">

            <button type="button"
                    class="par-boton"
                    id="guardar">
                Guardar compromisos →
            </button>

            <p id="resultado-compromiso"
               class="par-resultado"
               role="status"></p>

            <small>
                Tus compromisos se guardan únicamente
                en este navegador. No se envían datos
                personales a ningún servidor.
            </small>

        </div>

    </div>

</section>

<!-- FRASE -->

<section class="par-frase">

    <span class="par-etiqueta">
        NUESTRO FUTURO ES COMPARTIDO
    </span>

    <h2>
        Cada acción cuenta.
        Cada decisión importa.
    </h2>

    <span>— TITICACA VERDE</span>

</section>

<!-- CIERRE -->

<section class="par-final">

    <span class="par-etiqueta">
        SIGAMOS CONSTRUYENDO EL CAMBIO
    </span>

    <h2>Un lago. Un futuro.</h2>

    <p>
        Sigue aprendiendo sobre la conservación
        de nuestro patrimonio natural.
    </p>

    <div class="par-botones">

        <a class="par-boton"
           href="{{ '/soluciones/' | relative_url }}">
            Explorar soluciones →
        </a>

        <a class="par-boton par-secundario"
           href="{{ '/' | relative_url }}">
            Volver al inicio
        </a>

    </div>

</section>

</div>

<script src="{{ '/assets/js/participacion.js' | relative_url }}" defer></script>