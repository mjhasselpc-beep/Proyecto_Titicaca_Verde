---
layout: default
title: Participación ambiental
permalink: /participacion/
---

<div class="pagina-interna">

<section class="portada-interna">
    <h1>Participación ambiental</h1>
    <p>Titicaca Verde | Naturaleza y conservación</p>
</section>

<h2>🏆 Reto de conocimientos</h2>

<form id="quiz" class="panel">

    <h3>1. ¿Qué planta es representativa del Titicaca?</h3>
    <label><input required type="radio" name="q1" value="1"> Totora</label>
    <label><input type="radio" name="q1" value="0"> Cactus</label>
    <label><input type="radio" name="q1" value="0"> Pino</label>

    <h3>2. ¿Qué países comparten el lago?</h3>
    <label><input required type="radio" name="q2" value="0"> Perú y Chile</label>
    <label><input type="radio" name="q2" value="1"> Perú y Bolivia</label>
    <label><input type="radio" name="q2" value="0"> Perú y Ecuador</label>

    <h3>3. ¿Qué acción ayuda a conservar el lago?</h3>
    <label><input required type="radio" name="q3" value="0"> Arrojar basura</label>
    <label><input type="radio" name="q3" value="1"> Reducir residuos</label>
    <label><input type="radio" name="q3" value="0"> Desperdiciar agua</label>

    <button class="boton" type="submit">Ver mi puntuación</button>
    <button class="boton" type="reset">Volver a intentar</button>

    <p id="resultado-quiz" role="status"></p>

</form>

<h2>🌱 Mi compromiso ambiental</h2>

<div id="compromisos" class="panel">

    <label><input type="checkbox" id="c1"> Reducir el plástico.</label>
    <label><input type="checkbox" id="c2"> Ahorrar agua.</label>
    <label><input type="checkbox" id="c3"> Separar los residuos.</label>
    <label><input type="checkbox" id="c4"> Compartir información ambiental.</label>
    <label><input type="checkbox" id="c5"> Cuidar los espacios naturales.</label>

    <button class="boton" id="guardar">Guardar compromisos</button>

    <p id="resultado-compromiso" role="status"></p>

    <small>Los compromisos se guardan únicamente en este navegador.</small>

</div>

<a class="boton" href="{{ '/' | relative_url }}">Volver al inicio</a>

</div>