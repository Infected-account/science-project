
const opening = document.getElementById("opening");
const startButton = document.getElementById("startButton");
const exploreButton = document.getElementById("exploreButton");

let animationStarted = false;

startButton.addEventListener("click", () => {

    if (animationStarted) return;

    animationStarted = true;

    // Start pancake and syrup animations
    opening.classList.add("started");

    // Begin sliding the entire animation away
    setTimeout(() => {
        opening.classList.add("sliding");
    }, 3400);

    // Reveal the introduction
    setTimeout(() => {
        opening.remove();
        document.body.classList.add("revealed");
    }, 5500);

});

exploreButton.addEventListener("click", () => {
    document.getElementById("introPanel").scrollIntoView({
        behavior: "smooth"
    });
});

