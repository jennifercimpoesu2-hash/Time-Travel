document.addEventListener("DOMContentLoaded", function () {

    // Historical destinations

    const destinations = [
        {
            name: "Ancient Egypt",
            year: "2500 BC",
            image: "images/homepage2.jpeg",
            page: "egypt.html",
            description: "Discover the land of pharaohs, monumental pyramids and ancient beliefs."
        },

        {
            name: "Ancient Rome",
            year: "117 AD",
            image: "images/homepage3.jpeg",
            page: "rome.html",
            description: "Enter the Roman Empire at the height of its territorial expansion."
        },

        {
            name: "The Middle Ages",
            year: "1250 AD",
            image: "images/homepage4.jpeg",
            page: "ages.html",
            description: "Journey into a world of castles, knights, medieval kingdoms and growing cities."
        },

        {
            name: "The Renaissance",
            year: "1500 AD",
            image: "images/homepage5.jpeg",
            page: "renaissance.html",
            description: "Experience an extraordinary age of artistic achievement, scientific discovery and intellectual curiosity."
        }
    ];

    // Time Machine elements

    const slider = document.getElementById("idx-era-slider");
    const year = document.getElementById("idx-era-year");
    const image = document.getElementById("idx-era-image");
    const name = document.getElementById("idx-era-name");
    const description = document.getElementById("idx-era-description");
    const link = document.getElementById("idx-era-link");
    const ring = document.querySelector(".idx-dial-ring");
    const card = document.querySelector(".idx-destination");

    // Restart animation

    function animate(element) {
        element.classList.remove("idx-changing");
        void element.offsetWidth;
        element.classList.add("idx-changing");
    }

    // Update the selected destination

    function updateDestination() {
        const index = Number(slider.value);
        const destination = destinations[index];

        year.textContent = destination.year;
        image.src = destination.image;
        image.alt = destination.name;
        name.textContent = destination.name;
        description.textContent = destination.description;
        link.href = destination.page;

        slider.setAttribute(
            "aria-valuetext",
            destination.name + ", " + destination.year
        );

        ring.style.transform = "rotate(" + index * 93 + "deg)";

        animate(card);
    }

    slider.addEventListener("input", updateDestination);
    updateDestination();

    // Historical facts

    const facts = [
        "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid of Giza.",

        "Ancient Romans developed concrete that was used to construct remarkable buildings, including the Pantheon.",

        "Some medieval universities, including Oxford and Bologna, were established more than 800 years ago.",

        "Leonardo da Vinci frequently wrote his notebooks in mirror writing.",

        "The ancient Egyptians used a calendar with 365 days.",

        "The Roman Empire was connected by an extensive network of roads that supported trade and communication.",

        "Medieval manuscripts were often decorated by hand using colourful pigments and gold leaf.",

        "The development of movable-type printing in fifteenth-century Europe helped knowledge reach a much wider audience.",

        "Ramesses II ruled Ancient Egypt for approximately 66 years.",

        "Galileo discovered four large moons orbiting Jupiter in 1610.",

        "Marcus Aurelius wrote his famous philosophical work, Meditations, in Greek rather than Latin.",

        "Michelangelo was around 24 years old when he completed his famous sculpture, the Pietà."
    ];

    // Historical fact elements

    const factText = document.getElementById("idx-daily-fact");
    const factDate = document.getElementById("idx-fact-date");
    const nextButton = document.getElementById("idx-next-fact");

    // Select a different fact each day

    const today = new Date();

    const dayNumber = Math.floor(
        Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
        / 86400000
    );

    let currentFact = dayNumber % facts.length;

    factDate.textContent = today.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    // Display the historical fact

    function showFact() {
        factText.textContent = facts[currentFact];
        animate(factText);
    }

    showFact();

    // Discover another fact

    nextButton.addEventListener("click", function () {
        currentFact = (currentFact + 1) % facts.length;
        showFact();
    });

    // Smooth scrolling 

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const journeyButton = document.querySelector(
        'a[href="#idx-time-machine"]'
    );

    const timeMachine = document.getElementById("idx-time-machine");

    journeyButton.addEventListener("click", function (event) {
        event.preventDefault();

        timeMachine.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    // Scroll animations

    if (!reducedMotion && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("idx-reveal");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        document.querySelectorAll(
            ".idx-main .idx-machine, .idx-main .idx-era, .idx-main .idx-archive, .idx-main .idx-more"
        ).forEach(function (section) {
            section.classList.add("idx-pending");
            observer.observe(section);
        });
    }

});


