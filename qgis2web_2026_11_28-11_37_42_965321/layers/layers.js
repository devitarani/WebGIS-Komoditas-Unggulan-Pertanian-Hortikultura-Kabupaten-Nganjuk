ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([111.564942, -7.847639, 112.329597, -7.382645]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_PetaKomoditasUnggulanTanamanHias_1 = new ol.format.GeoJSON();
var features_PetaKomoditasUnggulanTanamanHias_1 = format_PetaKomoditasUnggulanTanamanHias_1.readFeatures(json_PetaKomoditasUnggulanTanamanHias_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PetaKomoditasUnggulanTanamanHias_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaKomoditasUnggulanTanamanHias_1.addFeatures(features_PetaKomoditasUnggulanTanamanHias_1);
var lyr_PetaKomoditasUnggulanTanamanHias_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaKomoditasUnggulanTanamanHias_1, 
                style: style_PetaKomoditasUnggulanTanamanHias_1,
                popuplayertitle: 'Peta Komoditas Unggulan Tanaman Hias',
                interactive: true,
                title: '<img src="styles/legend/PetaKomoditasUnggulanTanamanHias_1.png" /> Peta Komoditas Unggulan Tanaman Hias'
            });
var format_PetaKomoditasUnggulanBiofarma_2 = new ol.format.GeoJSON();
var features_PetaKomoditasUnggulanBiofarma_2 = format_PetaKomoditasUnggulanBiofarma_2.readFeatures(json_PetaKomoditasUnggulanBiofarma_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PetaKomoditasUnggulanBiofarma_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaKomoditasUnggulanBiofarma_2.addFeatures(features_PetaKomoditasUnggulanBiofarma_2);
var lyr_PetaKomoditasUnggulanBiofarma_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaKomoditasUnggulanBiofarma_2, 
                style: style_PetaKomoditasUnggulanBiofarma_2,
                popuplayertitle: 'Peta Komoditas Unggulan Biofarma',
                interactive: true,
                title: '<img src="styles/legend/PetaKomoditasUnggulanBiofarma_2.png" /> Peta Komoditas Unggulan Biofarma'
            });
var format_PetaKomoditasUnggulanBuahBuahan_3 = new ol.format.GeoJSON();
var features_PetaKomoditasUnggulanBuahBuahan_3 = format_PetaKomoditasUnggulanBuahBuahan_3.readFeatures(json_PetaKomoditasUnggulanBuahBuahan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PetaKomoditasUnggulanBuahBuahan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaKomoditasUnggulanBuahBuahan_3.addFeatures(features_PetaKomoditasUnggulanBuahBuahan_3);
var lyr_PetaKomoditasUnggulanBuahBuahan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaKomoditasUnggulanBuahBuahan_3, 
                style: style_PetaKomoditasUnggulanBuahBuahan_3,
                popuplayertitle: 'Peta Komoditas Unggulan Buah-Buahan',
                interactive: true,
                title: '<img src="styles/legend/PetaKomoditasUnggulanBuahBuahan_3.png" /> Peta Komoditas Unggulan Buah-Buahan'
            });
var format_PetaKomoditasUnggulanSayuran_4 = new ol.format.GeoJSON();
var features_PetaKomoditasUnggulanSayuran_4 = format_PetaKomoditasUnggulanSayuran_4.readFeatures(json_PetaKomoditasUnggulanSayuran_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PetaKomoditasUnggulanSayuran_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PetaKomoditasUnggulanSayuran_4.addFeatures(features_PetaKomoditasUnggulanSayuran_4);
var lyr_PetaKomoditasUnggulanSayuran_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PetaKomoditasUnggulanSayuran_4, 
                style: style_PetaKomoditasUnggulanSayuran_4,
                popuplayertitle: 'Peta Komoditas Unggulan Sayuran',
                interactive: true,
                title: '<img src="styles/legend/PetaKomoditasUnggulanSayuran_4.png" /> Peta Komoditas Unggulan Sayuran'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_PetaKomoditasUnggulanTanamanHias_1.setVisible(false);lyr_PetaKomoditasUnggulanBiofarma_2.setVisible(false);lyr_PetaKomoditasUnggulanBuahBuahan_3.setVisible(false);lyr_PetaKomoditasUnggulanSayuran_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_PetaKomoditasUnggulanTanamanHias_1,lyr_PetaKomoditasUnggulanBiofarma_2,lyr_PetaKomoditasUnggulanBuahBuahan_3,lyr_PetaKomoditasUnggulanSayuran_4];
