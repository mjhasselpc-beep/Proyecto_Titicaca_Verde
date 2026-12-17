---
layout: default
title: Inicio
permalink: /
---

<section class="hero portada-nueva portada-editorial">

    <div class="portada-atmosfera"></div>

    <div class="particula p1">🍃</div>
    <div class="particula p2">🌿</div>
    <div class="particula p3">🍃</div>
    <div class="particula p4">💧</div>

    <div class="portada-coordenadas">
        PERÚ · BOLIVIA
        <span>ALTIPLANO ANDINO</span>
    </div>

    <div class="hero-contenido">

        <span class="etiqueta">
            NATURALEZA · VIDA · FUTURO
        </span>

        <div class="portada-linea"></div>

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

    <div class="ola ola1"></div>
    <div class="ola ola2"></div>

</section>
<section class="estadisticas estadisticas-modernas">

    <div class="estadisticas-cabecera">

        <span>CONOCE NUESTRO PATRIMONIO</span>

        <h2>El Titicaca en cifras</h2>

        <p>Una maravilla natural del altiplano andino.</p>

    </div>

    <div class="estadistica-dato">

        <span class="estadistica-icono">⛰️</span>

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

        <span class="estadistica-icono">🌊</span>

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

        <span class="estadistica-icono">🌎</span>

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

    <div>
        <h2><span data-contador="8372">8372</span> km²</h2>
        <p>Superficie aproximada</p>
    </div>

    <div>
        <h2><span data-contador="2">2</span></h2>
        <p>Países: Perú y Bolivia</p>
    </div>
</section>

<section class="introduccion">
    <span class="subtitulo">NUESTRO PATRIMONIO</span>
    <h2>Un lago lleno de vida e historia</h2>
    <p>El Titicaca representa una de las mayores riquezas naturales y culturales del altiplano. Proteger sus aguas significa conservar la biodiversidad y contribuir al bienestar de las comunidades.</p>
</section>

<section id="explorar">

    <h2 class="titulo-seccion">Descubre nuestro lago</h2>

    <input id="buscador" class="buscador" type="search" placeholder="Buscar biodiversidad, contaminación, soluciones..." aria-label="Buscar contenido">

    <p id="sin-resultados" hidden>No se encontraron resultados.</p>

    <div class="tarjetas" id="tarjetas-inicio">

        <article class="tarjeta">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Totoral_a_la_orilla_del_lago_Titicaca.jpg?width=800" alt="Totorales">
            <div class="tarjeta-contenido">
                <span class="flotante">🌿</span>
                <h3>Biodiversidad</h3>
                <p>Descubre la flora, fauna y especies nativas del lago Titicaca.</p>
                <a class="boton" href="{{ '/biodiversidad/' | relative_url }}">Ver más →</a>
            </div>
        </article>

        <article class="tarjeta">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Lake_Titicaca%2C_Bol%C3%ADvia.jpg?width=800" alt="Vista satelital">
            <div class="tarjeta-contenido">
                <span class="flotante">🌊</span>
                <h3>Contaminación</h3>
                <p>Conoce las causas y consecuencias de los problemas ambientales.</p>
                <a class="boton" href="{{ '/contaminacion/' | relative_url }}">Ver más →</a>
            </div>
        </article>

        <article class="tarjeta">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Lago_Titicaca%2C_letreo_cuidado_medioambiental.jpg?width=800" alt="Conservación ambiental">
            <div class="tarjeta-contenido">
                <span class="flotante">♻️</span>
                <h3>Soluciones</h3>
                <p>Aprende cómo contribuir a la protección de nuestro patrimonio natural.</p>
                <a class="boton" href="{{ '/soluciones/' | relative_url }}">Ver más →</a>
            </div>
        </article>

        <article class="tarjeta tarjeta-contenido">
            <span class="flotante">📷</span>
            <h3>Galería fotográfica</h3>
            <p>Explora imágenes de nuestro lago y su entorno natural.</p>
            <a class="boton" href="{{ '/galeria/' | relative_url }}">Ver galería →</a>
        </article>

        <article class="tarjeta tarjeta-contenido">
            <span class="flotante">📰</span>
            <h3>Noticias ambientales</h3>
            <p>Consulta nuestras publicaciones y novedades.</p>
            <a class="boton" href="{{ '/noticias/' | relative_url }}">Leer noticias →</a>
        </article>

        <article class="tarjeta tarjeta-contenido">
            <span class="flotante">🏆</span>
            <h3>Reto ambiental</h3>
            <p>Demuestra tus conocimientos y registra tus compromisos.</p>
            <a class="boton" href="{{ '/participacion/' | relative_url }}">Comenzar reto →</a>
        </article>

    </div>
</section>

<section class="compromiso">
    <h2>El futuro del Titicaca depende de todos</h2>
    <p>Pequeñas acciones pueden generar grandes cambios.</p>
    <a class="boton" href="{{ '/participacion/' | relative_url }}">Participar ahora</a>
</section>

<section class="creditos">
    <h3>Fuentes fotográficas</h3>
    <p>Imágenes externas de Wikimedia Commons.</p>
    <a href="{{ '/galeria/' | relative_url }}">Consultar fuentes y licencias</a>
</section>

