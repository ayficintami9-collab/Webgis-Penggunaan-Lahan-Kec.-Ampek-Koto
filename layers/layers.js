var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PenggunaanLahanFix_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanFix_1 = format_PenggunaanLahanFix_1.readFeatures(json_PenggunaanLahanFix_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanFix_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanFix_1.addFeatures(features_PenggunaanLahanFix_1);
var lyr_PenggunaanLahanFix_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanFix_1, 
                style: style_PenggunaanLahanFix_1,
                popuplayertitle: 'Penggunaan Lahan Fix',
                interactive: true,
    title: 'Penggunaan Lahan Fix<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_0.png" /> Empang<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_1.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_2.png" /> Kebun Campr<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_3.png" /> kebun campur<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_4.png" /> Kebun Campur<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_5.png" /> Kebun Sawit<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_6.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_7.png" /> Lahan Kosong<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_8.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_9.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_10.png" /> Semak Belukar<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_11.png" /> Sungai<br />\
    <img src="styles/legend/PenggunaanLahanFix_1_12.png" /> <br />' });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_PenggunaanLahanFix_1.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_PenggunaanLahanFix_1];
lyr_PenggunaanLahanFix_1.set('fieldAliases', {'id': 'id', 'Jenis Tutu': 'Jenis Tutu', 'Nilai CP': 'Nilai CP', });
lyr_PenggunaanLahanFix_1.set('fieldImages', {'id': 'TextEdit', 'Jenis Tutu': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_PenggunaanLahanFix_1.set('fieldLabels', {'id': 'no label', 'Jenis Tutu': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_PenggunaanLahanFix_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});