ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2154").setExtent([487386.600000, 6744913.100000, 505374.400000, 6762151.300000]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleRoad_1 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 0.300000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Limitesparcellaires_2 = new ol.format.GeoJSON();
var features_Limitesparcellaires_2 = format_Limitesparcellaires_2.readFeatures(json_Limitesparcellaires_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2154'});
var jsonSource_Limitesparcellaires_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limitesparcellaires_2.addFeatures(features_Limitesparcellaires_2);
var lyr_Limitesparcellaires_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limitesparcellaires_2, 
                style: style_Limitesparcellaires_2,
                popuplayertitle: 'Limites parcellaires',
                interactive: false,
                title: '<img src="styles/legend/Limitesparcellaires_2.png" /> Limites parcellaires'
            });
var format_CommunesdelOBB_3 = new ol.format.GeoJSON();
var features_CommunesdelOBB_3 = format_CommunesdelOBB_3.readFeatures(json_CommunesdelOBB_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2154'});
var jsonSource_CommunesdelOBB_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CommunesdelOBB_3.addFeatures(features_CommunesdelOBB_3);
var lyr_CommunesdelOBB_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CommunesdelOBB_3, 
                style: style_CommunesdelOBB_3,
                popuplayertitle: 'Communes de l\'OBB',
                interactive: false,
                title: '<img src="styles/legend/CommunesdelOBB_3.png" /> Communes de l\'OBB'
            });
var format_Enveloppeurbaine_4 = new ol.format.GeoJSON();
var features_Enveloppeurbaine_4 = format_Enveloppeurbaine_4.readFeatures(json_Enveloppeurbaine_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2154'});
var jsonSource_Enveloppeurbaine_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Enveloppeurbaine_4.addFeatures(features_Enveloppeurbaine_4);
var lyr_Enveloppeurbaine_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Enveloppeurbaine_4, 
                style: style_Enveloppeurbaine_4,
                popuplayertitle: 'Enveloppe urbaine',
                interactive: false,
                title: '<img src="styles/legend/Enveloppeurbaine_4.png" /> Enveloppe urbaine'
            });
var format_Logementsvacantsdepuisde2ans_5 = new ol.format.GeoJSON();
var features_Logementsvacantsdepuisde2ans_5 = format_Logementsvacantsdepuisde2ans_5.readFeatures(json_Logementsvacantsdepuisde2ans_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2154'});
var jsonSource_Logementsvacantsdepuisde2ans_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Logementsvacantsdepuisde2ans_5.addFeatures(features_Logementsvacantsdepuisde2ans_5);
var lyr_Logementsvacantsdepuisde2ans_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Logementsvacantsdepuisde2ans_5, 
                style: style_Logementsvacantsdepuisde2ans_5,
                popuplayertitle: 'Logements vacants depuis + de 2 ans',
                interactive: true,
                title: '<img src="styles/legend/Logementsvacantsdepuisde2ans_5.png" /> Logements vacants depuis + de 2 ans'
            });
