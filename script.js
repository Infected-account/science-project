
const canvas = document.getElementById("animationCanvas");
const ctx = canvas.getContext("2d");

const opening = document.getElementById("opening");
const startButton = document.getElementById("startButton");

let W, H;
let running = false;
let startTime = 0;
let lastTime = 0;

let droplets = [];
let splashSize = 0;
let impactStarted = false;

function resize() {
    W = window.innerWidth;
    H = window.innerHeight;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resize);
resize();

// PANCAKE DRAWING
function drawPancake(x, y, flip, bounce = 0) {
    ctx.save();

    ctx.translate(x, y + bounce);

    // Actual coin-flip perspective
    const squash = Math.cos(flip);
    ctx.scale(1, Math.max(0.035, Math.abs(squash)));

    // Front and back of pancake
    const backFacing = squash < 0;

    ctx.fillStyle = backFacing ? "#C77A30" : "#A85D20";
    ctx.beginPath();
    ctx.ellipse(0, 8, 115, 43, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = backFacing ? "#E5A64D" : "#F7C267";
    ctx.beginPath();
    ctx.ellipse(0, 0, 115, 43, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#B96B29";
    ctx.lineWidth = 5;
    ctx.stroke();

    if (!backFacing) {
        // Butter
        ctx.fillStyle = "#FFF0A3";
        ctx.beginPath();
        ctx.roundRect(-22, -19, 45, 25, 7);
        ctx.fill();

        // Syrup puddle
        ctx.fillStyle = "#9C4B19";
        ctx.beginPath();
        ctx.ellipse(58, -7, 27, 12, 0.2, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
}

// CREATE SYRUP DROPLETS
function createDroplets() {
    droplets = [];

    for (let i = 0; i < 75; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 200 + Math.random() * 750;

        droplets.push({
            x: W / 2,
            y: H / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: 4 + Math.random() * 13,
            life: 2 + Math.random(),
        });
    }
}

// UPDATE DROPLETS WITH GRAVITY
function updateDroplets(dt) {
    for (const d of droplets) {
        d.vx *= Math.pow(0.985, dt * 60);
        d.vy += 850 * dt;

        d.x += d.vx * dt;
        d.y += d.vy * dt;

        d.life -= dt;
    }

    droplets = droplets.filter(d => d.life > 0);
}

// DRAW DROPLETS
function drawDroplets() {
    for (const d of droplets) {
        ctx.fillStyle = "#B95E16";

        ctx.beginPath();
        ctx.ellipse(
            d.x,
            d.y,
            d.radius,
            d.radius * 0.8,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}

// DRAW CARTOON SYRUP
function drawSyrup(radius) {
    if (radius <= 0) return;

    ctx.save();
    ctx.translate(W / 2, H / 2);

    ctx.beginPath();

    const points = 120;

    for (let i = 0; i <= points; i++) {
        const a = i / points * Math.PI * 2;

        const variation =
            1 +
            Math.sin(a * 7) * 0.13 +
            Math.sin(a * 13) * 0.07;

        const r = radius * variation;

        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.closePath();

    ctx.fillStyle = "#F6A623";
    ctx.fill();

    ctx.strokeStyle = "#B96A18";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Glossy highlight
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = "#FFF0A3";
    ctx.beginPath();
    ctx.ellipse(-radius * 0.25, -radius * 0.3,
        radius * 0.22, radius * 0.055,
        -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// MAIN ANIMATION
function animate(now) {
    if (!running) return;

    const elapsed = (now - startTime) / 1000;
    const dt = Math.min((now - lastTime) / 1000, 0.033);

    lastTime = now;

    ctx.clearRect(0, 0, W, H);

    // TIMING
    const flipDuration = 1.6;
    const impactTime = 1.6;
    const slideTime = 4.2;
    const finishTime = 6.5;

    // PANCAKE FLIP
    const progress = Math.min(elapsed / flipDuration, 1);

    const flip = progress * Math.PI * 4;

    const arc = Math.sin(progress * Math.PI);

    const pancakeY =
        H + 150 -
        progress * (H + 150 - H / 2) -
        arc * H * 0.32;

    // BOUNCE
    let bounce = 0;

    if (elapsed > impactTime) {
        const t = elapsed - impactTime;
        bounce = Math.sin(t * 13) * Math.exp(-t * 5) * 18;
    }

    // IMPACT
    if (elapsed >= impactTime && !impactStarted) {
        impactStarted = true;
        createDroplets();
    }

    // SYRUP EXPANSION
    if (elapsed >= impactTime) {
        const t = Math.min((elapsed - impactTime) / 0.8, 1);
        const eased = 1 - Math.pow(1 - t, 4);

        splashSize = eased * Math.max(W, H) * 0.65;
    }

    // DROPLET PHYSICS
    if (elapsed >= impactTime && elapsed < slideTime) {
        updateDroplets(dt);
    }

    // EVERYTHING SLIDES DOWN TOGETHER
    let slide = 0;

    if (elapsed > slideTime) {
        const t = Math.min(
            (elapsed - slideTime) / (finishTime - slideTime),
            1
        );

        slide = t * t * (3 - 2 * t) * H * 1.3;
    }

    ctx.save();
    ctx.translate(0, slide);

    // SYRUP
    drawSyrup(splashSize);
    drawDroplets();

    // PANCAKE
    if (elapsed < impactTime) {
        drawPancake(
            W / 2,
            pancakeY,
            flip
        );
    } else {
        drawPancake(
            W / 2,
            H / 2,
            0,
            bounce
        );
    }

    ctx.restore();

    // FINISH
    if (elapsed >= finishTime) {
        running = false;

        canvas.style.display = "none";
        opening.remove();

        document.body.classList.add("revealed");
        return;
    }

    requestAnimationFrame(animate);
}

// START
startButton.addEventListener("click", () => {
    if (running) return;

    running = true;
    impactStarted = false;
    droplets = [];
    splashSize = 0;

    opening.classList.add("started");
    canvas.style.display = "block";

    startTime = performance.now();
    lastTime = startTime;

    requestAnimationFrame(animate);
});



// ==========================
// SLIDE 2 TRANSITION
// ==========================

const exploreButton = document.getElementById("exploreButton");
const cellSlide = document.getElementById("cellSlide");
const introPanel = document.getElementById("introPanel");

exploreButton.addEventListener("click", () => {
    introPanel.style.display = "none";

    cellSlide.style.display = "block";

    requestAnimationFrame(() => {
        cellSlide.classList.add("visible");
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==============================
// INTERACTIVE ORGANELLE EXHIBIT
// ==============================

const cellDiagram = document.getElementById("cellDiagram");
const organelleName = document.getElementById("organelleName");
const organelleDescription = document.getElementById("organelleDescription");

const organelleData = {
    cellWall: {
        name: "Cell Wall",
        description: "A rigid outer layer that supports and protects plant cells. In our kitchen analogy, it is the sturdy building surrounding the kitchen."
    },

    membrane: {
        name: "Cell Membrane",
        description: "Controls what enters and leaves the cell. Think of it as the kitchen's security checkpoint."
    },

    cytoplasm: {
        name: "Cytoplasm",
        description: "The jelly-like material filling the cell, where many important chemical reactions happen. It is the workspace inside the kitchen."
    },

    nucleus: {
        name: "Nucleus",
        description: "Contains most of the cell's DNA and directs many cell activities. It is like the kitchen's management office."
    },

    nucleolus: {
        name: "Nucleolus",
        description: "A region inside the nucleus where ribosome components are made. It is like a station that prepares important kitchen equipment."
    },

    ribosomes: {
        name: "Ribosomes",
        description: "Build proteins by joining amino acids together. They are the kitchen's cooks, assembling the cell's products."
    },

    roughER: {
        name: "Rough Endoplasmic Reticulum",
        description: "A membrane network covered in ribosomes. It helps make and process proteins, then moves them along for delivery."
    },

    smoothER: {
        name: "Smooth Endoplasmic Reticulum",
        description: "Makes lipids and helps with detoxification and calcium storage. Think of it as a specialized preparation station."
    },

    golgi: {
        name: "Golgi Apparatus",
        description: "Modifies, sorts, and packages proteins and lipids for transport. It works like the kitchen's packaging and shipping department."
    },

    mitochondria: {
        name: "Mitochondria",
        description: "Produce much of the usable energy that powers the cell. They're the kitchen's power supply."
    },

    vesicles: {
        name: "Vesicles",
        description: "Small membrane-bound sacs that transport or store materials. They're the delivery containers moving supplies around."
    },

    lysosomes: {
        name: "Lysosomes",
        description: "Contain enzymes that break down waste and worn-out cell parts. They're the kitchen's cleanup and recycling crew."
    },

    chloroplasts: {
        name: "Chloroplasts",
        description: "Capture light energy and use it in photosynthesis to help make sugars. They're the kitchen's solar-powered food production station."
    },

    vacuole: {
        name: "Large Central Vacuole",
        description: "Stores water and other materials. In plant cells, it helps maintain pressure that keeps the cell firm. Think of it as a huge storage tank."
    }
};

cellDiagram.addEventListener("click", (event) => {
    const part = event.target.closest(".organelle");

    if (!part) return;

    const key = part.dataset.key;
    const info = organelleData[key];

    if (!info) return;

    // Remove previous highlight
    cellDiagram.querySelectorAll(".organelle.selected")
        .forEach(element => element.classList.remove("selected"));

    // Highlight clicked structure
    cellDiagram.querySelectorAll(`[data-key="${key}"]`)
        .forEach(element => element.classList.add("selected"));

    // Update information panel
    organelleName.textContent = info.name;
    organelleDescription.textContent = info.description;
});
