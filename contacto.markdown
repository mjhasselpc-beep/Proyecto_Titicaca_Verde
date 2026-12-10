---
layout: default
title: Contacto
permalink: /contacto/
---

<div class="pagina-interna">

<section class="portada-interna">
    <h1>Contacto</h1>
    <p>Titicaca Verde | Naturaleza y conservación</p>
</section>

<h2>Comparte tu propuesta ambiental</h2>

<form id="contacto-form" class="panel">

    <label for="nombre">Nombre</label>
    <input id="nombre" type="text" required>

    <label for="asunto">Asunto</label>
    <input id="asunto" type="text" required>

    <label for="mensaje">Propuesta ambiental</label>
    <textarea id="mensaje" rows="5" required></textarea>

    <button class="boton" type="submit">Descargar propuesta</button>

    <p id="estado-contacto" role="status"></p>

    <small>El formulario genera un archivo de texto. No envía información a un servidor.</small>

</form>

<a class="boton" href="{{ '/' | relative_url }}">Volver al inicio</a>

</div>