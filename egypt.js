// Renaissance artwork information

const artworks = {
    pyramids: {
        title: "Pyramids of Giza",
        pharaoh: "Pharaoh Khufu",
        image: "/images/pyramids.jpeg",
        description: "Built as a tomb for Pharaoh Khufu, it is the only surviving wonder of the ancient world."
    },

    sphinx: {
        title: "Great Sphinx of Giza",
        pharaoh: "Pharaoh Khafre",
        image: "/images/sphinx.jpeg",
        description: "A massive limestone statue with a lion's body and a human head, symbolising strength and royal power."
    },

    temples: {
        title: "Temples of Abu Simbel",
        pharaoh: "Pharaoh Ramesses II",
        image: "/images/temples.webp",
        description: "Two magnificent temples carved into rock to honour Pharaoh Ramesses II and the Egyptian gods."
    }
};

// Select the pop-up and gallery buttons

const modal = document.getElementById("egy-modal");
const buttons = document.querySelectorAll(".egy-art-button");

// Display the selected artwork

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        const artwork = artworks[button.dataset.art];

        document.getElementById("egy-modal-title").textContent =
            artwork.title;

        document.getElementById("egy-modal-artist").textContent =
            artwork.artist;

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

document.getElementById("egy-close").addEventListener("click", function() {
    modal.close();
});

// Close when clicking outside the pop-up

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.close();
    }
});