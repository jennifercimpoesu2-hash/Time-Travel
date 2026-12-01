// Interactive timeline filtering

const filters = document.querySelectorAll(".tl-filter");
const events = document.querySelectorAll(".tl-event");

filters.forEach(function(filter) {

    filter.addEventListener("click", function() {

        const selectedEra = filter.dataset.era;

        // Update the active filter button

        filters.forEach(function(button) {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

        filter.classList.add("active");
        filter.setAttribute("aria-pressed", "true");

        // Show or hide historical events

        events.forEach(function(event) {

            if (selectedEra === "all" ||
                event.dataset.era === selectedEra) {

                event.hidden = false;

            } else {

                event.hidden = true;

            }

        });

    });

});