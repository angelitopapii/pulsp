gsap.registerPlugin(ScrollTrigger);

// ===========================================================================
// SISTEMA DE AUDIO JERARQUICO
// ===========================================================================
const audios = {
    inicio: new Audio('musica-inicio.mp3'),
    frida:  new Audio('musica-frida.mp3'),
    latido: new Audio('latido.mp3'),
    ojo:    new Audio('musica-ojo.mp3'),
    viento: new Audio('viento.mp3'),
    remedios: new Audio('musica-remedios.mp3'),
};

Object.values(audios).forEach(a => { a.loop = true; a.volume = 0; });

let audioActivo = true;

function actualizarIconoSonido() {
    document.getElementById('sound-icon').src = audioActivo ? 'sonido.png' : 'mute.png';
}

function fadeIn(audio, volMax = 0.7, duracion = 2) {
    if (!audioActivo) return;
    gsap.killTweensOf(audio);
    audio.volume = 0;
    audio.play().catch(() => {});
    gsap.to(audio, { volume: volMax, duration: duracion, ease: "power1.out" });
}

function fadeOut(audio, duracion = 1) {
    gsap.killTweensOf(audio);
    gsap.to(audio, {
        volume: 0, duration: duracion, ease: "power1.in",
        onComplete: () => { audio.pause(); audio.volume = 0; }
    });
}

function apagarTodo() {
    Object.values(audios).forEach(a => fadeOut(a, 1));
}

// GALERIA
ScrollTrigger.create({
    trigger: ".scroll-area", start: "0% top", end: "9% top",
    onEnter:     () => fadeIn(audios.inicio, 0.6),
    onEnterBack: () => { apagarTodo(); setTimeout(() => fadeIn(audios.inicio, 0.6), 1100); },
    onLeave:     () => fadeOut(audios.inicio),
    onLeaveBack: () => fadeOut(audios.inicio),
});

// FRIDA
ScrollTrigger.create({
    trigger: ".scroll-area", start: "8% top", end: "57% top",
    onEnter:     () => { apagarTodo(); setTimeout(() => { fadeIn(audios.frida, 0.5); fadeIn(audios.latido, 0.6, 4); }, 1100); },
    onEnterBack: () => { apagarTodo(); setTimeout(() => { fadeIn(audios.frida, 0.5); fadeIn(audios.latido, 0.6, 4); }, 1100); },
    onLeave:     () => { fadeOut(audios.frida); fadeOut(audios.latido); },
    onLeaveBack: () => { fadeOut(audios.frida); fadeOut(audios.latido); },
});

// EL OJO
ScrollTrigger.create({
    trigger: ".scroll-area", start: "60% top", end: "75% top",
    onEnter:     () => { apagarTodo(); setTimeout(() => { fadeIn(audios.ojo, 0.6); fadeIn(audios.viento, 0.5, 4); }, 1100); },
    onEnterBack: () => { apagarTodo(); setTimeout(() => { fadeIn(audios.ojo, 0.6); fadeIn(audios.viento, 0.5, 4); }, 1100); },
    onLeave:     () => { fadeOut(audios.ojo); fadeOut(audios.viento); },
    onLeaveBack: () => { fadeOut(audios.ojo); fadeOut(audios.viento); },
});
// REMEDIOS
ScrollTrigger.create({
    trigger: ".scroll-area", start: "80% top", end: "100% top",
    onEnter:     () => { apagarTodo(); setTimeout(() => fadeIn(audios.remedios, 0.6), 1100); },
    onEnterBack: () => { apagarTodo(); setTimeout(() => fadeIn(audios.remedios, 0.6), 1100); },
    onLeave:     () => fadeOut(audios.remedios),
    onLeaveBack: () => fadeOut(audios.remedios),
});

// BOTON MUTE
document.getElementById('sound-btn').onclick = () => {
    audioActivo = !audioActivo;
    if (audioActivo) {
        Object.values(audios).forEach(a => { if (a.volume > 0) a.play().catch(() => {}); });
    } else {
        Object.values(audios).forEach(a => a.pause());
    }
    actualizarIconoSonido();
};

