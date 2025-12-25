// ========== GLOBAL STATE ==========
let map;
let markers = L.markerClusterGroup({
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    zoomToBoundsOnClick: true,
    maxClusterRadius: 50,
    animate: true,
    animateAddingMarkers: true
});
let userLocationMarker = null;
let deliverySimulationMarker = null;
let currentRoute = null;
let selectedCities = [];
let isTracking = false;
let isNavigating = false;
let navigationWatchId = null;
let destinationCity = null;

// Layer groups for different features
let radarLayer = L.layerGroup();
let trafficLightLayer = L.layerGroup();
let tollLayer = L.layerGroup();
let airportLayer = L.layerGroup();
let seaportLayer = L.layerGroup();
let railwayLayer = L.layerGroup();

// Current transport mode
let currentTransportMode = 'car';


// ========== MAP INITIALIZATION ==========
function initMap() {
    // Initialize map centered on Côte d'Ivoire
    map = L.map('map', {
        zoomControl: false
    }).setView([7.5400, -5.5471], 7);

    // Add tile layer (Dark mode aesthetic)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
        maxZoom: 19
    }).addTo(map);

    // Add zoom control to top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Add all feature layers
    radarLayer.addTo(map);
    trafficLightLayer.addTo(map);
    tollLayer.addTo(map);
    airportLayer.addTo(map);
    seaportLayer.addTo(map);
    railwayLayer.addTo(map);

    // Initialize features
    addCityMarkers();
    addRadars();
    addTrafficLights();
    addTollStations();
    addAirports();
    addSeaports();
    addRailwayStations();
    addRailwayLines();
    populateCityList();
    setupEventListeners();
}

// ========== CITY MARKERS ==========
function addCityMarkers() {
    cities.forEach(city => {
        const icon = getCityIcon(city.type);

        const marker = L.marker([city.lat, city.lng], { icon })
            .bindPopup(createPopupContent(city))
            .on('click', () => handleCityClick(city));

        markers.addLayer(marker);
    });

    map.addLayer(markers);
}

function getCityIcon(type) {
    const colors = {
        capital: '#FF8C00',
        regional: '#fbbf24',
        town: '#22d3ee'
    };

    const sizes = {
        capital: 14,
        regional: 10,
        town: 8
    };

    return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
            width: ${sizes[type]}px;
            height: ${sizes[type]}px;
            background: ${colors[type]};
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 0 10px ${colors[type]};
        "></div>`,
        iconSize: [sizes[type], sizes[type]]
    });
}

function createPopupContent(city) {
    return `
        <div style="font-family: Inter; min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; color: #FF8C00; font-size: 16px;">${city.name}</h3>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Population:</strong> ${city.population}</p>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Région:</strong> ${city.region}</p>
            <p style="margin: 4px 0; font-size: 12px;"><strong>Zone:</strong> ${city.zone}</p>
        </div>
    `;
}

