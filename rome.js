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