lyr_PetaKomoditasUnggulanTanamanHias_1.set('fieldAliases', {'kdkec': 'kdkec', 'nmkec': 'nmkec', 'Anggrek Pot ': 'Anggrek Pot ', 'Anggrek Potong': 'Anggrek Potong', 'Krisan': 'Krisan', 'Mawar': 'Mawar', 'Sedap Malam': 'Sedap Malam', 'Melati': 'Melati', 'Sri Rejeki': 'Sri Rejeki', 'Komoditas Tertinggi': 'Komoditas Tertinggi', 'Komoditas Unggulan': 'Komoditas Unggulan', 'Deskripsi': 'Deskripsi', 'Foto': 'Foto', });
lyr_PetaKomoditasUnggulanBiofarma_2.set('fieldAliases', {'kdkec': 'kdkec', 'nmkec': 'nmkec', 'Jahe': 'Jahe', 'Lengkuas': 'Lengkuas', 'Kencur': 'Kencur', 'Kunyit': 'Kunyit', 'Temulawak': 'Temulawak', 'Serai': 'Serai', 'Komoditas Tertinggi': 'Komoditas Tertinggi', 'Komoditas Unggulan': 'Komoditas Unggulan', 'Deskripsi': 'Deskripsi', 'Foto': 'Foto', });
lyr_PetaKomoditasUnggulanBuahBuahan_3.set('fieldAliases', {'kdkec': 'kdkec', 'nmkec': 'nmkec', 'Mangga': 'Mangga', 'Durian': 'Durian', 'Jeruk Siam': 'Jeruk Siam', 'Pisang': 'Pisang', 'Pepaya': 'Pepaya', 'Salak ': 'Salak ', 'Alpukat': 'Alpukat', 'Rambutan': 'Rambutan', 'Komoditas Tertinggi': 'Komoditas Tertinggi', 'Komoditas Unggulan': 'Komoditas Unggulan', 'Deskripsi': 'Deskripsi', 'Foto': 'Foto', });
lyr_PetaKomoditasUnggulanSayuran_4.set('fieldAliases', {'kdkec': 'kdkec', 'nmkec': 'nmkec', 'Bawang Merah': 'Bawang Merah', 'Cabai Besar': 'Cabai Besar', 'Cabai Keriting': 'Cabai Keriting', 'Cabai Rawit': 'Cabai Rawit', 'Kentang': 'Kentang', 'Kubis': 'Kubis', 'Tomat': 'Tomat', 'Bawang Putih': 'Bawang Putih', 'Kacang Panjang': 'Kacang Panjang', 'Petsai': 'Petsai', 'Komoditas Tertinggi': 'Komoditas Tertinggi', 'Komoditas Unggulan': 'Komoditas Unggulan', 'Deskripsi': 'Deskripsi', 'Foto': 'Foto', });
lyr_PetaKomoditasUnggulanTanamanHias_1.set('fieldImages', {'kdkec': 'TextEdit', 'nmkec': 'TextEdit', 'Anggrek Pot ': 'TextEdit', 'Anggrek Potong': 'TextEdit', 'Krisan': 'Range', 'Mawar': 'TextEdit', 'Sedap Malam': 'Range', 'Melati': 'TextEdit', 'Sri Rejeki': 'TextEdit', 'Komoditas Tertinggi': 'TextEdit', 'Komoditas Unggulan': 'TextEdit', 'Deskripsi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_PetaKomoditasUnggulanBiofarma_2.set('fieldImages', {'kdkec': 'TextEdit', 'nmkec': 'TextEdit', 'Jahe': 'TextEdit', 'Lengkuas': 'TextEdit', 'Kencur': 'TextEdit', 'Kunyit': 'TextEdit', 'Temulawak': 'TextEdit', 'Serai': 'TextEdit', 'Komoditas Tertinggi': 'TextEdit', 'Komoditas Unggulan': 'TextEdit', 'Deskripsi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_PetaKomoditasUnggulanBuahBuahan_3.set('fieldImages', {'kdkec': 'TextEdit', 'nmkec': 'TextEdit', 'Mangga': 'TextEdit', 'Durian': 'TextEdit', 'Jeruk Siam': 'TextEdit', 'Pisang': 'TextEdit', 'Pepaya': 'TextEdit', 'Salak ': 'TextEdit', 'Alpukat': 'TextEdit', 'Rambutan': 'TextEdit', 'Komoditas Tertinggi': 'TextEdit', 'Komoditas Unggulan': 'TextEdit', 'Deskripsi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_PetaKomoditasUnggulanSayuran_4.set('fieldImages', {'kdkec': 'TextEdit', 'nmkec': 'TextEdit', 'Bawang Merah': 'TextEdit', 'Cabai Besar': 'TextEdit', 'Cabai Keriting': 'TextEdit', 'Cabai Rawit': 'TextEdit', 'Kentang': 'Range', 'Kubis': 'Range', 'Tomat': 'TextEdit', 'Bawang Putih': 'Range', 'Kacang Panjang': 'TextEdit', 'Petsai': 'TextEdit', 'Komoditas Tertinggi': 'TextEdit', 'Komoditas Unggulan': 'TextEdit', 'Deskripsi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_PetaKomoditasUnggulanTanamanHias_1.set('fieldLabels', {'kdkec': 'hidden field', 'nmkec': 'inline label - always visible', 'Anggrek Pot ': 'hidden field', 'Anggrek Potong': 'hidden field', 'Krisan': 'hidden field', 'Mawar': 'hidden field', 'Sedap Malam': 'hidden field', 'Melati': 'hidden field', 'Sri Rejeki': 'hidden field', 'Komoditas Tertinggi': 'inline label - visible with data', 'Komoditas Unggulan': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_PetaKomoditasUnggulanBiofarma_2.set('fieldLabels', {'kdkec': 'hidden field', 'nmkec': 'inline label - always visible', 'Jahe': 'hidden field', 'Lengkuas': 'hidden field', 'Kencur': 'hidden field', 'Kunyit': 'hidden field', 'Temulawak': 'hidden field', 'Serai': 'hidden field', 'Komoditas Tertinggi': 'inline label - visible with data', 'Komoditas Unggulan': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_PetaKomoditasUnggulanBuahBuahan_3.set('fieldLabels', {'kdkec': 'hidden field', 'nmkec': 'inline label - always visible', 'Mangga': 'hidden field', 'Durian': 'hidden field', 'Jeruk Siam': 'hidden field', 'Pisang': 'hidden field', 'Pepaya': 'hidden field', 'Salak ': 'hidden field', 'Alpukat': 'hidden field', 'Rambutan': 'hidden field', 'Komoditas Tertinggi': 'inline label - visible with data', 'Komoditas Unggulan': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_PetaKomoditasUnggulanSayuran_4.set('fieldLabels', {'kdkec': 'hidden field', 'nmkec': 'inline label - always visible', 'Bawang Merah': 'hidden field', 'Cabai Besar': 'hidden field', 'Cabai Keriting': 'hidden field', 'Cabai Rawit': 'hidden field', 'Kentang': 'hidden field', 'Kubis': 'hidden field', 'Tomat': 'hidden field', 'Bawang Putih': 'hidden field', 'Kacang Panjang': 'hidden field', 'Petsai': 'hidden field', 'Komoditas Tertinggi': 'inline label - visible with data', 'Komoditas Unggulan': 'inline label - visible with data', 'Deskripsi': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_PetaKomoditasUnggulanSayuran_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});