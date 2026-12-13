// Pictures of places and the "where it is" mini map. Everything is linked from the GTA Wiki, nothing is copied or generated:
// the dot of the mini map is a CSS-positioned element over the wiki's Los Santos satellite map.
const { DATA, ipls, wikiUrl, fileUrl, esc } = require('./data.js');

const PP = DATA('place-pictures.json');
const IMG_BASE = 'https://static.wikia.nocookie.net/gtawiki/images/';
// width = pixel width requested from the wiki (scale-to-width-down), so a card never downloads the full artwork.
const wikiImg = (file, width) => `${IMG_BASE}${file}/revision/latest/scale-to-width-down/${width}`;

const dlcArt = pack => PP.dlc[pack] ? { url: wikiImg(PP.dlc[pack].file, 480), page: PP.dlc[pack].page } : null;

// IPL group (the "place" of the game data) -> picture; an interior borrows the picture of the IPL that holds it.
const placeOfInterior = {};
for (const i of ipls) if (i.interior && i.group && PP.places[i.group]) placeOfInterior[i.interior] = i.group;
const placeFor = (group, interiorName) => {
  const g = group || (interiorName && placeOfInterior[interiorName]);
  return g && PP.places[g] ? { name: g, ...PP.places[g] } : null;
};
// Small framed thumbnail linking to the wiki page; `blank` keeps the column aligned for rows of the same table without a picture.
const thumb = (p, blank, end) => p
  ? `<a class="dd-pthumb${end ? ' dd-pthumb--end' : ''}" href="${wikiUrl(p.page)}" target="_blank" rel="noopener" title="${esc(p.page)} (GTA Wiki)"><img src="${wikiImg(p.file, 160)}" alt="${esc(p.name)}" width="56" height="36" loading="lazy" decoding="async"></a>`
  : blank ? '<span class="dd-pthumb dd-pthumb--none" aria-hidden="true"></span>' : '';

// Mini map: a pin button (assets/js/gtadocs.js shows the hidden map), so nothing is loaded until the reader opens it (not <details>: kramdown breaks it inside a table cell); returns '' when the position is outside the map.
const M = PP.map;
const onMap = pos => {
  if (!pos || pos.length < 2) return null;
  const u = (pos[0] - M.x0) / M.width, v = (M.y0 - pos[1]) / M.width;
  return u >= 0 && u <= 1 && v >= 0 && v <= 1 ? { u, v } : null;
};
// Returns { pin, map }: the pin button goes next to the coordinates, the (hidden) map at the end of the card.
const whereMap = (pos, name, T) => {
  const p = onMap(pos);
  if (!p) return { pin: '', map: '' };
  return {
    pin: `<button type="button" class="dd-pin" aria-expanded="false" title="${esc(T.showMap)}" aria-label="${esc(T.showMap)}: ${esc(name)}">${T.pin}</button>`,
    map: `<span class="dd-map" hidden><img src="${wikiImg(M.file, 480)}" alt="${esc(T.mapAlt(name))}" width="240" height="240" loading="lazy" decoding="async"><i style="left:${(p.u * 100).toFixed(2)}%;top:${(p.v * 100).toFixed(2)}%"></i></span>`,
  };
};
const placePic = p => wikiImg(p.file, 480);
const PIN = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M8 14.5s4.5-4.2 4.5-7.7a4.5 4.5 0 0 0-9 0c0 3.5 4.5 7.7 4.5 7.7Z"/><circle cx="8" cy="6.6" r="1.6" fill="currentColor"/></svg>';

module.exports = { PP, wikiImg, placePic, dlcArt, placeFor, thumb, whereMap, onMap, PIN, mapPageUrl: wikiUrl(M.page), mapFileUrl: fileUrl(M.file.split('/').pop()) };
