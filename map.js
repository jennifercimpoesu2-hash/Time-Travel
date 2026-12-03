// Initialise the historical map

const historicalMap = L.map("historical-map", {
    scrollWheelZoom: false,
    minZoom: 2,
    maxZoom: 18
}).setView([41.5, 18], 4);

// Add OpenStreetMap tiles

L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
    }
).addTo(historicalMap);

// Historical landmark collection

const historicalLocations = [
    {
        name: "Great Pyramid of Giza",
        era: "egypt",
        coordinates: [29.9792, 31.1342]
    },
    {
        name: "Karnak Temple",
        era: "egypt",
        coordinates: [25.7188, 32.6573]
    },
    {
        name: "Abu Simbel",
        era: "egypt",
        coordinates: [22.3372, 31.6258]
    },
    {
        name: "Colosseum",
        era: "rome",
        coordinates: [41.8902, 12.4922]
    },
    {
        name: "Pompeii",
        era: "rome",
        coordinates: [40.7497, 14.4869]
    },
    {
        name: "Pantheon",
        era: "rome",
        coordinates: [41.8986, 12.4769]
    },
    {
        name: "Notre-Dame Cathedral",
        era: "medieval",
        coordinates: [48.8530, 2.3499]
    },
    {
        name: "Tower of London",
        era: "medieval",
        coordinates: [51.5081, -0.0759]
    },
    {
        name: "Mont-Saint-Michel",
        era: "medieval",
        coordinates: [48.6361, -1.5115]
    },
    {
        name: "Florence Cathedral",
        era: "renaissance",
        coordinates: [43.7731, 11.2560]
    },
    {
        name: "Sistine Chapel",
        era: "renaissance",
        coordinates: [41.9029, 12.4545]
    },
    {
        name: "Doge's Palace",
        era: "renaissance",
        coordinates: [45.4337, 12.3404]
    }
];

// Custom historical marker

const goldIcon = L.divIcon({
    className: "mp-marker",
    html: '<span></span>',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
});

// Display historical locations

historicalLocations.forEach(location => {

    const marker = L.marker(location.coordinates, {
        icon: goldIcon,
        title: location.name
    }).addTo(historicalMap);

    marker.bindTooltip(location.name, {
        direction: "top",
        offset: [0, -12]
    });

    location.marker = marker;
});


// Historical landmark information

