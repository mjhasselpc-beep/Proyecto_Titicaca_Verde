---
layout: default
title: Noticias ambientales
permalink: /noticias/
---

<div class="not-pagina">

<!-- PORTADA EDITORIAL -->

<section class="not-portada">

    <span class="not-palabra" aria-hidden="true">
        ACTUALIDAD
    </span>

    <div class="not-portada-texto">

        <span class="not-etiqueta">
            TITICACA VERDE · REVISTA DIGITAL
        </span>

        <div class="not-linea"></div>

        <h1>
            EL PLANETA
            <em>también tiene</em>
            HISTORIAS.
        </h1>

        <p>
            Información, conocimiento y conciencia
            ambiental para comprender el presente
            y transformar nuestro futuro.
        </p>

        <a class="not-boton" href="#publicaciones">
            Explorar publicaciones ↓
        </a>

    </div>

    <div class="not-portada-visual" aria-hidden="true">

        <div class="not-revista">

            <span>EDICIÓN AMBIENTAL</span>

            <h2>
                TITICACA
                <em>VERDE.</em>
            </h2>

            <div class="not-revista-icono">🌎</div>

            <div class="not-revista-lineas">
                <i></i>
                <i></i>
                <i></i>
            </div>

            <small>
                NATURALEZA · CIENCIA · SOCIEDAD
            </small>

        </div>

        <span class="not-flotante not-flotante-uno">
            🌿
        </span>

        <span class="not-flotante not-flotante-dos">
            📰
        </span>

    </div>

    <div class="not-portada-pie">
        <span>INFORMACIÓN PARA EL CAMBIO</span>
        <span>REVISTA DIGITAL · 2026</span>
    </div>

</section>

<!-- FRANJA INFORMATIVA -->

<div class="not-franja">

    <div class="not-franja-contenido">

        <span>✦ BIODIVERSIDAD</span>
        <span>✦ CONSERVACIÓN</span>
        <span>✦ EDUCACIÓN AMBIENTAL</span>
        <span>✦ LAGO TITICACA</span>
        <span>✦ DESARROLLO SOSTENIBLE</span>

        <span aria-hidden="true">✦ BIODIVERSIDAD</span>
        <span aria-hidden="true">✦ CONSERVACIÓN</span>
        <span aria-hidden="true">✦ EDUCACIÓN AMBIENTAL</span>
        <span aria-hidden="true">✦ LAGO TITICACA</span>
        <span aria-hidden="true">✦ DESARROLLO SOSTENIBLE</span>

    </div>

</div>

<!-- INTRODUCCION -->

<section class="not-introduccion">

    <span class="not-etiqueta">
        INFORMARSE TAMBIÉN ES ACTUAR
    </span>

    <h2>
        Conocimiento que
        <em>genera conciencia.</em>
    </h2>

    <p>
        Explora nuestras publicaciones sobre biodiversidad,
        contaminación, conservación y educación ambiental
        relacionadas con el lago Titicaca.
    </p>

</section>

<!-- PUBLICACIONES -->