// ===========================================================================
// UTILIDADES
// ===========================================================================
function prepareVeinPaths() {
    const paths = document.querySelectorAll('.veins-svg path');
    paths.forEach(path => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
    });
}

const FRIDA_ASPECT = 1920 / 900;

function positionOverlay() {
    const overlay = document.getElementById('frida-overlay');
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const screenAspect = vw / vh;
    let imgW, imgH, imgX, imgY;
    if (screenAspect > FRIDA_ASPECT) {
        imgH = vh;
        imgW = vh * FRIDA_ASPECT;
    } else {
        imgW = vw;
        imgH = vw / FRIDA_ASPECT;
    }
    imgX = (vw - imgW) / 2;
    imgY = (vh - imgH) / 2;
    overlay.style.width  = imgW + 'px';
    overlay.style.height = imgH + 'px';
    overlay.style.left   = imgX + 'px';
    overlay.style.top    = imgY + 'px';
}
positionOverlay();
window.addEventListener('resize', positionOverlay);

// ===========================================================================
// ESCALA EL CANVAS 1440x900
// ===========================================================================
function scaleLayout() {
    const layout = document.querySelector('.main-layout');
    if (!layout) return;
    const scaleX = window.innerWidth  / 1440;
    const scaleY = window.innerHeight / 900;
    const scale  = Math.min(scaleX, scaleY);
    const offsetX = (window.innerWidth  - 1440 * scale) / 2;
    const offsetY = (window.innerHeight - 900  * scale) / 2;
    layout.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
    const btn = document.getElementById('sound-btn');
    if (btn) {
        btn.style.left   = (offsetX - 200 * scale) + 'px';
        btn.style.top    = (offsetY + 800 * scale) + 'px';
        btn.style.width  = (54 * scale) + 'px';
        btn.style.height = (54 * scale) + 'px';
    }
}
scaleLayout();
window.addEventListener('resize', scaleLayout);

// ===========================================================================
// PANTALLA DE INTRODUCCION
// ===========================================================================
function bloquearScroll(e) { e.preventDefault(); }
window.addEventListener('wheel',     bloquearScroll, { passive: false });
window.addEventListener('touchmove', bloquearScroll, { passive: false });

gsap.to("#intro-barra", { width: "100%", ease: "power1.inOut", duration: 2.8, delay: 0.3 });
gsap.fromTo("#intro-frase",
    { opacity: 0, y: 10 },
    { opacity: 1, y: 0, ease: "power2.out", duration: 1.8, delay: 0.3 }
);
gsap.to("#intro-frase",    { opacity: 0, y: -15, ease: "power2.in", duration: 0.8, delay: 3.2 });
gsap.to("#intro-barra-bg", { opacity: 0, ease: "power2.in", duration: 0.6, delay: 3.1 });

const contador = { val: 0 };
gsap.to(contador, {
    val: 100, ease: "power1.inOut", duration: 2.8, delay: 0.3,
    onUpdate: () => {
        const el = document.getElementById('intro-contador');
        if (el) el.textContent = Math.floor(contador.val) + '%';
    }
});

gsap.to("#section-intro", {
    y: "100vh", ease: "power2.inOut", duration: 1.2, delay: 3.5,
    onComplete: () => {
        document.getElementById('section-intro').style.display = 'none';
        window.removeEventListener('wheel',     bloquearScroll);
        window.removeEventListener('touchmove', bloquearScroll);
        audios.inicio.currentTime = 5;
        fadeIn(audios.inicio, 0.6);
    }
});

// ===========================================================================
// MASK REVEAL - PULSO + SUBTITULO
// ===========================================================================
gsap.set(".main-title", { yPercent: 110 });
gsap.set(".sub-title",  { yPercent: 110 });
gsap.to(".main-title", { yPercent: 0, ease: "power4.out", duration: 1.0, delay: 4.8 });
gsap.to(".sub-title",  { yPercent: 0, ease: "power4.out", duration: 1.0, delay: 5.1 });

