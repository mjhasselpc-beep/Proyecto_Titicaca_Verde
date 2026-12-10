const $ = id => document.getElementById(id);

const leer = clave => {
    try{return localStorage.getItem(clave)}
    catch(e){return null}
};

const guardar = (clave,valor) => {
    try{
        localStorage.setItem(clave,valor);
        return true;
    }catch(e){return false}
};

// MENU MOVIL

$('menu-movil').onclick = () => {
    $('menu').classList.toggle('abierto');
};

// MODO OSCURO

function aplicarTema(){
    const oscuro = leer('tv-tema') === 'oscuro';
    document.body.classList.toggle('oscuro',oscuro);
    $('modo-oscuro').textContent = oscuro ? '☀️' : '🌙';
}

aplicarTema();

$('modo-oscuro').onclick = () => {
    const oscuro = document.body.classList.toggle('oscuro');
    guardar('tv-tema',oscuro ? 'oscuro' : 'claro');
    $('modo-oscuro').textContent = oscuro ? '☀️' : '🌙';
};

// BOTON SUBIR

$('subir').onclick = () => {
    window.scrollTo({top:0,behavior:'smooth'});
};

function actualizarScroll(){
    const total = document.documentElement.scrollHeight - innerHeight;
    $('progreso').style.width =
        (total > 0 ? scrollY / total * 100 : 0) + '%';

    $('subir').hidden = scrollY < 300;
}

window.addEventListener('scroll',actualizarScroll,{passive:true});
actualizarScroll();

// BUSCADOR

if($('buscador')){
    $('buscador').addEventListener('input',function(){

        const consulta = this.value.toLowerCase().trim();
        let cantidad = 0;

        document.querySelectorAll('#tarjetas-inicio .tarjeta').forEach(tarjeta => {
            const visible = tarjeta.textContent.toLowerCase().includes(consulta);
            tarjeta.hidden = !visible;
            if(visible)cantidad++;
        });

        $('sin-resultados').hidden = cantidad !== 0;
    });
}

// GALERIA AMPLIABLE

document.querySelectorAll('.galeria img').forEach(img => {

    function abrir(){
        $('foto-ampliada').src = img.src;
        $('foto-ampliada').alt = img.alt;
        $('visor').showModal();
    }

    img.onclick = abrir;

    img.addEventListener('keydown',e=>{
        if(e.key === 'Enter')abrir();
    });
});

$('cerrar-visor').onclick = () => $('visor').close();

$('visor').addEventListener('click',e=>{
    if(e.target === $('visor'))$('visor').close();
});

// CONTADORES

const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

if(!reducido){

    document.querySelectorAll('[data-contador]').forEach(el=>{

        const meta = Number(el.dataset.contador);
        const inicio = performance.now();

        function animar(t){
            const avance = Math.min((t-inicio)/1600,1);

            el.textContent = Math.round(meta*avance)
                .toLocaleString('es-PE');

            if(avance<1)requestAnimationFrame(animar);
        }

        requestAnimationFrame(animar);
    });

    const observador = new IntersectionObserver(entradas=>{
        entradas.forEach(entrada=>{
            if(entrada.isIntersecting){
                entrada.target.classList.add('revelado');
                observador.unobserve(entrada.target);
            }
        });
    },{threshold:.1});

    document.querySelectorAll('.tarjeta,.introduccion,.compromiso')
        .forEach(el=>observador.observe(el));
}

// CUESTIONARIO

if($('quiz')){

    $('quiz').onsubmit = e => {
        e.preventDefault();

        const datos = new FormData(e.target);

        const puntos = ['q1','q2','q3'].reduce(
            (total,q)=>total+Number(datos.get(q)),0
        );

        $('resultado-quiz').textContent =
            'Tu puntuación: '+puntos+' de 3. '+
            (puntos===3?'¡Excelente!':'Sigue aprendiendo.');
    };

    $('quiz').onreset = () => {
        $('resultado-quiz').textContent='';
    };
}

// COMPROMISOS AMBIENTALES

if($('compromisos')){

    const casillas = document.querySelectorAll('#compromisos input');

    casillas.forEach(c=>{
        c.checked = leer('tv-'+c.id)==='true';
    });

    $('guardar').onclick = () => {

        let correcto = true;

        casillas.forEach(c=>{
            if(!guardar('tv-'+c.id,c.checked))correcto=false;
        });

        const cantidad = [...casillas].filter(c=>c.checked).length;

        $('resultado-compromiso').textContent = correcto
            ? 'Compromisos guardados: '+cantidad+' de 5.'
            : 'El navegador no permite guardar los compromisos.';
    };
}

// FORMULARIO: DESCARGA DE PROPUESTA

if($('contacto-form')){

    $('contacto-form').onsubmit = e => {

        e.preventDefault();

        const texto =
            'TITICACA VERDE\n\n'+
            'Nombre: '+$('nombre').value+'\n'+
            'Asunto: '+$('asunto').value+'\n\n'+
            $('mensaje').value;

        const archivo = new Blob([texto],{
            type:'text/plain;charset=utf-8'
        });

        const url = URL.createObjectURL(archivo);

        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = 'propuesta-ambiental.txt';
        enlace.click();

        setTimeout(()=>URL.revokeObjectURL(url),1000);

        $('estado-contacto').textContent =
            'Tu propuesta está preparada para descargar.';
    };
}

// IMAGENES NO DISPONIBLES

document.querySelectorAll('img').forEach(img=>{

    function errorImagen(){

        if(img.dataset.error)return;

        img.dataset.error='1';

        img.src='data:image/svg+xml,'+encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400">'+
            '<rect width="100%" height="100%" fill="#064e3b"/>'+
            '<text x="50%" y="50%" fill="white" font-size="24" text-anchor="middle">Titicaca Verde - Imagen no disponible</text>'+
            '</svg>'
        );
    }

    img.addEventListener('error',errorImagen);

    if(img.complete && !img.naturalWidth && img.src)errorImagen();
});