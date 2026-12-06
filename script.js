
const organs = {
  nucleus: {
    name: "The Royal Castle",
    description: "The nucleus is the kingdom's command center. It stores DNA, the instructions that direct cellular activities."
  },
  nucleolus: {
    name: "The Royal Advisor",
    description: "The nucleolus produces ribosomal components. It helps prepare the kingdom's protein-making machinery."
  },
  mitochondria: {
    name: "The Crimson Foundry",
    description: "Mitochondria produce most of the usable ATP energy that powers cellular activities."
  },
  golgi: {
    name: "The Grand Postal Hall",
    description: "The Golgi apparatus modifies, sorts, and packages proteins and lipids for delivery."
  },
  roughER: {
    name: "The Royal Workshops",
    description: "The rough endoplasmic reticulum has ribosomes attached and helps make and process proteins."
  },
  smoothER: {
    name: "The Alchemy Hall",
    description: "The smooth endoplasmic reticulum makes lipids and helps with detoxification and calcium storage."
  },
  ribosomes: {
    name: "The Royal Artisans",
    description: "Ribosomes assemble amino acids into proteins using instructions carried by messenger RNA."
  },
  chloroplasts: {
    name: "The Verdant Sun Temple",
    description: "Chloroplasts capture sunlight and use it in photosynthesis to help produce sugars."
  },
  vacuole: {
    name: "The Royal Treasury",
    description: "The large central vacuole stores water and other materials and helps maintain pressure inside the plant cell."
  },
  lysosomes: {
    name: "The Royal Purifiers",
    description: "Lysosomes digest and recycle materials. Plant cells also use lytic vacuoles for many similar functions."
  },
  vesicles: {
    name: "The Royal Couriers",
    description: "Vesicles transport materials between organelles and to the cell membrane."
  }
};

const title = document.getElementById("organ-title");
const description = document.getElementById("organ-description");
const nextButton = document.getElementById("next-entry");

const keys = Object.keys(organs);
let currentIndex = 0;

function showOrgan(key) {
  const organ = organs[key];
  if (!organ) return;

  currentIndex = keys.indexOf(key);
  title.textContent = organ.name;
  description.textContent = organ.description;

  document.querySelectorAll(".place").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.organ === key
    );
  });
}

document.querySelectorAll(".place").forEach(button => {
  button.addEventListener("click", () => {
    showOrgan(button.dataset.organ);
  });
});

nextButton.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % keys.length;
  showOrgan(keys[currentIndex]);
});

document.getElementById("enter-kingdom").addEventListener("click", () => {
  document.getElementById("archives").scrollIntoView({
    behavior: "smooth"
  });
});
