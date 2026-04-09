// GeoJSON for Royce Hall, UCLA
var royceHallData = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "name": "Royce Hall"
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [-118.44196, 34.07380],
          [-118.44110, 34.07380],
          [-118.44110, 34.07325],
          [-118.44196, 34.07325],
          [-118.44196, 34.07380]
        ]]
      }
    }
  ]
};

// Add GeoJSON layer to map
L.geoJSON(royceHallData, {
  style: {
    color: '#2054A5',
    weight: 2,
    fillColor: '#2054A5',
    fillOpacity: 0.3
  },
  onEachFeature: function(feature, layer) {
    if (feature.properties && feature.properties.name) {
      layer.bindPopup('<strong>' + feature.properties.name + '</strong><br>Iconic Romanesque building at UCLA, built in 1929.');
    }
  }
}).addTo(map);
