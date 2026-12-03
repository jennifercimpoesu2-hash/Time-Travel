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
                event.dataset.era === selectedEra ||
                event.dataset.topic === selectedEra) {

                event.hidden = false;

            } else {

                event.hidden = true;

            }

        });

    });

});


// ========================================
// THE SOUND OF TIME
// ========================================

const musicTracks = [
    {
        era: "01 / EGYPT",
        title: "Echoes of the Nile",
        description: "A traditional Egyptian recording from 1931, offering a glimpse into Egypt's rich musical heritage rather than the original sounds of antiquity.",
        image: "images/music-egypt.jpg",
        alt: "Egyptian musicians",
        audio: "audio/egypt.ogg"
    },
    {
        era: "02 / ANCIENT ROME",
        title: "The Roman-era Soundscape",
        description: "The Seikilos Epitaph is an ancient Greek composition from the Roman imperial period and one of the oldest surviving complete musical compositions.",
        image: "images/music-rome.jpg",
        alt: "Roman musical artwork",
        audio: "audio/rome.ogg"
    },
    {
        era: "03 / MIDDLE AGES",
        title: "Voices of the Middle Ages",
        description: "Gregorian chant reflects the spiritual traditions of medieval Europe through unaccompanied vocal melodies.",
        image: "images/music-medieval.jpg",
        alt: "Medieval musical manuscript",
        audio: "audio/medieval.ogg"
    },
    {
        era: "04 / RENAISSANCE",
        title: "Renaissance Harmonies",
        description: "Music by Antonio de Cabezon demonstrates the developing complexity and expressive instrumental traditions of Renaissance Europe.",
        image: "images/music-renaissance.jpg",
        alt: "Renaissance musician",
        audio: "audio/renaissance.ogg"
    }
];

const tlAudio = document.getElementById("tl-audio");
const tlPlay = document.getElementById("tl-play");
const tlProgress = document.getElementById("tl-progress");
const tlVolume = document.getElementById("tl-volume");
const tlWaveform = document.getElementById("tl-waveform");
const tlTrackButtons = document.querySelectorAll(".tl-track-button");

let currentTrack = 0;

tlAudio.volume = 0.7;

// Create waveform bars

for (let i = 0; i < 48; i++) {
    const bar = document.createElement("span");
    tlWaveform.appendChild(bar);
}

const waveBars = tlWaveform.querySelectorAll("span");

// Play music

async function playMusic() {
    try {
        await tlAudio.play();
    } catch (error) {
        console.error("Audio playback failed:", error);
        alert("Unable to play this recording. Check the audio file and format.");
    }
}

// Change the selected track

function loadTrack(index, autoplay = false) {

    currentTrack = (index + musicTracks.length) % musicTracks.length;

    const track = musicTracks[currentTrack];

    tlAudio.pause();
    tlAudio.src = track.audio;

    document.getElementById("tl-music-era").textContent = track.era;
    document.getElementById("tl-music-title").textContent = track.title;
    document.getElementById("tl-music-description").textContent = track.description;

    const artwork = document.getElementById("tl-music-image");

    artwork.src = track.image;
    artwork.alt = track.alt;

    tlProgress.value = 0;

    document.getElementById("tl-current-time").textContent = "0:00";
    document.getElementById("tl-duration").textContent = "0:00";

    tlTrackButtons.forEach((button, i) => {
        button.classList.toggle("active", i === currentTrack);
        button.setAttribute("aria-pressed", i === currentTrack);
    });

    if (autoplay) {
        playMusic();
    }
}

// Play and pause

tlPlay.addEventListener("click", () => {

    if (tlAudio.paused) {
        playMusic();
    } else {
        tlAudio.pause();
    }

});

tlAudio.addEventListener("play", () => {
    tlPlay.textContent = "❚❚";
    tlPlay.setAttribute("aria-label", "Pause music");
});

tlAudio.addEventListener("pause", () => {
    tlPlay.textContent = "▶";
    tlPlay.setAttribute("aria-label", "Play music");
});

// Previous and next tracks

document.getElementById("tl-previous").addEventListener("click", () => {
    loadTrack(currentTrack - 1, true);
});

document.getElementById("tl-next").addEventListener("click", () => {
    loadTrack(currentTrack + 1, true);
});

// Playlist selection

tlTrackButtons.forEach(button => {

    button.addEventListener("click", () => {
        loadTrack(Number(button.dataset.track), true);
    });

});

// Format playback time

function formatMusicTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return minutes + ":" + String(remaining).padStart(2, "0");
}

// Display track duration

