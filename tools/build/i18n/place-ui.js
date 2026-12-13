// Texts of the place pictures and the mini map (IPL and interior pages), one entry per language of _config.yml.
// showMap = tooltip of the pin button, mapAlt = alternative text of the map, credit = line under the tables.
const MAP = '[Los Santos satellite map](https://gta.fandom.com/wiki/File:LosSantos-GTAV-SatelliteMap.jpg)';
const mk = (showMap, mapAlt, credit) => ({ showMap, mapAlt, credit: credit.replace('{MAP}', MAP) });
// intro of the Places section and the note on interiors that no IPL loads (merged into the IPL pages)
const EXTRA = {
 "en": {
  "intro": "Map zones and IPLs (map parts and interiors) of GTA V, with coordinates for scripts.",
  "interiorNote": "Interiors (MLO) that no IPL loads by itself are listed here too, with an « Interior » pill."
 },
 "fr": {
  "intro": "Zones de la carte et IPL (morceaux de carte et intérieurs) de GTA V, avec leurs coordonnées pour les scripts.",
  "interiorNote": "Les intérieurs (MLO) qu’aucun IPL ne charge sont listés ici aussi, avec une pastille « Intérieur »."
 },
 "de": {
  "intro": "Kartenzonen und IPLs (Kartenteile und Innenräume) von GTA V, mit Koordinaten für Skripte.",
  "interiorNote": "Innenräume (MLO), die kein IPL selbst lädt, sind hier ebenfalls aufgeführt, mit dem Etikett « Innenraum »."
 },
 "es": {
  "intro": "Zonas del mapa e IPL (partes del mapa e interiores) de GTA V, con coordenadas para scripts.",
  "interiorNote": "Los interiores (MLO) que ningún IPL carga por sí solo también aparecen aquí, con la etiqueta « Interior »."
 },
 "pt-br": {
  "intro": "Zonas do mapa e IPLs (partes do mapa e interiores) do GTA V, com coordenadas para scripts.",
  "interiorNote": "Os interiores (MLO) que nenhum IPL carrega sozinho também estão listados aqui, com a etiqueta « Interior »."
 },
 "nl": {
  "intro": "Kaartzones en IPL’s (kaartdelen en interieurs) van GTA V, met coördinaten voor scripts.",
  "interiorNote": "Interieurs (MLO) die geen enkele IPL zelf laadt, staan hier ook, met het label « Interieur »."
 },
 "pl": {
  "intro": "Strefy mapy i IPL-e (fragmenty mapy i wnętrza) GTA V, ze współrzędnymi dla skryptów.",
  "interiorNote": "Wnętrza (MLO), których nie ładuje żaden IPL, też są tu wymienione, z etykietą « Wnętrze »."
 },
 "tr": {
  "intro": "GTA V harita bölgeleri ve IPL’ler (harita parçaları ve iç mekânlar), betikler için koordinatlarla.",
  "interiorNote": "Hiçbir IPL’in kendiliğinden yüklemediği iç mekânlar (MLO) da burada « İç mekân » etiketiyle listelenir."
 },
 "it": {
  "intro": "Zone della mappa e IPL (parti della mappa e interni) di GTA V, con le coordinate per gli script.",
  "interiorNote": "Anche gli interni (MLO) che nessun IPL carica da solo sono elencati qui, con l’etichetta « Interno »."
 },
 "cs": {
  "intro": "Zóny mapy a IPL (části mapy a interiéry) z GTA V se souřadnicemi pro skripty.",
  "interiorNote": "Interiéry (MLO), které žádné IPL samo nenačítá, jsou zde také uvedeny se štítkem « Interiér »."
 },
 "sv": {
  "intro": "Kartzoner och IPL (kartdelar och interiörer) i GTA V, med koordinater för skript.",
  "interiorNote": "Interiörer (MLO) som ingen IPL laddar själv finns också här, med etiketten « Interiör »."
 },
 "da": {
  "intro": "Kortzoner og IPL’er (kortdele og interiører) i GTA V, med koordinater til scripts.",
  "interiorNote": "Interiører (MLO), som ingen IPL indlæser selv, er også opført her, med mærket « Interiør »."
 },
 "ro": {
  "intro": "Zonele hărții și IPL-urile (părți de hartă și interioare) din GTA V, cu coordonate pentru scripturi.",
  "interiorNote": "Interioarele (MLO) pe care niciun IPL nu le încarcă singur sunt listate și ele aici, cu eticheta « Interior »."
 },
 "hu": {
  "intro": "A GTA V térképzónái és IPL-jei (térképrészek és belső terek), koordinátákkal szkriptekhez.",
  "interiorNote": "Azok a belső terek (MLO), amelyeket egyetlen IPL sem tölt be, itt is szerepelnek, « Belső tér » címkével."
 }
};
const BASE = {
  en: mk('Show on the map', n => `Map of Los Santos with the position of ${n}`, 'Place pictures and the {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), linked, not copied. Each picture opens its wiki page. The pin shows the position on the map of the city; places outside Los Santos have no pin.'),
  fr: mk('Voir sur la carte', n => `Carte de Los Santos avec la position de ${n}`, 'Images des lieux et {MAP} : [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), liées et non copiées. Chaque image ouvre sa page du wiki. Le repère montre la position sur la carte de la ville ; les lieux hors de Los Santos n’en ont pas.'),
  de: mk('Auf der Karte zeigen', n => `Karte von Los Santos mit der Position von ${n}`, 'Ortsbilder und {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), verlinkt, nicht kopiert. Jedes Bild öffnet seine Wiki-Seite. Die Markierung zeigt die Position auf dem Stadtplan; Orte außerhalb von Los Santos haben keine.'),
  es: mk('Ver en el mapa', n => `Mapa de Los Santos con la posición de ${n}`, 'Imágenes de los lugares y {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), enlazadas, no copiadas. Cada imagen abre su página del wiki. El marcador muestra la posición en el mapa de la ciudad; los lugares fuera de Los Santos no lo tienen.'),
  'pt-br': mk('Mostrar no mapa', n => `Mapa de Los Santos com a posição de ${n}`, 'Imagens dos lugares e {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), com link, sem cópia. Cada imagem abre sua página da wiki. O marcador mostra a posição no mapa da cidade; lugares fora de Los Santos não têm marcador.'),
  nl: mk('Toon op de kaart', n => `Kaart van Los Santos met de positie van ${n}`, 'Plaatsafbeeldingen en de {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), gelinkt, niet gekopieerd. Elke afbeelding opent haar wikipagina. De pin toont de positie op de stadskaart; plaatsen buiten Los Santos hebben geen pin.'),
  pl: mk('Pokaż na mapie', n => `Mapa Los Santos z pozycją: ${n}`, 'Obrazy miejsc i {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), podlinkowane, nie skopiowane. Każdy obraz otwiera swoją stronę wiki. Znacznik pokazuje pozycję na mapie miasta; miejsca poza Los Santos go nie mają.'),
  tr: mk('Haritada göster', n => `Los Santos haritası: ${n} konumu`, 'Mekân görselleri ve {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), kopyalanmadan bağlanmıştır. Her görsel kendi wiki sayfasını açar. İşaret, şehir haritasındaki konumu gösterir; Los Santos dışındaki yerlerde işaret yoktur.'),
  it: mk('Mostra sulla mappa', n => `Mappa di Los Santos con la posizione di ${n}`, 'Immagini dei luoghi e {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), collegate, non copiate. Ogni immagine apre la sua pagina del wiki. Il segnaposto mostra la posizione sulla mappa della città; i luoghi fuori da Los Santos non lo hanno.'),
  cs: mk('Zobrazit na mapě', n => `Mapa Los Santos s polohou: ${n}`, 'Obrázky míst a {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), odkazované, nekopírované. Každý obrázek otevře svou stránku wiki. Špendlík ukazuje polohu na mapě města; místa mimo Los Santos ho nemají.'),
  sv: mk('Visa på kartan', n => `Karta över Los Santos med positionen för ${n}`, 'Platsbilder och {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), länkade, inte kopierade. Varje bild öppnar sin wikisida. Nålen visar positionen på stadskartan; platser utanför Los Santos har ingen nål.'),
  da: mk('Vis på kortet', n => `Kort over Los Santos med positionen for ${n}`, 'Stedbilleder og {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), linket, ikke kopieret. Hvert billede åbner sin wikiside. Nålen viser positionen på bykortet; steder uden for Los Santos har ingen nål.'),
  ro: mk('Arată pe hartă', n => `Harta Los Santos cu poziția ${n}`, 'Imaginile locurilor și {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), legate, nu copiate. Fiecare imagine deschide pagina ei de wiki. Marcajul arată poziția pe harta orașului; locurile din afara Los Santos nu au marcaj.'),
  hu: mk('Megjelenítés a térképen', n => `Los Santos térképe, ${n} helyével`, 'A helyek képei és a {MAP}: [GTA Wiki](https://gta.fandom.com/) (Rockstar Games), hivatkozva, nem másolva. Minden kép megnyitja a wiki oldalát. A jelölő a város térképén mutatja a helyet; a Los Santoson kívüli helyeknek nincs jelölője.'),
};
module.exports = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, { ...v, ...EXTRA[k] }]));
