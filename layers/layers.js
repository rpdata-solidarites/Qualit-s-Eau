ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-6.028865, 8.503013, -0.275014, 12.807216]);
var wms_layers = [];


        var lyr_GoogleTerrainHybrid_0 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });
var format_Rgion_1 = new ol.format.GeoJSON();
var features_Rgion_1 = format_Rgion_1.readFeatures(json_Rgion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Rgion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rgion_1.addFeatures(features_Rgion_1);
var lyr_Rgion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rgion_1, 
                style: style_Rgion_1,
                popuplayertitle: 'Région',
                interactive: true,
                title: '<img src="styles/legend/Rgion_1.png" /> Région'
            });
var format_QuantitduNO3mgL_2 = new ol.format.GeoJSON();
var features_QuantitduNO3mgL_2 = format_QuantitduNO3mgL_2.readFeatures(json_QuantitduNO3mgL_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_QuantitduNO3mgL_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QuantitduNO3mgL_2.addFeatures(features_QuantitduNO3mgL_2);
var lyr_QuantitduNO3mgL_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QuantitduNO3mgL_2, 
                style: style_QuantitduNO3mgL_2,
                popuplayertitle: 'Quantité du NO3 mg/L',
                interactive: true,
    title: 'Quantité du NO3 mg/L<br />\
    <img src="styles/legend/QuantitduNO3mgL_2_0.png" /> Elevée (50-100)<br />\
    <img src="styles/legend/QuantitduNO3mgL_2_1.png" /> Très élevée (100-300)<br />\
    <img src="styles/legend/QuantitduNO3mgL_2_2.png" /> Critique (300-1000)<br />\
    <img src="styles/legend/QuantitduNO3mgL_2_3.png" />  Extrême (>1000)<br />' });
var format_QuantitdelASgL_3 = new ol.format.GeoJSON();
var features_QuantitdelASgL_3 = format_QuantitdelASgL_3.readFeatures(json_QuantitdelASgL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_QuantitdelASgL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QuantitdelASgL_3.addFeatures(features_QuantitdelASgL_3);
var lyr_QuantitdelASgL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QuantitdelASgL_3, 
                style: style_QuantitdelASgL_3,
                popuplayertitle: 'Quantité de l\'AS µg/L',
                interactive: true,
    title: 'Quantité de l\'AS µg/L<br />\
    <img src="styles/legend/QuantitdelASgL_3_0.png" /> Elevée (10-50<br />\
    <img src="styles/legend/QuantitdelASgL_3_1.png" /> Très élevée(50-100)<br />\
    <img src="styles/legend/QuantitdelASgL_3_2.png" /> Critique (100-300)<br />\
    <img src="styles/legend/QuantitdelASgL_3_3.png" /> Extrême/urgence sanitaire (300-450)<br />' });

lyr_GoogleTerrainHybrid_0.setVisible(true);lyr_Rgion_1.setVisible(true);lyr_QuantitduNO3mgL_2.setVisible(true);lyr_QuantitdelASgL_3.setVisible(true);
var layersList = [lyr_GoogleTerrainHybrid_0,lyr_Rgion_1,lyr_QuantitduNO3mgL_2,lyr_QuantitdelASgL_3];
lyr_Rgion_1.set('fieldAliases', {'Nom': 'Nom', });
lyr_QuantitduNO3mgL_2.set('fieldAliases', {'Région': 'Région', 'Province': 'Province', 'Commune': 'Commune', 'Village': 'Village', 'Quartier': 'Quartier', 'Type d\'ouv': 'Type d\'ouv', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'NO3 mg/L': 'NO3 mg/L', });
lyr_QuantitdelASgL_3.set('fieldAliases', {'Région': 'Région', 'Province': 'Province', 'Commune': 'Commune', 'Village': 'Village', 'Quartier': 'Quartier', 'Type d\'ouv': 'Type d\'ouv', 'Latitude': 'Latitude', 'Longitude': 'Longitude', '(µg/L)': '(µg/L)', });
lyr_Rgion_1.set('fieldImages', {'Nom': 'TextEdit', });
lyr_QuantitduNO3mgL_2.set('fieldImages', {'Région': 'TextEdit', 'Province': 'TextEdit', 'Commune': 'TextEdit', 'Village': 'TextEdit', 'Quartier': 'TextEdit', 'Type d\'ouv': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'NO3 mg/L': 'TextEdit', });
lyr_QuantitdelASgL_3.set('fieldImages', {'Région': 'TextEdit', 'Province': 'TextEdit', 'Commune': 'TextEdit', 'Village': 'TextEdit', 'Quartier': 'TextEdit', 'Type d\'ouv': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', '(µg/L)': 'TextEdit', });
lyr_Rgion_1.set('fieldLabels', {'Nom': 'header label - always visible', });
lyr_QuantitduNO3mgL_2.set('fieldLabels', {'Région': 'header label - always visible', 'Province': 'no label', 'Commune': 'no label', 'Village': 'no label', 'Quartier': 'no label', 'Type d\'ouv': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'NO3 mg/L': 'no label', });
lyr_QuantitdelASgL_3.set('fieldLabels', {'Région': 'no label', 'Province': 'no label', 'Commune': 'no label', 'Village': 'no label', 'Quartier': 'no label', 'Type d\'ouv': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', '(µg/L)': 'no label', });
lyr_QuantitdelASgL_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});