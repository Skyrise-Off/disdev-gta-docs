// What a place is, to sort the long IPL pages into sections (offices, homes, garages, businesses, heists, map changes, other).
// 1) the game data's own "category" when it has one, 2) otherwise keywords and prefixes of the IPL / interior name.
// Order of KINDS = order of the sections on the page.
const KINDS = ['offices', 'homes', 'garages', 'businesses', 'heists', 'map', 'other'];
const BY_CATEGORY = {
  Office: 'offices', Atrium: 'offices',
  Apartments: 'homes', House: 'homes', Stilthouse: 'homes', Trevor: 'homes', 'Trailer Park': 'homes', 'Meth Trailer': 'homes', Farm: 'homes',
  Garage: 'garages', 'Mod Shop': 'garages', Carpark: 'garages', Bunkers: 'garages', Factory: 'garages',
  Store: 'businesses', 'Car Dealer': 'businesses', Carwash: 'businesses', Hospital: 'businesses', Morgue: 'businesses', FIB: 'businesses',
  'Live Invader': 'businesses', Stadium: 'businesses', Casino: 'businesses', Clubhouse: 'businesses',
  Bank: 'heists', Yacht: 'heists', 'Aircraft Carrier': 'heists', 'Cargo Ship': 'heists', 'Humane Lab': 'heists',
  Prologue: 'map', 'Destroyed Tanker': 'map', Bridge: 'map', River: 'map', Grafitti: 'map', 'Plane Crash': 'map', Gates: 'map', Grave: 'map', Ufo: 'map', 'Red Carpet': 'map',
};
const RULES = [
  ['heists', /^(hei_|h4_|ch_|ch\d|xm_|xm3_|bnkheist|jetsteal|finale)|heist/],
  ['homes', /^(apa_|v_michael|v_franklin|trv|trailer)|apartment|apart|_apt_|penthouse|stilt|house|hut\d|mansion|motel|lodge/],
  ['garages', /garage|bunker|warehouse|hangar|_ware|facility|carpark|submarine|silo|^xs_|^sm_|^gr_|lockup|hanger|methlab|_lab$|foundry|abattoir/],
  ['offices', /office|^ex_|^dt1_0[23]|arcadius|^imp_/],
  ['businesses', /^(ba_|tr_|sf_|vw_|vb_|chop|m2[345]_)|club|casino|arcade|shop|store|bank|gasstation|^fib|^fbi|studio|agency|bar$|_bar|barber|hairdress|cinema|clothes|liquor|comedy|carmod|supermod|surgery|mugshot|tvstage|_gun|v_gun|cia|dock|firedept|janitor|bahama|hicksbar|linvader/],
  ['map', /tun|subway|airfield|racetrack|island|particle|crashed|sheriff|(^|_)(rd|road|roads|tunnel|metro|railway|bridge|prop|props|occl|des|destroyed|burnt|fire|ruin|ruins)(_|\d|$)|^(sc1|cs\d|ap1|bh1|bt1|ch\d|id\d|dt1|po1|ld|prop|occl|des_|hw1|paper|golf|ferris|dockcrane|pcrane|replay|yoga|triathlon|talklaugh|fruitbb|scaf|koriz|mic3|solomon|space)/],
];
const kindOf = e => {
  if (e.category && BY_CATEGORY[e.category]) return BY_CATEGORY[e.category];
  const text = `${e.name} ${e.label || ''}`.toLowerCase();
  for (const [kind, re] of RULES) if (re.test(text)) return kind;
  return 'other';
};
module.exports = { KINDS, kindOf };
