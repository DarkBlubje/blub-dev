
const canvas = document.getElementById("algorithm-bg");
const ctx = canvas.getContext("2d");

let width, height;
let particles = [];
let mouse = { x: null, y: null };

const CONFIG = {
    particleCount: 90,
    connectionDistance: 150,
    mouseRadius: 200,
    speed: 0.25,
    particleSize: 2,
    color: "50, 134, 196"
};

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    const area = width * height;
    CONFIG.particleCount = Math.min(160, Math.max(40, Math.floor(area / 13000)));

    createParticles();
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.vx = (Math.random() - 0.5) * CONFIG.speed;
        this.vy = (Math.random() - 0.5) * CONFIG.speed;

        this.radius = Math.random() * 1.5 + 1;
        this.pulse = Math.random() * Math.PI * 2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        this.pulse += 0.015;

        //Bounce off screen edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        //Mouse interaction
        if (mouse.x !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONFIG.mouseRadius && distance > 0) {
                const force = (CONFIG.mouseRadius - distance) / CONFIG.mouseRadius;

                this.x -= (dx / distance) * force * 0.6;
                this.y -= (dy / distance) * force * 0.6;
            }
        }
    }

    draw() {
        const glow = 0.5 + Math.sin(this.pulse) * 0.3;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(${CONFIG.color}, ${glow})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgba(${CONFIG.color}, 0.7)`;

        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function createParticles() {
    particles = [];

    for (let i = 0; i < CONFIG.particleCount; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {

            const a = particles[i];
            const b = particles[j];

            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONFIG.connectionDistance) {
                const opacity = 1 - distance / CONFIG.connectionDistance;

                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                ctx.strokeStyle = `rgba(${CONFIG.color}, ${opacity * 0.2})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    drawConnections();

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animate);
}

//Mouse tracking
window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

window.addEventListener("resize", resize);

//Start
resize();
animate();
