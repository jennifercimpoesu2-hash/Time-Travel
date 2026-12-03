document.addEventListener("DOMContentLoaded", function () {

    // Roman monument information

    const monuments = {
        colosseum: {
            title: "The Colosseum",
            date: "80 AD",
            image: "images/coliseum.png",
            description: "The Colosseum is one of the most famous monuments of Ancient Rome. Construction began under Emperor Vespasian and was completed under Emperor Titus in 80 AD. The amphitheatre hosted gladiatorial contests, public spectacles and entertainment. Its remarkable architectural design demonstrates the engineering achievements of Roman civilisation."
        },

        pantheon: {
            title: "The Pantheon",
            date: "C. 125 AD",
            image: "images/pp.png",
            description: "The Pantheon is one of the best-preserved buildings from Ancient Rome. The current structure was completed during the reign of Emperor Hadrian. Its enormous concrete dome and central opening, known as the oculus, demonstrate the extraordinary architectural knowledge of Roman engineers. The building continues to inspire architects around the world."
        },

        forum: {
            title: "The Roman Forum",
            date: "C. 7TH CENTURY BC",
            image: "images/romafinal.png",
            description: "The Roman Forum was the political, religious and commercial centre of Ancient Rome. It contained temples, government buildings and public spaces where citizens gathered for important events. For centuries, the Forum played a central role in Roman society and remains an important archaeological site today."
        }
    };

    // Select the popup and monument buttons

    const modal = document.getElementById("rome-monument-dialog");
    const buttons = document.querySelectorAll(".rome-monument-button");

    // Display the selected monument

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {

            const monument = monuments[button.dataset.romeMonument];

            document.getElementById("rome-dialog-title").textContent =
                monument.title;

            document.getElementById("rome-dialog-date").textContent =
                monument.date;

            document.getElementById("rome-dialog-description").textContent =
                monument.description;

            document.getElementById("rome-dialog-image").src =
                monument.image;

            document.getElementById("rome-dialog-image").alt =
                monument.title;

            modal.showModal();
        });
    });

    // Close the popup

    document.getElementById("rome-close-dialog").addEventListener("click", function () {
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

    document.querySelector(".rome-hero-button").addEventListener("click", function (event) {
        event.preventDefault();

        document.getElementById("rome-introduction").scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    // Scroll animations

    if (!reducedMotion && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("rome-reveal");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });

        document.querySelectorAll(
            ".rome-introduction, .rome-monument-card, .rome-daily-life"
        ).forEach(function (section) {
            observer.observe(section);
        });
    }

    // Roman numeral converter

    const conversionType = document.getElementById("rome-conversion-type");
    const input = document.getElementById("rome-numeral-input");
    const convertButton = document.getElementById("rome-convert-button");
    const result = document.getElementById("rome-numeral-result");
    const message = document.getElementById("rome-numeral-message");

    // Roman numeral values

    const values = [
        [1000, "M"],
        [900, "CM"],
        [500, "D"],
        [400, "CD"],
        [100, "C"],
        [90, "XC"],
        [50, "L"],
        [40, "XL"],
        [10, "X"],
        [9, "IX"],
        [5, "V"],
        [4, "IV"],
        [1, "I"]
    ];

    // Convert a number to Roman numerals

    function numberToRoman(number) {
        let roman = "";

        for (const [value, symbol] of values) {
            while (number >= value) {
                roman += symbol;
                number -= value;
            }
        }

        return roman;
    }

    // Roman symbol dictionary

    const symbols = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000
    };

    // Convert Roman numerals to a number

    function romanToNumber(roman) {
        let total = 0;

        for (let i = 0; i < roman.length; i++) {
            const current = symbols[roman[i]];
            const next = symbols[roman[i + 1]] || 0;

            if (current < next) {
                total -= current;
            } else {
                total += current;
            }
        }

        return total;
    }

    // Display an error message

    function showError(text) {
        result.textContent = "—";
        message.textContent = text;
    }

    // Validate and convert the entered value

    function convert() {
        const value = input.value.trim().toUpperCase();

        if (value === "") {
            showError("Please enter a value.");
            return;
        }

        if (conversionType.value === "number-to-roman") {
            const number = Number(value);

            if (!/^[0-9]+$/.test(value) ||
                !Number.isInteger(number) ||
                number < 1 || number > 3999) {

                showError("Please enter a whole number from 1 to 3999.");
                return;
            }

            result.textContent = numberToRoman(number);
            message.textContent = number + " in Roman numerals.";

        } else {
            const pattern =
                /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

            if (!pattern.test(value)) {
                showError("Please enter a valid Roman numeral.");
                return;
            }

            result.textContent = romanToNumber(value);
            message.textContent = value + " in modern numbers.";
        }
    }

    // Convert when clicking the button

    convertButton.addEventListener("click", convert);

    // Convert when pressing Enter

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            convert();
        }
    });

    // Reset when changing the conversion type

    conversionType.addEventListener("change", function () {
        input.value = "";
        result.textContent = "—";
        message.textContent = "Enter a value to begin.";

        input.placeholder = conversionType.value === "number-to-roman"
            ? "e.g. 2026"
            : "e.g. MMXXVI";
    });

});
// Gladiator Arena Explorer

