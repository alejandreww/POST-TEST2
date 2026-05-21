var wms_layers = [];


        var lyr_Positronretina_0 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_Dissolved_1 = new ol.format.GeoJSON();
var features_Dissolved_1 = format_Dissolved_1.readFeatures(json_Dissolved_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Dissolved_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Dissolved_1.addFeatures(features_Dissolved_1);
var lyr_Dissolved_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Dissolved_1, 
                style: style_Dissolved_1,
                popuplayertitle: 'Dissolved',
                interactive: false,
                title: '<img src="styles/legend/Dissolved_1.png" /> Dissolved'
            });
var format_jalan_clean_2 = new ol.format.GeoJSON();
var features_jalan_clean_2 = format_jalan_clean_2.readFeatures(json_jalan_clean_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_clean_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_clean_2.addFeatures(features_jalan_clean_2);
var lyr_jalan_clean_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_clean_2, 
                style: style_jalan_clean_2,
                popuplayertitle: 'jalan_clean',
                interactive: false,
                title: '<img src="styles/legend/jalan_clean_2.png" /> jalan_clean'
            });
var format_halte_pt_3 = new ol.format.GeoJSON();
var features_halte_pt_3 = format_halte_pt_3.readFeatures(json_halte_pt_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_halte_pt_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_halte_pt_3.addFeatures(features_halte_pt_3);
var lyr_halte_pt_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_halte_pt_3, 
                style: style_halte_pt_3,
                popuplayertitle: 'halte_pt',
                interactive: true,
                title: '<img src="styles/legend/halte_pt_3.png" /> halte_pt'
            });

lyr_Positronretina_0.setVisible(true);lyr_Dissolved_1.setVisible(true);lyr_jalan_clean_2.setVisible(true);lyr_halte_pt_3.setVisible(true);
var layersList = [lyr_Positronretina_0,lyr_Dissolved_1,lyr_jalan_clean_2,lyr_halte_pt_3];
lyr_Dissolved_1.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Jangkauan': 'Jangkauan', 'full_id': 'full_id', 'Kecamatan': 'Kecamatan', 'Kelurahan': 'Kelurahan', 'Jangkauan_2': 'Jangkauan_2', 'Luas_Ha': 'Luas_Ha', 'Luas_Terjangkau': 'Luas_Terjangkau', 'Persentase_Terjangkau': 'Persentase_Terjangkau', 'Persentase_Tidak Terjangkau': 'Persentase_Tidak Terjangkau', });
lyr_jalan_clean_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'bridge': 'bridge', 'tunnel': 'tunnel', 'width': 'width', 'highway': 'highway', 'surface': 'surface', 'railway': 'railway', 'layer': 'layer', 'oneway': 'oneway', 'name': 'name', 'smoothness': 'smoothness', });
lyr_halte_pt_3.set('fieldAliases', {'Nama_Halte': 'Nama_Halte', 'Keterangan': 'Keterangan', 'Sumber': 'Sumber', 'Jangkauan': 'Jangkauan', 'Rute Dilay': 'Rute Dilay', 'Rute_Layan': 'Rute_Layan', 'Destinasi': 'Destinasi', });
lyr_Dissolved_1.set('fieldImages', {'Nama_Halte': '', 'Keterangan': '', 'Sumber': '', 'Jangkauan': '', 'full_id': '', 'Kecamatan': '', 'Kelurahan': '', 'Jangkauan_2': '', 'Luas_Ha': '', 'Luas_Terjangkau': '', 'Persentase_Terjangkau': '', 'Persentase_Tidak Terjangkau': '', });
lyr_jalan_clean_2.set('fieldImages', {'fid': '', 'osm_id': '', 'bridge': '', 'tunnel': '', 'width': '', 'highway': '', 'surface': '', 'railway': '', 'layer': '', 'oneway': '', 'name': '', 'smoothness': '', });
lyr_halte_pt_3.set('fieldImages', {'Nama_Halte': 'TextEdit', 'Keterangan': 'TextEdit', 'Sumber': 'TextEdit', 'Jangkauan': 'TextEdit', 'Rute Dilay': 'TextEdit', 'Rute_Layan': 'TextEdit', 'Destinasi': 'TextEdit', });
lyr_Dissolved_1.set('fieldLabels', {'Nama_Halte': 'no label', 'Keterangan': 'no label', 'Sumber': 'no label', 'Jangkauan': 'no label', 'full_id': 'no label', 'Kecamatan': 'no label', 'Kelurahan': 'no label', 'Jangkauan_2': 'no label', 'Luas_Ha': 'no label', 'Luas_Terjangkau': 'no label', 'Persentase_Terjangkau': 'no label', 'Persentase_Tidak Terjangkau': 'no label', });
lyr_jalan_clean_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'width': 'no label', 'highway': 'no label', 'surface': 'no label', 'railway': 'no label', 'layer': 'no label', 'oneway': 'no label', 'name': 'no label', 'smoothness': 'no label', });
lyr_halte_pt_3.set('fieldLabels', {'Nama_Halte': 'header label - always visible', 'Keterangan': 'hidden field', 'Sumber': 'hidden field', 'Jangkauan': 'hidden field', 'Rute Dilay': 'hidden field', 'Rute_Layan': 'inline label - always visible', 'Destinasi': 'inline label - always visible', });
lyr_halte_pt_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});