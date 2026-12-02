/* =========================================================
   BASE Y COMPARTIDOS
   ========================================================= */
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
    background-color: #dcd3c6;
    font-family: 'Montserrat', sans-serif;
    color: #4a3f35;
    overflow-x: hidden;
}
body.bloqueado { overflow: hidden; }

/* =========================================================
   ESTILOS PÁGINA 1: EL SOBRE
   ========================================================= */
.bloque-pagina-uno { position: relative; }

.pantalla-sobre {
    position: fixed; inset: 0;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
    background-color: #dcd3c6;
    background-image: linear-gradient(rgba(220,211,198,0.38), rgba(220,211,198,0.38)), url('img/fondo_inicial.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    overflow-y: auto;
    z-index: 100;
    will-change: opacity, transform;
    transition: opacity 1.6s cubic-bezier(0.25, 0.8, 0.25, 1), transform 1.6s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.contenedor-confeti { position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 120; }
.confeti-pieza {
    position: absolute; width: 10px; height: 14px; border-radius: 2px; opacity: 0;
    will-change: transform, opacity;
    animation: estallarAbanico var(--duracion, 1.55s) cubic-bezier(0.14, 0.84, 0.28, 1) var(--retraso, 0s) forwards;
}
@keyframes estallarAbanico {
    0% { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(0.5); }
    15% { opacity: 1; }
    55% { opacity: 1; transform: translate(var(--dx, 140px), var(--dy, -220px)) rotate(calc(var(--rot, 540deg) * 0.55)) scale(1.05); }
    100% { opacity: 0; transform: translate(calc(var(--dx, 140px) * 1.18), calc(var(--dy, -220px) + var(--caida, 150px))) rotate(var(--rot, 540deg)) scale(0.85); }
}

.contenedor-texto-superior, .contenedor-sobre, .indicacion { transition: transform 1.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 1.3s ease; }
.pantalla-sobre.abierto { opacity: 0; transform: scale(1.04) translateZ(0); pointer-events: none; }
.pantalla-sobre.abierto .contenedor-texto-superior { transform: translateY(-30px); opacity: 0; }
.pantalla-sobre.abierto .indicacion { transform: translateY(20px); opacity: 0; }

.contenedor-texto-superior { text-align: center; margin-bottom: 20px; padding: 0 15px; }
.subtitulo { font-size: 0.9rem; letter-spacing: 4px; font-weight: 400; }
.nombres { font-family: 'Great Vibes', cursive; font-size: 4rem; color: #a35d38; margin: 10px 0; font-weight: 400; }
.fecha { font-style: italic; font-size: 1.1rem; }

.contenedor-sobre { position: relative; width: 90%; max-width: 600px; display: flex; justify-content: center; align-items: center; }
.imagen-sobre { width: 100%; height: auto; filter: drop-shadow(0 12px 20px rgba(0,0,0,0.22)); }

.sello-abrir {
    position: absolute; top: 50%; left: 50%; width: 92px; height: 92px; border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #c86d46, #9c4d2c);
    color: #fff; border: 2px solid rgba(255, 255, 255, 0.25); cursor: pointer;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
    box-shadow: 0 6px 15px rgba(0,0,0,0.35), inset 0 2px 4px rgba(255,255,255,0.3);
    animation: latidoCorazon 2.6s ease-in-out infinite; transition: background-color 0.3s; z-index: 5;
}
.sello-abrir:hover { background: radial-gradient(circle at 30% 30%, #d47750, #8a4122); }
.sello-abrir::before, .sello-abrir::after {
    content: ''; position: absolute; inset: -2px; border-radius: 50%; border: 2px solid rgba(178, 94, 58, 0.75);
    pointer-events: none; animation: ondaSuave 2.6s ease-out infinite;
}
.sello-abrir::after { animation-delay: 0.45s; }
@keyframes latidoCorazon {
    0%, 100% { transform: translate(-50%, -50%) scale(1); }
    14% { transform: translate(-50%, -50%) scale(1.11); }
    28% { transform: translate(-50%, -50%) scale(1); }
    42% { transform: translate(-50%, -50%) scale(1.08); }
    70% { transform: translate(-50%, -50%) scale(1); }
}
@keyframes ondaSuave { 0% { transform: scale(1); opacity: 0.8; } 100% { transform: scale(1.85); opacity: 0; } }
.sello-abrir.presionado { animation: none; transform: translate(-50%, -50%) scale(0.86); transition: transform 0.25s ease; }
.sello-abrir.presionado::before, .sello-abrir.presionado::after { animation: none; opacity: 0; }

.iniciales { font-weight: 600; font-size: 1.25rem; letter-spacing: 2px; }
.texto-abrir { font-size: 0.6rem; letter-spacing: 1.5px; margin-top: 3px; opacity: 0.9; }
.indicacion { margin-top: 28px; font-size: 0.9rem; font-style: italic; background: rgba(255,255,255,0.65); padding: 6px 18px; border-radius: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }

/* =========================================================
   ESTILOS PÁGINA 2: INVITACIÓN DESPLAZABLE
   ========================================================= */
.bloque-pagina-dos { position: relative; }

.pantalla-contenido {
    background-color: #f7f4ef;
    min-height: 100vh;
    opacity: 0;
    transition: opacity 1.5s ease;
}
.pantalla-contenido.visible { opacity: 1; }
.oculto { display: none; }
.pantalla-contenido.visible .animar-entrada { animation: subirSuave 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes subirSuave { from { opacity: 0; transform: translateY(35px); } to { opacity: 1; transform: translateY(0); } }

.seccion { padding: 56px 20px; text-align: center; max-width: 800px; margin: 0 auto; }
.seccion h2, .seccion h3 { font-family: 'Great Vibes', cursive; font-weight: 400; font-size: 3rem; color: #b25e3a; margin-bottom: 20px; }
.seccion p { font-size: 1.05rem; line-height: 1.65; margin-bottom: 10px; }

/* Bloque inicial de dedicatoria, nombres y foto de pareja */
.dedicatoria-pareja { padding-top: 38px; padding-bottom: 24px; max-width: 720px; }
.encabezado-floral { display: flex; flex-direction: column; align-items: center; margin-bottom: 22px; }
.adorno-botanico { width: 170px; height: auto; margin-bottom: 8px; }
.etiqueta-fecha-top { font-size: 0.75rem; letter-spacing: 3.5px; color: #9c6b53; font-weight: 500; }

.frase-superior { font-size: 0.92rem; font-weight: 500; letter-spacing: 2.2px; line-height: 1.75; text-transform: uppercase; color: #5c5248; max-width: 540px; margin: 0 auto 22px; }

.separador-estrellas { display: flex; align-items: center; justify-content: center; gap: 14px; max-width: 340px; margin: 0 auto 24px; }
.linea-sep { flex: 1; height: 1px; background-color: #c88766; }
.estrellas-sep { font-size: 0.85rem; letter-spacing: 3px; color: #b25e3a; line-height: 1; }

.texto-camino { font-style: italic; font-size: 1.05rem; line-height: 1.75; color: #4a3f35; max-width: 580px; margin: 0 auto 28px; }
.aviso-boda { font-size: 0.85rem; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; color: #b6380b; margin-bottom: 14px; }

.nombres-pareja-inv { font-family: 'Great Vibes', cursive; font-size: clamp(3.6rem, 11vw, 5.2rem); font-weight: 400; line-height: 1.15; color: #b25e3a; margin-bottom: 8px; }
.monograma-pareja { font-family: 'Great Vibes', cursive; font-size: 2.1rem; color: #4a3f35; margin-bottom: 30px; }
.monograma-pareja span { color: #b25e3a; font-size: 1.35rem; margin: 0 4px; }

.marco-pareja { width: 100%; max-width: 600px; margin: 0 auto; border-radius: 28px; overflow: hidden; box-shadow: 0 0 36px 8px rgba(25, 19, 15, 0.55); background-color: #e8e0d5; }
.foto-pareja-inv { display: block; width: 100%; height: auto; }

/* =========================================================
   REPRODUCTOR DE MÚSICA
   ========================================================= */
.reproductor-musica { display: flex; align-items: center; justify-content: center; margin-top: 38px; margin-bottom: 18px; }
.separador-musica { display: flex; align-items: center; justify-content: center; gap: 14px; width: 100%; max-width: 340px; margin: 0 auto 10px; }
.etiqueta-musica { color: #9c6b53; font-size: 0.75rem; font-weight: 500; letter-spacing: 3.5px; text-align: center; margin: 0 auto 8px; }

.btn-audio-central {
    width: 72px; height: 72px; border-radius: 50%; border: none; background-color: #bd6b42; color: #ffffff;
    cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 16px rgba(178, 94, 58, 0.35); transition: transform 0.2s ease, background-color 0.25s ease;
}
.btn-audio-central:hover { background-color: #a35530; transform: scale(1.06); }
.btn-audio-central:active { transform: scale(0.95); }
.btn-audio-central .icono-play { margin-left: 3px; }
.oculto-icono { display: none; }

.btn-audio-flotante {
    position: fixed; right: 22px; bottom: 22px; width: 54px; height: 54px; border-radius: 50%;
    background-color: #bd6b42; color: #ffffff; border: 2.5px solid #ffffff; cursor: pointer;
    display: inline-flex; align-items: center; justify-content: center;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25); z-index: 90; transition: transform 0.2s ease, background-color 0.25s ease;
}
.btn-audio-flotante:hover { background-color: #a35530; transform: scale(1.07); }
.btn-audio-flotante:active { transform: scale(0.94); }
.btn-audio-flotante.sonando { animation: pulsoMusical 2.4s ease-in-out infinite; }
@keyframes pulsoMusical {
    0%, 100% { box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25), 0 0 0 0 rgba(189, 107, 66, 0.55); }
    50% { box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25), 0 0 0 10px rgba(189, 107, 66, 0); }
}

.btn-mapa, .btn-whatsapp {
    display: inline-block; margin-top: 20px; padding: 12px 28px;
    background-color: #b25e3a; color: #fff; text-decoration: none;
    border-radius: 25px; font-weight: 600; transition: background 0.3s, transform 0.2s;
}
.btn-mapa:hover, .btn-whatsapp:hover { background-color: #944b2c; transform: translateY(-2px); }

.footer { text-align: center; padding: 40px 20px; background-color: #dcd3c6; font-family: 'Great Vibes', cursive; font-size: 1.6rem; }

.revelar { opacity: 0; transform: translateY(30px); transition: opacity 1s ease, transform 1s ease; }
.revelar.visible { opacity: 1; transform: translateY(0); }

/* =========================================================
   ADAPTACIÓN A CELULARES
   ========================================================= */
@media (max-width: 768px) {
    .bloque-pagina-uno .pantalla-sobre { background-image: linear-gradient(rgba(220,211,198,0.45), rgba(220,211,198,0.45)), url('img/fondo_inicial.png'); background-position: center center; }
    .bloque-pagina-uno .sello-abrir::before, .bloque-pagina-uno .sello-abrir::after { display: none; }
    .bloque-pagina-uno .imagen-sobre { filter: drop-shadow(0 6px 10px rgba(0,0,0,0.16)); }
    .bloque-pagina-uno .nombres { font-size: 3rem; }
    .bloque-pagina-uno .sello-abrir { width: 78px; height: 78px; }
    .bloque-pagina-uno .indicacion { font-size: 0.82rem; }

    .bloque-pagina-dos .frase-superior { font-size: 0.82rem; letter-spacing: 1.6px; }
    .bloque-pagina-dos .texto-camino { font-size: 0.98rem; }
    .bloque-pagina-dos .marco-pareja { max-width: 360px; }
    .bloque-pagina-dos .reproductor-musica { margin-top: 32px; margin-bottom: 16px; }
    .bloque-pagina-dos .separador-musica { max-width: 280px; gap: 12px; }
    .bloque-pagina-dos .etiqueta-musica { font-size: 0.7rem; letter-spacing: 3px; }
    .bloque-pagina-dos .btn-audio-central { width: 64px; height: 64px; }
    .bloque-pagina-dos .btn-audio-flotante { width: 48px; height: 48px; right: 16px; bottom: 16px; }
    .bloque-pagina-dos .seccion h2, .bloque-pagina-dos .seccion h3 { font-size: 2.5rem; }
}

body.modo-edicion-pagina-dos .pantalla-sobre { display: none; }

/* =========================================================
   BENDICIÓN DE LOS PADRES
   ========================================================= */
.bendicion-padres { text-align: center; padding: 35px 20px 45px; color: #514b43; }
.texto-bendicion { font-family: Georgia, serif; font-size: 1.35rem; font-weight: normal; margin-bottom: 42px; }
.grupo-padres { display: flex; flex-direction: column; align-items: center; }
.nombre-padre, .nombre-madre { font-family: Georgia, serif; font-size: 1.35rem; font-style: italic; margin: 0 0 12px; line-height: 1.4; }
.separador-padres { width: 150px; height: 1px; background-color: #c99b82; margin: 10px 0 15px; border: none; }
@media (max-width: 768px) {
    .bendicion-padres { padding: 30px 15px 40px; }
    .texto-bendicion { font-size: 1.1rem; margin-bottom: 35px; }
    .nombre-padre, .nombre-madre { font-size: 1.15rem; }
}

/* =========================================================
   CUENTA REGRESIVA
   ========================================================= */
.cuenta-regresiva {
    width: 100%; max-width: 850px; margin: 45px auto; padding: 35px 20px 40px;
    box-sizing: border-box; text-align: center; background: rgba(255, 255, 255, 0.75);
    border: 1px solid #e4d4ca; border-radius: 20px;
}
.dia-evento { font-family: 'Montserrat', sans-serif; font-size: 15px; letter-spacing: 5px; color: #333; margin: 0 0 8px; }
.fecha-evento { display: flex; align-items: center; justify-content: center; gap: 20px; }
.numero-dia { font-family: 'Great Vibes', cursive; font-size: 75px; line-height: 1; color: #b96d4d; }
.linea-fecha { width: 60px; height: 1px; background: #d8b9a5; }
.mes-evento { font-family: 'Great Vibes', cursive; font-size: 32px; color: #444; margin: 15px 0 25px; }
.texto-cuenta { font-family: 'Great Vibes', cursive; font-size: 20px; color: #999; margin-bottom: 25px; }
.contador { display: flex; justify-content: center; align-items: center; gap: 20px; flex-wrap: wrap; }
.contador-caja { width: 125px; height: 115px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #f8f6ef; border: 1px solid #e1d6ca; border-radius: 15px; box-sizing: border-box; }
.contador-caja span { font-family: 'Great Vibes', cursive; font-size: 42px; font-weight: bold; color: #76283b; line-height: 1.1; }
.contador-caja p { font-family: 'Montserrat', sans-serif; font-size: 13px; color: #333; margin: 10px 0 0; }
@media (max-width: 480px) {
    .cuenta-regresiva { padding: 30px 12px; margin: 35px auto; }
    .contador { gap: 10px; }
    .contador-caja { width: calc(50% - 10px); max-width: 125px; height: 105px; }
    .numero-dia { font-size: 65px; }
    .mes-evento { font-size: 27px; }
    .contador-caja span { font-size: 38px; }
}

/* =========================================================
   TARJETA LARGA DÍA 1 Y 2
   ========================================================= */
.dia-evento-seccion { padding: 40px 20px; max-width: 900px; margin: 0 auto; }
.tarjeta-dia-larga { background-color: #ffffff; border-radius: 20px; padding: 35px 30px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); border: 1px solid #e4d4ca; display: flex; flex-direction: column; gap: 25px; }
.encabezado-tarjeta-dia { text-align: center; padding-bottom: 20px; border-bottom: 1px dashed #d4c5b2; }
.titulo-dia { font-family: 'Great Vibes', cursive; font-size: 3.5rem; color: #b25e3a; margin-bottom: 5px; font-weight: 400; line-height: 1; }
.subtitulo-dia { font-family: 'Montserrat', sans-serif; font-size: 0.85rem; letter-spacing: 3px; text-transform: uppercase; color: #7a6a60; }

.contenedor-sub-tarjetas { display: flex; flex-direction: column; gap: 20px; }
.tarjeta-evento { flex: 1; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 25px 20px; background-color: #f9f7f3; border-radius: 15px; border: 1px solid #e4d4ca; transition: transform 0.3s ease, box-shadow 0.3s ease; }
.tarjeta-evento:hover { transform: translateY(-5px); box-shadow: 0 8px 20px rgba(178, 94, 58, 0.1); }
.icono-tarjeta { width: 60px; height: 60px; background-color: #f7f4ef; border: 2px solid #e4d4ca; border-radius: 50%; display: flex; justify-content: center; align-items: center; margin-bottom: 15px; }
.titulo-evento { font-family: 'Great Vibes', cursive; font-size: 2.2rem; color: #4a3f35; margin-bottom: 15px; font-weight: 400; }
.detalle-evento { font-family: 'Montserrat', sans-serif; font-size: 0.95rem; color: #5c5248; line-height: 1.6; }
.hora-evento-dia { font-size: 1.05rem; color: #b25e3a; margin-bottom: 8px; }
.lugar-evento { font-weight: 500; }
.direccion-evento { font-size: 0.85rem; color: #7a6a60; margin-top: 5px; font-style: italic; }

@media (min-width: 768px) {
    .contenedor-sub-tarjetas { flex-direction: row; gap: 20px; }
    .dia-evento-seccion:last-of-type .tarjeta-evento { max-width: 380px; margin: 0 auto; }
}

/* =========================================================
   SEPARADOR ENTRE SECCIONES
   ========================================================= */
.cuenta-regresiva { margin-bottom: 0px !important; }
.dia-evento-seccion { padding-top: 10px !important; }
.separador-entre-secciones { display: flex; align-items: center; justify-content: center; gap: 14px; max-width: 300px; margin: 25px auto 30px auto; padding: 0 20px; width: 100%; }

/* =========================================================
   TARJETA DE PADRINOS
   ========================================================= */
.padrinos-seccion { padding: 40px 20px; max-width: 800px; margin: 0 auto; }
.tarjeta-padrinos { background-color: #ffffff; border-radius: 20px; padding: 40px 30px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); border: 1px solid #e4d4ca; text-align: center; }
.titulo-seccion-padrinos { font-family: 'Great Vibes', cursive; font-size: 3rem; color: #b25e3a; margin-bottom: 35px; font-weight: 400; }
.grupo-padrinos { margin-bottom: 25px; padding-bottom: 25px; border-bottom: 1px dashed #e4d4ca; }
.grupo-padrinos:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
.subtitulo-padrinos { font-family: 'Great Vibes', cursive; font-size: 2rem; color: #9c6b53; margin-bottom: 12px; font-weight: 400; }
.grupo-padrinos p { font-family: 'Montserrat', sans-serif; font-size: 1.05rem; color: #4a3f35; margin-bottom: 8px; font-weight: 500; }
@media (max-width: 600px) {
    .tarjeta-padrinos { padding: 30px 20px; }
    .titulo-seccion-padrinos { font-size: 2.5rem; }
    .subtitulo-padrinos { font-size: 1.6rem; }
    .grupo-padrinos p { font-size: 0.95rem; }
}

/* =========================================================
   SECCIÓN RSVP (CONFIRMAR ASISTENCIA)
   ========================================================= */
#seccion-rsvp { padding: 60px 20px; }
.icono-rsvp { margin-bottom: 15px; display: flex; justify-content: center; }
.titulo-rsvp { font-family: 'Great Vibes', cursive; font-size: 3.5rem; color: #b25e3a; margin-bottom: 15px; font-weight: 400; line-height: 1; }
.texto-rsvp { font-family: 'Georgia', serif; font-size: 1.1rem; color: #5c5248; max-width: 500px; margin: 0 auto 35px auto; line-height: 1.6; }
.formulario-rsvp { display: flex; flex-direction: column; gap: 15px; max-width: 450px; margin: 0 auto; }

.input-rsvp {
    width: 100%; padding: 18px 20px; font-family: 'Georgia', serif; font-size: 1rem; color: #4a3f35;
    background-color: #ffffff; border: 1px solid #d4c5b2; border-radius: 12px; outline: none;
    text-align: center; transition: border-color 0.3s ease, box-shadow 0.3s ease; appearance: none;
}
.input-rsvp::placeholder { color: #a89a8e; font-style: italic; }
.input-rsvp:focus { border-color: #b25e3a; box-shadow: 0 0 0 3px rgba(178, 94, 58, 0.1); }

.select-wrapper { position: relative; width: 100%; }
.select-rsvp { cursor: pointer; color: #5c5248; }
.flecha-select { position: absolute; right: 15px; top: 50%; transform: translateY(-50%); pointer-events: none; }

.btn-whatsapp {
    margin-top: 10px; width: 100%; padding: 16px; background-color: #b25e3a; color: white; border: none;
    border-radius: 12px; font-family: 'Montserrat', sans-serif; font-size: 1rem; font-weight: 600;
    cursor: pointer; letter-spacing: 1px; transition: background-color 0.3s ease, transform 0.2s ease;
}
.btn-whatsapp:hover { background-color: #944b2c; transform: translateY(-2px); }
