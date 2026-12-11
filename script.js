const door = document.getElementById("blastDoor");
const doorButton = document.getElementById("doorButton");
const status = document.getElementById("doorStatus");
const light = document.querySelector(".interior-light");
const facility = document.getElementById("facility");

const introSlide = document.getElementById("introSlide");
const nucleusSlide = document.getElementById("nucleusSlide");
const datacenterSlide = document.getElementById("datacenterSlide");

const nucleusButton = document.getElementById("nucleusButton");
const transferButton = document.getElementById("transferButton");
const introBackButton = document.getElementById("introBackButton");
const nucleusBackButton = document.getElementById("nucleusBackButton");

const binaryTransition = document.getElementById("binaryTransition");
const binaryField = document.getElementById("binaryField");
const transferStatus = document.getElementById("transferStatus");

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

let activated = false;
let transferring = false;
let firstQuizAdvancing = false;

// OPEN THE FACILITY
doorButton.addEventListener("click", async () => {
    if (activated) return;
    activated = true;

    door.classList.add("open");
    light.style.opacity = "1";
    status.textContent = "ACCESS GRANTED";
    doorButton.textContent = "ENTERING FACILITY...";
    doorButton.disabled = true;

    await wait(3100);
    facility.classList.add("zooming");
    await wait(1800);
    introSlide.classList.add("visible");
});

// VHS TAPE INSERTION → CRT STARTUP → FIRST RESEARCH FILE
const vhsTape = document.getElementById("vhsTape");
const tvVhsSlot = document.getElementById("tvVhsSlot");
const tvScreen = document.getElementById("tvScreen");
const vhsStatus = document.getElementById("vhsStatus");
let vhsDragging = false;
let vhsInserted = false;
let dragOffsetX = 0;
let dragOffsetY = 0;
let vhsPlaceholder = null;

function playCrtStartup() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
        const audio = new AudioContextClass();
        audio.resume();
        const now = audio.currentTime;
        const hum = audio.createOscillator();
        const humGain = audio.createGain();
        hum.type = "sawtooth";
        hum.frequency.setValueAtTime(58, now);
        hum.frequency.exponentialRampToValueAtTime(118, now + 0.55);
        humGain.gain.setValueAtTime(0.0001, now);
        humGain.gain.exponentialRampToValueAtTime(0.12, now + 0.12);
        humGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
        hum.connect(humGain);
        humGain.connect(audio.destination);
        hum.start(now);
        hum.stop(now + 1.4);

        const buffer = audio.createBuffer(1, audio.sampleRate * 0.8, audio.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
        const noise = audio.createBufferSource();
        const filter = audio.createBiquadFilter();
        const hissGain = audio.createGain();
        noise.buffer = buffer;
        filter.type = "bandpass";
        filter.frequency.value = 1500;
        filter.Q.value = 0.7;
        hissGain.gain.setValueAtTime(0.0001, now);
        hissGain.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
        hissGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
        noise.connect(filter);
        filter.connect(hissGain);
        hissGain.connect(audio.destination);
        noise.start(now + 0.05);
        noise.stop(now + 0.8);
        setTimeout(() => audio.close(), 1900);
    } catch (error) {
        console.warn("CRT startup audio was unavailable.", error);
    }
}

