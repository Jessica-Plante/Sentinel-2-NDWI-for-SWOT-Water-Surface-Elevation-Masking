// Define the region of interest
var roi = geometry

// Load a Sentinel-2 image collection
var collection = ee.ImageCollection('COPERNICUS/S2')
    .filterBounds(roi)
    .filterDate('2024-07-10', '2024-07-12') // Adjust dates as needed
    .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 20)) // Filter by cloud coverage
    .sort('CLOUDY_PIXEL_PERCENTAGE');

// Select the first available image
var image = collection.first();

// Get the full name of the image (system:index)
var imageName = image.get('system:index');
print('Nom complet de l’image :', imageName);

// Get the image acquisition date
var imageDate = image.date().format('YYYY-MM-dd');
print('Date dacquisition de limage :', imageDate);

// Compute NDWI: (Green - NIR) / (Green + NIR)
var ndwi = image.normalizedDifference(['B3', 'B8']).rename('NDWI');

// Add the NDWI image to the map
Map.centerObject(roi, 10);
Map.addLayer(ndwi, {min: -1, max: 1, palette: ['white', 'blue']}, 'NDWI');

// Export the NDWI image to Google Drive
Export.image.toDrive({
    image: ndwi,
    description: 'NDWI_id',
    scale: 10,
    region: roi,
    fileFormat: 'GeoTIFF'
});
