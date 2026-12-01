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


const modal = document.getElementById("ren-modal");
const buttons = document.querySelectorAll(".ren-art-button");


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


document.getElementById("ren-close").addEventListener("click", function() {
    modal.close();
});


modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.close();
    }
});


const paintingDetails = {
    jesus: {
        number: "01 / CENTRAL COMPOSITION",
        title: "The central figure",
        description: "Jesus is positioned at the centre of the painting, forming a triangular shape. His calm expression contrasts with the dramatic reactions of the apostles around him."
    },

    judas: {
        number: "02 / SYMBOLISM",
        title: "The betrayal",
        description: "Judas is depicted holding a small bag, traditionally interpreted as containing the silver received for betraying Jesus. His position and expression distinguish him from the other apostles."
    },

    apostles: {
        number: "03 / HUMAN EMOTION",
        title: "The apostles",
        description: "Leonardo arranged the twelve apostles into four groups of three. Their individual gestures and expressions communicate shock, confusion and disbelief."
    },

    perspective: {
        number: "04 / ARTISTIC TECHNIQUE",
        title: "Linear perspective",
        description: "The architectural lines converge near the head of Jesus, drawing the viewer's attention towards the central figure and creating an illusion of depth."
    },

    technique: {
        number: "05 / EXPERIMENTATION",
        title: "A fragile masterpiece",
        description: "Leonardo experimented with painting on a dry wall rather than using traditional fresco techniques. Although this allowed greater artistic detail, the painting began deteriorating relatively soon after its completion."
    }
};


const hotspots = document.querySelectorAll(".ren-hotspot");


hotspots.forEach(function(hotspot) {
    hotspot.addEventListener("click", function() {

        const detail = paintingDetails[hotspot.dataset.point];

        document.getElementById("ren-point-number").textContent =
            detail.number;

        document.getElementById("ren-point-title").textContent =
            detail.title;

        document.getElementById("ren-point-description").textContent =
            detail.description;


        hotspots.forEach(function(point) {
            point.classList.remove("active");
            point.setAttribute("aria-pressed", "false");
        });


        hotspot.classList.add("active");
        hotspot.setAttribute("aria-pressed", "true");
    });
});

// Science and inventions information

const inventions = {
    screw: {
        date: "C. 1480s / ENGINEERING",
        title: "The Aerial Screw",
        creator: "Leonardo da Vinci",
        image: "images/aerial-screw.jpeg",
        description: "Centuries before modern helicopters, Leonardo imagined a machine that could rise into the air using a rotating spiral structure.",
        impact: "Although it was never successfully flown, the design demonstrates Leonardo's fascination with flight and mechanical engineering."
    },

    press: {
        date: "C. 1450 / COMMUNICATION",
        title: "The Printing Press",
        creator: "Johannes Gutenberg",
        image: "images/printing-press.png",
        description: "Gutenberg developed a printing system using movable metal type, allowing books to be produced more quickly and affordably across Europe.",
        impact: "The printing press transformed education, increased access to knowledge and helped Renaissance ideas spread throughout Europe."
    },

    anatomy: {
        date: "C. 1490 / ANATOMY",
        title: "The Vitruvian Man",
        creator: "Leonardo da Vinci",
        image: "images/vitruvian-man.jpg",
        description: "Leonardo explored the relationship between human anatomy, geometry and proportion through this famous drawing inspired by the Roman architect Vitruvius.",
        impact: "The drawing represents the Renaissance connection between art, mathematics and scientific observation."
    }
};

// Select invention navigation buttons

const inventionTabs = document.querySelectorAll(".ren-invention-tab");

// Update the exhibition when a tab is selected

inventionTabs.forEach(function(tab) {
    tab.addEventListener("click", function() {

        const invention = inventions[tab.dataset.invention];

        document.getElementById("ren-invention-date").textContent =
            invention.date;

        document.getElementById("ren-invention-title").textContent =
            invention.title;

        document.getElementById("ren-invention-creator").textContent =
            invention.creator;

        document.getElementById("ren-invention-img").src =
            invention.image;

        document.getElementById("ren-invention-img").alt =
            invention.title;

        document.getElementById("ren-invention-description").textContent =
            invention.description;

        document.getElementById("ren-invention-impact").textContent =
            invention.impact;

        // Remove previous active tab

        inventionTabs.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        // Highlight selected tab

        tab.classList.add("active");
        tab.setAttribute("aria-pressed", "true");
    });
});