function beginVhsDrag(event) {
    if (vhsInserted || vhsDragging || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();

    const rect = vhsTape.getBoundingClientRect();
    dragOffsetX = event.clientX - rect.left;
    dragOffsetY = event.clientY - rect.top;

    // Move the dragged tape to the page root so fixed coordinates stay
    // aligned with the television, even though the intro slide is animated.
    vhsPlaceholder = document.createElement("div");
    vhsPlaceholder.style.width = rect.width + "px";
    vhsPlaceholder.style.height = rect.height + "px";
    vhsTape.parentNode.insertBefore(vhsPlaceholder, vhsTape);
    document.body.appendChild(vhsTape);

    vhsDragging = true;
    vhsTape.classList.add("dragging");
    vhsTape.style.left = rect.left + "px";
    vhsTape.style.top = rect.top + "px";
    vhsTape.style.width = rect.width + "px";

    // Track from the document so dragging still works if the pointer leaves
    // the tape or the tape is moved out of its original layout container.
}

function moveVhsDrag(event) {
    if (!vhsDragging) return;
    vhsTape.style.left = (event.clientX - dragOffsetX) + "px";
    vhsTape.style.top = (event.clientY - dragOffsetY) + "px";
}

async function finishVhsDrag() {
    if (!vhsDragging || vhsInserted) return;

    // IMPORTANT: measure while the tape still has position: fixed from
    // its .dragging class. Removing that class first makes its rect jump.
    const tapeRect = vhsTape.getBoundingClientRect();
    const slotRect = tvVhsSlot.getBoundingClientRect();
    const tapeCenterX = tapeRect.left + tapeRect.width / 2;
    const tapeCenterY = tapeRect.top + tapeRect.height / 2;
    const tvShell = document.querySelector(".tv-shell");
    const tvRect = tvShell ? tvShell.getBoundingClientRect() : slotRect;

    const overTelevision = tapeCenterX >= tvRect.left - 35 &&
        tapeCenterX <= tvRect.right + 35 &&
        tapeCenterY >= tvRect.top + tvRect.height * 0.35 &&
        tapeCenterY <= tvRect.bottom + 35;
    const overSlot = tapeCenterX >= slotRect.left - 125 &&
        tapeCenterX <= slotRect.right + 125 &&
        tapeCenterY >= slotRect.top - 95 &&
        tapeCenterY <= slotRect.bottom + 95;
    const insideSlot = overTelevision || overSlot;

    vhsDragging = false;

    if (!insideSlot) {
        vhsTape.classList.remove("dragging");
        vhsTape.style.left = "";
        vhsTape.style.top = "";
        vhsTape.style.width = "";
        if (vhsPlaceholder) {
            vhsPlaceholder.replaceWith(vhsTape);
            vhsPlaceholder = null;
        }
        vhsStatus.textContent = "TAPE NOT ALIGNED. TRY INSERTING IT INTO THE SLOT.";
        return;
    }

    vhsInserted = true;
    const slotCenterX = slotRect.left + slotRect.width / 2;
    const slotCenterY = slotRect.top + slotRect.height / 2;
    vhsTape.style.left = (slotCenterX - tapeRect.width / 2) + "px";
    vhsTape.style.top = (slotCenterY - tapeRect.height / 2) + "px";
    vhsTape.style.position = "fixed";
    vhsTape.classList.remove("dragging");
    if (vhsPlaceholder) {
        vhsPlaceholder.remove();
        vhsPlaceholder = null;
    }
    vhsTape.classList.add("inserted");
    tvVhsSlot.classList.add("loaded");
    vhsStatus.textContent = "TAPE ACCEPTED / INITIALIZING CRT...";
    playCrtStartup();
    await wait(750);
    tvScreen.classList.add("powered");
    vhsStatus.textContent = "PLAYBACK STARTED / RESEARCH DEPARTMENT TRANSMISSION";
    await wait(850);
    introSlide.classList.add("zooming");
    await wait(1450);
    introSlide.classList.remove("visible", "zooming");
    nucleusSlide.classList.add("visible");
}

vhsTape.addEventListener("pointerdown", beginVhsDrag);
document.addEventListener("pointermove", moveVhsDrag);
document.addEventListener("pointerup", finishVhsDrag);
document.addEventListener("pointercancel", finishVhsDrag);
vhsTape.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !vhsInserted) {
        event.preventDefault();
        const slot = tvVhsSlot.getBoundingClientRect();
        const tape = vhsTape.getBoundingClientRect();
        vhsTape.style.position = "fixed";
        vhsTape.style.left = (slot.left + slot.width / 2 - tape.width / 2) + "px";
        vhsTape.style.top = (slot.top + slot.height / 2 - tape.height / 2) + "px";
        vhsTape.style.width = tape.width + "px";
        vhsDragging = true;
        finishVhsDrag();
    }
});

// BUILD THE BINARY BACKDROP
function buildBinaryField() {
    binaryField.textContent = "";
    for (let i = 0; i < 18; i++) {
        const column = document.createElement("div");
        column.className = "binary-column";
        let digits = "";
        for (let j = 0; j < 34; j++) {
            digits += Math.random() > 0.5 ? "1\n" : "0\n";
        }
        column.textContent = digits;
        column.style.setProperty("--fall-speed", (1.4 + Math.random() * 1.8) + "s");
        column.style.setProperty("--fall-delay", (-Math.random() * 2) + "s");
        binaryField.appendChild(column);
    }
}

