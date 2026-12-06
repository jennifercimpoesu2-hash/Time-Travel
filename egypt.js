// Egyptian monument information
const artworks = {
    pyramids: {
        title: "Pyramids of Giza",
        pharaoh: "Pharaoh Khufu",
        image: "images/pyramids.jpeg",
        description: "Built as a tomb for Pharaoh Khufu, it is the only surviving wonder of the ancient world."
    },
    sphinx: {
        title: "Great Sphinx of Giza",
        pharaoh: "Pharaoh Khafre",
        image: "images/sphinx.jpeg",
        description: "A massive limestone statue with a lion's body and a human head, symbolising strength and royal power."
    },
    temples: {
        title: "Temples of Abu Simbel",
        pharaoh: "Pharaoh Ramesses II",
        image: "images/temples.webp",
        description: "Two magnificent temples carved into rock to honour Pharaoh Ramesses II and the Egyptian gods."
    }
};
// Select the pop-up and gallery buttons
const modal = document.getElementById("egy-modal");
const buttons = document.querySelectorAll(".egy-art-button");
// Display the selected artwork
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const artwork = artworks[button.dataset.art];
        document.getElementById("egy-modal-title").textContent =
            artwork.title;
        document.getElementById("egy-modal-artist").textContent =
            artwork.pharaoh;
        document.getElementById("egy-modal-description").textContent =
            artwork.description;
        document.getElementById("egy-modal-image").src =
            artwork.image;
        document.getElementById("egy-modal-image").alt =
            artwork.title;
        modal.showModal();
    });
});
// Close the pop-up
document.getElementById("egy-close").addEventListener("click", function () {
    modal.close();
});
// Close when clicking outside the pop-up
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.close();
    }
});
// Interactive mummification process
const mummyStages = [
    { title: "Purification", description: "The body was washed and purified before the preservation process began.", image: "images/purification.jpeg" },
    { title: "Organ removal", description: "Internal organs were removed and selected organs were preserved in canopic jars. The heart was usually left inside the body.", image: "images/canopic-jars.jpeg" },
    { title: "Dehydration", description: "The body was covered with natron, a natural salt, for approximately 40 days to remove moisture and prevent decay.", image: "images/natron.jpeg" },
    { title: "Wrapping", description: "The body was wrapped in layers of linen, with protective amulets placed between them.", image: "images/wrapping.jpeg" },
    { title: "Burial", description: "The mummy was placed inside a coffin and prepared for burial and its journey into the afterlife.", image: "images/burial.jpeg" }
];
const mummyButtons = document.querySelectorAll(".egy-mummy-step");
const mummyPrevious = document.getElementById("egy-mummy-prev");
const mummyNext = document.getElementById("egy-mummy-next");
let mummyStep = 0;
function showMummyStep(index) {
    mummyStep = index;
    document.getElementById("egy-mummy-count").textContent = "STEP " + (index + 1) + " / 05";
    document.getElementById("egy-mummy-title").textContent = mummyStages[index].title;
    document.getElementById("egy-mummy-description").textContent = mummyStages[index].description;
    document.getElementById("egy-mummy-image").src = mummyStages[index].image;
    document.getElementById("egy-mummy-image").alt = mummyStages[index].title;
    mummyButtons.forEach(function (button, i) {
        button.classList.toggle("active", i === index);
        button.setAttribute("aria-pressed", i === index);
    });
    mummyPrevious.disabled = index === 0;
    mummyNext.disabled = index === mummyStages.length - 1;
}
mummyButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
        showMummyStep(index);
    });
});
mummyPrevious.addEventListener("click", function () {
    if (mummyStep > 0)
        showMummyStep(mummyStep - 1);
});
mummyNext.addEventListener("click", function () {
    if (mummyStep < mummyStages.length - 1)
        showMummyStep(mummyStep + 1);
});
// Reveal or hide each mystery answer
const mythButtons = document.querySelectorAll(".egy-myth-button");
mythButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const answer = document.getElementById(button.getAttribute("aria-controls"));
        answer.hidden = !answer.hidden;
        button.setAttribute("aria-expanded", !answer.hidden);
        if (answer.hidden) {
            button.textContent = "Reveal the truth →";
        }
        else {
            button.textContent = "Hide the truth";
        }
    });
});
