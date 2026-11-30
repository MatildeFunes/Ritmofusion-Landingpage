// Menú hamburguesa
const toggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('nav-menu').closest('.navbar-container');

function cerrarMenu() {
    navbar.classList.remove('menu-abierto');
    toggle.classList.remove('activo');
    toggle.setAttribute('aria-label', 'Abrir menú');
}

toggle.addEventListener('click', () => {
    const abierto = navbar.classList.toggle('menu-abierto');
    toggle.classList.toggle('activo', abierto);
    toggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

// Cerrar al hacer clic en un link
document.querySelectorAll('.floating-menu a').forEach(link => {
    link.addEventListener('click', cerrarMenu);
});

//Barra de navegación(desaparece)
window.addEventListener('scroll', function() {
    const esMovil = window.innerWidth <= 768;

    if (esMovil) {
        // Celu: la barra no se oculta (se controla con el botón).
        // Si el menú está abierto y el usuario scrollea, se cierra.
        navbar.classList.remove('navbar-hidden');
        if (navbar.classList.contains('menu-abierto')) {
            cerrarMenu();
        }
    } else {
        // Compu y tablet: desaparece al bajar más de 100px
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-hidden');
        } else {
            navbar.classList.remove('navbar-hidden');
        }
    }
});

//logo desaparece
// Esperamos a que cargue el DOM
document.addEventListener('DOMContentLoaded', function() {
    // Buscamos el logo por su clase
    const logoGlobal = document.querySelector('.nav-logo-link');
    
    
    window.addEventListener('scroll', function() {
        // Obtenemos la posición vertical del scroll
        const scrollPos = window.scrollY;
        
        
        // Si bajamos más de 100px
        if (scrollPos > 100) {
            // Le pegamos la clase de transparencia
            logoGlobal.classList.add('scrolled');
        } else {
            // Si volvemos arriba del todo, se la quitamos
            logoGlobal.classList.remove('scrolled');
        }
    });
});

// Carrusel infinito
window.onload = function() {
    const track = document.getElementById('track');
    const items = Array.from(track.children);
    
    
    items.forEach(item => {
        const clone = item.cloneNode(true);
        track.appendChild(clone);
    });
};

//Carrusel infinito EVENTOS (videos+imagenes)
// Esperamos a que cargue la página
window.addEventListener('load', function() {
    
    // Clonado para la Galería de Eventos
    const galleryTrack = document.getElementById('galleryTrack');
    if (galleryTrack) { // Verificamos que exista el elemento
        const galleryItems = Array.from(galleryTrack.children);
        
        // Clonamos cada item y lo agregamos al final
        galleryItems.forEach(item => {
            const clone = item.cloneNode(true);
            galleryTrack.appendChild(clone);
        });
    }
});

// CARRUSEL DE FOTOS - TIENDA RITMOFUSIÓN
document.querySelectorAll('.carrusel').forEach(carrusel => {
    const slides = carrusel.querySelector('.slides');
    const fotos = slides.querySelectorAll('img');
    const contenedorPuntos = carrusel.querySelector('.puntos');
    const btnPrev = carrusel.querySelector('.prev');
    const btnNext = carrusel.querySelector('.next');

    // Si hay una sola foto, ocultamos flechas y puntos
    if (fotos.length <= 1) {
        carrusel.classList.add('una-foto');
        return;
    }

    // Crear un punto por cada foto
    fotos.forEach((_, i) => {
        const punto = document.createElement('span');
        punto.className = 'punto' + (i === 0 ? ' activo' : '');
        punto.addEventListener('click', () => irA(i));
        contenedorPuntos.appendChild(punto);
    });

    const puntos = contenedorPuntos.querySelectorAll('.punto');

    function fotoActual() {
        return Math.round(slides.scrollLeft / slides.clientWidth);
    }

    function irA(i) {
        const destino = Math.max(0, Math.min(i, fotos.length - 1));
        slides.scrollTo({ left: destino * slides.clientWidth, behavior: 'smooth' });
    }

    // Actualizar el punto activo mientras se desliza
    slides.addEventListener('scroll', () => {
        const actual = fotoActual();
        puntos.forEach((p, n) => p.classList.toggle('activo', n === actual));
    });

    // Flechas (con vuelta al principio / al final)
    btnPrev.addEventListener('click', () => {
        const i = fotoActual();
        irA(i === 0 ? fotos.length - 1 : i - 1);
    });

    btnNext.addEventListener('click', () => {
        const i = fotoActual();
        irA(i === fotos.length - 1 ? 0 : i + 1);
    });
});

// FORMULARIO DE CONTACTO: envía sin salir de la página y vacía los campos
const formContacto = document.querySelector('.ritmo-form-style');

if (formContacto) {
    const mensajeForm = document.getElementById('form-mensaje');
    const btnEnviar = formContacto.querySelector('.btn-enviar');

    formContacto.addEventListener('submit', async (e) => {
        e.preventDefault();
        btnEnviar.disabled = true;
        btnEnviar.textContent = 'Enviando...';
        mensajeForm.textContent = '';

        try {
            const respuesta = await fetch(formContacto.action, {
                method: 'POST',
                body: new FormData(formContacto),
                headers: { 'Accept': 'application/json' }
            });

            if (respuesta.ok) {
                formContacto.reset(); // vacía todas las celdas
                mensajeForm.textContent = '¡Gracias! Tu mensaje fue enviado.';
            } else {
                mensajeForm.textContent = 'Hubo un problema al enviar. Probá de nuevo.';
            }
        } catch (error) {
            mensajeForm.textContent = 'No se pudo enviar. Revisá tu conexión.';
        } finally {
            btnEnviar.disabled = false;
            btnEnviar.textContent = 'Enviar';
        }
    });
}