// ── Polygon: Royce Hall ──────────────────────────────────────────────────────
var polygon = L.polygon([
  [34.07380, -118.44196],
  [34.07380, -118.44110],
  [34.07325, -118.44110],
  [34.07325, -118.44196],
], {
  color: '#2054A5',
  weight: 2,
  fillColor: '#2054A5',
  fillOpacity: 0.35
}).addTo(map);

polygon.bindPopup('<strong>Royce Hall</strong><br>Iconic Romanesque Revival building at UCLA, completed in 1929.');

// ── Marker: Coffee Shop (Kerckhoff Coffee House) ─────────────────────────────
L.circle([34.07052, -118.44418], {
  radius: 20,
  color: 'brown',
  fillColor: '#8B4513',
  fillOpacity: 0.6
}).addTo(map)
  .bindPopup('<strong>Kerckhoff Coffee House</strong><br>My favorite coffee shop on campus!');
