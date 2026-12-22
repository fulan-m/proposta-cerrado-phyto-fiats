var ponto = ee.Geometry.Point(-48.061955, -20.638543).buffer(2500);

var S2_before = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED").filterDate('2024-08-31', '2024-09-05').map(function(i){return i.clip(ponto)});
var S2_after = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED").filterDate('2024-09-07', '2024-09-11').map(function(i){return i.clip(ponto)});

var visualization_scar = {
  min: 0,
  max: 5000,
  bands: ['B12', 'B8A', 'B2'],
};

var visualization_burn = {
  min: 0,
  max: 5000,
  bands: ['B8A', 'B11', 'B12'],
};

Map.addLayer(S2_before, visualization_scar, "Before_Scar");
Map.addLayer(S2_after, visualization_scar, "After_Scar");
Map.addLayer(S2_before, visualization_burn, "Before_Burn");
Map.addLayer(S2_after, visualization_burn, "After_Burn");

Map.centerObject(ponto);
Map.addLayer(ponto);
