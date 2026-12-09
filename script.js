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

// INTRODUCTION → NUCLEUS
nucleusButton.addEventListener("click", () => {
    introSlide.classList.remove("visible");
    nucleusSlide.classList.add("visible");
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