// ===========================================================================
// TITULO DE TRANSICION
// ===========================================================================
function mostrarTitulo(texto, startPct, endPct) {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".scroll-area",
            start: `${startPct}% top`,
            end:   `${endPct}% top`,
            scrub: 1,
        }
    });
    const midPct = (endPct - startPct) * 0.4;
    tl.call(() => { document.getElementById('titulo-texto').textContent = texto; }, [], 0);
    tl.to("#titulo-transicion", { opacity: 1, ease: "power2.out", duration: 1 }, 0);
    tl.to("#titulo-texto",      { opacity: 1, scale: 1, ease: "power2.out", duration: 1 }, 0);
    tl.to("#titulo-texto",      { opacity: 0, scale: 1.2, ease: "power2.in", duration: 0.8 }, midPct);
    tl.to("#titulo-transicion", { opacity: 0, ease: "power2.in", duration: 0.8 }, midPct);
}

// Frida sale (57-60%)
const tlFridaSale = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "57% top", end: "60% top", scrub: 1.5 }
});
tlFridaSale.to("#section-frida", { opacity: 0, ease: "power2.inOut", duration: 1 }, 0);

// Título EL OJO (60-64%)
mostrarTitulo("EL OJO", 60, 64);

// Picasso aparece (63-66%)
const tlToPicasso = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "63% top", end: "66% top", scrub: 1.5 }
});
tlToPicasso.to("#section-picasso", { opacity: 1, ease: "power2.inOut", duration: 1 }, 0);

// Picasso sale (73-76%)
const tlPicassoSale = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "73% top", end: "76% top", scrub: 1.5 }
});
tlPicassoSale.to("#section-picasso", { opacity: 0, ease: "power2.inOut", duration: 1 }, 0);

// Título REMEDIOS (76-81%)
mostrarTitulo("REMEDIOS", 76, 81);

// Remedios aparece (80-83%)
const tlToRemedios = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "80% top", end: "83% top", scrub: 1.5 }
});
tlToRemedios.to("#section-remedios", { opacity: 1, ease: "power2.inOut", duration: 1 }, 0);

// ===========================================================================
// SECCION 1: GALERIA (0-9%)
// ===========================================================================
const tlGallery = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "top top", end: "9% top", scrub: 1.5 }
});
tlGallery.to(".title-group, .instruction", { opacity: 0, y: -30, ease: "power2.inOut", duration: 1 }, 0);
tlGallery.to(".frame-left",  { x: "-80vw", opacity: 0, ease: "power2.inOut", duration: 2 }, 0);
tlGallery.to(".frame-right", { x: "80vw",  opacity: 0, ease: "power2.inOut", duration: 2 }, 0);
tlGallery.to(".frame-center", { scale: 4, ease: "power2.inOut", duration: 3 }, 0.3);
tlGallery.to("#section-gallery", { opacity: 0, ease: "power2.inOut", duration: 1.5 }, 1.5);
tlGallery.to("#section-frida",   { opacity: 1, ease: "power2.inOut", duration: 1.5 }, 1.5);

// ===========================================================================
// SECCION 2: INTERIOR DE FRIDA
// ===========================================================================
prepareVeinPaths();

function drawVein(veinId, timeline, position, duration) {
    const path = document.querySelector(`#${veinId} path`);
    if (!path) return;
    timeline.to(path, { strokeDashoffset: 0, ease: "power1.inOut", duration }, position);
}

function showHeart(heartId, timeline, position) {
    const heart = document.getElementById(heartId);
    if (!heart) return;
    timeline.fromTo(heart,
        { opacity: 0, scale: 0.5 },
        { opacity: 1, scale: 1, ease: "back.out(1.7)", duration: 0.8,
          onComplete: () => heart.classList.add('beating') },
        position
    );
}

function showFrase(fraseId, timeline, position) {
    const frase = document.getElementById(fraseId);
    if (!frase) return;
    timeline.fromTo(frase,
        { opacity: 0, y: 30, scale: 1 },
        { opacity: 1, y: 0, scale: 1, ease: "power2.out", duration: 0.8 },
        position
    );
    timeline.to(frase,
        { opacity: 0, scale: 1.4, ease: "power2.in", duration: 0.9 },
        position + 1.8
    );
}