// ========== RADARS ==========
function addRadars() {
    radars.forEach(radar => {
        const icon = L.divIcon({
            className: 'radar-icon',
            html: `<div style="
                width: 24px;
                height: 24px;
                background: #ef4444;
                border: 2px solid white;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 14px;
                box-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
            ">📷</div>`,
            iconSize: [24, 24]
        });

        L.marker([radar.lat, radar.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter;">
                    <h4 style="margin: 0 0 8px 0; color: #ef4444;">🚨 ${radar.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Type:</strong> ${radar.type}</p>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Limite:</strong> ${radar.limit} km/h</p>
                </div>
            `)
            .addTo(radarLayer);
    });
}

// ========== TRAFFIC LIGHTS ==========
function addTrafficLights() {
    trafficLights.forEach(light => {
        const icon = L.divIcon({
            className: 'traffic-light-icon',
            html: `<div style="
                width: 20px;
                height: 20px;
                background: linear-gradient(to bottom, #ef4444, #fbbf24, #10b981);
                border: 2px solid white;
                border-radius: 50%;
                box-shadow: 0 0 8px rgba(251, 191, 36, 0.6);
            "></div>`,
            iconSize: [20, 20]
        });

        L.marker([light.lat, light.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter;">
                    <h4 style="margin: 0 0 8px 0; color: #fbbf24;">🚦 ${light.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Zone:</strong> ${light.zone}</p>
                </div>
            `)
            .addTo(trafficLightLayer);
    });
}

// ========== TOLL STATIONS ==========
function addTollStations() {
    tollStations.forEach(toll => {
        const icon = L.divIcon({
            className: 'toll-icon',
            html: `<div style="
                width: 26px;
                height: 26px;
                background: #10b981;
                border: 2px solid white;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 16px;
                box-shadow: 0 0 10px rgba(16, 185, 129, 0.5);
            ">💰</div>`,
            iconSize: [26, 26]
        });

        L.marker([toll.lat, toll.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter; min-width: 220px;">
                    <h4 style="margin: 0 0 8px 0; color: #10b981;">💰 ${toll.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Route:</strong> ${toll.route}</p>
                    <p style="margin: 4px 0; font-size: 11px; background: rgba(16,185,129,0.1); padding: 6px; border-radius: 4px;">${toll.tarif}</p>
                </div>
            `)
            .addTo(tollLayer);
    });
}

// ========== AIRPORTS ==========
function addAirports() {
    airports.forEach(airport => {
        const color = airport.type === 'international' ? '#8b5cf6' : '#a78bfa';
        const icon = L.divIcon({
            className: 'airport-icon',
            html: `<div style="
                width: 28px;
                height: 28px;
                background: ${color};
                border: 2px solid white;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 16px;
                box-shadow: 0 0 12px rgba(139, 92, 246, 0.6);
            ">✈️</div>`,
            iconSize: [28, 28]
        });

        L.marker([airport.lat, airport.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter; min-width: 220px;">
                    <h4 style="margin: 0 0 8px 0; color: #8b5cf6;">✈️ ${airport.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Code:</strong> ${airport.code}</p>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Type:</strong> ${airport.type}</p>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Piste:</strong> ${airport.runway}</p>
                    <p style="margin: 4px 0; font-size: 11px; color: #94A3B8;">${airport.info}</p>
                </div>
            `)
            .addTo(airportLayer);
    });
}

// ========== SEAPORTS ==========
function addSeaports() {
    seaports.forEach(port => {
        const color = port.type === 'major' ? '#06b6d4' : '#67e8f9';
        const size = port.type === 'major' ? 30 : 24;
        const icon = L.divIcon({
            className: 'seaport-icon',
            html: `<div style="
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border: 2px solid white;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: ${size === 30 ? 18 : 14}px;
                box-shadow: 0 0 12px rgba(6, 182, 212, 0.6);
            ">🚢</div>`,
            iconSize: [size, size]
        });

        L.marker([port.lat, port.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter; min-width: 220px;">
                    <h4 style="margin: 0 0 8px 0; color: #06b6d4;">🚢 ${port.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Type:</strong> ${port.type === 'major' ? 'Port majeur' : 'Port secondaire'}</p>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Capacité:</strong> ${port.capacity}</p>
                    <p style="margin: 4px 0; font-size: 11px; color: #94A3B8;">${port.info}</p>
                </div>
            `)
            .addTo(seaportLayer);
    });
}

// ========== RAILWAY STATIONS ==========
function addRailwayStations() {
    railwayStations.forEach(station => {
        const icon = L.divIcon({
            className: 'railway-icon',
            html: `<div style="
                width: 24px;
                height: 24px;
                background: #ec4899;
                border: 2px solid white;
                border-radius: 4px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 14px;
                box-shadow: 0 0 10px rgba(236, 72, 153, 0.6);
            ">🚂</div>`,
            iconSize: [24, 24]
        });

        L.marker([station.lat, station.lng], { icon })
            .bindPopup(`
                <div style="font-family: Inter; min-width: 200px;">
                    <h4 style="margin: 0 0 8px 0; color: #ec4899;">🚂 ${station.name}</h4>
                    <p style="margin: 4px 0; font-size: 12px;"><strong>Ligne:</strong> ${station.line}</p>
                    <p style="margin: 4px 0; font-size: 11px; color: #94A3B8;">${station.info}</p>
                </div>
            `)
            .addTo(railwayLayer);
    });
}

// ========== RAILWAY LINES ==========
function addRailwayLines() {
    railwayLines.forEach(line => {
        L.polyline(line.points, {
            color: '#ec4899',
            weight: 3,
            opacity: 0.7,
            dashArray: '8, 12',
            lineJoin: 'round'
        }).bindPopup(`
            <div style="font-family: Inter;">
                <h4 style="margin: 0 0 8px 0; color: #ec4899;">🚂 ${line.name}</h4>
                <p style="margin: 4px 0; font-size: 12px;"><strong>Longueur:</strong> ${line.length}</p>
                <p style="margin: 4px 0; font-size: 11px; color: #94A3B8;">${line.info}</p>
            </div>
        `).addTo(railwayLayer);
    });
}

// ========== CITY LIST ==========
function populateCityList() {
    const cityList = document.getElementById('cityList');

    cities.slice(0, 15).forEach(city => {
        const item = document.createElement('div');
        item.className = 'city-item';
        item.innerHTML = `
            <div class="city-item-name">${city.name}</div>
            <div class="city-item-region">${city.region}</div>
        `;
        item.addEventListener('click', () => {
            map.flyTo([city.lat, city.lng], 12);
            handleCityClick(city);
        });
        cityList.appendChild(item);
    });
}

// ========== CITY CLICK HANDLER ==========
function handleCityClick(city) {
    // Show info panel
    document.getElementById('infoPanel').classList.remove('hidden');
    document.getElementById('cityName').textContent = city.name;
    document.getElementById('cityPopulation').textContent = city.population;
    document.getElementById('cityRegion').textContent = city.region;
    document.getElementById('cityDepartment').textContent = city.department;
    document.getElementById('cityZone').textContent = city.zone;
    document.getElementById('cityLogistics').textContent = city.logistics;

    // Handle route selection
    if (selectedCities.length < 2) {
        selectedCities.push(city);

        if (selectedCities.length === 2) {
            drawRoute(selectedCities[0], selectedCities[1]);
        }
    }
}

// ========== ROUTE DRAWING ==========
function drawRoute(city1, city2) {
    // Clear existing route
    if (currentRoute) {
        map.removeLayer(currentRoute);
    }

    const latlngs = [
        [city1.lat, city1.lng],
        [city2.lat, city2.lng]
    ];

    // Create animated polyline
    currentRoute = L.polyline(latlngs, {
        color: '#009639',
        weight: 5,
        opacity: 0.9,
        dashArray: '15, 10',
        lineJoin: 'round',
        lineCap: 'round',
        smoothFactor: 1.5
    }).addTo(map);

    // Animate the route drawing
    animatePolyline(currentRoute);

    // Calculate distance
    const distance = calculateDistance(city1.lat, city1.lng, city2.lat, city2.lng);
    const mode = transportModes[currentTransportMode];
    const time = Math.round((distance / mode.speed) * 60); // in minutes

    // Update route color based on transport mode
    currentRoute.setStyle({ color: mode.color });

    // Show route panel
    document.getElementById('routePanel').classList.remove('hidden');
    document.getElementById('routeDistance').textContent = `${distance.toFixed(1)} km`;
    document.getElementById('routeTime').textContent = `${time} min (${mode.name})`;
    document.getElementById('routeFrom').textContent = city1.name;
    document.getElementById('routeTo').textContent = city2.name;

    // Smooth zoom to route
    setTimeout(() => {
        map.flyToBounds(currentRoute.getBounds(), {
            padding: [80, 80],
            duration: 1.5,
            easeLinearity: 0.25
        });
    }, 100);
}

// Animate polyline drawing
function animatePolyline(polyline) {
    const path = polyline._path;
    if (!path) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = length + ' ' + length;
    path.style.strokeDashoffset = length;

    requestAnimationFrame(() => {
        path.style.transition = 'stroke-dashoffset 2s ease-in-out';
        path.style.strokeDashoffset = '0';
    });
}

// Haversine formula for distance calculation
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// ========== LIVE TRACKING ==========
function toggleTracking() {
    const btn = document.getElementById('trackLocationBtn');
    const icon = document.getElementById('trackIcon');

    if (!isTracking) {
        if (navigator.geolocation) {
            navigator.geolocation.watchPosition(
                position => {
                    const { latitude, longitude } = position.coords;
                    updateUserLocation(latitude, longitude);
                },
                error => {
                    alert('Impossible d\'obtenir votre position. Vérifiez les autorisations.');
                    console.error(error);
                },
                { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
            );

            isTracking = true;
            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            btn.textContent = '✓ Suivi Actif';
            icon.textContent = '✓';
        } else {
            alert('La géolocalisation n\'est pas supportée par votre navigateur.');
        }
    } else {
        if (userLocationMarker) {
            map.removeLayer(userLocationMarker);
            userLocationMarker = null;
        }
        isTracking = false;
        btn.style.background = 'linear-gradient(135deg, #FF8C00, #ff6b00)';
        btn.innerHTML = '<span id="trackIcon">📍</span> Activer ma Position';
    }
}

function updateUserLocation(lat, lng) {
    const icon = L.divIcon({
        className: 'user-location-icon',
        html: `<div style="
            width: 20px;
            height: 20px;
            background: #3b82f6;
            border: 3px solid white;
            border-radius: 50%;
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
        "></div>
        <div style="
            position: absolute;
            top: -4px;
            left: -4px;
            width: 28px;
            height: 28px;
            border: 2px solid #3b82f6;
            border-radius: 50%;
            animation: sonar 2s ease-out infinite;
            opacity: 0;
        "></div>`,
        iconSize: [20, 20]
    });

    if (userLocationMarker) {
        // Smooth position update
        userLocationMarker.setLatLng([lat, lng], {
            animate: true,
            duration: 1
        });
    } else {
        userLocationMarker = L.marker([lat, lng], { icon })
            .bindPopup('📍 Votre Position')
            .addTo(map);

        map.flyTo([lat, lng], 13, {
            duration: 1.5,
            easeLinearity: 0.25
        });
    }
}

// Add sonar animation CSS dynamically
if (!document.getElementById('sonar-animation')) {
    const style = document.createElement('style');
    style.id = 'sonar-animation';
    style.textContent = `
        @keyframes sonar {
            0% {
                transform: scale(0.8);
                opacity: 1;
            }
            100% {
                transform: scale(2.5);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== DELIVERY SIMULATION ==========
function simulateDelivery() {
    if (deliverySimulationMarker) {
        map.removeLayer(deliverySimulationMarker);
    }

    // Random route: Abidjan to a random city
    const startCity = cities.find(c => c.name === "Abidjan");
    const endCity = cities[Math.floor(Math.random() * cities.length)];

    const icon = L.divIcon({
        className: 'delivery-icon',
        html: `<div style="
            width: 32px;
            height: 32px;
            background: #009639;
            border: 3px solid white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 0 20px rgba(0, 150, 57, 0.8);
        ">🚚</div>`,
        iconSize: [32, 32]
    });

    deliverySimulationMarker = L.marker([startCity.lat, startCity.lng], { icon })
        .bindPopup(`🚚 Livraison en cours vers ${endCity.name}`)
        .addTo(map);

    // Animate movement
    animateMarker(deliverySimulationMarker, startCity, endCity, 5000);

    alert(`🚚 Simulation de livraison: ${startCity.name} → ${endCity.name}`);
}

function animateMarker(marker, start, end, duration) {
    const startTime = Date.now();

    function frame() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const lat = start.lat + (end.lat - start.lat) * progress;
        const lng = start.lng + (end.lng - start.lng) * progress;

        marker.setLatLng([lat, lng]);

        if (progress < 1) {
            requestAnimationFrame(frame);
        }
    }

    frame();
}

// ========== SEARCH ==========
function setupSearch() {
    const searchInput = document.getElementById('searchInput');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        if (query.length < 2) return;

        const results = cities.filter(city =>
            city.name.toLowerCase().includes(query) ||
            city.region.toLowerCase().includes(query)
        );

        if (results.length > 0) {
            const city = results[0];
            map.flyTo([city.lat, city.lng], 12);
            handleCityClick(city);
        }
    });
}

// ========== NAVIGATION MODE ==========
function startNavigation() {
    const btn = document.getElementById('startNavigationBtn');
    const navStatus = document.getElementById('navigationStatus');

    if (!isNavigating) {
        // Check if user has location tracking enabled
        if (!isTracking || !userLocationMarker) {
            alert('Veuillez d\'abord activer votre position GPS !');
            return;
        }

        // Check if a destination is selected
        if (selectedCities.length === 0) {
            alert('Veuillez sélectionner une ville de destination !');
            return;
        }

        destinationCity = selectedCities[selectedCities.length - 1];
        isNavigating = true;

        // Update UI
        btn.style.background = 'linear-gradient(135deg, #059669, #047857)';
        btn.textContent = '⏸ Arrêter Navigation';
        navStatus.classList.remove('hidden');
        map.classList.add('navigating');

        // Start navigation updates
        startNavigationUpdates();

        alert(`🧭 Navigation vers ${destinationCity.name} démarrée !`);
    } else {
        stopNavigation();
    }
}

function stopNavigation() {
    const btn = document.getElementById('startNavigationBtn');
    const navStatus = document.getElementById('navigationStatus');

    isNavigating = false;
    destinationCity = null;

    btn.style.background = 'linear-gradient(135deg, var(--green), #007a2c)';
    btn.textContent = '🧭 Mode Navigation';
    navStatus.classList.add('hidden');
    map.classList.remove('navigating');
}

function startNavigationUpdates() {
    if (!destinationCity || !userLocationMarker) return;

    const updateNavigation = () => {
        if (!isNavigating) return;

        const userPos = userLocationMarker.getLatLng();
        const destPos = [destinationCity.lat, destinationCity.lng];

        // Calculate distance and bearing
        const distance = calculateDistance(userPos.lat, userPos.lng, destPos[0], destPos[1]);
        const bearing = calculateBearing(userPos.lat, userPos.lng, destPos[0], destPos[1]);

        // Update UI
        document.getElementById('distanceToDestination').textContent =
            `Distance: ${distance.toFixed(2)} km | ETA: ${Math.round(distance / 60 * 60)} min`;

        document.getElementById('nextTurn').textContent =
            getDirectionText(bearing);

        // Rotate compass
        const compass = document.getElementById('compass');
        compass.style.transform = `rotate(${bearing}deg)`;

        // Check if arrived (within 100m)
        if (distance < 0.1) {
            alert(`🎉 Vous êtes arrivé à ${destinationCity.name} !`);
            stopNavigation();
            return;
        }

        // Update every 3 seconds
        setTimeout(updateNavigation, 3000);
    };

    updateNavigation();
}

function calculateBearing(lat1, lon1, lat2, lon2) {
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const y = Math.sin(dLon) * Math.cos(lat2 * Math.PI / 180);
    const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
        Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos(dLon);
    const bearing = Math.atan2(y, x) * 180 / Math.PI;
    return (bearing + 360) % 360;
}

function getDirectionText(bearing) {
    const directions = [
        { min: 337.5, max: 360, text: '⬆️ Continuez tout droit (Nord)' },
        { min: 0, max: 22.5, text: '⬆️ Continuez tout droit (Nord)' },
        { min: 22.5, max: 67.5, text: '↗️ Tournez légèrement à droite (Nord-Est)' },
        { min: 67.5, max: 112.5, text: '➡️ Tournez à droite (Est)' },
        { min: 112.5, max: 157.5, text: '↘️ Tournez à droite (Sud-Est)' },
        { min: 157.5, max: 202.5, text: '⬇️ Faites demi-tour (Sud)' },
        { min: 202.5, max: 247.5, text: '↙️ Tournez à gauche (Sud-Ouest)' },
        { min: 247.5, max: 292.5, text: '⬅️ Tournez à gauche (Ouest)' },
        { min: 292.5, max: 337.5, text: '↖️ Tournez légèrement à gauche (Nord-Ouest)' }
    ];

    const direction = directions.find(d => bearing >= d.min && bearing < d.max);
    return direction ? direction.text : '⬆️ Continuez tout droit';
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
    document.getElementById('trackLocationBtn').addEventListener('click', toggleTracking);
    document.getElementById('startNavigationBtn').addEventListener('click', startNavigation);
    document.getElementById('simulateDeliveryBtn').addEventListener('click', simulateDelivery);
    document.getElementById('closeInfo').addEventListener('click', () => {
        document.getElementById('infoPanel').classList.add('hidden');
    });
    document.getElementById('closeRoute').addEventListener('click', () => {
        document.getElementById('routePanel').classList.add('hidden');
        if (currentRoute) {
            map.removeLayer(currentRoute);
            currentRoute = null;
        }
        selectedCities = [];
    });
    document.getElementById('clearRouteBtn').addEventListener('click', () => {
        document.getElementById('routePanel').classList.add('hidden');
        if (currentRoute) {
            map.removeLayer(currentRoute);
            currentRoute = null;
        }
        selectedCities = [];
    });

    setupSearch();

    // Transport mode selector
    document.getElementById('transportMode').addEventListener('change', (e) => {
        currentTransportMode = e.target.value;
        const mode = transportModes[currentTransportMode];

        // Update current route if exists
        if (currentRoute) {
            currentRoute.setStyle({ color: mode.color });

            // Recalculate time
            if (selectedCities.length === 2) {
                const distance = calculateDistance(
                    selectedCities[0].lat, selectedCities[0].lng,
                    selectedCities[1].lat, selectedCities[1].lng
                );
                const time = Math.round((distance / mode.speed) * 60);
                document.getElementById('routeTime').textContent = `${time} min (${mode.name})`;
            }
        }
    });

    // Infrastructure layer toggles
    document.getElementById('toggleAirports').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(airportLayer);
        } else {
            map.removeLayer(airportLayer);
        }
    });

    document.getElementById('toggleSeaports').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(seaportLayer);
        } else {
            map.removeLayer(seaportLayer);
        }
    });

    document.getElementById('toggleRailway').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(railwayLayer);
        } else {
            map.removeLayer(railwayLayer);
        }
    });

    document.getElementById('toggleRadars').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(radarLayer);
        } else {
            map.removeLayer(radarLayer);
        }
    });

    document.getElementById('toggleTrafficLights').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(trafficLightLayer);
        } else {
            map.removeLayer(trafficLightLayer);
        }
    });

    document.getElementById('toggleTolls').addEventListener('change', (e) => {
        if (e.target.checked) {
            map.addLayer(tollLayer);
        } else {
            map.removeLayer(tollLayer);
        }
    });
}

// ========== INITIALIZE ON LOAD ==========
window.addEventListener('load', initMap);