// NUCLEUS → BINARY TRANSITION → DATA CENTER
transferButton.addEventListener("click", async () => {
    if (transferring) return;
    transferring = true;

    buildBinaryField();
    binaryTransition.classList.add("active");
    transferStatus.textContent = "BIOLOGICAL DATA DETECTED";

    await wait(900);
    transferStatus.textContent = "EXTRACTING INFORMATION...";

    await wait(900);
    transferStatus.textContent = "CONVERTING TO DIGITAL FORMAT...";

    await wait(1100);
    transferStatus.textContent = "TRANSFER COMPLETE";

    await wait(650);
    datacenterSlide.classList.add("visible");
    await wait(450);
    binaryTransition.classList.remove("active");

    transferring = false;
});

// RETURN NAVIGATION
introBackButton.addEventListener("click", () => {
    nucleusSlide.classList.remove("visible");
    introSlide.classList.add("visible");
});

nucleusBackButton.addEventListener("click", () => {
    datacenterSlide.classList.remove("visible");
    nucleusSlide.classList.add("visible");
});


// KNOWLEDGE CHECK
const quizButton = document.getElementById("quizButton");
const quizSlide = document.getElementById("quizSlide");
const quizBackButton = document.getElementById("quizBackButton");
const quizAnswer = document.getElementById("quizAnswer");
const checkAnswerButton = document.getElementById("checkAnswerButton");
const quizFeedback = document.getElementById("quizFeedback");

quizButton.addEventListener("click", () => {
    datacenterSlide.classList.remove("visible");
    quizSlide.classList.add("visible");
    quizAnswer.value = "";
    quizFeedback.textContent = "AWAITING RESPONSE...";
    quizFeedback.className = "";
    firstQuizAdvancing = false;
    checkAnswerButton.disabled = false;
    quizAnswer.disabled = false;
});

function checkQuizAnswer() {
    const answer = quizAnswer.value.trim().toLowerCase();
    const acceptedAnswers = ["dna", "deoxyribonucleic acid"];

    if (!answer) {
        quizFeedback.textContent = "PLEASE ENTER AN ANSWER.";
        quizFeedback.className = "incorrect";
        return;
    }

    if (acceptedAnswers.includes(answer)) {
        quizFeedback.textContent = "✓ CORRECT. ACCESS GRANTED.";
        quizFeedback.className = "correct";
        if (!firstQuizAdvancing) {
            firstQuizAdvancing = true;
            checkAnswerButton.disabled = true;
            quizAnswer.disabled = true;
            setTimeout(async () => {
                quizFeedback.textContent = "RESEARCH FILE 004 UNLOCKED...";
                await wait(1100);
                quizSlide.classList.remove("visible");
                nucleolusSlide.classList.add("visible");
                quizAnswer.disabled = false;
                checkAnswerButton.disabled = false;
                firstQuizAdvancing = false;
            }, 900);
        }
    } else {
        quizFeedback.textContent = "✕ INCORRECT. TRY AGAIN.";
        quizFeedback.className = "incorrect";
    }
}

checkAnswerButton.addEventListener("click", checkQuizAnswer);
quizAnswer.addEventListener("keydown", event => {
    if (event.key === "Enter") checkQuizAnswer();
});

quizBackButton.addEventListener("click", () => {
    quizSlide.classList.remove("visible");
    datacenterSlide.classList.add("visible");
});


// CONTINUE FROM THE FIRST KNOWLEDGE CHECK
const nucleolusSlide = document.getElementById("nucleolusSlide");
const nucleolusCompareSlide = document.getElementById("nucleolusCompareSlide");
const nucleolusQuizSlide = document.getElementById("nucleolusQuizSlide");
const nucleolusCompareButton = document.getElementById("nucleolusCompareButton");
const nucleolusQuizBackButton = document.getElementById("nucleolusQuizBackButton");
const nucleolusCompareBackButton = document.getElementById("nucleolusCompareBackButton");
const nucleolusQuestionButton = document.getElementById("nucleolusQuestionButton");
const nucleolusQuizReturnButton = document.getElementById("nucleolusQuizReturnButton");

const assemblyLineSlide = document.getElementById("assemblyLineSlide");
const startShippingButton = document.getElementById("startShippingButton");
const assemblyLineBackButton = document.getElementById("assemblyLineBackButton");
const shippingTransition = document.getElementById("shippingTransition");
const shippingStatus = document.getElementById("shippingStatus");
let shippingInProgress = false;

nucleolusQuizBackButton.addEventListener("click", () => {
    nucleolusSlide.classList.remove("visible");
    quizSlide.classList.add("visible");
});