document.addEventListener("DOMContentLoaded", function () {

    const romeGladiatorSection = document.querySelector(".rome-gladiator-section");

    if (!romeGladiatorSection) {
        return;
    }

    // Roman gladiator information

    const romeGladiatorCollection = [
        {
            gladiatorName: "Murmillo",
            gladiatorCategory: "THE HEAVY FIGHTER",
            gladiatorImagePath: "images/gladiator1.png",
            gladiatorImageCaption: "Historical reconstruction of a Murmillo gladiator",
            gladiatorDescription: "The Murmillo was a heavily equipped gladiator recognised by his distinctive crested helmet and large rectangular shield. His fighting technique relied on protection, strength and carefully timed attacks.",
            gladiatorEquipment: "Gladius and large rectangular shield",
            gladiatorArmour: "Heavy helmet, arm protection and leg guard",
            gladiatorFightingStyle: "Close-range combat and defensive techniques",
            gladiatorHistoricalFact: "The Murmillo was frequently paired against the Thraex or Hoplomachus."
        },
        {
            gladiatorName: "Retiarius",
            gladiatorCategory: "THE NET FIGHTER",
            gladiatorImagePath: "images/gladiator2.png",
            gladiatorImageCaption: "Historical reconstruction of a Retiarius gladiator",
            gladiatorDescription: "The Retiarius was one of the most distinctive Roman gladiators. Inspired by the equipment of fishermen, he relied on speed, agility and distance rather than heavy armour.",
            gladiatorEquipment: "Trident, weighted net and dagger",
            gladiatorArmour: "Shoulder guard and protective arm covering",
            gladiatorFightingStyle: "Long-range attacks, movement and evasion",
            gladiatorHistoricalFact: "Unlike many other gladiators, the Retiarius generally fought without a helmet or shield."
        },
        {
            gladiatorName: "Secutor",
            gladiatorCategory: "THE PURSUER",
            gladiatorImagePath: "images/gladiator3.png",
            gladiatorImageCaption: "Historical reconstruction of a Secutor gladiator",
            gladiatorDescription: "The Secutor was a heavily protected gladiator particularly equipped to fight against the Retiarius. His smooth helmet was designed to reduce the risk of becoming entangled in his opponent's net.",
            gladiatorEquipment: "Gladius and large rectangular shield",
            gladiatorArmour: "Smooth rounded helmet and protective guards",
            gladiatorFightingStyle: "Aggressive pursuit and close-range combat",
            gladiatorHistoricalFact: "The name Secutor comes from Latin and means pursuer or follower."
        },
        {
            gladiatorName: "Thraex",
            gladiatorCategory: "THE THRACIAN",
            gladiatorImagePath: "images/gladiator4.png",
            gladiatorImageCaption: "Historical reconstruction of a Thraex gladiator",
            gladiatorDescription: "The Thraex was a gladiator whose equipment was inspired by Thracian warriors. He carried a distinctive curved sword and a relatively small shield, relying on agility and precision during combat.",
            gladiatorEquipment: "Curved sica sword and small shield",
            gladiatorArmour: "Decorated helmet and tall protective leg guards",
            gladiatorFightingStyle: "Agile movement and attacks around shields",
            gladiatorHistoricalFact: "The curved blade of the sica allowed the Thraex to attempt attacks around an opponent's shield."
        }
    ];

    // Gladiator HTML elements

    const romeGladiatorButtons = document.querySelectorAll(".rome-gladiator-button");
    const romeGladiatorDisplay = document.querySelector(".rome-gladiator-display");
    const romeGladiatorImage = document.getElementById("rome-gladiator-image");
    const romeGladiatorCaption = document.getElementById("rome-gladiator-caption");
    const romeGladiatorCategory = document.getElementById("rome-gladiator-category");
    const romeGladiatorName = document.getElementById("rome-gladiator-name");
    const romeGladiatorDescription = document.getElementById("rome-gladiator-description");
    const romeGladiatorEquipment = document.getElementById("rome-gladiator-equipment");
    const romeGladiatorArmour = document.getElementById("rome-gladiator-armour");
    const romeGladiatorStyle = document.getElementById("rome-gladiator-style");
    const romeGladiatorFact = document.getElementById("rome-gladiator-fact");
    const romeGladiatorCounter = document.getElementById("rome-gladiator-counter");
    const romePreviousGladiatorButton = document.getElementById("rome-previous-gladiator");
    const romeNextGladiatorButton = document.getElementById("rome-next-gladiator");

    let romeCurrentGladiatorIndex = 0;
    const romeTotalGladiators = romeGladiatorCollection.length;

    // Display selected gladiator

    function romeDisplayGladiator(romeSelectedIndex) {

        const romeSelectedGladiator = romeGladiatorCollection[romeSelectedIndex];

        if (!romeSelectedGladiator) {
            return;
        }

        romeCurrentGladiatorIndex = romeSelectedIndex;

        romeGladiatorImage.src = romeSelectedGladiator.gladiatorImagePath;
        romeGladiatorImage.alt = romeSelectedGladiator.gladiatorImageCaption;
        romeGladiatorCaption.textContent = romeSelectedGladiator.gladiatorImageCaption;
        romeGladiatorCategory.textContent = romeSelectedGladiator.gladiatorCategory;
        romeGladiatorName.textContent = romeSelectedGladiator.gladiatorName;
        romeGladiatorDescription.textContent = romeSelectedGladiator.gladiatorDescription;
        romeGladiatorEquipment.textContent = romeSelectedGladiator.gladiatorEquipment;
        romeGladiatorArmour.textContent = romeSelectedGladiator.gladiatorArmour;
        romeGladiatorStyle.textContent = romeSelectedGladiator.gladiatorFightingStyle;
        romeGladiatorFact.textContent = romeSelectedGladiator.gladiatorHistoricalFact;

        romeGladiatorCounter.textContent =
            String(romeCurrentGladiatorIndex + 1).padStart(2, "0") +
            " / " +
            String(romeTotalGladiators).padStart(2, "0");

        // Highlight selected button

        romeGladiatorButtons.forEach(function (romeButton) {

            const romeIsSelected =
                Number(romeButton.dataset.romeGladiator) === romeCurrentGladiatorIndex;

            romeButton.classList.toggle("rome-gladiator-active", romeIsSelected);
            romeButton.setAttribute("aria-pressed", String(romeIsSelected));
        });

        // Animate changing content

        romeGladiatorDisplay.classList.remove("rome-gladiator-changing");
        void romeGladiatorDisplay.offsetWidth;
        romeGladiatorDisplay.classList.add("rome-gladiator-changing");
    }

    // Gladiator selection buttons

    romeGladiatorButtons.forEach(function (romeButton) {
        romeButton.addEventListener("click", function () {
            romeDisplayGladiator(Number(romeButton.dataset.romeGladiator));
        });
    });

    // Previous and next navigation

    function romeChangeGladiator(romeDirection) {

        const romeNewIndex =
            (romeCurrentGladiatorIndex + romeDirection + romeTotalGladiators)
            % romeTotalGladiators;

        romeDisplayGladiator(romeNewIndex);
    }

    romePreviousGladiatorButton.addEventListener("click", function () {
        romeChangeGladiator(-1);
    });

    romeNextGladiatorButton.addEventListener("click", function () {
        romeChangeGladiator(1);
    });

    // Display first gladiator

    romeDisplayGladiator(0);

});