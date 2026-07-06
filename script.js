// Open Website and trigger actions
function openSite() {
    const intro = document.getElementById("intro");
    intro.style.opacity = "0";
    setTimeout(() => {
        intro.style.display = "none";
    }, 500);

    // Play Music
    document.getElementById("bgMusic").play();

    // Start typing effect
    typeEffect();

    // Smoothly reveal layout blocks as she scrolls
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".hidden").forEach(el => {
        observer.observe(el);
    });
}

/* TYPING TEXT EFFECT */
const text = "Happy 23rd Birthday, A Tay Lay (အသေးလေး) ❤️ You are my happiness, my peace, and my forever. I love you so much. You are my forever and always ခလေးလေးက ကိုကို့ရဲ့ပျော်ရွှင်ရာလေး၊ကိုကို့ရဲ့ ငြိမ်းချမ်းရာ အကြည်ဓာတ်လေးပါ။ ထာဝရ ချစ်မယ်❤️";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.getElementById("typeText").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 50);
    }
}

/* LIVE COUNTDOWN / UP JOURNEY COUNTER */
const startDate = new Date("2026-02-01T16:18:58"); // Change this to your actual anniversary date!

function updateCounter() {
    let now = new Date();
    let diff = now - startDate;

    let s = Math.floor(diff / 1000);
    let m = Math.floor(s / 60);
    let h = Math.floor(m / 60);
    let d = Math.floor(h / 24);

    document.getElementById("years").innerText = Math.floor(d / 365);
    document.getElementById("months").innerText = Math.floor((d % 365) / 30);
    document.getElementById("days").innerText = d % 30;
    document.getElementById("hours").innerText = h % 24;
    document.getElementById("minutes").innerText = m % 60;
    document.getElementById("seconds").innerText = s % 60;
}
setInterval(updateCounter, 1000);
updateCounter(); // Run instantly once

/* AUDIO CONTROLLER */
function toggleMusic() {
    let music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

/* SHOW LOVE MODAL */
function showLove() {
    document.getElementById("loveModal").style.display = "block";
    startFireworks();
}

function closeModal() {
    document.getElementById("loveModal").style.display = "none";
}

/* SPARKLING FIREWORKS ENGINE */
function startFireworks() {
    let canvas = document.getElementById("fireworks");
    let ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    setInterval(() => {
        ctx.fillStyle = "rgba(255, 241, 245, 0.15)"; // Matches your soft background
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Randomly burst soft romantic neon colored sparks
        const colors = ["#ff4b6e", "#ff758c", "#ffb3c1", "#ffcad4", "#ff8fa3"];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
    }, 60);
}