// Venas y corazones (12-40%)
const tlFrida = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "12% top", end: "40% top", scrub: 1.5 }
});
drawVein("svg-vena1", tlFrida, 0,   1.5);
drawVein("svg-vena2", tlFrida, 1,   1.5);
drawVein("svg-vena3", tlFrida, 2,   1.5);
drawVein("svg-vena4", tlFrida, 3,   1.5);
showHeart("heart-left",  tlFrida, 4);
drawVein("svg-vena5", tlFrida, 5,   2);
showHeart("heart-right", tlFrida, 6.5);
drawVein("svg-vena6", tlFrida, 7.5, 1.5);
drawVein("svg-vena7", tlFrida, 8.5, 1.5);
drawVein("svg-vena8", tlFrida, 9.5, 1.5);

// Blur + frases (40-58%)
const tlFrases = gsap.timeline({
    scrollTrigger: {
        trigger: ".scroll-area", start: "40% top", end: "58% top", scrub: 1.5,
        onEnter: () => {
            const section = document.getElementById('section-frida');
            section.classList.remove('pulse-once');
            void section.offsetWidth;
            section.classList.add('pulse-once');
        }
    }
});
tlFrases.to("#frida-blur-overlay", { opacity: 1, ease: "power2.out", duration: 1 }, 0);
showFrase("frase1", tlFrases, 1);
showFrase("frase2", tlFrases, 3.5);
showFrase("frase3", tlFrases, 6);
showFrase("frase4", tlFrases, 8.5);
tlFrases.to("#frida-blur-overlay", { opacity: 0, ease: "power2.in", duration: 1 }, 11);

// ===========================================================================
// SOMBRILLA (64-70%)
// ===========================================================================
const tlSombrilla = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "64% top", end: "70% top", scrub: 1.5 }
});
tlSombrilla.to("#picasso-sombrilla", { x: -8,  rotation: -4, duration: 0.15, ease: "none" }, 0);
tlSombrilla.to("#picasso-sombrilla", { x: 8,   rotation: 4,  duration: 0.15, ease: "none" }, 0.15);
tlSombrilla.to("#picasso-sombrilla", { x: -10, rotation: -6, duration: 0.15, ease: "none" }, 0.3);
tlSombrilla.to("#picasso-sombrilla", { x: 10,  rotation: 6,  duration: 0.15, ease: "none" }, 0.45);
tlSombrilla.to("#picasso-sombrilla", { x: 0,   rotation: 0,  duration: 0.2,  ease: "none" }, 0.6);
tlSombrilla.to("#picasso-sombrilla", {
    x: "-35vw", y: "-100vh", rotation: -50, opacity: 0, ease: "power3.in", duration: 3
}, 0.9);

// ===========================================================================
// VINETA + FRASES + LAGRIMA (63-75%)
// ===========================================================================
const vignetteState = { size: 75 };
const tlPicasso = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "63% top", end: "75% top", scrub: 1.5 }
});
tlPicasso.to("#picasso-vignette", { opacity: 1, ease: "power1.out", duration: 1.5 }, 0);
tlPicasso.to(vignetteState, {
    size: 8, ease: "power2.inOut", duration: 4,
    onUpdate: () => {
        const v = document.getElementById('picasso-vignette');
        if (v) v.style.background =
            `radial-gradient(ellipse at center, transparent ${vignetteState.size}%, rgba(0,0,0,0.97) 100%)`;
    }
}, 0.5);
tlPicasso.fromTo("#pfrase1", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, ease: "power2.out", duration: 1 }, 2);
tlPicasso.to("#pfrase1", { opacity: 0, scale: 1.35, ease: "power2.in", duration: 0.8 }, 4);
tlPicasso.fromTo("#picasso-tear", { opacity: 0, top: "38%" }, { opacity: 1, top: "42%", ease: "power1.in", duration: 0.4 }, 4.5);
tlPicasso.to("#picasso-tear", { top: "72%", opacity: 0, ease: "power2.in", duration: 1.5 }, 4.9);
tlPicasso.fromTo("#pfrase2", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, ease: "power2.out", duration: 1 }, 6);
tlPicasso.to("#pfrase2", { opacity: 0, scale: 1.35, ease: "power2.in", duration: 0.8 }, 8.5);
tlPicasso.to(vignetteState, {
    size: 75, ease: "power2.inOut", duration: 2,
    onUpdate: () => {
        const v = document.getElementById('picasso-vignette');
        if (v) v.style.background =
            `radial-gradient(ellipse at center, transparent ${vignetteState.size}%, rgba(0,0,0,0.97) 100%)`;
    }
}, 9);
tlPicasso.to("#picasso-vignette", { opacity: 0, ease: "power2.in", duration: 1.5 }, 10);

