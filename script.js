// 1. Hiệu ứng gõ chữ (Typewriter)
const phrases = [
    "Indie Game & Software Development",
    "Psychological Horror • Sandbox • PC Games",
    "Xây dựng trải nghiệm độc lập trên Windows"
];
let phraseIdx = 0, charIdx = 0, isDeleting = false;
const typeEl = document.getElementById("typewriter");

function typeLoop() {
    const current = phrases[phraseIdx];
    typeEl.textContent = isDeleting 
        ? current.substring(0, charIdx--) 
        : current.substring(0, charIdx++);

    let speed = isDeleting ? 35 : 75;
    if (!isDeleting && charIdx === current.length + 1) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
    }
    setTimeout(typeLoop, speed);
}
typeLoop();

// 2. Chuyển đổi Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        tabContents.forEach(c => c.classList.remove("active"));
        
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
    });
});

// 3. Hiệu ứng nghiêng thẻ 3D & Ánh sáng theo chuột
const card = document.getElementById("tilt-card");
const glow = document.querySelector(".card-glow");

card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glow.style.left = `${x}px`;
    glow.style.top = `${y}px`;

    const rotateX = ((y - rect.height / 2) / rect.height) * -8;
    const rotateY = ((x - rect.width / 2) / rect.width) * 8;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
});

// 4. Nút sao chép link trang web
const copyBtn = document.getElementById("copy-link-btn");
copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(window.location.href);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = "Đã sao chép!";
    setTimeout(() => copyBtn.textContent = originalText, 2000);
});

// 5. Nền hạt động tương tác chuột (Canvas Particles)
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: null, y: null };

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.size = Math.random() * 2 + 0.5;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }
    draw() {
        ctx.fillStyle = "rgba(0, 240, 255, 0.5)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 65; i++) particles.push(new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => {
        p.update();
        p.draw();
        // Nối dây các hạt gần nhau
        for (let j = index + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 110) {
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.15 - dist / 750})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
        // Tương tác với chuột
        if (mouse.x) {
            const mdx = p.x - mouse.x;
            const mdy = p.y - mouse.y;
            const mDist = Math.hypot(mdx, mdy);
            if (mDist < 140) {
                ctx.strokeStyle = `rgba(255, 42, 85, ${0.3 - mDist / 500})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();