tlAudio.addEventListener("loadedmetadata", () => {

    document.getElementById("tl-duration").textContent =
        formatMusicTime(tlAudio.duration);

});

// Update playback progress

tlAudio.addEventListener("timeupdate", () => {

    if (Number.isFinite(tlAudio.duration) && tlAudio.duration > 0) {

        tlProgress.value =
            (tlAudio.currentTime / tlAudio.duration) * 100;

    }

    document.getElementById("tl-current-time").textContent =
        formatMusicTime(tlAudio.currentTime);

});

// Seek through the recording

tlProgress.addEventListener("input", () => {

    if (Number.isFinite(tlAudio.duration)) {

        tlAudio.currentTime =
            (tlProgress.value / 100) * tlAudio.duration;

    }

});

// Volume control

tlVolume.addEventListener("input", () => {
    tlAudio.volume = Number(tlVolume.value);
});

// Automatically play the next track

tlAudio.addEventListener("ended", () => {
    loadTrack(currentTrack + 1, true);
});

// Animated decorative waveform

function animateMusicWave() {

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    waveBars.forEach((bar, i) => {

        if (tlAudio.paused || reducedMotion) {

            bar.style.height = "8px";

        } else {

            const height = 8 + Math.abs(
                Math.sin(Date.now() / 180 + i * 0.6)
                * Math.cos(i * 0.2)
            ) * 65;

            bar.style.height = height + "px";

        }

    });

}

setInterval(animateMusicWave, 80);


// ========================================
// THEN & NOW EXHIBITION
// ========================================

const landmarks = [
    {
        period: "ANCIENT EGYPT / C. 2560 BC",
        title: "The Great Pyramid of Giza",
        description: "Originally covered in smooth white limestone, the Great Pyramid would have appeared dramatically different from the weathered stone monument we see today. Much of its outer casing has been lost over the centuries.",
        then: "images/pyramid-then.jpg",
        now: "images/pyramid-now.jpg"
    },
    {
        period: "ANCIENT ROME / 80 AD",
        title: "The Colosseum",
        description: "Once a magnificent amphitheatre capable of holding tens of thousands of spectators, the Colosseum hosted gladiatorial contests and public spectacles. Earthquakes and the removal of building materials gradually transformed its appearance.",
        then: "images/colosseum-then.jpg",
        now: "images/colosseum-now.jpg"
    },
    {
        period: "ANCIENT GREECE / 447–432 BC",
        title: "The Parthenon",
        description: "Dedicated to the goddess Athena, the Parthenon originally featured elaborate sculptures and colourful architectural details. Centuries of conflict, weathering and structural damage have shaped the monument visible today.",
        then: "images/parthenon-then.jpg",
        now: "images/parthenon-now.jpg"
    }
];

const compareView = document.getElementById("tl-compare-view");
const compareSlider = document.getElementById("tl-compare-slider");
const landmarkTabs = document.querySelectorAll(".tl-landmark-tab");

// Update the comparison divider

function updateComparison() {
    compareView.style.setProperty(
        "--position",
        compareSlider.value + "%"
    );

    compareSlider.setAttribute(
        "aria-valuetext",
        compareSlider.value + "% historical reconstruction visible"
    );
}

compareSlider.addEventListener("input", updateComparison);

// Change the selected landmark

function loadLandmark(index) {

    const landmark = landmarks[index];

    const thenImage = document.getElementById("tl-image-then");
    const nowImage = document.getElementById("tl-image-now");

    thenImage.src = landmark.then;
    thenImage.alt = "Historical reconstruction of " + landmark.title;

    nowImage.src = landmark.now;
    nowImage.alt = landmark.title + " today";

    document.getElementById("tl-landmark-period").textContent =
        landmark.period;

    document.getElementById("tl-landmark-title").textContent =
        landmark.title;

    document.getElementById("tl-landmark-description").textContent =
        landmark.description;

    // Reset the slider to the centre

    compareSlider.value = 50;
    updateComparison();

    // Update the active landmark button

    landmarkTabs.forEach((tab, i) => {

        tab.classList.toggle("active", i === index);
        tab.setAttribute("aria-pressed", i === index);

    });
}

// Landmark button interactions

landmarkTabs.forEach(tab => {

    tab.addEventListener("click", () => {
        loadLandmark(Number(tab.dataset.landmark));
    });

});

// Initialise the comparison

updateComparison();

// Timeline scroll reveal

if ("IntersectionObserver" in window) {

    const timelineObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    timelineObserver.unobserve(entry.target);
                }

            });

        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".tl-event").forEach(event => {
        event.classList.add("tl-reveal");
        timelineObserver.observe(event);
    });

}