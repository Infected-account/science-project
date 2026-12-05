
const canvas = document.getElementById("animationCanvas");
const ctx = canvas.getContext("2d");

const opening = document.getElementById("opening");
const startButton = document.getElementById("startButton");
const exploreButton = document.getElementById("exploreButton");

let width, height;
let started = false;
let startTime = 0;
let slideProgress = 0;

let droplets = [];

function resize() {
    const dpr = window.devicePixelRatio || 1;

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resize);
resize();

function random(min, max) {
    return Math.random() * (max - min) + min;
}

// Create syrup droplets with different velocities
function createDroplets() {
    droplets = [];

    for (let i = 0; i < 65; i++) {
        const angle = random(0, Math.PI * 2);
        const speed = random(250, 950);

        droplets.push({
            x: width / 2,
            y: height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: random(5, 17),
            gravity: random(700, 1100),
            life: random(1.2, 2.2)
        });
    }
}

// Draw the pancake as a cartoon 3D object
function drawPancake(x, y, angle, scaleX) {
    ctx.save();

    ctx.translate(x, y);

    // Rotate like a coin flipping
    ctx.scale(scaleX, 1);

    // Pancake shadow
    ctx.fillStyle = "rgba(0,0,0,0.25)";
    ctx.beginPath();
    ctx.ellipse(5, 18, 115, 39, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pancake bottom
    ctx.fillStyle = "#A85D20";
    ctx.beginPath();
    ctx.ellipse(0, 12, 110, 39, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pancake side
    ctx.fillStyle = "#D98932";
    ctx.beginPath();
    ctx.ellipse(0, 5, 110, 39, 0, 0, Math.PI * 2);
    ctx.fill();

    // Golden pancake top
    ctx.fillStyle = "#F7C267";
    ctx.beginPath();
    ctx.ellipse(0, -2, 110, 39, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#B96B29";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Butter
    ctx.fillStyle = "#FFF0A3";
    ctx.beginPath();
    ctx.roundRect(-22, -20, 45, 23, 6);
    ctx.fill();

    // Syrup on top
    ctx.fillStyle = "#9C4B19";
    ctx.beginPath();
    ctx.ellipse(55, -7, 24, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// Draw the large syrup splash
function drawSplash(radius) {
    if (radius <= 0) return;

    const cx = width / 2;
    const cy = height / 2;

    ctx.save();

    ctx.translate(cx, cy);

    // Main syrup blob
    ctx.beginPath();

    const points = 100;

    for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;

        const variation =
            1 + Math.sin(angle * 9) * 0.045
            + Math.sin(angle * 17) * 0.025;

        const r = radius * variation;

        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();

    ctx.fillStyle = "#F6A623";
    ctx.fill();

    ctx.strokeStyle = "#B96A18";
    ctx.lineWidth = 9;
    ctx.stroke();

    // Glossy syrup highlights
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#FFF0A3";

    ctx.beginPath();
    ctx.ellipse(-radius * 0.3, -radius * 0.25,
        radius * 0.16, radius * 0.05, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// Update the droplets using gravity and drag
function updateDroplets(dt) {
    for (const drop of droplets) {
        drop.vx *= Math.pow(0.985, dt * 60);
        drop.vy += drop.gravity * dt;

        drop.x += drop.vx * dt;
        drop.y += drop.vy * dt;

        drop.life -= dt;
    }

    droplets = droplets.filter(d => d.life > 0);
}

// Draw the syrup droplets
function drawDroplets() {
    ctx.fillStyle = "#D77A19";

    for (const drop of droplets) {
        ctx.beginPath();
        ctx.ellipse(
            drop.x,
            drop.y,
            drop.radius,
            drop.radius * 0.8,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}

// Animation loop
function animate(now) {
    if (!started) return;

    const elapsed = (now - startTime) / 1000;
    const dt = Math.min((now - (animate.lastTime || now)) / 1000, 0.033);

    animate.lastTime = now;

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;

    // Pancake flight and coin flip
    const flight = Math.min(elapsed / 1.4, 1);

    const flightEase = 1 - Math.pow(1 - flight, 3);

    const pancakeY =
        height + 150 -
        (height + 150 - centerY) * flightEase;

    // Two complete coin rotations
    const rotation = flight * Math.PI * 4;

    // Face becomes narrow when edge-on
    const pancakeScaleX = Math.max(
        0.06,
        Math.abs(Math.cos(rotation))
    );

    // Small landing bounce
    let bounce = 0;

    if (elapsed > 1.4) {
        const t = elapsed - 1.4;
        bounce = Math.abs(Math.sin(t * 12)) * Math.exp(-t * 5) * 18;
    }

    // Splash grows rapidly after impact
    let splashRadius = 0;

    if (elapsed > 1.25) {
        const t = Math.min((elapsed - 1.25) / 0.55, 1);
        const eased = 1 - Math.pow(1 - t, 4);

        splashRadius = eased * Math.max(width, height) * 1.15;
    }

    // Release syrup droplets on impact
    if (elapsed >= 1.25 && droplets.length === 0) {
        createDroplets();
    }

    if (elapsed >= 1.25 && elapsed < 3.4) {
        updateDroplets(dt);
    }

    // Slide the whole syrup scene down together
    if (elapsed > 3.4) {
        const t = Math.min((elapsed - 3.4) / 2.1, 1);

        // Smooth movement with a little easing
        slideProgress = t * t * (3 - 2 * t);
    }

    const slideY = slideProgress * height * 1.15;

    ctx.save();
    ctx.translate(0, slideY);

    // Syrup first, pancake on top
    drawSplash(splashRadius);

    if (elapsed >= 1.25) {
        drawDroplets();
    }

    // Pancake settles after the flip
    if (elapsed < 1.4) {
        drawPancake(
            centerX,
            pancakeY,
            rotation,
            pancakeScaleX
        );
    } else {
        drawPancake(
            centerX,
            centerY + bounce,
            0,
            1
        );
    }

    ctx.restore();

    // Finish the animation
    if (slideProgress >= 1) {
        canvas.style.display = "none";
        opening.remove();

        document.body.classList.add("revealed");
        return;
    }

    requestAnimationFrame(animate);
}

// START BUTTON
startButton.addEventListener("click", () => {
    if (started) return;

    started = true;

    opening.classList.add("started");
    canvas.style.display = "block";

    startTime = performance.now();
    animate.lastTime = startTime;

    requestAnimationFrame(animate);
});

exploreButton.addEventListener("click", () => {
    document.getElementById("introPanel").scrollIntoView({
        behavior: "smooth"
    });
});
