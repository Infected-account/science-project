
const start = document.getElementById("start");
const intro = document.getElementById("intro");
const world = document.getElementById("world");

const exterior = document.querySelector(".exterior");

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

let started = false;

start.addEventListener("click", async () => {
    if (started) return;
    started = true;

    // Fade away the start screen
    intro.classList.add("hidden");

    await wait(1000);

    // Camera pans down to the castle
    world.classList.add("gates");

    await wait(3500);

    // Castle doors open
    exterior.classList.add("doors-open");

    await wait(2200);

    // Camera enters the castle
    world.classList.add("inside");

});