const physicalFileOverlay = document.getElementById("physicalFileOverlay");
const fileOpeningStatus = document.getElementById("fileOpeningStatus");
const fileContinueButton = document.getElementById("fileContinueButton");
let fileIsOpening = false;

nucleolusCompareButton.addEventListener("click", async () => {
    if (fileIsOpening) return;
    fileIsOpening = true;
    fileContinueButton.hidden = true;
    physicalFileOverlay.classList.remove("opening", "revealed");
    physicalFileOverlay.classList.add("active");
    fileOpeningStatus.textContent = "RETRIEVING PHYSICAL ARCHIVE...";
    await wait(650);
    fileOpeningStatus.textContent = "UNSEALING CLASSIFIED FOLDER...";
    physicalFileOverlay.classList.add("opening");
    await wait(1550);
    fileOpeningStatus.textContent = "DOCUMENT FOUND / ACCESS CODE RECOVERED";
    physicalFileOverlay.classList.add("revealed");
    await wait(1500);
    fileContinueButton.hidden = false;
    fileIsOpening = false;
});

fileContinueButton.addEventListener("click", async () => {
    physicalFileOverlay.classList.remove("active", "opening", "revealed");
    nucleolusSlide.classList.remove("visible");
    assemblyLineSlide.classList.add("visible");
    fileOpeningStatus.textContent = "RETRIEVING PHYSICAL ARCHIVE...";
});

assemblyLineBackButton.addEventListener("click", () => {
    assemblyLineSlide.classList.remove("visible");
    nucleolusSlide.classList.add("visible");
});

startShippingButton.addEventListener("click", async () => {
    if (shippingInProgress) return;
    shippingInProgress = true;
    assemblyLineSlide.classList.remove("visible");
    shippingTransition.classList.remove("active");
    void shippingTransition.offsetWidth;
    shippingStatus.textContent = "PACKAGING COMPLETED COMPONENTS...";
    shippingTransition.classList.add("active");
    await wait(1300);
    shippingStatus.textContent = "LOADING SECURE TRANSPORT...";
    await wait(1800);
    shippingStatus.textContent = "SHIPMENT IN TRANSIT...";
    await wait(1900);
    shippingStatus.textContent = "DELIVERY CONFIRMED / PRODUCTION FLOOR READY";
    await wait(850);
    shippingTransition.classList.remove("active");
    nucleolusCompareSlide.classList.add("visible");
    shippingInProgress = false;
});

nucleolusCompareBackButton.addEventListener("click", () => {
    nucleolusCompareSlide.classList.remove("visible");
    assemblyLineSlide.classList.add("visible");
});

nucleolusQuestionButton.addEventListener("click", () => {
    nucleolusCompareSlide.classList.remove("visible");
    nucleolusQuizSlide.classList.add("visible");
    document.getElementById("nucleolusQuizAnswer").value = "";
    document.getElementById("nucleolusQuizFeedback").textContent = "AWAITING RESPONSE...";
    document.getElementById("nucleolusQuizFeedback").className = "";
});

function checkNucleolusAnswer() {
    const field = document.getElementById("nucleolusQuizAnswer");
    const feedback = document.getElementById("nucleolusQuizFeedback");
    const answer = field.value.trim().toLowerCase();
    const accepted = [
        "ribosomal rna",
        "rrna",
        "ribosome subunits",
        "ribosomal subunits",
        "rRNA and ribosome subunits"
    ].map(value => value.toLowerCase());

    if (!answer) {
        feedback.textContent = "PLEASE ENTER AN ANSWER.";
        feedback.className = "incorrect";
    } else if (accepted.includes(answer)) {
        feedback.textContent = "✓ CORRECT. KNOWLEDGE VERIFIED.";
        feedback.className = "correct";
    } else {
        feedback.textContent = "✕ NOT QUITE. REVIEW THE RESEARCH FILE.";
        feedback.className = "incorrect";
    }
}

document.getElementById("checkNucleolusAnswerButton").addEventListener("click", checkNucleolusAnswer);
document.getElementById("nucleolusQuizAnswer").addEventListener("keydown", event => {
    if (event.key === "Enter") checkNucleolusAnswer();
});

nucleolusQuizReturnButton.addEventListener("click", () => {
    nucleolusQuizSlide.classList.remove("visible");
    nucleolusCompareSlide.classList.add("visible");
});
