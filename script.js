
const organelles = {
  nucleus: {
    number: "01",
    title: "The Nucleus",
    icon: "♜",
    analogy: "The Royal Palace",
    fn: "The nucleus stores most of the cell's DNA and controls many of its activities by regulating gene expression.",
    fact: "DNA contains instructions used to build proteins and guide cell activities."
  },

  nucleolus: {
    number: "02",
    title: "The Nucleolus",
    icon: "●",
    analogy: "The Royal Council Chamber",
    fn: "The nucleolus makes ribosomal RNA and assembles ribosome subunits inside the nucleus.",
    fact: "Ribosomes help build proteins."
  },

  mitochondria: {
    number: "03",
    title: "Mitochondria",
    icon: "ϟ",
    analogy: "The Kingdom's Power Station",
    fn: "Mitochondria perform cellular respiration, converting energy from food into ATP that the cell can use.",
    fact: "Plant cells have mitochondria too!"
  },

  golgi: {
    number: "04",
    title: "Golgi Apparatus",
    icon: "▤",
    analogy: "The Royal Post Office",
    fn: "The Golgi apparatus modifies, sorts, and packages proteins and lipids for transport.",
    fact: "It sends materials to different locations inside or outside the cell."
  },

  "rough-er": {
    number: "05",
    title: "Rough Endoplasmic Reticulum",
    icon: "⚒",
    analogy: "The Royal Workshops",
    fn: "The rough ER has ribosomes attached to it and helps make, fold, and transport proteins.",
    fact: "Its surface looks rough because of the attached ribosomes."
  },

  "smooth-er": {
    number: "06",
    title: "Smooth Endoplasmic Reticulum",
    icon: "⚗",
    analogy: "The Royal Alchemy Hall",
    fn: "The smooth ER makes lipids, helps process carbohydrates, and helps detoxify certain substances.",
    fact: "It has no ribosomes attached to its surface."
  },

  ribosomes: {
    number: "07",
    title: "Ribosomes",
    icon: "✣",
    analogy: "The Royal Craftsmen",
    fn: "Ribosomes assemble amino acids into proteins using instructions carried by messenger RNA.",
    fact: "They can float freely or attach to the rough ER."
  },

  vesicles: {
    number: "08",
    title: "Vesicles",
    icon: "◇",
    analogy: "The Royal Messengers",
    fn: "Vesicles are small membrane-bound sacs that transport and store materials throughout the cell.",
    fact: "They help transport materials between organelles."
  },

  lysosomes: {
    number: "09",
    title: "Lysosomes",
    icon: "♧",
    analogy: "The Royal Cleanup Guild",
    fn: "Lysosomes contain digestive enzymes that break down waste and worn-out cell parts.",
    fact: "Plant cells often use lytic vacuoles for many similar digestive jobs."
  },

  chloroplasts: {
    number: "10",
    title: "Chloroplasts",
    icon: "☼",
    analogy: "The Royal Solar Gardens",
    fn: "Chloroplasts capture sunlight and use it for photosynthesis, producing sugars from carbon dioxide and water.",
    fact: "Chlorophyll is the green pigment that absorbs light."
  },

  vacuole: {
    number: "11",
    title: "Central Vacuole",
    icon: "♜",
    analogy: "The Great Royal Reservoir",
    fn: "The large central vacuole stores water and other materials and helps maintain turgor pressure.",
    fact: "Turgor pressure helps keep plant tissues firm."
  }
};

const extra = {
  wall: {
    number: "12",
    title: "Cell Wall",
    icon: "▥",
    analogy: "The Outer Fortress",
    fn: "The cell wall is a sturdy outer layer made mainly of cellulose in plants. It provides support, protection, and shape.",
    fact: "It is outside the cell membrane."
  },

  membrane: {
    number: "13",
    title: "Cell Membrane",
    icon: "⚑",
    analogy: "The Guarded Royal Gate",
    fn: "The cell membrane is selectively permeable and controls which substances enter and leave the cell.",
    fact: "Both plant and animal cells have cell membranes."
  },

  cytoplasm: {
    number: "14",
    title: "Cytoplasm",
    icon: "✧",
    analogy: "The Kingdom's Interior",
    fn: "Cytoplasm includes the cytosol and the structures suspended within it, excluding the nucleus. Many reactions happen in the cytosol.",
    fact: "The cytosol is mostly water."
  }
};

const allEntries = {...organelles, ...extra};

const places = document.querySelectorAll(".place");

function showEntry(key) {
  const data = allEntries[key];

  if (!data) return;

  document.getElementById("entry-number").textContent =
    "NO. " + data.number;

  document.getElementById("entry-icon").textContent =
    data.icon;

  document.getElementById("entry-title").textContent =
    data.title;

  document.getElementById("entry-analogy").textContent =
    data.analogy;

  document.getElementById("entry-function").textContent =
    data.fn;

  document.getElementById("entry-fact").textContent =
    data.fact;

  places.forEach(place => {
    place.classList.toggle(
      "active",
      place.dataset.organelle === key
    );
  });
}

places.forEach(place => {
  place.addEventListener("click", () => {
    showEntry(place.dataset.organelle);
  });
});

// Cycle through archive entries.

const keys = Object.keys(organelles);
let currentIndex = 0;

document.getElementById("next-entry").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % keys.length;
  showEntry(keys[currentIndex]);
});

// Show the nucleus when the website first loads.

showEntry("nucleus");
