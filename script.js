gsap.registerPlugin(ScrollTrigger);

// 1. NEURAL DYNAMICS
gsap.to(".c-1", { rotate: 360, duration: 50, repeat: -1, ease: "none" });
gsap.to(".c-2", { rotate: -360, duration: 70, repeat: -1, ease: "none" });

// Particle System (Follow Mouse)
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let mouse = { x: null, y: null };
canvas.width = window.innerWidth; canvas.height = window.innerHeight;

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        if (mouse.x) {
            let dx = mouse.x - this.x; let dy = mouse.y - this.y;
            let dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 150) { this.x -= dx * 0.01; this.y -= dy * 0.01; }
        }
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
        ctx.fillStyle = "rgba(212, 175, 55, 0.4)";
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill();
    }
}
const particles = Array.from({ length: 100 }, () => new Particle());
function anim() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(anim);
}
anim();

// 2. ENTRANCE & STICKY REVEAL
window.addEventListener('load', () => {
    const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
    tl.to(".intro-title-reveal", { y: "0%", duration: 1.2 })
      .to(".intro-title-reveal", { y: "-110%", duration: 0.8, delay: 0.2 })
      .to("#intro-overlay", { yPercent: -100, duration: 1.2 }, "-=0.5")
      .to(".m-title", { y: "0%", stagger: 0.1, duration: 1.5, ease: "expo.out" }, "-=0.6")
      .from(".hero-sticky .label, .hero-sticky .hero-sub, .scroll-tag", { opacity: 0, y: 20, stagger: 0.1 }, "-=1");

    // Efek "Phantom" - Judul Tetap di Tengah tapi memudar saat scroll
    gsap.to(".hero-sticky", {
        scrollTrigger: {
            trigger: ".hero-wrapper",
            start: "top top",
            end: "bottom top",
            scrub: true
        },
        scale: 0.8,
        opacity: 0,
        filter: "blur(20px)"
    });
});

// 3. CURSOR & INTERACTION
const cursor = document.querySelector('#custom-cursor');
document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

// 4. CONTENT SECTIONS REVEAL
document.querySelectorAll('.car-panel').forEach(sec => {
    const title = sec.querySelector('.car-title');
    const split = new SplitType(title, { types: 'chars' });
    
    gsap.from(split.chars, {
        scrollTrigger: { trigger: sec, start: "top 70%", end: "top 20%", scrub: 1 },
        y: 60, opacity: 0, stagger: 0.02, rotateX: -90
    });

    gsap.to(sec.querySelector('.parallax-watermark'), {
        x: -250, scrollTrigger: { trigger: sec, scrub: 2 }
    });
});

gsap.to("#scroll-progress", { width: "100%", scrollTrigger: { scrub: 0.5 } });