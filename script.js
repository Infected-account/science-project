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
        continueNucleolusButton.hidden = false;
    } else {
        quizFeedback.textContent = "✕ INCORRECT. TRY AGAIN.";
        quizFeedback.className = "incorrect";
        continueNucleolusButton.hidden = true;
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
const continueNucleolusButton = document.getElementById("continueNucleolusButton");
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

continueNucleolusButton.addEventListener("click", () => {
    quizSlide.classList.remove("visible");
    nucleolusSlide.classList.add("visible");
});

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


// ORGANELLE RESEARCH TOUR / FILES 007–010
const slideFlow = [
    ["nucleolusQuizSlide", "boundarySlide"],
    ["boundarySlide", "proteinSlide"],
    ["proteinSlide", "shippingOrganelleSlide"],
    ["shippingOrganelleSlide", "energySlide"]
];
function moveResearch(from, to) {
    document.getElementById(from).classList.remove("visible");
    document.getElementById(to).classList.add("visible");
}
document.getElementById("boundaryNextButton").addEventListener("click", () => moveResearch("nucleolusQuizSlide", "boundarySlide"));
document.getElementById("boundaryNextButton2").addEventListener("click", () => moveResearch("boundarySlide", "proteinSlide"));
document.getElementById("proteinNextButton").addEventListener("click", () => moveResearch("proteinSlide", "shippingOrganelleSlide"));
document.getElementById("energyNextButton").addEventListener("click", () => moveResearch("shippingOrganelleSlide", "energySlide"));
document.getElementById("boundaryBackButton").addEventListener("click", () => moveResearch("boundarySlide", "nucleolusQuizSlide"));
document.getElementById("proteinBackButton").addEventListener("click", () => moveResearch("proteinSlide", "boundarySlide"));
document.getElementById("shippingOrganelleBackButton").addEventListener("click", () => moveResearch("shippingOrganelleSlide", "proteinSlide"));
document.getElementById("energyBackButton").addEventListener("click", () => moveResearch("energySlide", "shippingOrganelleSlide"));
document.getElementById("finishResearchButton").addEventListener("click", () => {
    moveResearch("energySlide", "introSlide");
});