const landmarkDetails = [
    {
        period: "ANCIENT EGYPT",
        date: "C. 2560 BC",
        place: "Giza, Egypt",
        image: "pyramid.jpg",
        description: "Built for Pharaoh Khufu, the Great Pyramid is the last surviving wonder of the ancient world and a remarkable achievement of Egyptian engineering.",
        link: "egypt.html"
    },
    {
        period: "ANCIENT EGYPT",
        date: "C. 2000 BC ONWARDS",
        place: "Luxor, Egypt",
        image: "karnak.jpg",
        description: "Developed over centuries, Karnak was an enormous religious complex dedicated primarily to the god Amun. Its monumental columns reflect the power of ancient Egyptian civilisation.",
        link: "egypt.html"
    },
    {
        period: "ANCIENT EGYPT",
        date: "13TH CENTURY BC",
        place: "Abu Simbel, Egypt",
        image: "abu-simbel.jpg",
        description: "Commissioned by Ramesses II, these extraordinary rock-cut temples celebrate royal power and devotion to the Egyptian gods.",
        link: "egypt.html"
    },
    {
        period: "ANCIENT ROME",
        date: "80 AD",
        place: "Rome, Italy",
        image: "colosseum-now.jpg",
        description: "The Colosseum hosted gladiatorial contests and public spectacles, becoming one of the most recognisable symbols of Roman engineering and imperial power.",
        link: "rome.html"
    },
    {
        period: "ANCIENT ROME",
        date: "79 AD",
        place: "Campania, Italy",
        image: "pompeii.jpg",
        description: "Buried by the eruption of Mount Vesuvius, Pompeii preserves an extraordinary record of everyday Roman life, architecture and culture.",
        link: "rome.html"
    },
    {
        period: "ANCIENT ROME",
        date: "C. 125 AD",
        place: "Rome, Italy",
        image: "pantheon.jpg",
        description: "Rebuilt during the reign of Emperor Hadrian, the Pantheon is celebrated for its monumental concrete dome and central oculus.",
        link: "rome.html"
    },
    {
        period: "MIDDLE AGES",
        date: "1163 AD ONWARDS",
        place: "Paris, France",
        image: "notre-dame.jpg",
        description: "A masterpiece of Gothic architecture, Notre-Dame reflects the religious devotion, craftsmanship and architectural innovation of medieval Europe.",
        link: "ages.html"
    },
    {
        period: "MIDDLE AGES",
        date: "LATE 11TH CENTURY",
        place: "London, England",
        image: "tower-london.jpg",
        description: "Established by William the Conqueror, the Tower of London served as a royal fortress, palace and prison throughout its long history.",
        link: "ages.html"
    },
    {
        period: "MIDDLE AGES",
        date: "MEDIEVAL PERIOD",
        place: "Normandy, France",
        image: "mont-saint-michel.jpg",
        description: "Rising above a tidal island, Mont-Saint-Michel became an important pilgrimage destination and an extraordinary example of medieval religious architecture.",
        link: "ages.html"
    },
    {
        period: "RENAISSANCE",
        date: "DOME COMPLETED 1436",
        place: "Florence, Italy",
        image: "florence-cathedral.jpg",
        description: "Filippo Brunelleschi's magnificent dome transformed architectural engineering and became a defining achievement of the Italian Renaissance.",
        link: "renaissance.html"
    },
    {
        period: "RENAISSANCE",
        date: "1508–1512",
        place: "Vatican City",
        image: "sistine-chapel.jpg",
        description: "Michelangelo's celebrated ceiling frescoes transformed the Sistine Chapel into one of the greatest artistic achievements of the Renaissance.",
        link: "renaissance.html"
    },
    {
        period: "RENAISSANCE",
        date: "15TH–16TH CENTURIES",
        place: "Venice, Italy",
        image: "doges-palace.jpg",
        description: "Although primarily Gothic in origin, the Doge's Palace incorporates Renaissance additions and artworks that reflect Venice's extraordinary wealth and political influence.",
        link: "renaissance.html"
    }
];

// Update the information panel

function showLandmark(index) {

    const location = historicalLocations[index];
    const details = landmarkDetails[index];

    const image = document.getElementById("mp-location-image");

    image.src = "images/" + details.image;
    image.alt = location.name;

    document.getElementById("mp-location-era").textContent =
        details.period + " / " + details.date;

    document.getElementById("mp-location-name").textContent =
        location.name;

    document.getElementById("mp-location-place").textContent =
        details.place;

    document.getElementById("mp-location-description").textContent =
        details.description;

    document.getElementById("mp-location-link").href =
        details.link;

    historicalLocations.forEach(item => {
        item.marker.getElement()?.classList.remove("selected");
    });

    location.marker.getElement()?.classList.add("selected");
}

// Connect markers to the information panel

historicalLocations.forEach((location, index) => {

    location.marker.on("click", () => {
        showLandmark(index);
    });

});

// Display the first landmark initially

showLandmark(0);

// Filter landmarks by historical period

const mapFilters = document.querySelectorAll(".mp-filter");

