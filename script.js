document.addEventListener('DOMContentLoaded', () => {
    const musica = document.getElementById('musicaFondo');
    const btnAudioCentral = document.getElementById('btn-audio-central');
    const btnAudioFlotante = document.getElementById('btn-audio-flotante');

    let usuarioPausoManualmente = false;

    const controlAudio = {
        actualizarIconos(estaSonando) {
            if (btnAudioCentral) {
                const iconoPlay = btnAudioCentral.querySelector('.icono-play');
                const iconoPausa = btnAudioCentral.querySelector('.icono-pausa');
                if (iconoPlay && iconoPausa) {
                    iconoPlay.classList.toggle('oculto-icono', estaSonando);
                    iconoPausa.classList.toggle('oculto-icono', !estaSonando);
                }
            }

            if (btnAudioFlotante) {
                const iconoNota = btnAudioFlotante.querySelector('.icono-nota');
                const iconoNotaPausa = btnAudioFlotante.querySelector('.icono-nota-pausa');
                if (iconoNota && iconoNotaPausa) {
                    iconoNota.classList.toggle('oculto-icono', !estaSonando);
                    iconoNotaPausa.classList.toggle('oculto-icono', estaSonando);
                }
                btnAudioFlotante.classList.toggle('sonando', estaSonando);
            }
        },

        forzarReproduccion(forzarIgnorandoPausa = false) {
            if (!musica) return;
            if (usuarioPausoManualmente && !forzarIgnorandoPausa) return;

            musica.loop = true;
            musica.autoplay = true;

            const intento = musica.play();
            if (intento !== undefined) {
                intento
                    .then(() => {
                        usuarioPausoManualmente = false;
                        this.actualizarIconos(true);
                        this.limpiarListenersDesbloqueo();
                    })
                    .catch(() => {
                        this.actualizarIconos(!musica.paused);
                        this.registrarDesbloqueoInmediato();
                    });
            }
        },

        desbloquearAlInteractuar: null,

        registrarDesbloqueoInmediato() {
            if (this.desbloquearAlInteractuar) return;

            this.desbloquearAlInteractuar = () => {
                if (usuarioPausoManualmente) return;
                if (musica && musica.paused) {
                    musica.play()
                        .then(() => {
                            this.actualizarIconos(true);
                            this.limpiarListenersDesbloqueo();
                        })
                        .catch(() => {});
                }
            };

            window.addEventListener('pointerdown', this.desbloquearAlInteractuar, { passive: true });
            window.addEventListener('touchstart', this.desbloquearAlInteractuar, { passive: true });
            window.addEventListener('click', this.desbloquearAlInteractuar, { passive: true });
            window.addEventListener('keydown', this.desbloquearAlInteractuar, { passive: true });
            window.addEventListener('wheel', this.desbloquearAlInteractuar, { passive: true });
            window.addEventListener('scroll', this.desbloquearAlInteractuar, { passive: true });
        },

        limpiarListenersDesbloqueo() {
            if (!this.desbloquearAlInteractuar) return;
            window.removeEventListener('pointerdown', this.desbloquearAlInteractuar);
            window.removeEventListener('touchstart', this.desbloquearAlInteractuar);
            window.removeEventListener('click', this.desbloquearAlInteractuar);
            window.removeEventListener('keydown', this.desbloquearAlInteractuar);
            window.removeEventListener('wheel', this.desbloquearAlInteractuar);
            window.removeEventListener('scroll', this.desbloquearAlInteractuar);
            this.desbloquearAlInteractuar = null;
        },

        alternar() {
            if (!musica) return;
            if (musica.paused) {
                usuarioPausoManualmente = false;
                this.forzarReproduccion(true);
            } else {
                usuarioPausoManualmente = true;
                musica.pause();
                this.actualizarIconos(false);
            }
        },

        iniciarEventos() {
            if (btnAudioCentral) {
                btnAudioCentral.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.alternar();
                });
            }
            if (btnAudioFlotante) {
                btnAudioFlotante.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.alternar();
                });
            }
            if (musica) {
                musica.addEventListener('ended', () => {
                    musica.currentTime = 0;
                    if (!usuarioPausoManualmente) {
                        musica.play().catch(() => {});
                    }
                });
                musica.addEventListener('play', () => {
                    this.actualizarIconos(true);
                    this.limpiarListenersDesbloqueo();
                });
                musica.addEventListener('pause', () => {
                    this.actualizarIconos(false);
                });
                musica.addEventListener('canplay', () => {
                    if (!usuarioPausoManualmente && musica.paused) {
                        this.forzarReproduccion();
                    }
                });
            }

            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible' && !usuarioPausoManualmente && musica && musica.paused) {
                    this.forzarReproduccion();
                }
            });
        }
    };

    controlAudio.iniciarEventos();

    // =========================================================
    // INTERRUPTOR TEMPORAL DE EDICIÓN:
    // true  = entra directo a Página 2 sin tocar el sobre
    // false = flujo normal (inicia en Página 1 con el sobre)
    // =========================================================
    const MODO_PRUEBA_PAGINA_2 = true;

    if (MODO_PRUEBA_PAGINA_2) {
        document.body.classList.add('modo-edicion-pagina-dos');
        document.body.classList.remove('bloqueado');
        const pantallaSobreInit = document.getElementById('pantalla-sobre');
        const pantallaContenidoInit = document.getElementById('pantalla-contenido');
        if (pantallaSobreInit) pantallaSobreInit.style.display = 'none';
        if (pantallaContenidoInit) {
            pantallaContenidoInit.classList.remove('oculto');
            pantallaContenidoInit.classList.add('visible');
        }
        controlAudio.forzarReproduccion(true);
    } else {
        controlAudio.forzarReproduccion();
    }

    /* =========================================================
       LÓGICA PÁGINA 1: EL SOBRE Y CONFETI
       ========================================================= */
    const paginaUno = {
        btnAbrir: document.getElementById('btn-abrir'),
        pantallaSobre: document.getElementById('pantalla-sobre'),
        contenedorConfeti: document.getElementById('contenedor-confeti'),
        coloresConfeti: ['#b25e3a', '#e9c46a', '#f4a261', '#e76f51', '#f4ede2', '#d4a373', '#c86d46'],

        crearPiezaConfeti(origenX, origenY, indice, retrasoBase) {
            if (!this.contenedorConfeti) return;

            const pieza = document.createElement('span');
            pieza.classList.add('confeti-pieza');

            const minRad = (-168 * Math.PI) / 180;
            const maxRad = (-12 * Math.PI) / 180;
            const angulo = minRad + Math.random() * (maxRad - minRad);

            const maxAlcanceX = Math.max(window.innerWidth * 0.42, 220);
            const alcanceY = 180 + Math.random() * Math.min(window.innerHeight * 0.45, 320);

            const dx = Math.cos(angulo) * (120 + Math.random() * maxAlcanceX);
            const dy = Math.sin(angulo) * alcanceY;
            const caida = 120 + Math.random() * 140;
            const rotacion = (Math.random() > 0.5 ? 1 : -1) * (420 + Math.random() * 680);
            const duracion = (1.35 + Math.random() * 0.65).toFixed(2) + 's';
            const retraso = (retrasoBase + Math.random() * 0.14).toFixed(2) + 's';

            pieza.style.left = `${origenX}px`;
            pieza.style.top = `${origenY}px`;
            pieza.style.backgroundColor = this.coloresConfeti[indice % this.coloresConfeti.length];
            pieza.style.setProperty('--dx', `${dx.toFixed(0)}px`);
            pieza.style.setProperty('--dy', `${dy.toFixed(0)}px`);
            pieza.style.setProperty('--caida', `${caida.toFixed(0)}px`);
            pieza.style.setProperty('--rot', `${rotacion.toFixed(0)}deg`);
            pieza.style.setProperty('--duracion', duracion);
            pieza.style.setProperty('--retraso', retraso);

            const estiloForma = indice % 4;
            if (estiloForma === 0) {
                pieza.style.width = '11px';
                pieza.style.height = '7px';
            } else if (estiloForma === 1) {
                pieza.style.width = '7px';
                pieza.style.height = '7px';
                pieza.style.borderRadius = '50%';
            } else if (estiloForma === 2) {
                pieza.style.width = '6px';
                pieza.style.height = '15px';
            }

            this.contenedorConfeti.appendChild(pieza);

            pieza.addEventListener('animationend', () => {
                pieza.remove();
            });
        },

        lanzarConfeti() {
            if (!this.contenedorConfeti || !this.btnAbrir) return;

            const esMovil = window.innerWidth <= 768;
            const totalPrimeraRafaga = esMovil ? 42 : 105;
            const totalSegundaRafaga = esMovil ? 18 : 45;

            const rect = this.btnAbrir.getBoundingClientRect();
            const origenX = rect.left + rect.width / 2;
            const origenY = rect.top + rect.height / 2;

            for (let i = 0; i < totalPrimeraRafaga; i++) {
                this.crearPiezaConfeti(origenX, origenY, i, 0);
            }

            for (let j = 0; j < totalSegundaRafaga; j++) {
                this.crearPiezaConfeti(origenX, origenY, j + 2, 0.14);
            }
        },

        abrirSobre(alCompletar) {
            if (!this.btnAbrir || !this.pantallaSobre) return;

            this.btnAbrir.disabled = true;
            usuarioPausoManualmente = false;
            controlAudio.forzarReproduccion(true);

            this.btnAbrir.classList.add('presionado');
            this.lanzarConfeti();

            setTimeout(() => {
                this.pantallaSobre.classList.add('abierto');
                if (typeof alCompletar === 'function') {
                    alCompletar();
                }
            }, 750);

            setTimeout(() => {
                this.pantallaSobre.style.display = 'none';
            }, 2300);
        }
    };

    /* =========================================================
       LÓGICA PÁGINA 2: CONTENIDO Y APARICIÓN AL DESPLAZAR
       ========================================================= */
    const paginaDos = {
        pantallaContenido: document.getElementById('pantalla-contenido'),
        elementosRevelar: document.querySelectorAll('.revelar'),

        mostrarContenido() {
            if (!this.pantallaContenido) return;

            this.pantallaContenido.classList.remove('oculto');
            document.body.classList.remove('bloqueado');

            requestAnimationFrame(() => {
                this.pantallaContenido.classList.add('visible');
            });

            controlAudio.forzarReproduccion();
        },

        iniciarObservadorScroll() {
            const observador = new IntersectionObserver((entradas) => {
                entradas.forEach(entrada => {
                    if (entrada.isIntersecting) {
                        entrada.target.classList.add('visible');
                        observador.unobserve(entrada.target);
                    }
                });
            }, { threshold: 0.15 });

            this.elementosRevelar.forEach(el => observador.observe(el));
        }
    };

    if (paginaUno.btnAbrir) {
        paginaUno.btnAbrir.addEventListener('click', () => {
            paginaUno.abrirSobre(() => {
                paginaDos.mostrarContenido();
            });
        });
    }

    paginaDos.iniciarObservadorScroll();
});



