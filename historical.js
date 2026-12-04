const eras = [
    ['Ancient Egypt', 'egypt', 'c. 3100–30 BC', 'Pharaohs', 'Pyramids and hieroglyphics', 'Civilisation along the Nile.', 'egypt.html'],
    ['Ancient Rome', 'rome', '753 BC–AD 476 (Western Rome)', 'Monarchy, republic and empire', 'Roads, aqueducts and Roman law', 'From a city to a vast empire.', 'rome.html'],
    ['Middle Ages', 'medieval', 'c. 500–1500', 'Kingdoms and feudal systems', 'Gothic cathedrals and universities', 'An age of castles and growing towns.', 'ages.html'],
    ['Renaissance', 'renaissance', 'c. 1400–1600', 'City-states and monarchies', 'Printing, perspective and scientific inquiry', 'A revival of classical art and learning.', 'renaissance.html']
];
function showComparison(side) {
    const select = document.getElementById(side + '-era');
    const e = eras[Number(select.value)];
    document.getElementById(side + '-card').innerHTML = `<img src="images/compare-${e[1]}.jpeg" alt="${e[0]}"><h3>${e[0]}</h3><p>${e[5]}</p><p><strong>Period:</strong> ${e[2]}</p><p><strong>Government:</strong> ${e[3]}</p><p><strong>Achievements:</strong> ${e[4]}</p>`;
}
['left', 'right'].forEach((side, i) => {
    const select = document.getElementById(side + '-era');
    eras.forEach((e, j) => select.add(new Option(e[0], j)));
    select.value = i;
    select.addEventListener('change', () => showComparison(side));
    showComparison(side);
});
const categories = {
    architecture: ['Karnak Temple', 'Pantheon', 'Gothic cathedral', 'Florence Cathedral'], clothing: ['Linen garments', 'Togas and tunics', 'Medieval gowns and tunics', 'Renaissance fashion'], transport: ['Nile sailing boats', 'Roman chariots', 'Horse-drawn wagons', 'Caravel ships'], art: ['Tomb paintings', 'Roman frescoes', 'Illuminated manuscripts', 'The Birth of Venus'], technology: ['Shaduf irrigation', 'Aqueducts', 'Watermills', 'Printing press']
};
function showEvolution(category) {
    const grid = document.getElementById('evolution');
    grid.innerHTML = '';
    eras.forEach((e, i) => grid.innerHTML += `<article><img src="images/${category}-${e[1]}.jpeg" alt="${categories[category][i]}"><h3>${e[0]}</h3><p>${categories[category][i]}</p></article>`);
    document.querySelectorAll('#categories button').forEach(b => {
        b.classList.toggle('active', b.dataset.category === category);
        b.setAttribute('aria-pressed', b.dataset.category === category);
    });
}
Object.keys(categories).forEach(c => {
    const b = document.createElement('button');
    b.textContent = c === 'transport' ? 'Transportation' : c[0].toUpperCase() + c.slice(1);
    b.dataset.category = c;
    b.onclick = () => showEvolution(c);
    document.getElementById('categories').appendChild(b);
});
showEvolution('architecture');
const artefacts = [['mask', 0, 'Tutankhamun’s mask'], ['coin', 1, 'Roman denarius'], ['helmet', 2, 'Medieval helmet'], ['vitruvian', 3, 'Vitruvian Man'], ['jars', 0, 'Canopic jars'], ['mosaic', 1, 'Roman mosaic'], ['manuscript', 2, 'Illuminated manuscript'], ['telescope', 3, 'Galileo’s telescope']];
let index = 0, score = 0;
const next = document.getElementById('next'), feedback = document.getElementById('feedback'), options = document.getElementById('quiz-options');
function showArtefact() {
    const a = artefacts[index];
    document.getElementById('artefact').src = 'images/artefact-' + a[0] + '.jpeg';
    document.getElementById('quiz-count').textContent = `Question ${index + 1} / 8 — Score ${score}`;
    feedback.textContent = '';
    options.innerHTML = '';
    next.disabled = true;
    next.textContent = index === 7 ? 'See score →' : 'Next artefact →';
    eras.forEach((e, i) => {
        const b = document.createElement('button');
        b.textContent = e[0];
        b.onclick = () => {
            if (i === a[1])
                score++;
            feedback.textContent = (i === a[1] ? 'Correct! ' : 'Not quite. ') + a[2] + ' — ' + eras[a[1]][0];
            options.querySelectorAll('button').forEach(x => x.disabled = true);
            next.disabled = false;
        };
        options.appendChild(b);
    });
}
next.onclick = () => {
    if (index === 8) {
        index = 0;
        score = 0;
        showArtefact();
        return;
    }
    index++;
    if (index === 8) {
        options.innerHTML = '';
        feedback.textContent = `Final score: ${score} / 8`;
        next.textContent = 'Play again';
    }
    else
        showArtefact();
};
showArtefact();
const questions = [['Where would you rather live?', 'Along the Nile', 'In a Roman city', 'Near a castle', 'In Florence'], ['What interests you most?', 'Ancient mysteries', 'Engineering and law', 'Castles and legends', 'Art and science'], ['Choose an occupation.', 'Scribe', 'Engineer', 'Craftsperson', 'Artist'], ['Choose a building.', 'Pyramid', 'Amphitheatre', 'Gothic cathedral', 'Renaissance palace'], ['Choose an achievement.', 'Hieroglyphics', 'Aqueducts', 'Illuminated manuscripts', 'Printing press']];
let q = 0, votes = [0, 0, 0, 0];
function showQuestion() {
    document.getElementById('person-count').textContent = `Question ${q + 1} / 5`;
    document.getElementById('question').textContent = questions[q][0];
    const box = document.getElementById('person-options');
    box.innerHTML = '';
    questions[q].slice(1).forEach((answer, i) => {
        const b = document.createElement('button');
        b.textContent = answer;
        b.onclick = () => {
            votes[i]++;
            q++;
            if (q < 5)
                showQuestion();
            else
                showResult();
        };
        box.appendChild(b);
    });
}
function showResult() {
    const e = eras[votes.indexOf(Math.max(...votes))];
    const result = document.getElementById('result');
    document.getElementById('person').hidden = true;
    result.hidden = false;
    result.innerHTML = `<img src="images/compare-${e[1]}.jpeg" alt="${e[0]}"><h3>Your destination: ${e[0]}</h3><p>${e[5]}</p><p>A playful result based on your interests.</p><a class="hp-button" href="${e[6]}">Explore this era →</a> <button id="restart">Try again</button>`;
    document.getElementById('restart').onclick = () => {
        q = 0;
        votes = [0, 0, 0, 0];
        result.hidden = true;
        document.getElementById('person').hidden = false;
        showQuestion();
    };
}
showQuestion();