mapFilters.forEach(button => {

    button.addEventListener("click", () => {

        const selectedEra = button.dataset.era;
        const visibleLocations = [];

        // Update active filter

        mapFilters.forEach(filter => {
            filter.classList.remove("active");
            filter.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Show or hide historical markers

        historicalLocations.forEach((location, index) => {

            if (selectedEra === "all" ||
                location.era === selectedEra) {

                location.marker.addTo(historicalMap);
                visibleLocations.push(index);

            } else {

                historicalMap.removeLayer(location.marker);

            }

        });

        // Update landmark count

        document.getElementById("mp-location-count").textContent =
            `Showing ${visibleLocations.length} historical landmarks`;

        // Automatically focus on the selected region

        if (visibleLocations.length > 0) {

            const bounds = L.latLngBounds(
                visibleLocations.map(index =>
                    historicalLocations[index].coordinates
                )
            );

            historicalMap.flyToBounds(bounds, {
                padding: [60, 60],
                maxZoom: 7,
                duration: 1.5
            });

            // Update the information panel

            showLandmark(visibleLocations[0]);

        }

    });

});


// ========================================
// HISTORICAL GEOGRAPHY CHALLENGE
// ========================================

const quizQuestions = [
    {
        question: "Which landmark was built for Pharaoh Khufu?",
        answer: "Great Pyramid of Giza"
    },
    {
        question: "Which ancient city was buried by Mount Vesuvius in 79 AD?",
        answer: "Pompeii"
    },
    {
        question: "Which landmark was established by William the Conqueror?",
        answer: "Tower of London"
    },
    {
        question: "Which chapel contains Michelangelo's famous ceiling frescoes?",
        answer: "Sistine Chapel"
    },
    {
        question: "Which Egyptian temples were commissioned by Ramesses II?",
        answer: "Abu Simbel"
    }
];

let currentQuestion = 0;
let quizScore = 0;
let quizActive = false;
let questionAnswered = false;

const startQuizButton = document.getElementById("mp-start-quiz");
const nextQuestionButton = document.getElementById("mp-next-question");
const quizPanel = document.getElementById("mp-quiz");
const quizIntro = document.querySelector(".mp-challenge-intro");
const quizChallenge = document.querySelector(".mp-challenge");
const quizFeedback = document.getElementById("mp-feedback");

// Display the current question

function displayQuestion() {

    questionAnswered = false;

    document.getElementById("mp-question-number").textContent =
        `QUESTION ${currentQuestion + 1} / ${quizQuestions.length}`;

    document.getElementById("mp-score").textContent =
        `Score: ${quizScore}/${quizQuestions.length}`;

    document.getElementById("mp-question").textContent =
        quizQuestions[currentQuestion].question;

    document.getElementById("mp-progress-bar").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    quizFeedback.textContent = "Select your answer on the map.";
    quizFeedback.style.color = "#ded7ca";

    nextQuestionButton.hidden = true;

}

// Start the challenge

startQuizButton.addEventListener("click", () => {

    currentQuestion = 0;
    quizScore = 0;
    quizActive = true;

    // Restore all historical landmarks

    document.querySelector('.mp-filter[data-era="all"]').click();

    // Disable filters during the challenge

    mapFilters.forEach(button => {
        button.disabled = true;
    });

    quizIntro.hidden = true;
    quizPanel.hidden = false;

    // Move the challenge above the map

    document.getElementById("historical-map")
        .before(quizChallenge);

    displayQuestion();

    quizChallenge.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

// Check the selected landmark

historicalLocations.forEach(location => {

    location.marker.on("click", () => {

        if (!quizActive || questionAnswered) {
            return;
        }

        questionAnswered = true;

        const correctAnswer =
            quizQuestions[currentQuestion].answer;

        if (location.name === correctAnswer) {

            quizScore++;

            quizFeedback.textContent =
                "Correct! Excellent work.";

            quizFeedback.style.color = "#b5d6a5";

        } else {

            quizFeedback.textContent =
                `Not quite. The correct answer is ${correctAnswer}.`;

            quizFeedback.style.color = "#efb0a1";

        }

        document.getElementById("mp-score").textContent =
            `Score: ${quizScore}/${quizQuestions.length}`;

        nextQuestionButton.hidden = false;

        nextQuestionButton.textContent =
            currentQuestion === quizQuestions.length - 1
                ? "See results"
                : "Next question →";

    });

});

// Continue to the next question

nextQuestionButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        displayQuestion();

    } else {

        finishQuiz();

    }

});

// Display final results

function finishQuiz() {

    quizActive = false;

    document.getElementById("mp-question-number").textContent =
        "CHALLENGE COMPLETE";

    document.getElementById("mp-question").textContent =
        `You scored ${quizScore} out of ${quizQuestions.length}!`;

    document.getElementById("mp-progress-bar").style.width =
        "100%";

    if (quizScore === quizQuestions.length) {

        quizFeedback.textContent =
            "Outstanding! You are a true historical explorer.";

    } else if (quizScore >= 3) {

        quizFeedback.textContent =
            "Well done! Your journey through history is paying off.";

    } else {

        quizFeedback.textContent =
            "Keep exploring. History has many more stories to tell.";

    }

    quizFeedback.style.color = "#c5b28d";

    nextQuestionButton.hidden = true;

    mapFilters.forEach(button => {
        button.disabled = false;
    });

    quizIntro.hidden = false;

    startQuizButton.textContent = "Try again";

}
