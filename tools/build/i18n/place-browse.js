// Texts of the IPL pages' sections, filter chips, search box and "show all" buttons, one entry per language of _config.yml.
// kinds follow tools/build/lib/place-kinds.js; {n} is replaced by a number.
const mk = (kinds, search, all, showAll, showLess, jump, empty) => ({
  kinds: Object.fromEntries(['offices', 'homes', 'garages', 'businesses', 'heists', 'map', 'other'].map((k, i) => [k, kinds[i]])),
  search, all, showAll, showLess, jump, empty,
});
const EXTRA = {
 "en": {
  "title": "IPLs and interiors",
  "noipl": "Interiors (no IPL)",
  "noiplNote": "These are interiors (MLO), not IPLs: never call RequestIpl on them. Find the interior id (GetInteriorAtCoords) and switch its entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), then RefreshInterior.",
  "diff": "An IPL is a map file the game loads with RequestIpl. An interior (MLO) is a room that is already in the map: you reach it by its interior id and dress it with entity sets, without RequestIpl."
 },
 "fr": {
  "title": "IPL et intérieurs",
  "noipl": "Intérieurs (sans IPL)",
  "noiplNote": "Ce sont des intérieurs (MLO), pas des IPL : n’appelez jamais RequestIpl dessus. Trouvez l’identifiant d’intérieur (GetInteriorAtCoords) et changez ses entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), puis RefreshInterior.",
  "diff": "Un IPL est un fichier de carte que le jeu charge avec RequestIpl. Un intérieur (MLO) est une pièce déjà présente dans la carte : on l’atteint par son identifiant d’intérieur et on l’habille avec des entity sets, sans RequestIpl."
 },
 "de": {
  "title": "IPLs und Innenräume",
  "noipl": "Innenräume (ohne IPL)",
  "noiplNote": "Das sind Innenräume (MLO), keine IPLs: Rufen Sie nie RequestIpl dafür auf. Ermitteln Sie die Innenraum-ID (GetInteriorAtCoords) und schalten Sie ihre Entity-Sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), dann RefreshInterior.",
  "diff": "Ein IPL ist eine Kartendatei, die das Spiel mit RequestIpl lädt. Ein Innenraum (MLO) ist ein Raum, der schon in der Karte liegt: Man erreicht ihn über seine Innenraum-ID und stattet ihn mit Entity-Sets aus, ohne RequestIpl."
 },
 "es": {
  "title": "IPL e interiores",
  "noipl": "Interiores (sin IPL)",
  "noiplNote": "Son interiores (MLO), no IPL: nunca llames a RequestIpl con ellos. Busca el id del interior (GetInteriorAtCoords) y cambia sus entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), luego RefreshInterior.",
  "diff": "Un IPL es un archivo de mapa que el juego carga con RequestIpl. Un interior (MLO) es una sala que ya está en el mapa: se accede con su id de interior y se decora con entity sets, sin RequestIpl."
 },
 "pt-br": {
  "title": "IPLs e interiores",
  "noipl": "Interiores (sem IPL)",
  "noiplNote": "São interiores (MLO), não IPLs: nunca chame RequestIpl para eles. Encontre o id do interior (GetInteriorAtCoords) e troque seus entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), depois RefreshInterior.",
  "diff": "Um IPL é um arquivo de mapa que o jogo carrega com RequestIpl. Um interior (MLO) é uma sala que já está no mapa: acessa-se pelo id do interior e decora-se com entity sets, sem RequestIpl."
 },
 "nl": {
  "title": "IPL’s en interieurs",
  "noipl": "Interieurs (zonder IPL)",
  "noiplNote": "Dit zijn interieurs (MLO), geen IPL’s: roep er nooit RequestIpl voor aan. Zoek de interieur-id (GetInteriorAtCoords) en schakel de entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), daarna RefreshInterior.",
  "diff": "Een IPL is een kaartbestand dat het spel laadt met RequestIpl. Een interieur (MLO) is een ruimte die al in de kaart zit: je bereikt het via de interieur-id en richt het in met entity sets, zonder RequestIpl."
 },
 "pl": {
  "title": "IPL-e i wnętrza",
  "noipl": "Wnętrza (bez IPL)",
  "noiplNote": "To wnętrza (MLO), nie IPL-e: nigdy nie wywołuj dla nich RequestIpl. Znajdź identyfikator wnętrza (GetInteriorAtCoords) i przełączaj jego entity sety (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), potem RefreshInterior.",
  "diff": "IPL to plik mapy, który gra ładuje przez RequestIpl. Wnętrze (MLO) to pomieszczenie już obecne na mapie: docierasz do niego przez identyfikator wnętrza i urządzasz entity setami, bez RequestIpl."
 },
 "tr": {
  "title": "IPL’ler ve iç mekânlar",
  "noipl": "İç mekânlar (IPL’siz)",
  "noiplNote": "Bunlar iç mekânlardır (MLO), IPL değildir: onlar için asla RequestIpl çağırmayın. İç mekân kimliğini (GetInteriorAtCoords) bulun ve entity set’lerini (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive) değiştirin, ardından RefreshInterior.",
  "diff": "IPL, oyunun RequestIpl ile yüklediği bir harita dosyasıdır. İç mekân (MLO) haritada zaten bulunan bir odadır: iç mekân kimliğiyle erişilir ve entity set’lerle donatılır, RequestIpl gerekmez."
 },
 "it": {
  "title": "IPL e interni",
  "noipl": "Interni (senza IPL)",
  "noiplNote": "Sono interni (MLO), non IPL: non chiamare mai RequestIpl su di essi. Trova l’id dell’interno (GetInteriorAtCoords) e cambia i suoi entity set (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), poi RefreshInterior.",
  "diff": "Un IPL è un file della mappa che il gioco carica con RequestIpl. Un interno (MLO) è una stanza già presente nella mappa: vi si accede con il suo id e lo si arreda con gli entity set, senza RequestIpl."
 },
 "cs": {
  "title": "IPL a interiéry",
  "noipl": "Interiéry (bez IPL)",
  "noiplNote": "Jsou to interiéry (MLO), ne IPL: nikdy pro ně nevolejte RequestIpl. Zjistěte id interiéru (GetInteriorAtCoords) a přepínejte jeho entity sety (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), poté RefreshInterior.",
  "diff": "IPL je soubor mapy, který hra načítá pomocí RequestIpl. Interiér (MLO) je místnost, která už v mapě je: dostanete se k ní přes id interiéru a zařídíte ji entity sety, bez RequestIpl."
 },
 "sv": {
  "title": "IPL och interiörer",
  "noipl": "Interiörer (utan IPL)",
  "noiplNote": "Det här är interiörer (MLO), inte IPL: anropa aldrig RequestIpl för dem. Hitta interiörens id (GetInteriorAtCoords) och växla dess entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), sedan RefreshInterior.",
  "diff": "En IPL är en kartfil som spelet laddar med RequestIpl. En interiör (MLO) är ett rum som redan finns i kartan: man når den via dess interiör-id och inreder den med entity sets, utan RequestIpl."
 },
 "da": {
  "title": "IPL’er og interiører",
  "noipl": "Interiører (uden IPL)",
  "noiplNote": "Det er interiører (MLO), ikke IPL’er: kald aldrig RequestIpl på dem. Find interiørets id (GetInteriorAtCoords) og skift dets entity sets (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), derefter RefreshInterior.",
  "diff": "En IPL er en kortfil, som spillet indlæser med RequestIpl. En interiør (MLO) er et rum, der allerede ligger i kortet: man når det via dets interiør-id og indretter det med entity sets, uden RequestIpl."
 },
 "ro": {
  "title": "IPL-uri și interioare",
  "noipl": "Interioare (fără IPL)",
  "noiplNote": "Acestea sunt interioare (MLO), nu IPL-uri: nu apela niciodată RequestIpl pentru ele. Găsește id-ul interiorului (GetInteriorAtCoords) și schimbă entity set-urile lui (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), apoi RefreshInterior.",
  "diff": "Un IPL este un fișier de hartă pe care jocul îl încarcă cu RequestIpl. Un interior (MLO) este o încăpere care se află deja în hartă: ajungi la ea prin id-ul interiorului și o amenajezi cu entity set-uri, fără RequestIpl."
 },
 "hu": {
  "title": "IPL-ek és belső terek",
  "noipl": "Belső terek (IPL nélkül)",
  "noiplNote": "Ezek belső terek (MLO), nem IPL-ek: soha ne hívd rájuk a RequestIpl-t. Keresd meg a belső tér azonosítóját (GetInteriorAtCoords) és kapcsold az entity set-jeit (ActivateInteriorEntitySet, DeactivateInteriorEntitySet, IsInteriorEntitySetActive), majd RefreshInterior.",
  "diff": "Az IPL egy térképfájl, amelyet a játék a RequestIpl-lel tölt be. A belső tér (MLO) egy már a térképen lévő helyiség: a belső tér azonosítójával érhető el, entity set-ekkel rendezhető be, RequestIpl nélkül."
 }
};
const BASE = {
  en: mk(['Offices', 'Homes & apartments', 'Garages, warehouses & bunkers', 'Shops, clubs & services', 'Heists & missions', 'Map changes & exteriors', 'Other places'], 'Search this page…', 'All', 'Show all ({n})', 'Show fewer', 'Go to', 'Nothing matches your search.'),
  fr: mk(['Bureaux', 'Logements', 'Garages, entrepôts et bunkers', 'Commerces, clubs et services', 'Braquages et missions', 'Changements de carte et extérieurs', 'Autres lieux'], 'Chercher dans cette page…', 'Tout', 'Tout afficher ({n})', 'Afficher moins', 'Aller à', 'Aucun résultat pour cette recherche.'),
  de: mk(['Büros', 'Wohnungen & Häuser', 'Garagen, Lager & Bunker', 'Geschäfte, Clubs & Dienste', 'Überfälle & Missionen', 'Kartenänderungen & Außenbereiche', 'Weitere Orte'], 'Diese Seite durchsuchen…', 'Alle', 'Alle anzeigen ({n})', 'Weniger anzeigen', 'Springe zu', 'Nichts passt zu deiner Suche.'),
  es: mk(['Oficinas', 'Viviendas', 'Garajes, almacenes y búnkeres', 'Tiendas, clubes y servicios', 'Atracos y misiones', 'Cambios del mapa y exteriores', 'Otros lugares'], 'Buscar en esta página…', 'Todo', 'Mostrar todo ({n})', 'Mostrar menos', 'Ir a', 'Nada coincide con tu búsqueda.'),
  'pt-br': mk(['Escritórios', 'Moradias', 'Garagens, armazéns e bunkers', 'Lojas, clubes e serviços', 'Assaltos e missões', 'Mudanças no mapa e exteriores', 'Outros lugares'], 'Pesquisar nesta página…', 'Tudo', 'Mostrar tudo ({n})', 'Mostrar menos', 'Ir para', 'Nada corresponde à busca.'),
  nl: mk(['Kantoren', 'Woningen', 'Garages, magazijnen & bunkers', 'Winkels, clubs & diensten', 'Overvallen & missies', 'Kaartwijzigingen & buitenkanten', 'Overige plaatsen'], 'Zoek op deze pagina…', 'Alles', 'Alles tonen ({n})', 'Minder tonen', 'Ga naar', 'Niets komt overeen met je zoekopdracht.'),
  pl: mk(['Biura', 'Mieszkania i domy', 'Garaże, magazyny i bunkry', 'Sklepy, kluby i usługi', 'Napady i misje', 'Zmiany mapy i tereny zewnętrzne', 'Inne miejsca'], 'Szukaj na tej stronie…', 'Wszystko', 'Pokaż wszystko ({n})', 'Pokaż mniej', 'Przejdź do', 'Nic nie pasuje do wyszukiwania.'),
  tr: mk(['Ofisler', 'Evler ve daireler', 'Garajlar, depolar ve sığınaklar', 'Dükkânlar, kulüpler ve hizmetler', 'Soygunlar ve görevler', 'Harita değişiklikleri ve dış mekânlar', 'Diğer yerler'], 'Bu sayfada ara…', 'Hepsi', 'Tümünü göster ({n})', 'Daha az göster', 'Git', 'Aramanızla eşleşen bir şey yok.'),
  it: mk(['Uffici', 'Abitazioni', 'Garage, magazzini e bunker', 'Negozi, locali e servizi', 'Colpi e missioni', 'Modifiche alla mappa ed esterni', 'Altri luoghi'], 'Cerca in questa pagina…', 'Tutto', 'Mostra tutto ({n})', 'Mostra meno', 'Vai a', 'Nessun risultato per la ricerca.'),
  cs: mk(['Kanceláře', 'Byty a domy', 'Garáže, sklady a bunkry', 'Obchody, kluby a služby', 'Loupeže a mise', 'Změny mapy a exteriéry', 'Ostatní místa'], 'Hledat na této stránce…', 'Vše', 'Zobrazit vše ({n})', 'Zobrazit méně', 'Přejít na', 'Hledanému výrazu nic neodpovídá.'),
  sv: mk(['Kontor', 'Bostäder', 'Garage, lager och bunkrar', 'Butiker, klubbar och tjänster', 'Rån och uppdrag', 'Kartändringar och exteriörer', 'Övriga platser'], 'Sök på den här sidan…', 'Alla', 'Visa alla ({n})', 'Visa färre', 'Gå till', 'Inget matchar sökningen.'),
  da: mk(['Kontorer', 'Boliger', 'Garager, lagre og bunkere', 'Butikker, klubber og tjenester', 'Røverier og missioner', 'Kortændringer og ydre områder', 'Andre steder'], 'Søg på denne side…', 'Alle', 'Vis alle ({n})', 'Vis færre', 'Gå til', 'Intet svarer til din søgning.'),
  ro: mk(['Birouri', 'Locuințe', 'Garaje, depozite și buncăre', 'Magazine, cluburi și servicii', 'Jafuri și misiuni', 'Schimbări ale hărții și exterioare', 'Alte locuri'], 'Caută în această pagină…', 'Toate', 'Arată tot ({n})', 'Arată mai puțin', 'Mergi la', 'Nimic nu corespunde căutării.'),
  hu: mk(['Irodák', 'Lakások és házak', 'Garázsok, raktárak és bunkerek', 'Boltok, klubok és szolgáltatások', 'Rablások és küldetések', 'Térképváltozások és külső terek', 'Egyéb helyek'], 'Keresés ezen az oldalon…', 'Mind', 'Összes mutatása ({n})', 'Kevesebb mutatása', 'Ugrás ide', 'Nincs találat a kereséshez.'),
};
module.exports = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, { ...v, ...EXTRA[k], kinds: { ...v.kinds, noipl: EXTRA[k].noipl } }]));
