
const startButton = document.getElementById("startButton");

const pancake = document.getElementById("pancake");
const pan = document.querySelector(".pan");
const introPanel = document.getElementById("introPanel");

let started = false;

startButton.addEventListener("click", () => {

    if (started) return;

    started = true;

    // Camera moves down to the kitchen
    document.getElementById("kitchen").scrollIntoView({
        behavior: "smooth"
    });

    // Wait for the camera movement
    setTimeout(() => {

        // Flip the pancake!
        pancake.classList.add("flip");
        pan.classList.add("flip");

        // Reveal the introduction after the flip
        setTimeout(() => {
            introPanel.classList.add("reveal");
        }, 1600);

    }, 800);

});
