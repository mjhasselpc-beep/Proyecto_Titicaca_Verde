// ============================================
// TITICACA VERDE
// JAVASCRIPT PRINCIPAL
// ============================================

const $ = id => document.getElementById(id);

// ============================================
// ALMACENAMIENTO LOCAL
// ============================================

const leer = clave => {
    try {
        return localStorage.getItem(clave);
    } catch (e) {
        return null;
    }
};

const guardar = (clave, valor) => {
    try {
        localStorage.setItem(clave, valor);
        return true;
    } catch (e) {
        return false;
    }
};

// PREFERENCIAS DE ACCESIBILIDAD

const reducido = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

// ============================================
// MENU MOVIL RESPONSIVE
// ============================================

if ($('menu-movil') && $('menu')) {

    const botonMenu = $('menu-movil');
    const menu = $('menu');

    botonMenu.setAttribute('aria-controls', 'menu');

    function cambiarMenu(abierto) {

        menu.classList.toggle('abierto', abierto);

        botonMenu.setAttribute(
            'aria-expanded', String(abierto)
        );

        botonMenu.setAttribute(
            'aria-label',
            abierto ? 'Cerrar menú' : 'Abrir menú'
        );

        botonMenu.textContent = abierto ? '✕' : '☰';

    }

    cambiarMenu(false);

    botonMenu.onclick = () => {

        cambiarMenu(
            !menu.classList.contains('abierto')
        );

    };

    // Cerrar al seleccionar una página

    menu.querySelectorAll('a').forEach(enlace => {

        enlace.addEventListener('click', () => {

            cambiarMenu(false);

        });

    });

    // Cerrar al pulsar fuera del menú

    document.addEventListener('click', evento => {

        if (
            !menu.contains(evento.target) &&
            !botonMenu.contains(evento.target)
        ) {

            cambiarMenu(false);

        }

    });

    // Cerrar mediante la tecla Escape

    document.addEventListener('keydown', evento => {

        if (
            evento.key === 'Escape' &&
            menu.classList.contains('abierto')
        ) {

            cambiarMenu(false);

            botonMenu.focus();

        }

    });

    // Restablecer al regresar a escritorio

    window.addEventListener('resize', () => {

        if (window.innerWidth > 1200) {

            cambiarMenu(false);

        }

    });

}
// ============================================
// MODO OSCURO
// ============================================

function aplicarTema() {

    const oscuro = leer('tv-tema') === 'oscuro';

    document.body.classList.toggle(
        'oscuro', oscuro
    );

    if ($('modo-oscuro')) {

        $('modo-oscuro').textContent =
            oscuro ? '☀️' : '🌙';

        $('modo-oscuro').setAttribute(
            'aria-label',
            oscuro ? 'Activar modo claro'
                   : 'Activar modo oscuro'
        );
    }
}

aplicarTema();

if ($('modo-oscuro')) {

    $('modo-oscuro').onclick = () => {

        const oscuro = document.body
            .classList.toggle('oscuro');

        guardar(
            'tv-tema',
            oscuro ? 'oscuro' : 'claro'
        );

        $('modo-oscuro').textContent =
            oscuro ? '☀️' : '🌙';

        $('modo-oscuro').setAttribute(
            'aria-label',
            oscuro ? 'Activar modo claro'
                   : 'Activar modo oscuro'
        );
    };
}

// ============================================
// BOTON SUBIR
// ============================================

if ($('subir')) {

    $('subir').onclick = () => {

        window.scrollTo({
            top: 0,
            behavior: reducido ? 'auto' : 'smooth'
        });
    };
}

// ============================================
// BARRA DE PROGRESO
// ============================================

function actualizarScroll() {

    const total =
        document.documentElement.scrollHeight
        - window.innerHeight;

    const porcentaje = total > 0
        ? Math.min(
            100,
            Math.max(0, window.scrollY / total * 100)
        )
        : 0;

    if ($('progreso')) {

        $('progreso').style.width =
            porcentaje + '%';
    }

    if ($('subir')) {

        $('subir').hidden =
            window.scrollY < 300;
    }
}

window.addEventListener(
    'scroll',
    actualizarScroll,
    { passive: true }
);

window.addEventListener(
    'resize',
    actualizarScroll
);

