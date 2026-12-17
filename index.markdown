---
layout: default
title: Inicio
permalink: /
---

<!-- PORTADA PRINCIPAL -->

<section class="hero portada-nueva portada-editorial">

    <div class="portada-atmosfera" aria-hidden="true"></div>

    <div class="particula p1" aria-hidden="true">🍃</div>
    <div class="particula p2" aria-hidden="true">🌿</div>
    <div class="particula p3" aria-hidden="true">🍃</div>
    <div class="particula p4" aria-hidden="true">💧</div>

    <div class="portada-coordenadas">
        PERÚ · BOLIVIA
        <span>ALTIPLANO ANDINO</span>
    </div>

    <div class="hero-contenido">

        <span class="etiqueta">
            NATURALEZA · VIDA · FUTURO
        </span>

        <div class="portada-linea" aria-hidden="true"></div>

        <h1>
            TITICACA
            <span class="titulo-verde">VERDE</span>
        </h1>

        <h2>
            El futuro de nuestro lago
            comienza contigo.
        </h2>

        <p>
            Descubre nuestra biodiversidad,
            conoce los desafíos ambientales
            y forma parte del cambio que
            nuestro lago necesita.
        </p>

        <div class="portada-acciones">

            <a class="boton" href="#explorar">
                Explorar proyecto ↓
            </a>

            <a class="boton boton-borde"
               href="{{ '/participacion/' | relative_url }}">
                Quiero participar
            </a>

        </div>

    </div>

    <aside class="portada-informacion">

        <span class="portada-indicador">
            ● PATRIMONIO NATURAL
        </span>

        <div class="portada-altitud">
            3,812 <small>m s. n. m.</small>
        </div>

        <div class="portada-separador"></div>

        <h3>Un tesoro de los Andes</h3>

        <p>
            Un lago que conecta culturas,
            comunidades y ecosistemas.
            Protegerlo es responsabilidad
            de todos.
        </p>

        <span class="portada-ubicacion">
            📍 Puno · Perú
        </span>

    </aside>

    <a href="#explorar" class="portada-scroll">
        <span>↓</span>
        DESCUBRE MÁS
    </a>

    <div class="ola ola1" aria-hidden="true"></div>
    <div class="ola ola2" aria-hidden="true"></div>

</section>

<!-- ESTADISTICAS DINAMICAS -->

<section class="estadisticas estadisticas-modernas">

    <div class="estadisticas-cabecera">

        <span>CONOCE NUESTRO PATRIMONIO</span>

        <h2>El Titicaca en cifras</h2>

        <p>Una maravilla natural del altiplano andino.</p>

    </div>

    <div class="estadistica-dato">

        <span class="estadistica-icono" aria-hidden="true">
            ⛰️
        </span>

        <span class="estadistica-categoria">
            ALTITUD
        </span>

        <h2>
            <span data-contador="3812">3812</span>
            <small>m</small>
        </h2>

        <p>Sobre el nivel del mar</p>

        <span class="estadistica-linea"></span>

    </div>

    <div class="estadistica-dato">

        <span class="estadistica-icono" aria-hidden="true">
            🌊
        </span>

        <span class="estadistica-categoria">
            SUPERFICIE
        </span>

        <h2>
            <span data-contador="8372">8372</span>
            <small>km²</small>
        </h2>

        <p>Superficie aproximada</p>

        <span class="estadistica-linea"></span>

    </div>

    <div class="estadistica-dato">

        <span class="estadistica-icono" aria-hidden="true">
            🌎
        </span>

        <span class="estadistica-categoria">
            TERRITORIO
        </span>

        <h2>
            <span data-contador="2">2</span>
        </h2>

        <p>Países: Perú y Bolivia</p>

        <span class="estadistica-linea"></span>

    </div>

</section>

<!-- INTRODUCCION -->

<section class="introduccion">

    <span class="subtitulo">
        NUESTRO PATRIMONIO
    </span>

    <h2>Un lago lleno de vida e historia</h2>

    <p>
        El Titicaca representa una de las mayores
        riquezas naturales y culturales del altiplano.
        Proteger sus aguas significa conservar la
        biodiversidad y contribuir al bienestar
        de las comunidades.
    </p>

</section>

<!-- EXPLORACION EDITORIAL -->

