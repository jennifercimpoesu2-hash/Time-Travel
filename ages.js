document.addEventListener("DOMContentLoaded", function () {

    // Medieval monument information

    const monuments = {
        montSaintMichel: {
            title: "Mont Saint-Michel",
            date: "FROM 1023 AD",
            image: "images/ages11.png",
            description: "Located on a tidal island in Normandy, France, Mont Saint-Michel became an important religious and pilgrimage destination during the Middle Ages. Its remarkable abbey combines medieval religious architecture with defensive structures, reflecting the importance of Christianity in medieval European society."
        },

        notreDame: {
            title: "Notre-Dame Cathedral",
            date: "FROM 1163 AD",
            image: "images/ages22.png",
            description: "Notre-Dame Cathedral in Paris is one of the most celebrated examples of medieval Gothic architecture. Its pointed arches, flying buttresses, magnificent rose windows and detailed sculptures demonstrate the architectural knowledge and craftsmanship of medieval Europe."
        },

        towerOfLondon: {
            title: "The Tower of London",
            date: "FROM C. 1078 AD",
            image: "images/ages33.png",
            description: "Established by William the Conqueror following the Norman conquest of England, the Tower of London served as a royal residence, fortress and prison. Throughout the Middle Ages, it became a powerful symbol of royal authority and played an important role in English history."
        }
    };

    // Select the popup and monument buttons

    const modal = document.getElementById("med-monument-dialog");
    const buttons = document.querySelectorAll(".med-monument-button");

    // Display the selected monument

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {

            const monument = monuments[button.dataset.medMonument];

            document.getElementById("med-dialog-title").textContent =
                monument.title;

            document.getElementById("med-dialog-date").textContent =
                monument.date;

            document.getElementById("med-dialog-description").textContent =
                monument.description;

            document.getElementById("med-dialog-image").src =
                monument.image;

            document.getElementById("med-dialog-image").alt =
                monument.title;

            modal.showModal();
        });
    });

    // Close the popup

    document.getElementById("med-close-dialog").addEventListener("click", function () {
        modal.close();
    });

    // Close when clicking outside the popup

    modal.addEventListener("click", function (event) {
        const rect = modal.getBoundingClientRect();

        if (event.target === modal &&
            (event.clientX < rect.left ||
             event.clientX > rect.right ||
             event.clientY < rect.top ||
             event.clientY > rect.bottom)) {
            modal.close();
        }
    });

    // Smooth scrolling

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.querySelector(".med-hero-button").addEventListener("click", function (event) {
        event.preventDefault();

        document.getElementById("med-introduction").scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    // Scroll animations

    if (!reducedMotion && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("med-reveal");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        document.querySelectorAll(
            ".med-introduction, .med-monument-card, .med-daily-life"
        ).forEach(function (section) {
            observer.observe(section);
        });
    }

});
