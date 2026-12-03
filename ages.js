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
// Medieval Medicine Explorer

document.addEventListener("DOMContentLoaded", function () {

    const medMedicineSection = document.querySelector(".med-medicine-section");

    if (!medMedicineSection) {
        return;
    }

    const medMedicineCollection = [
        {
            medicineName: "Herbal Remedies",
            medicineCategory: "THE POWER OF NATURE",
            medicineImage: "images/med1.png",
            medicineCaption: "Herbal medicine in medieval Europe",
            medicineDescription: "Medieval physicians and herbalists used plants to prepare ointments, drinks and remedies. Knowledge of medicinal herbs was often preserved in monasteries and passed between generations.",
            medicineBelief: "Different plants were believed to possess healing properties capable of restoring health and relieving illness.",
            medicineModern: "Some plants contain useful medicinal compounds, although historical remedies were not always safe or effective.",
            medicineFact: "Many medieval monasteries maintained gardens specifically for growing medicinal plants."
        },
        {
            medicineName: "Bloodletting",
            medicineCategory: "THE FOUR HUMOURS",
            medicineImage: "images/med2.png",
            medicineCaption: "Historical illustration of medieval bloodletting",
            medicineDescription: "Bloodletting was a widespread medical practice in medieval Europe. Physicians believed that removing blood could help restore the body's natural balance.",
            medicineBelief: "Illness was often attributed to an imbalance of four bodily humours: blood, phlegm, yellow bile and black bile.",
            medicineModern: "Routine bloodletting was often harmful and is not a general treatment for illness.",
            medicineFact: "Barber-surgeons frequently performed bloodletting alongside other medical procedures."
        },
        {
            medicineName: "Medieval Surgery",
            medicineCategory: "THE EARLY SURGEONS",
            medicineImage: "images/med3.png",
            medicineCaption: "Historical representation of medieval surgery",
            medicineDescription: "Medieval surgeons treated wounds, fractures and other physical injuries using relatively simple instruments and practical knowledge.",
            medicineBelief: "Surgical knowledge developed through observation, experience and medical texts inherited from earlier civilisations.",
            medicineModern: "Modern surgery benefits from anaesthesia, sterilisation, antibiotics and advanced medical technology.",
            medicineFact: "In medieval Europe, barber-surgeons often performed both surgical procedures and ordinary barbering services."
        },
        {
            medicineName: "The Black Death",
            medicineCategory: "A DEVASTATING PANDEMIC",
            medicineImage: "images/med4.png",
            medicineCaption: "The Black Death in fourteenth-century Europe",
            medicineDescription: "The Black Death reached Europe in the fourteenth century and caused widespread mortality, economic disruption and major social changes.",
            medicineBelief: "Many people attributed the plague to corrupted air, astrology or supernatural causes.",
            medicineModern: "Plague is caused by the bacterium Yersinia pestis and can be treated with appropriate antibiotics.",
            medicineFact: "In 1377, Ragusa, now Dubrovnik, introduced an early formal isolation policy for travellers arriving from plague-affected areas."
        }
    ];

    const medMedicineButtons = document.querySelectorAll(".med-medicine-button");
    const medMedicineDisplay = document.querySelector(".med-medicine-display");
    const medMedicineImage = document.getElementById("med-medicine-image");

    function medDisplayMedicine(medSelectedIndex) {

        const medSelectedMedicine = medMedicineCollection[medSelectedIndex];

        medMedicineImage.src = medSelectedMedicine.medicineImage;
        medMedicineImage.alt = medSelectedMedicine.medicineCaption;

        document.getElementById("med-medicine-caption").textContent = medSelectedMedicine.medicineCaption;
        document.getElementById("med-medicine-category").textContent = medSelectedMedicine.medicineCategory;
        document.getElementById("med-medicine-name").textContent = medSelectedMedicine.medicineName;
        document.getElementById("med-medicine-description").textContent = medSelectedMedicine.medicineDescription;
        document.getElementById("med-medicine-belief").textContent = medSelectedMedicine.medicineBelief;
        document.getElementById("med-medicine-modern").textContent = medSelectedMedicine.medicineModern;
        document.getElementById("med-medicine-fact").textContent = medSelectedMedicine.medicineFact;

        medMedicineButtons.forEach(function (medButton) {
            const medIsSelected = Number(medButton.dataset.medMedicine) === medSelectedIndex;

            medButton.classList.toggle("med-medicine-active", medIsSelected);
            medButton.setAttribute("aria-pressed", String(medIsSelected));
        });

        medMedicineDisplay.classList.remove("med-content-changing");
        void medMedicineDisplay.offsetWidth;
        medMedicineDisplay.classList.add("med-content-changing");
    }

    medMedicineButtons.forEach(function (medButton) {
        medButton.addEventListener("click", function () {
            medDisplayMedicine(Number(medButton.dataset.medMedicine));
        });
    });

    medDisplayMedicine(0);

});
// Medieval Social Hierarchy

