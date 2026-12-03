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