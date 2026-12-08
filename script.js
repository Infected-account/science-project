
const door = document.getElementById("blastDoor");
const button = document.getElementById("doorButton");
const status = document.getElementById("doorStatus");
const light = document.querySelector(".interior-light");

let isOpen = false;

button.addEventListener("click", () => {
    isOpen = !isOpen;

    door.classList.toggle("open", isOpen);
    light.style.opacity = isOpen ? "1" : "0";

    status.textContent = isOpen
        ? "DOOR OPEN"
        : "DOOR SEALED";

    button.textContent = isOpen
        ? "CLOSE FACILITY DOOR"
        : "OPEN FACILITY DOOR";
});