<section id="explorar" class="exploracion-editorial">

    <div class="explorar-cabecera">

        <span class="explorar-etiqueta">
            EXPLORA · APRENDE · PROTEGE
        </span>

        <h2 class="titulo-seccion">
            Descubre nuestro <em>lago.</em>
        </h2>

        <p>
            Un patrimonio natural lleno de historias,
            desafíos y oportunidades para construir
            un futuro sostenible.
        </p>

    </div>

    <div class="explorar-busqueda">

        <span aria-hidden="true">⌕</span>

        <input
            id="buscador"
            class="buscador"
            type="search"
            placeholder="¿Qué deseas descubrir?"
            aria-label="Buscar contenido">

    </div>

    <p id="sin-resultados" role="status" hidden>
        No se encontraron resultados.
        Intenta con otra palabra.
    </p>

    <div class="tarjetas tarjetas-editoriales"
         id="tarjetas-inicio">

        <!-- BIODIVERSIDAD -->

        <article class="tarjeta editorial-grande editorial-foto">

            <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Totoral_a_la_orilla_del_lago_Titicaca.jpg?width=800"
                alt="Totorales del lago Titicaca"
                loading="lazy">

            <span class="editorial-numero">01</span>

            <div class="tarjeta-contenido">

                <span class="editorial-categoria">
                    VIDA NATURAL
                </span>

                <h3>Biodiversidad</h3>

                <p>
                    Descubre la flora, fauna y especies
                    nativas que hacen único al Titicaca.
                </p>

                <a class="boton"
                   href="{{ '/biodiversidad/' | relative_url }}">
                    Explorar naturaleza →
                </a>

            </div>

        </article>

        <!-- CONTAMINACION -->

        <article class="tarjeta editorial-foto">

            <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Lake_Titicaca%2C_Bol%C3%ADvia.jpg?width=800"
                alt="Vista del lago Titicaca"
                loading="lazy">

            <span class="editorial-numero">02</span>

            <div class="tarjeta-contenido">

                <span class="editorial-categoria">
                    DESAFIOS AMBIENTALES
                </span>

                <h3>Contaminación</h3>

                <p>
                    Conoce los problemas ambientales
                    que amenazan nuestro lago.
                </p>

                <a class="boton"
                   href="{{ '/contaminacion/' | relative_url }}">
                    Conocer más →
                </a>

            </div>

        </article>

        <!-- SOLUCIONES -->

        <article class="tarjeta editorial-foto">

            <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Lago_Titicaca%2C_letreo_cuidado_medioambiental.jpg?width=800"
                alt="Mensaje de conservación ambiental"
                loading="lazy">

            <span class="editorial-numero">03</span>

            <div class="tarjeta-contenido">

                <span class="editorial-categoria">
                    ACCIONES POSITIVAS
                </span>

                <h3>Soluciones</h3>

                <p>
                    Aprende cómo contribuir a la
                    protección del patrimonio natural.
                </p>

                <a class="boton"
                   href="{{ '/soluciones/' | relative_url }}">
                    Actúa por el cambio →
                </a>

            </div>

        </article>

        <!-- GALERIA -->

        <article class="tarjeta editorial-grande editorial-foto">

            <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/Lake_Titicaca_Puno_Peru.jpg?width=1600"
                alt="Paisaje panorámico del lago Titicaca"
                loading="lazy">

            <span class="editorial-numero">04</span>

            <div class="tarjeta-contenido">

                <span class="editorial-categoria">
                    PAISAJES E HISTORIAS
                </span>

                <h3>Galería fotográfica</h3>

                <p>
                    Viaja visualmente por los paisajes
                    y la riqueza natural del altiplano.
                </p>

                <a class="boton"
                   href="{{ '/galeria/' | relative_url }}">
                    Descubrir fotografías →
                </a>

            </div>

        </article>

        <!-- NOTICIAS -->

        <article class="tarjeta editorial-noticias editorial-grande">

            <span class="editorial-numero">05</span>

            <span class="editorial-decoracion"
                  aria-hidden="true">NEWS</span>

            <div class="tarjeta-contenido">

                <span class="editorial-icono">📰</span>

                <span class="editorial-categoria">
                    ACTUALIDAD AMBIENTAL
                </span>

                <h3>Noticias ambientales</h3>

                <p>
                    Mantente informado sobre las
                    novedades y acciones de conservación.
                </p>

                <a class="boton"
                   href="{{ '/noticias/' | relative_url }}">
                    Leer noticias →
                </a>

            </div>

        </article>

        <!-- RETO AMBIENTAL -->

        <article class="tarjeta editorial-reto">

            <span class="editorial-numero">06</span>

            <span class="editorial-decoracion"
                  aria-hidden="true">ECO</span>

            <div class="tarjeta-contenido">

                <span class="editorial-icono">🏆</span>

                <span class="editorial-categoria">
                    TU PUEDES SER EL CAMBIO
                </span>

                <h3>Reto ambiental</h3>

                <p>
                    Pon a prueba tus conocimientos
                    y registra tus compromisos.
                </p>

                <a class="boton"
                   href="{{ '/participacion/' | relative_url }}">
                    Comenzar reto →
                </a>

            </div>

        </article>

    </div>

</section>

<!-- COMPROMISO AMBIENTAL -->

<section class="compromiso">

    <h2>
        El futuro del Titicaca depende de todos
    </h2>

    <p>
        Pequeñas acciones pueden generar grandes cambios.
    </p>

    <a class="boton"
       href="{{ '/participacion/' | relative_url }}">
        Participar ahora
    </a>

</section>

<!-- CREDITOS FOTOGRAFICOS -->

<section class="creditos">

    <h3>Fuentes fotográficas</h3>

    <p>
        Imágenes externas de Wikimedia Commons.
    </p>

    <a href="{{ '/galeria/' | relative_url }}">
        Consultar fuentes y licencias
    </a>

</section>