window.addEventListener(
    'load',
    actualizarScroll
);

actualizarScroll();

// ============================================
// BUSCADOR
// ============================================

if ($('buscador')) {

    $('buscador').addEventListener(
        'input',
        function () {

            const consulta = this.value
                .toLowerCase()
                .trim();

            let cantidad = 0;

            document.querySelectorAll(
                '#tarjetas-inicio .tarjeta'
            ).forEach(tarjeta => {

                const visible = tarjeta.textContent
                    .toLowerCase()
                    .includes(consulta);

                tarjeta.hidden = !visible;

                if (visible) cantidad++;
            });

            if ($('sin-resultados')) {

                $('sin-resultados').hidden =
                    cantidad !== 0;
            }

            actualizarScroll();
        }
    );
}

// ============================================
// GALERIA AMPLIABLE
// ============================================

const visor = $('visor');
const fotoAmpliada = $('foto-ampliada');

if (visor && fotoAmpliada) {

    document.querySelectorAll(
        '.galeria img'
    ).forEach(img => {

        function abrir() {

            fotoAmpliada.src = img.src;
            fotoAmpliada.alt = img.alt;

            if (!visor.open) {
                visor.showModal();
            }
        }

        img.onclick = abrir;

        img.setAttribute('tabindex', '0');

        img.addEventListener('keydown', e => {

            if (
                e.key === 'Enter' ||
                e.key === ' '
            ) {

                e.preventDefault();
                abrir();
            }
        });
    });

    if ($('cerrar-visor')) {

        $('cerrar-visor').onclick = () => {
            visor.close();
        };
    }

    visor.addEventListener('click', e => {

        if (e.target === visor) {
            visor.close();
        }
    });
}

// ============================================
// CONTADORES DINAMICOS
// ============================================

const contadores = document.querySelectorAll(
    '[data-contador]'
);

const elementosAnimados =
    document.querySelectorAll(
        '.tarjeta,' +
        '.introduccion,' +
        '.compromiso,' +
        '.estadisticas'
    );

function animarContador(el) {

    // Evitar repetir la animacion

    if (el.dataset.animado === 'true') {
        return;
    }

    const meta = Number(el.dataset.contador);

    // Validar el valor numerico

    if (!Number.isFinite(meta)) {
        return;
    }

    el.dataset.animado = 'true';

    const duracion = 2400;

    let inicio = null;

    // Comenzar desde cero

    el.textContent = '0';

    function animar(t) {

        if (inicio === null) {
            inicio = t;
        }

        const avance = Math.min(
            (t - inicio) / duracion,
            1
        );

        // Desaceleracion progresiva

        const suavizado =
            1 - Math.pow(1 - avance, 3);

        const numero = Math.round(
            meta * suavizado
        );

        el.textContent = numero
            .toLocaleString('es-PE');

        if (avance < 1) {

            requestAnimationFrame(animar);

        } else {

            el.textContent = meta
                .toLocaleString('es-PE');
        }
    }

    requestAnimationFrame(animar);
}

// ============================================
// ACTIVACION MEDIANTE DESPLAZAMIENTO
// ============================================

if (
    !reducido &&
    'IntersectionObserver' in window
) {

    // Observador de contadores

    const observadorContadores =
        new IntersectionObserver(
            entradas => {

                entradas.forEach(entrada => {

                    if (
                        entrada.isIntersecting &&
                        entrada.intersectionRatio >= 0.5
                    ) {

                        animarContador(
                            entrada.target
                        );

                        observadorContadores.unobserve(
                            entrada.target
                        );
                    }
                });
            },
            {
                threshold: 0.5
            }
        );

    contadores.forEach(el => {

        observadorContadores.observe(el);
    });

    // Observador de elementos visuales

    const observador =
        new IntersectionObserver(
            entradas => {

                entradas.forEach(entrada => {

                    if (entrada.isIntersecting) {

                        entrada.target.classList.add(
                            'revelado'
                        );

                        observador.unobserve(
                            entrada.target
                        );
                    }
                });
            },
            {
                threshold: 0.1
            }
        );

    elementosAnimados.forEach(el => {

        observador.observe(el);
    });

} else {

    // Mostrar valores sin animacion

    contadores.forEach(el => {

        const meta = Number(
            el.dataset.contador
        );

        if (Number.isFinite(meta)) {

            el.textContent = meta
                .toLocaleString('es-PE');
        }
    });

    elementosAnimados.forEach(el => {

        el.classList.add('revelado');
    });
}