<section id="publicaciones" class="not-publicaciones">

    <div class="not-cabecera">

        <div>

            <span class="not-etiqueta">
                ARCHIVO EDITORIAL
            </span>

            <h2>Últimas publicaciones.</h2>

        </div>

        <span id="not-contador" aria-live="polite">
            {{ site.posts.size }} publicaciones
        </span>

    </div>

    <!-- BUSCADOR -->

    <div class="not-herramientas">

        <div class="not-buscador">

            <span aria-hidden="true">⌕</span>

            <input
                type="search"
                id="not-buscar"
                aria-label="Buscar publicaciones"
                placeholder="Buscar noticias ambientales..."
                autocomplete="off">

            <button
                type="button"
                id="not-limpiar"
                aria-label="Limpiar búsqueda">
                ✕
            </button>

        </div>

        <div class="not-orden">

            <label for="not-ordenar">Ordenar:</label>

            <select id="not-ordenar">
                <option value="recientes">
                    Más recientes
                </option>
                <option value="antiguas">
                    Más antiguas
                </option>
                <option value="titulo">
                    Título A-Z
                </option>
            </select>

        </div>

    </div>

    <!-- FILTROS DINAMICOS -->

    <div class="not-filtros" id="not-filtros">

        <button
            type="button"
            class="not-filtro activo"
            data-categoria="todas"
            aria-pressed="true">
            Todas
        </button>

        {% assign categorias = site.categories | sort %}

        {% for categoria in categorias %}

        <button
            type="button"
            class="not-filtro"
            data-categoria="{{ categoria[0] | escape }}"
            aria-pressed="false">

            {{ categoria[0] | capitalize }}

        </button>

        {% endfor %}

    </div>

    <!-- LISTADO AUTOMATICO DE JEKYLL -->

    <div class="not-grid" id="not-grid">

        {% for post in site.posts %}

        <article
            class="not-articulo {% if forloop.first %}not-destacado{% endif %}"
            data-titulo="{{ post.title | escape }}"
            data-fecha="{{ post.date | date: '%s' }}"
            data-categorias="{{ post.categories | join: '|' | escape }}">

            <div class="not-articulo-visual">

                <span class="not-articulo-numero">
                    {% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}
                </span>

                {% if forloop.first %}

                <span class="not-destacado-etiqueta">
                    PUBLICACIÓN DESTACADA
                </span>

                {% endif %}

                {% if post.image %}

                <img
                    src="{{ post.image | relative_url }}"
                    alt=""
                    loading="lazy">

                {% else %}

                <div class="not-articulo-icono"
                     aria-hidden="true">

                    {% assign icono = forloop.index0 | modulo: 4 %}

                    {% case icono %}
                        {% when 0 %} 🌎
                        {% when 1 %} 🌿
                        {% when 2 %} 💧
                        {% else %} 🌱
                    {% endcase %}

                </div>

                {% endif %}

                <span class="not-visual-marca">
                    TITICACA VERDE
                </span>

            </div>

            <div class="not-articulo-texto">

                <div class="not-metadatos">

                    <time datetime="{{ post.date | date_to_xmlschema }}">
                        {{ post.date | date: "%d/%m/%Y" }}
                    </time>

                    <span>·</span>

                    <span>
                        {{ post.categories | first | default: "Medio ambiente" | escape }}
                    </span>

                </div>

                <h3>{{ post.title | escape }}</h3>

                <p>
                    {{ post.excerpt | strip_html | truncatewords: 35 | escape }}
                </p>

                <a class="not-leer"
                   href="{{ post.url | relative_url }}">
                    Leer publicación
                    <span>↗</span>
                </a>

            </div>

        </article>

        {% endfor %}

    </div>

    <!-- SIN RESULTADOS -->

    <div id="not-vacio" class="not-vacio" hidden>

        <span>🔎</span>

        <h3>No encontramos publicaciones.</h3>

        <p>
            Intenta buscar con otras palabras
            o selecciona una categoría diferente.
        </p>

        <button type="button" id="not-restablecer">
            Mostrar todas las publicaciones
        </button>

    </div>

</section>

<!-- INFORMACION EDITORIAL -->

<section class="not-editorial">

    <div>

        <span class="not-etiqueta">
            NUESTRO PROPÓSITO
        </span>

        <h2>
            Información para
            <em>un futuro sostenible.</em>
        </h2>

    </div>

    <div class="not-editorial-texto">

        <p>
            Titicaca Verde es un proyecto académico
            orientado a la difusión de información
            y educación ambiental.
        </p>

        <p>
            Buscamos promover el conocimiento,
            el pensamiento crítico y la participación
            responsable en la conservación del lago.
        </p>

    </div>

</section>

<!-- CIERRE -->

<section class="not-final">

    <span class="not-etiqueta">
        EL CONOCIMIENTO NOS CONECTA
    </span>

    <h2>Infórmate. Comparte. Actúa.</h2>

    <p>
        Descubre cómo puedes contribuir
        a la protección del Titicaca.
    </p>

    <div class="not-botones">

        <a class="not-boton"
           href="{{ '/soluciones/' | relative_url }}">
            Conocer las soluciones →
        </a>

        <a class="not-boton not-secundario"
           href="{{ '/' | relative_url }}">
            Volver al inicio
        </a>

    </div>

</section>

</div>

<script src="{{ '/assets/js/noticias.js' | relative_url }}" defer></script>