var group_Fondsdecarte = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,lyr_GoogleRoad_1,lyr_Limitesparcellaires_2,lyr_CommunesdelOBB_3,],
                                fold: 'open',
                                title: 'Fonds de carte'});

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleRoad_1.setVisible(true);lyr_Limitesparcellaires_2.setVisible(true);lyr_CommunesdelOBB_3.setVisible(true);lyr_Enveloppeurbaine_4.setVisible(true);lyr_Logementsvacantsdepuisde2ans_5.setVisible(true);
var layersList = [group_Fondsdecarte,lyr_Enveloppeurbaine_4,lyr_Logementsvacantsdepuisde2ans_5];
lyr_Limitesparcellaires_2.set('fieldAliases', {'id': 'id', 'commune': 'commune', 'prefixe': 'prefixe', 'section': 'section', 'numero': 'numero', 'contenance': 'contenance', 'created': 'created', 'updated': 'updated', });
lyr_CommunesdelOBB_3.set('fieldAliases', {'ID': 'ID', 'INSEE_COM': 'INSEE_COM', 'INSEE_CAN': 'INSEE_CAN', 'INSEE_ARR': 'INSEE_ARR', 'INSEE_COL': 'INSEE_COL', 'INSEE_DEP': 'INSEE_DEP', 'INSEE_REG': 'INSEE_REG', 'ARMATURE': 'ARMATURE', 'DENSITE': 'DENSITE', 'NOM_COM': 'NOM_COM', });
lyr_Enveloppeurbaine_4.set('fieldAliases', {'LIBELLE': 'LIBELLE', 'LIBELONG': 'LIBELONG', 'TYPEZONE': 'TYPEZONE', 'NOMFIC': 'NOMFIC', 'URLFIC': 'URLFIC', 'IDURBA': 'IDURBA', 'DATVALID': 'DATVALID', 'Densité': 'Densité', });
lyr_Logementsvacantsdepuisde2ans_5.set('fieldAliases', {'ID': 'ID', 'PARCELLES': 'PARCELLES', 'loc_num': 'loc_num', 'libvoie': 'libvoie', 'libcom': 'libcom', 'M_MME': 'M_MME', 'NOM': 'NOM', 'PRENOM': 'PRENOM', 'ADRESSE': 'ADRESSE', 'COMPLEMENT': 'COMPLEMENT', 'COMMUNE': 'COMMUNE', 'POLITESSE': 'POLITESSE', 'REMOBILISA': 'REMOBILISA', });
lyr_Limitesparcellaires_2.set('fieldImages', {'id': 'TextEdit', 'commune': 'TextEdit', 'prefixe': 'TextEdit', 'section': 'TextEdit', 'numero': 'TextEdit', 'contenance': 'TextEdit', 'created': 'DateTime', 'updated': 'DateTime', });
lyr_CommunesdelOBB_3.set('fieldImages', {'ID': 'TextEdit', 'INSEE_COM': 'TextEdit', 'INSEE_CAN': 'TextEdit', 'INSEE_ARR': 'TextEdit', 'INSEE_COL': 'TextEdit', 'INSEE_DEP': 'TextEdit', 'INSEE_REG': 'TextEdit', 'ARMATURE': 'TextEdit', 'DENSITE': '', 'NOM_COM': '', });
lyr_Enveloppeurbaine_4.set('fieldImages', {'LIBELLE': 'TextEdit', 'LIBELONG': 'TextEdit', 'TYPEZONE': 'TextEdit', 'NOMFIC': 'TextEdit', 'URLFIC': 'TextEdit', 'IDURBA': 'TextEdit', 'DATVALID': 'TextEdit', 'Densité': '', });
lyr_Logementsvacantsdepuisde2ans_5.set('fieldImages', {'ID': '', 'PARCELLES': '', 'loc_num': '', 'libvoie': '', 'libcom': '', 'M_MME': '', 'NOM': '', 'PRENOM': '', 'ADRESSE': '', 'COMPLEMENT': '', 'COMMUNE': '', 'POLITESSE': '', 'REMOBILISA': '', });
lyr_Limitesparcellaires_2.set('fieldLabels', {'id': 'no label', 'commune': 'no label', 'prefixe': 'no label', 'section': 'no label', 'numero': 'no label', 'contenance': 'no label', 'created': 'no label', 'updated': 'no label', });
lyr_CommunesdelOBB_3.set('fieldLabels', {'ID': 'no label', 'INSEE_COM': 'no label', 'INSEE_CAN': 'no label', 'INSEE_ARR': 'no label', 'INSEE_COL': 'no label', 'INSEE_DEP': 'no label', 'INSEE_REG': 'no label', 'ARMATURE': 'no label', 'DENSITE': 'no label', 'NOM_COM': 'no label', });
lyr_Enveloppeurbaine_4.set('fieldLabels', {'LIBELLE': 'no label', 'LIBELONG': 'no label', 'TYPEZONE': 'no label', 'NOMFIC': 'no label', 'URLFIC': 'no label', 'IDURBA': 'no label', 'DATVALID': 'no label', 'Densité': 'no label', });
lyr_Logementsvacantsdepuisde2ans_5.set('fieldLabels', {'ID': 'hidden field', 'PARCELLES': 'header label - always visible', 'loc_num': 'hidden field', 'libvoie': 'hidden field', 'libcom': 'hidden field', 'M_MME': 'hidden field', 'NOM': 'header label - visible with data', 'PRENOM': 'header label - visible with data', 'ADRESSE': 'header label - visible with data', 'COMPLEMENT': 'header label - visible with data', 'COMMUNE': 'header label - visible with data', 'POLITESSE': 'hidden field', 'REMOBILISA': 'header label - visible with data', });
lyr_Logementsvacantsdepuisde2ans_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});