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


// Renaissance Fashion Exhibition

const fashionCollection = {

    noble: {
        image: "images/fashion-noble.jpg",
        alt: "Portrait of Eleonora di Toledo",
        credit: "Agnolo Bronzino, c. 1545",
        period: "FLORENCE / 16TH CENTURY",
        title: "The Italian Noblewoman",
        description: "Elaborate gowns, luxurious fabrics and precious jewellery reflected the wealth and influence of Renaissance noble families.",
        fabric: "Silk Brocade",
        fabricText: "Intricate woven patterns demonstrated wealth and exceptional craftsmanship.",
        accessory: "Pearls & Gold",
        accessoryText: "Pearls represented purity, refinement and aristocratic status.",
        shape: "Structured Elegance",
        shapeText: "Fitted bodices and voluminous skirts created a carefully controlled silhouette."
    },

    merchant: {
        image: "images/fashion-merchant.jpg",
        alt: "Portrait of Georg Gisze",
        credit: "Hans Holbein the Younger, 1532",
        period: "LONDON / 16TH CENTURY",
        title: "The Wealthy Merchant",
        description: "The rise of international trade allowed successful merchants to express their prosperity through refined clothing and valuable possessions.",
        fabric: "Fine Silk & Wool",
        fabricText: "High-quality textiles reflected access to international markets and considerable purchasing power.",
        accessory: "Rings & Personal Objects",
        accessoryText: "Jewellery and carefully selected possessions communicated professional success and social standing.",
        shape: "Refined Practicality",
        shapeText: "Layered garments and broad sleeves combined fashionable appearance with everyday practicality."
    },

    queen: {
        image: "images/fashion-queen.jpg",
        alt: "The Ditchley portrait of Elizabeth I",
        credit: "Marcus Gheeraerts the Younger, c. 1592",
        period: "ENGLAND / ELIZABETHAN COURT",
        title: "The Renaissance Queen",
        description: "Elizabeth I transformed fashion into a political instrument, using extravagant clothing to communicate authority, magnificence and royal identity.",
        fabric: "Embroidered Silk",
        fabricText: "Luxurious textiles decorated with elaborate embroidery displayed the extraordinary resources of the royal court.",
        accessory: "Pearls & Precious Stones",
        accessoryText: "Pearls reinforced Elizabeth's carefully cultivated image of purity, while gemstones communicated royal wealth.",
        shape: "The Royal Silhouette",
        shapeText: "Wide skirts, structured bodices and elaborate collars created a commanding and unmistakable presence."
    },

    emperor: {
        image: "images/fashion-emperor.jpg",
        alt: "Portrait of Charles V with a dog",
        credit: "Titian, 1533",
        period: "HABSBURG COURT / 16TH CENTURY",
        title: "The Holy Roman Emperor",
        description: "Imperial fashion balanced elegance with authority. Carefully tailored garments distinguished powerful rulers from ordinary society.",
        fabric: "Rich Court Textiles",
        fabricText: "Expensive fabrics and decorative details demonstrated access to skilled craftsmen and luxury materials.",
        accessory: "Sword & Courtly Details",
        accessoryText: "The sword and refined accessories reinforced the emperor's aristocratic identity and authority.",
        shape: "Masculine Authority",
        shapeText: "Structured doublets, fitted hose and broad shoulders created a confident and commanding appearance."
    }

};

// Select fashion exhibition elements

const fashionTabs = document.querySelectorAll(".ren-fashion-tab");
const fashionImage = document.getElementById("ren-fashion-image");

let fashionTimer;

// Change the selected fashion identity

fashionTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        const fashion = fashionCollection[tab.dataset.fashion];

        // Update the active button

        fashionTabs.forEach(button => {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

        tab.classList.add("active");
        tab.setAttribute("aria-pressed", "true");

        // Fade out the current portrait

        clearTimeout(fashionTimer);
        fashionImage.classList.add("ren-fading");

        fashionTimer = setTimeout(() => {

            fashionImage.src = fashion.image;
            fashionImage.alt = fashion.alt;

            document.getElementById("ren-fashion-credit").textContent = fashion.credit;

            document.getElementById("ren-fashion-period").textContent = fashion.period;

            document.getElementById("ren-fashion-title").textContent = fashion.title;

            document.getElementById("ren-fashion-description").textContent = fashion.description;

            document.getElementById("ren-fashion-fabric").textContent = fashion.fabric;

            document.getElementById("ren-fashion-fabric-text").textContent = fashion.fabricText;

            document.getElementById("ren-fashion-accessory").textContent = fashion.accessory;

            document.getElementById("ren-fashion-accessory-text").textContent = fashion.accessoryText;

            document.getElementById("ren-fashion-shape").textContent = fashion.shape;

            document.getElementById("ren-fashion-shape-text").textContent = fashion.shapeText;

            fashionImage.classList.remove("ren-fading");

        }, 300);

    });

});

// Interactive Renaissance textile collection

const textilePanels = document.querySelectorAll(".ren-textile");

textilePanels.forEach(panel => {

    panel.addEventListener("click", () => {

        const wasActive = panel.classList.contains("active");

        // Close all textile panels

        textilePanels.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-expanded", "false");
        });

        // Expand the selected textile

        if (!wasActive) {
            panel.classList.add("active");
            panel.setAttribute("aria-expanded", "true");
        }

    });

});

// Close textile panels when Escape is pressed

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        textilePanels.forEach(panel => {
            panel.classList.remove("active");
            panel.setAttribute("aria-expanded", "false");
        });

    }

});

// Renaissance Beauty Exhibition

const beautyCards = document.querySelectorAll(".ren-beauty-card");

beautyCards.forEach(card => {

    const front = card.querySelector(".ren-beauty-front");
    const back = card.querySelector(".ren-beauty-back");

    // Hide the reverse side from screen readers initially
    back.setAttribute("aria-hidden", "true");

    card.addEventListener("click", () => {

        const isFlipped = card.classList.toggle("flipped");

        card.setAttribute("aria-pressed", String(isFlipped));

        front.setAttribute("aria-hidden", String(isFlipped));
        back.setAttribute("aria-hidden", String(!isFlipped));

    });

});

// Return all cards to their original position with Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        beautyCards.forEach(card => {

            card.classList.remove("flipped");
            card.setAttribute("aria-pressed", "false");

            card.querySelector(".ren-beauty-front")
                .setAttribute("aria-hidden", "false");

            card.querySelector(".ren-beauty-back")
                .setAttribute("aria-hidden", "true");

        });

    }

});