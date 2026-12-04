
const startButton = document.getElementById("startButton");

const pancake = document.getElementById("pancake");
const pan = document.getElementById("pan");
const introPanel = document.getElementById("introPanel");

let started = false;

startButton.addEventListener("click", () => {

    if (started) return;

    started = true;

    // Scroll down to the kitchen
    document.getElementById("kitchen").scrollIntoView({
        behavior: "smooth"
    });

    // Wait for the camera movement
    setTimeout(() => {

        // Flip the pancake and tilt the pan
        pancake.classList.add("flip");
        pan.classList.add("flip");

        // Reveal the introduction
        setTimeout(() => {
            introPanel.classList.add("reveal");
        }, 1600);

    }, 800);

});
