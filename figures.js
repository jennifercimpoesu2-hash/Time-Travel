// Filter historical figures by era
const figureFilters = document.querySelectorAll('.fg-filter');
const figureCards = document.querySelectorAll('.fg-card');
figureFilters.forEach(function (button) {
    button.addEventListener('click', function () {
        figureFilters.forEach(function (filter) {
            filter.classList.remove('active');
            filter.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        figureCards.forEach(function (card) {
            card.hidden = button.dataset.era !== 'all' && card.dataset.era !== button.dataset.era;
        });
    });
});
// Interactive historical facts
const historicalFacts = [
    {
        "name": "Jesus Christ",
        "image": "images/jesus.jpeg",
        "facts": [
            "According to the Gospel of Mark, Jesus was a craftsman.",
            "According to Luke 3:23, Jesus began his public ministry at about thirty years of age.",
            "He frequently taught through parables, including the Good Samaritan.",
            "The resurrection of Jesus is central to the Christian faith."
        ]
    },
    {
        "name": "Hatshepsut",
        "image": "images/hatshepsut.jpeg",
        "facts": [
            "She was one of the few female pharaohs of Ancient Egypt.",
            "She was depicted wearing a ceremonial false beard.",
            "She organised a major trading expedition to Punt.",
            "Some of her monuments were deliberately defaced after her death."
        ]
    },
    {
        "name": "Tutankhamun",
        "image": "images/tutankhamun.jpeg",
        "facts": [
            "He became pharaoh at approximately nine years old.",
            "He died at around nineteen years old.",
            "His tomb was discovered in 1922 by Howard Carter and his team.",
            "His innermost coffin was made of solid gold."
        ]
    },
    {
        "name": "Cleopatra VII",
        "image": "images/cleopatra.jpeg",
        "facts": [
            "She belonged to a dynasty of Macedonian Greek origin.",
            "Ancient accounts describe her as speaking several languages.",
            "She formed political alliances with Julius Caesar and Mark Antony.",
            "Her death marked the end of Ptolemaic rule in Egypt."
        ]
    },
    {
        "name": "Julius Caesar",
        "image": "images/caesar.jpeg",
        "facts": [
            "He was captured by pirates as a young man.",
            "The month of July was named in his honour.",
            "He introduced the Julian calendar.",
            "He was assassinated on 15 March 44 BC."
        ]
    },
    {
        "name": "Augustus",
        "image": "images/augustus.jpeg",
        "facts": [
            "He was the adopted heir of Julius Caesar.",
            "He became the first Roman emperor.",
            "His reign began the period known as Pax Romana.",
            "The month of August was named in his honour."
        ]
    },
    {
        "name": "Charlemagne",
        "image": "images/charlemagne.jpeg",
        "facts": [
            "He was crowned emperor on Christmas Day in AD 800.",
            "He encouraged education and the preservation of manuscripts.",
            "He ruled much of Western and Central Europe.",
            "He is sometimes called the Father of Europe."
        ]
    },
    {
        "name": "Joan of Arc",
        "image": "images/joan-of-arc.jpeg",
        "facts": [
            "She reported receiving visions from saints.",
            "She helped lift the siege of Orléans in 1429.",
            "She was executed at approximately nineteen years old.",
            "She was canonised as a saint in 1920."
        ]
    },
    {
        "name": "Leonardo da Vinci",
        "image": "images/leonardo.jpeg",
        "facts": [
            "He frequently wrote his notes in mirror writing.",
            "He designed concepts for flying machines.",
            "He studied human anatomy through dissections.",
            "He never completed some of his most ambitious projects."
        ]
    },
    {
        "name": "Michelangelo",
        "image": "images/michelangelo.jpeg",
        "facts": [
            "He completed the Pietà at approximately twenty-four years old.",
            "He carved David from a previously worked block of marble.",
            "He spent approximately four years painting the Sistine Chapel ceiling.",
            "He was also an architect and poet."
        ]
    },
    {
        "name": "Galileo Galilei",
        "image": "images/galileo.jpeg",
        "facts": [
            "He improved the telescope but did not invent it.",
            "He discovered four large moons of Jupiter in 1610.",
            "He observed mountains and craters on the Moon.",
            "He spent his final years under house arrest."
        ]
    }
];
const factPerson = document.getElementById('fg-fact-person');
const factButtons = document.querySelectorAll('.fg-fact-progress button');
let currentFact = 0;
function showHistoricalFact() {
    const person = historicalFacts[Number(factPerson.value)];
    const image = document.getElementById('fg-fact-image');
    image.src = person.image;
    image.alt = 'Historical depiction of ' + person.name;
    document.getElementById('fg-fact-name').textContent = person.name;
    document.getElementById('fg-fact-text').textContent = person.facts[currentFact];
    document.getElementById('fg-fact-counter').textContent = 'FACT 0' + (currentFact + 1) + ' / 04';
    factButtons.forEach(function (button, index) {
        button.classList.toggle('active', index === currentFact);
        button.setAttribute('aria-pressed', String(index === currentFact));
    });
}
factPerson.addEventListener('change', function () {
    currentFact = 0;
    showHistoricalFact();
});
document.getElementById('fg-fact-prev').addEventListener('click', function () {
    currentFact = (currentFact + 3) % 4;
    showHistoricalFact();
});
document.getElementById('fg-fact-next').addEventListener('click', function () {
    currentFact = (currentFact + 1) % 4;
    showHistoricalFact();
});
factButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        currentFact = Number(button.dataset.fact);
        showHistoricalFact();
    });
});
showHistoricalFact();
