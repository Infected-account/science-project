const door = document.getElementById("blastDoor");
const button = document.getElementById("doorButton");
const status = document.getElementById("doorStatus");
const light = document.querySelector(".interior-light");

button.addEventListener("click", () => {

    door.classList.add("open");

    light.style.opacity = "1";

    status.textContent = "DOOR OPEN";

    button.textContent = "DOOR OPENED";

    button.disabled = true;

});
