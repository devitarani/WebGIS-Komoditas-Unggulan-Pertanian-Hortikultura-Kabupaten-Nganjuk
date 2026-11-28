
(function () {
    'use strict';

    var chartDefinitions = [
        {
            layer: lyr_PetaKomoditasUnggulanTanamanHias_1,
            title: 'Komoditas Tanaman Hias (nilai LQ)',
            fields: ['Anggrek Pot ', 'Anggrek Potong', 'Krisan', 'Mawar', 'Sedap Malam', 'Melati', 'Sri Rejeki'],
            colors: ['#e76f51', '#f4a261', '#e9c46a', '#2a9d8f', '#457b9d', '#9b5de5', '#f15bb5']
        },
        {
            layer: lyr_PetaKomoditasUnggulanBiofarma_2,
            title: 'Komoditas Biofarmaka (nilai LQ)',
            fields: ['Jahe', 'Lengkuas', 'Kencur', 'Kunyit', 'Temulawak', 'Serai'],
            colors: ['#e76f51', '#2a9d8f', '#457b9d', '#e9c46a', '#9b5de5', '#84a98c']
        },
        {
            layer: lyr_PetaKomoditasUnggulanBuahBuahan_3,
            title: 'Komoditas Buah-buahan (nilai LQ)',
            fields: ['Mangga', 'Durian', 'Jeruk Siam', 'Pisang', 'Pepaya', 'Salak ', 'Alpukat', 'Rambutan'],
            colors: ['#e76f51', '#6a994e', '#f4a261', '#e9c46a', '#f15bb5', '#9b5de5', '#2a9d8f', '#457b9d']
        },
        {
            layer: lyr_PetaKomoditasUnggulanSayuran_4,
            title: 'Komoditas Sayuran (nilai LQ)',
            fields: ['Bawang Merah', 'Cabai Besar', 'Cabai Keriting', 'Cabai Rawit', 'Kentang', 'Kubis', 'Tomat', 'Bawang Putih', 'Kacang Panjang', 'Petsai'],
            colors: ['#e76f51', '#f4a261', '#e9c46a', '#2a9d8f', '#457b9d', '#9b5de5', '#f15bb5', '#84a98c', '#d62828', '#577590']
        }
    ];

    function makePieSvg(values, colors, title) {
        var total = values.reduce(function (sum, item) { return sum + item.value; }, 0);
        var start = -Math.PI / 2;
        var paths = '';
        values.forEach(function (item, index) {
            var angle = (item.value / total) * Math.PI * 2;
            var end = start + angle;
            var x1 = 16 + 15 * Math.cos(start);
            var y1 = 16 + 15 * Math.sin(start);
            var x2 = 16 + 15 * Math.cos(end);
            var y2 = 16 + 15 * Math.sin(end);
            var largeArc = angle > Math.PI ? 1 : 0;
            if (angle >= Math.PI * 2 - 0.000001) {
                paths += '<circle cx="16" cy="16" r="15" fill="' + colors[index] + '"/>';
            } else {
                paths += '<path d="M16,16 L' + x1.toFixed(3) + ',' + y1.toFixed(3) +
                    ' A15,15 0 ' + largeArc + ',1 ' + x2.toFixed(3) + ',' + y2.toFixed(3) +
                    ' Z" fill="' + colors[index] + '" stroke="#fff" stroke-width=".45"/>';
            }
            start = end;
        });
        return '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" role="img" aria-label="' +
            title.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '">' + paths + '</svg>';
    }

    // Untuk kecamatan dengan geometri MultiPolygon, letakkan pie pada
    // bagian polygon terbesar agar tidak jatuh pada fragmen kecil/wilayah tetangga.
    function getAnchor(geometry) {
        if (geometry && typeof geometry.getPolygons === 'function') {
            var polygons = geometry.getPolygons();
            if (polygons && polygons.length) {
                var largestPolygon = polygons[0];
                var largestArea = largestPolygon.getArea();
                polygons.forEach(function (polygon) {
                    var area = polygon.getArea();
                    if (area > largestArea) {
                        largestArea = area;
                        largestPolygon = polygon;
                    }
                });
                return largestPolygon.getInteriorPoint().getCoordinates();
            }
        }
        if (geometry && typeof geometry.getInteriorPoint === 'function') {
            return geometry.getInteriorPoint().getCoordinates();
        }
        var extent = geometry.getExtent();
        return ol.extent.getCenter(extent);
    }

    var legend = document.createElement('div');
    legend.className = 'pie-legend';
    legend.style.display = 'none';
    document.getElementById('map').appendChild(legend);

    chartDefinitions.forEach(function (definition) {
        definition.markers = [];
        var source = definition.layer.getSource();
        source.getFeatures().forEach(function (feature) {
            var values = [];
            definition.fields.forEach(function (field, index) {
                var raw = Number(feature.get(field));
                if (Number.isFinite(raw) && raw > 0) {
                    values.push({ field: field.trim(), value: raw, color: definition.colors[index] });
                }
            });
            if (!values.length) return;

            var name = feature.get('nmkec') || 'Kecamatan';
            var marker = document.createElement('div');
            marker.className = 'pie-chart-marker';
            marker.innerHTML = makePieSvg(values, values.map(function (v) { return v.color; }), name);
            marker.title = name + ' — ' + values.map(function (v) {
                return v.field + ': ' + v.value;
            }).join(' | ');

            var overlay = new ol.Overlay({
                element: marker,
                positioning: 'center-center',
                stopEvent: false
            });
            overlay.setPosition(getAnchor(feature.getGeometry()));
            map.addOverlay(overlay);
            definition.markers.push({ element: marker, overlay: overlay });
        });
    });


    // Nama kecamatan dibuat SATU KALI dari satu sumber geometri.
    // Label tidak ikut digambar oleh empat style tematik sehingga tidak bisa double.
    var districtLabelLayer = lyr_PetaKomoditasUnggulanBuahBuahan_3;
    districtLabelLayer.getSource().getFeatures().forEach(function (feature) {
        var districtName = feature.get('nmkec');
        if (!districtName) return;
        var label = document.createElement('div');
        label.className = 'district-label-marker';
        label.textContent = String(districtName);
        var labelOverlay = new ol.Overlay({
            element: label,
            positioning: 'bottom-center',
            offset: [0, -15],
            stopEvent: false
        });
        labelOverlay.setPosition(getAnchor(feature.getGeometry()));
        map.addOverlay(labelOverlay);
    });

    function refreshPieCharts() {
        var activeDefinition = null;
        chartDefinitions.forEach(function (definition) {
            var visible = definition.layer.getVisible();
            if (visible && !activeDefinition) activeDefinition = definition;
            definition.markers.forEach(function (marker) {
                marker.element.style.display = visible ? 'block' : 'none';
            });
        });

        var labelsVisible = !!activeDefinition;
        document.querySelectorAll('.district-label-marker').forEach(function (label) {
            label.style.display = labelsVisible ? 'block' : 'none';
        });

        if (activeDefinition) {
            legend.innerHTML = '<div class="pie-legend-title">' + activeDefinition.title + '</div>' +
                activeDefinition.fields.map(function (field, index) {
                    return '<div class="pie-legend-row"><span class="pie-legend-swatch" style="background:' +
                        activeDefinition.colors[index] + '"></span><span>' + field.trim() + '</span></div>';
                }).join('');
            legend.style.display = 'block';
        } else {
            legend.style.display = 'none';
        }
    }

    chartDefinitions.forEach(function (definition) {
        definition.layer.on('change:visible', function () {
            if (definition.layer.getVisible()) {
                chartDefinitions.forEach(function (other) {
                    if (other !== definition) other.layer.setVisible(false);
                });
            }
            refreshPieCharts();
        });
    });

    refreshPieCharts();

    // Pastikan ukuran peta mengikuti ukuran jendela browser setiap kali dibuka/diubah.
    function resizeMap() {
        map.updateSize();
    }
    window.addEventListener('resize', resizeMap);
    window.addEventListener('load', function () {
        resizeMap();
        map.getView().fit([111.564942, -7.847639, 112.329597, -7.382645], {
            size: map.getSize(),
            padding: [35, 35, 35, 35],
            maxZoom: 12
        });
    });
    setTimeout(resizeMap, 100);
})();