// ============================================
// CUESTIONARIO AMBIENTAL
// ============================================

if ($('quiz') && $('resultado-quiz')) {

    $('quiz').onsubmit = e => {

        e.preventDefault();

        const datos = new FormData(e.target);

        const puntos = ['q1', 'q2', 'q3']
            .reduce(
                (total, q) =>
                    total + Number(datos.get(q)),
                0
            );

        $('resultado-quiz').textContent =
            'Tu puntuación: ' +
            puntos +
            ' de 3. ' +
            (
                puntos === 3
                    ? '¡Excelente!'
                    : 'Sigue aprendiendo.'
            );
    };

    $('quiz').onreset = () => {

        $('resultado-quiz').textContent = '';
    };
}

// ============================================
// COMPROMISOS AMBIENTALES
// ============================================

if ($('compromisos')) {

    const casillas =
        document.querySelectorAll(
            '#compromisos input'
        );

    casillas.forEach(c => {

        c.checked =
            leer('tv-' + c.id) === 'true';
    });

    if (
        $('guardar') &&
        $('resultado-compromiso')
    ) {

        $('guardar').onclick = () => {

            let correcto = true;

            casillas.forEach(c => {

                if (
                    !guardar(
                        'tv-' + c.id,
                        c.checked
                    )
                ) {

                    correcto = false;
                }
            });

            const cantidad =
                [...casillas]
                    .filter(c => c.checked)
                    .length;

            $('resultado-compromiso')
                .textContent = correcto

                ? 'Compromisos guardados: ' +
                    cantidad +
                    ' de ' +
                    casillas.length +
                    '.'

                : 'El navegador no permite guardar los compromisos.';
        };
    }
}

// ============================================
// FORMULARIO DE CONTACTO
// DESCARGA DE PROPUESTAS
// ============================================

if ($('contacto-form')) {

    $('contacto-form').onsubmit = e => {

        e.preventDefault();

        if (
            !$('nombre') ||
            !$('asunto') ||
            !$('mensaje')
        ) {

            return;
        }

        const texto =
            'TITICACA VERDE\n\n' +

            'Nombre: ' +
            $('nombre').value +
            '\n' +

            'Asunto: ' +
            $('asunto').value +
            '\n\n' +

            $('mensaje').value;

        const archivo = new Blob(
            [texto],
            {
                type: 'text/plain;charset=utf-8'
            }
        );

        const url =
            URL.createObjectURL(archivo);

        const enlace =
            document.createElement('a');

        enlace.href = url;

        enlace.download =
            'propuesta-ambiental.txt';

        document.body.appendChild(enlace);

        enlace.click();

        enlace.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

        if ($('estado-contacto')) {

            $('estado-contacto').textContent =
                'Tu propuesta está preparada para descargar.';
        }
    };
}

// ============================================
// CONTROL DE IMAGENES NO DISPONIBLES
// ============================================

document.querySelectorAll('img').forEach(img => {

    function errorImagen() {

        if (img.dataset.error) {
            return;
        }

        img.dataset.error = '1';

        img.src =
            'data:image/svg+xml,' +

            encodeURIComponent(

                '<svg xmlns="http://www.w3.org/2000/svg" ' +
                'width="800" height="400">' +

                '<rect width="100%" height="100%" ' +
                'fill="#064e3b"/>' +

                '<text x="50%" y="43%" fill="#bef264" ' +
                'font-size="32" text-anchor="middle">' +
                'TITICACA VERDE</text>' +

                '<text x="50%" y="57%" fill="white" ' +
                'font-size="20" text-anchor="middle">' +
                'Imagen no disponible</text>' +

                '</svg>'
            );
    }

    img.addEventListener(
        'error',
        errorImagen
    );

    img.addEventListener(
        'load',
        actualizarScroll
    );

    if (
        img.complete &&
        !img.naturalWidth &&
        img.getAttribute('src')
    ) {

        errorImagen();
    }
});

// ============================================
// FIN DEL ARCHIVO JAVASCRIPT
// ============================================