document.addEventListener('DOMContentLoaded', () => {
    const musica = document.getElementById('musicaFondo');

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
            if (musica) {
                musica.play().catch(error => console.log("Audio bloqueado por el navegador:", error));
            }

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

    // Conexión entre Página 1 y Página 2
    if (paginaUno.btnAbrir) {
        paginaUno.btnAbrir.addEventListener('click', () => {
            paginaUno.abrirSobre(() => {
                paginaDos.mostrarContenido();
            });
        });
    }

    paginaDos.iniciarObservadorScroll();
});
