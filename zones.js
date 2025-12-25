// Delivery Zones for Côte d'Ivoire
const deliveryZones = [
    {
        name: "Zone Sud",
        color: "#3b82f6",
        cities: ["Abidjan", "Grand-Bassam", "Dabou", "Jacqueville", "Agboville", "Divo", "Grand-Lahou", "Adzopé", "Sikensi", "Tiassalé"]
    },
    {
        name: "Zone Centre",
        color: "#f59e0b",
        cities: ["Yamoussoukro", "Bouaké", "Toumodi", "Dimbokro", "Tiébissou", "Bocanda"]
    },
    {
        name: "Zone Nord",
        color: "#8b5cf6",
        cities: ["Korhogo", "Ferkessédougou", "Boundiali", "Tengrela", "Katiola"]
    },
    {
        name: "Zone Ouest",
        color: "#10b981",
        cities: ["Man", "Daloa", "San-Pédro", "Soubré", "Sassandra", "Danané", "Duékoué", "Bangolo", "Tabou", "Issia", "Vavoua"]
    },
    {
        name: "Zone Est",
        color: "#ec4899",
        cities: ["Abengourou", "Bondoukou", "Bouna", "Tanda", "Daoukro", "Bongouanou", "Arrah"]
    },
    {
        name: "Zone Centre-Ouest",
        color: "#06b6d4",
        cities: ["Gagnoa", "Oumé", "Sinfra", "Zuénoula", "Mankono", "Séguéla", "Lakota"]
    },
    {
        name: "Zone Nord-Ouest",
        color: '#eab308',
        cities: ["Odienné", "Touba"]
    }
];

// Radars de vitesse (Speed Cameras)
const radars = [
    { name: "Radar Anyama", lat: 5.4950, lng: -3.9889, limit: 90, type: "fixe" },
    { name: "Radar Autoroute du Nord", lat: 5.4500, lng: -4.0200, limit: 110, type: "fixe" },
    { name: "Radar Pont Houphouët-Boigny", lat: 5.3280, lng: -4.0120, limit: 70, type: "fixe" },
    { name: "Radar Abidjan-Yamoussoukro (Azaguié)", lat: 5.6331, lng: -4.0881, limit: 110, type: "fixe" },
    { name: "Radar Abidjan-Yamoussoukro (Sikensi)", lat: 5.6756, lng: -4.5644, limit: 110, type: "fixe" },
    { name: "Radar Yamoussoukro Centre", lat: 6.8200, lng: -5.2800, limit: 50, type: "mobile" },
    { name: "Radar Bouaké Nord", lat: 7.7100, lng: -5.0250, limit: 90, type: "fixe" },
    { name: "Radar Bouaké-Korhogo", lat: 8.5000, lng: -5.1000, limit: 110, type: "mobile" },
    { name: "Radar Korhogo Entrée", lat: 9.4500, lng: -5.6200, limit: 70, type: "fixe" },
    { name: "Radar Daloa Centre", lat: 6.8800, lng: -6.4450, limit: 50, type: "mobile" },
    { name: "Radar Man-Danané", lat: 7.3500, lng: -7.8000, limit: 90, type: "mobile" },
    { name: "Radar San-Pédro Port", lat: 4.7500, lng: -6.6300, limit: 50, type: "fixe" }
];

// Feux tricolores principaux (Traffic Lights)
const trafficLights = [
    { name: "Carrefour Solibra", lat: 5.3450, lng: -4.0830, zone: "Yopougon" },
    { name: "Carrefour Riviera", lat: 5.3650, lng: -3.9750, zone: "Cocody" },
    { name: "Carrefour Adjamé", lat: 5.3530, lng: -4.0230, zone: "Adjamé" },
    { name: "Carrefour Marcory", lat: 5.3080, lng: -4.0050, zone: "Marcory" },
    { name: "Carrefour Treichville", lat: 5.2920, lng: -3.9880, zone: "Treichville" },
    { name: "Carrefour Koumassi", lat: 5.2950, lng: -3.9550, zone: "Koumassi" },
    { name: "Carrefour Angré", lat: 5.3850, lng: -3.9950, zone: "Cocody" },
    { name: "Carrefour Williamsville", lat: 5.4050, lng: -3.9350, zone: "Adjamé" },
    { name: "Place de la République (Yamoussoukro)", lat: 6.8200, lng: -5.2850, zone: "Centre" },
    { name: "Carrefour Air France (Bouaké)", lat: 7.6900, lng: -5.0250, zone: "Centre" },
    { name: "Carrefour Château (Bouaké)", lat: 7.6950, lng: -5.0350, zone: "Centre" },
    { name: "Rond-point Korhogo", lat: 9.4580, lng: -5.6280, zone: "Nord" },
    { name: "Carrefour Daloa Centre", lat: 6.8770, lng: -6.4500, zone: "Ouest" },
    { name: "Carrefour Man", lat: 7.4100, lng: -7.5500, zone: "Ouest" }
];

// Péages (Toll Stations)
const tollStations = [
    {
        name: "Péage d'Azaguié",
        lat: 5.6331,
        lng: -4.0881,
        route: "A3 Abidjan-Yamoussoukro",
        tarif: "Léger: 500 FCFA, Poids lourd: 1500 FCFA"
    },
    {
        name: "Péage de Singrobo",
        lat: 6.2500,
        lng: -4.9000,
        route: "A3 Abidjan-Yamoussoukro",
        tarif: "Léger: 500 FCFA, Poids lourd: 1500 FCFA"
    },
    {
        name: "Péage de Yamoussoukro",
        lat: 6.7500,
        lng: -5.2500,
        route: "A3 vers Bouaké",
        tarif: "Léger: 500 FCFA, Poids lourd: 1500 FCFA"
    },
    {
        name: "Péage Autoroute du Nord",
        lat: 5.4200,
        lng: -4.0300,
        route: "Autoroute du Nord (Abidjan)",
        tarif: "Léger: 200 FCFA, Poids lourd: 800 FCFA"
    },
    {
        name: "Péage Songon",
        lat: 5.3200,
        lng: -4.2800,
        route: "Route Abidjan-Dabou",
        tarif: "Léger: 300 FCFA, Poids lourd: 1000 FCFA"
    },
    {
        name: "Péage Jacqueville",
        lat: 5.2400,
        lng: -4.3800,
        route: "Route Abidjan-Jacqueville",
        tarif: "Léger: 300 FCFA, Poids lourd: 1000 FCFA"
    },
    {
        name: "Péage Grand-Bassam",
        lat: 5.2500,
        lng: -3.8500,
        route: "Route Abidjan-Grand-Bassam",
        tarif: "Léger: 200 FCFA, Poids lourd: 800 FCFA"
    }
];