// ===========================================================================
// SECCION 4: REMEDIOS VARO
// ===========================================================================

// Luna — parábola (83-96%)
const tlLuna = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "83% top", end: "96% top", scrub: 6 }
});
tlLuna.fromTo("#remedios-luna",
    { x: 0 },
    { x: "140vw", ease: "none", duration: 10 },
    0
);
tlLuna.fromTo("#remedios-luna",
    { y: 0 },
    { y: "-8vh", ease: "power1.inOut", duration: 10 },
    0
);

// Frases de Remedios (84-100%)
const tlRemedios = gsap.timeline({
    scrollTrigger: { trigger: ".scroll-area", start: "84% top", end: "94% top", scrub: 1.5 }
});
showFrase("rfrase1", tlRemedios, 0);
showFrase("rfrase2", tlRemedios, 3);
showFrase("rfrase3", tlRemedios, 6.5);

// ===========================================================================
// IRIS SIGUE EL CURSOR
// ===========================================================================
const irisEl = document.getElementById('picasso-iris');
const EYE_X_PCT = 0.68;
const EYE_Y_PCT = 0.36;
const MAX_MOVE  = 12;

document.addEventListener('mousemove', (e) => {
    if (!irisEl) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dx = (e.clientX - vw * EYE_X_PCT) / vw;
    const dy = (e.clientY - vh * EYE_Y_PCT) / vh;
    irisEl.style.transform = `translate(${dx * MAX_MOVE * 2}px, ${dy * MAX_MOVE * 2}px)`;
});

// ===========================================================================
// PARTICULAS DE POLVO (63-75%)
// ===========================================================================
const dustCanvas = document.getElementById('dust-canvas');
const dustCtx    = dustCanvas ? dustCanvas.getContext('2d') : null;
let dustParticles = [];
let dustActive    = false;

function resizeDust() {
    if (!dustCanvas) return;
    dustCanvas.width  = window.innerWidth;
    dustCanvas.height = window.innerHeight;
}
resizeDust();
window.addEventListener('resize', resizeDust);

function createDustParticle() {
    return {
        x: -10, y: Math.random() * window.innerHeight,
        size: Math.random() * 2.5 + 0.5, speed: Math.random() * 4 + 2,
        alpha: Math.random() * 0.4 + 0.1, wave: Math.random() * Math.PI * 2,
    };
}

function animateDust() {
    if (!dustCtx || !dustActive) return;
    dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
    if (dustParticles.length < 120) dustParticles.push(createDustParticle());
    dustParticles.forEach((p, i) => {
        p.x += p.speed;
        p.wave += 0.04;
        p.y += Math.sin(p.wave) * 0.6;
        dustCtx.beginPath();
        dustCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        dustCtx.fillStyle = `rgba(220, 190, 140, ${p.alpha})`;
        dustCtx.fill();
        if (p.x > dustCanvas.width + 10) dustParticles.splice(i, 1);
    });
    requestAnimationFrame(animateDust);
}

ScrollTrigger.create({
    trigger: ".scroll-area", start: "63% top", end: "75% top",
    onEnter:     () => { if (!dustActive) { dustActive = true; animateDust(); } },
    onLeaveBack: () => {
        dustActive = false;
        if (dustCtx) dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
        dustParticles = [];
    },
    onLeave: () => {
        dustActive = false;
        if (dustCtx) dustCtx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
        dustParticles = [];
    }
});