document.addEventListener("DOMContentLoaded", function () {

    const medSocietySection = document.querySelector(".med-society-section");

    if (!medSocietySection) {
        return;
    }

    const medSocietyCollection = [
        {
            societyName: "Monarch",
            societyCategory: "ROYAL AUTHORITY",
            societyImage: "images/soc1.png",
            societyCaption: "A medieval European monarch",
            societyDescription: "Kings and queens governed kingdoms and exercised political authority, although their power varied considerably across medieval Europe.",
            societyResponsibilities: "Governing territories, granting privileges, maintaining alliances and overseeing royal administration.",
            societyLife: "Royal courts, castles, ceremonies and political meetings.",
            societyPosition: "Generally at the highest level of the traditional social hierarchy."
        },
        {
            societyName: "Nobility",
            societyCategory: "LAND AND WEALTH",
            societyImage: "images/soc2.png",
            societyCaption: "Member of the medieval nobility",
            societyDescription: "The nobility controlled substantial estates and exercised considerable political, economic and military influence.",
            societyResponsibilities: "Managing estates, providing military support and administering local territories.",
            societyLife: "Castles, manors, hunting, banquets and estate management.",
            societyPosition: "A privileged social group with considerable wealth and influence."
        },
        {
            societyName: "Clergy",
            societyCategory: "RELIGION AND EDUCATION",
            societyImage: "images/soc3.png",
            societyCaption: "Religious life in medieval Europe",
            societyDescription: "The clergy played an important role in religious life, education, charity and the preservation of knowledge.",
            societyResponsibilities: "Conducting religious services, teaching, assisting communities and preserving manuscripts.",
            societyLife: "Churches, monasteries, prayer, study and religious duties.",
            societyPosition: "A socially influential group whose wealth and authority varied greatly."
        },
        {
            societyName: "Knights",
            societyCategory: "MILITARY SERVICE",
            societyImage: "images/soc4.png",
            societyCaption: "A medieval knight in armour",
            societyDescription: "Knights were trained warriors who often served monarchs and nobles. Some received land or other rewards in exchange for military service.",
            societyResponsibilities: "Military service, protecting territories and fulfilling obligations to their lords.",
            societyLife: "Military training, tournaments, travel and estate management.",
            societyPosition: "A military elite that sometimes overlapped with the nobility."
        },
        {
            societyName: "Peasants",
            societyCategory: "AGRICULTURE AND LABOUR",
            societyImage: "images/soc5.png",
            societyCaption: "Agricultural life in medieval Europe",
            societyDescription: "Peasants formed a large proportion of medieval society. Their agricultural labour supported local communities and the wider economy.",
            societyResponsibilities: "Growing crops, caring for livestock and fulfilling agricultural or financial obligations.",
            societyLife: "Rural villages, farming, household work and seasonal celebrations.",
            societyPosition: "Generally among the less privileged groups, although legal status and wealth varied."
        }
    ];

    const medSocietyButtons = document.querySelectorAll(".med-society-level");
    const medSocietyDisplay = document.querySelector(".med-society-display");
    const medSocietyImage = document.getElementById("med-society-image");

    function medDisplaySociety(medSelectedIndex) {

        const medSelectedSociety = medSocietyCollection[medSelectedIndex];

        medSocietyImage.src = medSelectedSociety.societyImage;
        medSocietyImage.alt = medSelectedSociety.societyCaption;

        document.getElementById("med-society-caption").textContent = medSelectedSociety.societyCaption;
        document.getElementById("med-society-category").textContent = medSelectedSociety.societyCategory;
        document.getElementById("med-society-name").textContent = medSelectedSociety.societyName;
        document.getElementById("med-society-description").textContent = medSelectedSociety.societyDescription;
        document.getElementById("med-society-responsibilities").textContent = medSelectedSociety.societyResponsibilities;
        document.getElementById("med-society-life").textContent = medSelectedSociety.societyLife;
        document.getElementById("med-society-position").textContent = medSelectedSociety.societyPosition;

        medSocietyButtons.forEach(function (medButton) {
            const medIsSelected = Number(medButton.dataset.medSociety) === medSelectedIndex;

            medButton.classList.toggle("med-society-active", medIsSelected);
            medButton.setAttribute("aria-pressed", String(medIsSelected));
        });

        medSocietyDisplay.classList.remove("med-content-changing");
        void medSocietyDisplay.offsetWidth;
        medSocietyDisplay.classList.add("med-content-changing");
    }

    medSocietyButtons.forEach(function (medButton) {
        medButton.addEventListener("click", function () {
            medDisplaySociety(Number(medButton.dataset.medSociety));
        });
    });

    medDisplaySociety(0);

});
