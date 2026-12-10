---
layout: default
title: Noticias ambientales
permalink: /noticias/
---

<div class="pagina-interna">

<section class="portada-interna">
    <h1>Noticias ambientales</h1>
    <p>Titicaca Verde | Naturaleza y conservación</p>
</section>

<div class="tarjetas">

{% for post in site.posts %}

<article class="tarjeta tarjeta-contenido">
    <span class="flotante">📰</span>
    <small>{{ post.date | date: "%d/%m/%Y" }}</small>
    <h3>{{ post.title }}</h3>
    <p>{{ post.excerpt | strip_html | truncatewords: 25 }}</p>
    <a class="boton" href="{{ post.url | relative_url }}">Leer más →</a>
</article>

{% endfor %}

</div>

<a class="boton" href="{{ '/' | relative_url }}">Volver al inicio</a>

</div>