// ===========================================================================
// BARRA DE PROGRESO
// ===========================================================================
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('progress-bar').style.width = (scrollTop / docHeight * 100) + '%';
});

// ===========================================================================
// NAVEGACION ENTRE OBRAS
// ===========================================================================
const obras = [
    { pct: 0,    id: 'btn-obra-0' },
    { pct: 0.42, id: 'btn-obra-1' },
    { pct: 0.78, id: 'btn-obra-2' },
    { pct: 0.83, id: 'btn-obra-3' },
];
function actualizarNav(index) {
    document.querySelectorAll('.nav-btn').forEach((b, i) => {
        b.classList.toggle('activo', i === index);
    });
}
function irAObra(index) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const destino = index === obras.length - 1
        ? document.documentElement.scrollHeight
        : obras[index].pct * docHeight;
    window.scrollTo({ top: destino, behavior: 'smooth' });
    actualizarNav(index);
    
    // Si está muteado, pausar cualquier audio que intente arrancar
    if (!audioActivo) {
        setTimeout(() => {
            Object.values(audios).forEach(a => a.pause());
        }, 1200); // espera a que el setTimeout del fadeIn termine
    }
}
// Un solo ScrollTrigger que actualiza basado en el scroll en tiempo real
ScrollTrigger.create({
    trigger: ".scroll-area",
    start: "top top",
    end: "100% top",
    onUpdate: (self) => {
        const p = self.progress * 100;
        if      (p < 12)  actualizarNav(0);
        else if (p < 63)  actualizarNav(1);
        else if (p < 83)  actualizarNav(2);
        else              actualizarNav(3);
    },
    onEnter: () => {
        document.getElementById('nav-obras').classList.add('visible');
        actualizarNav(0);
    }
});
// Forzar visibilidad del nav después de la intro  ← agrega esto aquí abajo
gsap.delayedCall(4.8, () => {
    document.getElementById('nav-obras').classList.add('visible');
    actualizarNav(0);
});
// PANTALLA DE CIERRE
ScrollTrigger.create({
    trigger: ".scroll-area",
    start: "94% top",
    onEnter: () => {
        gsap.to("#section-cierre", { opacity: 1, duration: 1.2 });
        gsap.to("#cierre-titulo",    { opacity: 1, y: 0, duration: 1, delay: 0.5 });
        gsap.to("#cierre-subtitulo", { opacity: 1, duration: 1, delay: 0.8 });
        gsap.to("#cierre-linea",     { width: 200, duration: 1.2, delay: 1 });
        gsap.to("#cierre-credito",   { opacity: 1, duration: 1, delay: 1.4 });
    },
    onLeaveBack: () => {
        gsap.to("#section-cierre", { opacity: 0, duration: 0.5 });
        gsap.to("#cierre-titulo, #cierre-subtitulo, #cierre-credito", { opacity: 0, duration: 0.3 });
        gsap.to("#cierre-linea", { width: 0, duration: 0.3 });
    }
});
// ===========================================================================
// PARALLAX EN GALERÍA CON MOUSE
// ===========================================================================
document.addEventListener('mousemove', (e) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dx = (e.clientX / vw - 0.5); // -0.5 a 0.5
    const dy = (e.clientY / vh - 0.5); // -0.5 a 0.5

    // Fondo — movimiento muy sutil
    gsap.to(".bg-layer", {
        x: dx * -15,
        y: dy * -10,
        duration: 1.2,
        ease: "power1.out"
    });

    // Título — movimiento medio
    gsap.to(".title-group", {
        x: dx * 25,
        y: dy * 15,
        duration: 1,
        ease: "power1.out"
    });

    // Marcos — cada uno a velocidad diferente
    gsap.to(".frame-left", {
        x: dx * -30,
        y: dy * -20,
        duration: 1.4,
        ease: "power1.out"
    });

    gsap.to(".frame-center", {
        x: dx * 20,
        y: dy * 15,
        duration: 1.2,
        ease: "power1.out"
    });

    gsap.to(".frame-right", {
        x: dx * -35,
        y: dy * -25,
        duration: 1.6,
        ease: "power1.out"
    });
});