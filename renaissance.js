// Renaissance artwork information

const artworks = {
    mona: {
        title: "Mona Lisa",
        artist: "LEONARDO DA VINCI",
        image: "images/mona-lisa.jpg",
        description: "The Mona Lisa is celebrated for its mysterious expression and Leonardo's use of sfumato, a painting technique that creates soft transitions between colours and shadows. It demonstrates the Renaissance fascination with realism, human emotion and individuality."
    },

    venus: {
        title: "The Birth of Venus",
        artist: "SANDRO BOTTICELLI",
        image: "images/venus.jpg",
        description: "The painting depicts Venus arriving at the shore after her birth from the sea. Inspired by classical mythology, it reflects the Renaissance revival of ancient Greek and Roman culture and ideals of beauty."
    },

    creation: {
        title: "The Creation of Adam",
        artist: "MICHELANGELO",
        image: "images/creation.jpg",
        description: "Painted on the ceiling of the Sistine Chapel, this fresco depicts God giving life to Adam. The nearly touching fingers have become one of the most recognisable images in Western art."
    }
};

// Select the pop-up and gallery buttons

const modal = document.getElementById("ren-modal");
const buttons = document.querySelectorAll(".ren-art-button");

// Display the selected artwork

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        const artwork = artworks[button.dataset.art];

        document.getElementById("ren-modal-title").textContent =
            artwork.title;

        document.getElementById("ren-modal-artist").textContent =
            artwork.artist;

        document.getElementById("ren-modal-description").textContent =
            artwork.description;

        document.getElementById("ren-modal-image").src =
            artwork.image;

        document.getElementById("ren-modal-image").alt =
            artwork.title;

        modal.showModal();
    });
});

// Close the pop-up

document.getElementById("ren-close").addEventListener("click", function() {
    modal.close();
});

// Close when clicking outside the pop-up

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.close();
    }
});