// Map setup — UCLA campus
var map = L.map('map', {
  center: [34.0689, -118.4452],
  zoom: 16,
});

// Base tile layer (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 19,
}).addTo(map);
