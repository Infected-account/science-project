
const door = document.getElementById("blastDoor");
const button = document.getElementById("doorButton");
const status = document.getElementById("doorStatus");
const light = document.querySelector(".interior-light");

const facility = document.getElementById("facility");
const introSlide = document.getElementById("introSlide");

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

let activated = false;

button.addEventListener("click", async () => {

    if (activated) return;
    activated = true;

    // STEP 1: OPEN THE DOOR
    door.classList.add("open");

    light.style.opacity = "1";

    status.textContent = "ACCESS GRANTED";
    button.textContent = "ENTERING FACILITY...";
    button.disabled = true;

    // STEP 2: WAIT FOR THE DOOR
    await wait(3100);

    // STEP 3: CAMERA ZOOMS THROUGH THE ENTRANCE
    facility.classList.add("zooming");

    await wait(1800);

    // STEP 4: INTRODUCTORY SLIDE APPEARS
    introSlide.classList.add("visible");

});
