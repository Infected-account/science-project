
const door = document.getElementById("blastDoor");
const button = document.getElementById("doorButton");
const status = document.getElementById("doorStatus");
const light = document.querySelector(".interior-light");

const facility = document.getElementById("facility");
const introSlide = document.getElementById("introSlide");

const datacenterButton = document.getElementById("datacenterButton");
const backButton = document.getElementById("backButton");
const datacenterSlide = document.getElementById("datacenterSlide");

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

let activated = false;

// OPEN THE FACILITY
button.addEventListener("click", async () => {
    if (activated) return;
    activated = true;

    door.classList.add("open");
    light.style.opacity = "1";

    status.textContent = "ACCESS GRANTED";
    button.textContent = "ENTERING FACILITY...";
    button.disabled = true;

    await wait(3100);

    facility.classList.add("zooming");

    await wait(1800);

    introSlide.classList.add("visible");
});

// INTRO → DATA CENTER
datacenterButton.addEventListener("click", () => {
    introSlide.classList.remove("visible");
    datacenterSlide.classList.add("visible");
});

// DATA CENTER → INTRO
backButton.addEventListener("click", () => {
    datacenterSlide.classList.remove("visible");
    introSlide.classList.add("visible");
});
