# NDWI Calculation using Sentinel-2 Imagery in Google Earth Engine

## Overview

This script computes the Normalized Difference Water Index (NDWI) from Sentinel-2 imagery using Google Earth Engine (GEE). It selects the least cloudy image within a specified date range and region of interest (ROI), calculates the NDWI, and exports the resulting image to Google Drive in GeoTIFF format.

## Purpose

This script was developed to identify surface water presence using Sentinel-2 imagery and the Normalized Difference Water Index (NDWI).

## Data

- **Satellite**: Sentinel-2 (COPERNICUS/S2)
- **Bands used**:
  - B3: Green (560 nm)
  - B8: Near Infrared (842 nm)
- **Date range**: July 10-12, 2024; August 12–14, 2024; September 8-10, 2024
- **Cloud cover**: Images with less than 20% cloud cover are selected

## NDWI Formula

\[
\text{NDWI} = \frac{\text{Green} - \text{NIR}}{\text{Green} + \text{NIR}}
\]
a
## Requirements

- A [Google Earth Engine account](https://earthengine.google.com/)
- Defined region of interest (`geometry` variable)
- Internet browser with access to the Earth Engine Code Editor

## Usage Instructions

1. Go to [https://code.earthengine.google.com/](https://code.earthengine.google.com/)
2. Create a new script and paste the contents of `gee_ndwi_sentinel2.js`
3. Define the `geometry` variable to specify your region of interest (ROI).  

The region of interest (ROI) defined in this study is located along the Chilcotin River, in the Interior Plateau of British Columbia, Canada: 
```javascript
var geometry = ee.Geometry.Polygon([
  [
    [-122.99288761801435, 51.76154667133921],
    [-122.49850285238935, 51.76154667133921],
    [-122.49850285238935, 51.92952895991574],
    [-122.99288761801435, 51.92952895991574],
    [-122.99288761801435, 51.76154667133921]
  ]
]);

4.For each date or time period studied, update the date range in the .filterDate() function of the script.
