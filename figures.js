// Filter historical figures by era
const figureFilters = document.querySelectorAll('.fg-filter');
const figureCards = document.querySelectorAll('.fg-card');
figureFilters.forEach(function(button) {
    button.addEventListener('click', function() {
        figureFilters.forEach(function(filter) {
            filter.classList.remove('active');
            filter.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        figureCards.forEach(function(card) {
            card.hidden = button.dataset.era !== 'all' && card.dataset.era !== button.dataset.era;
        });
    });
});