/* =====================================
   CUENTA REGRESIVA DINÁMICA
===================================== */

function iniciarCuentaRegresiva() {

    // Fecha del evento: 12 de diciembre de 2026 a las 17:00
    const fechaEvento = new Date(2026, 11, 12, 17, 0, 0).getTime();

    function actualizarContador() {

        const ahora = new Date().getTime();
        const diferencia = fechaEvento - ahora;

        if (diferencia <= 0) {
            document.getElementById("dias").textContent = "00";
            document.getElementById("horas").textContent = "00";
            document.getElementById("minutos").textContent = "00";
            document.getElementById("segundos").textContent = "00";
            return;
        }

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor(
            (diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutos = Math.floor(
            (diferencia % (1000 * 60 * 60)) / (1000 * 60)
        );
        const segundos = Math.floor(
            (diferencia % (1000 * 60)) / 1000
        );

        document.getElementById("dias").textContent = String(dias).padStart(2, "0");
        document.getElementById("horas").textContent = String(horas).padStart(2, "0");
        document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
        document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
    }

    actualizarContador();
    setInterval(actualizarContador, 1000);
}

iniciarCuentaRegresiva();


/* =====================================
   LÓGICA PARA CONFIRMAR POR WHATSAPP
===================================== */
document.addEventListener('DOMContentLoaded', () => {
    const btnConfirmar = document.getElementById('btn-confirmar-wa');
    const inputNombre = document.getElementById('nombre-invitado');
    const selectPersonas = document.getElementById('cantidad-personas');

    if (btnConfirmar) {
        btnConfirmar.addEventListener('click', (e) => {
            e.preventDefault();

            // 1. Obtener los valores
            const nombre = inputNombre.value.trim();
            const personas = selectPersonas.value;

            // 2. Validar que no estén vacíos
            if (nombre === "" || personas === "") {
                alert("Por favor, escribe tu nombre y selecciona cuántas personas asistirán.");
                return;
            }

            // 3. Armar el mensaje (con negritas y saltos de línea)
            const mensaje = `Hola Abad y Maria, Soy *${nombre}*. Muchas gracias por la invitacion, con mucha alegria confirmo mi asistencia a su boda este 12 de diciembre.\nAsistiremos ${personas}. Nos vemos ahi!`;

            // 4. Tu número (con código de país, ej. 591 para Bolivia)
            const telefono = "59171819046"; 

            // 5. Crear enlace y abrir
            const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank');
        });
    }
});
