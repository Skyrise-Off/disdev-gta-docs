// Vehicles: section page, classes, catalogue (one page per class), brands (index, table, one page per brand).
const { vehicles, brands, others, CLASSES, CLASS_SLUG, CLASS_PIC, FIVEM_VEHICLE, wikiUrl, fileUrl, esc, bySpawn, byName } = require('../lib/data.js');
const { logoWidth, logoImg, row, vgrid, factsList, vehicleCard, wikiPictures } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');

module.exports = function buildVehicles(lang, s) {
  const { t, L, T, n, kinds } = s;
  const K = L.trunk, F = L.fuel;
  const enhanced = vehicles.filter(v => v.edition === 'enhanced').sort(byName);
  const gtavBrands = brands;
  page(lang, 'gta-v/vehicles/index.md', { title: T.vehicles, parent: T.gtav, nav_order: 1, has_children: true, has_toc: false, cards: [
    { title: L.all.title, url: link(lang, '/gta-v/vehicles/all.html'), image: FIVEM_VEHICLE('t20'), fit: 'contain', text: L.all.card(vehicles.length) },
    { title: T.catalogue, url: link(lang, '/gta-v/vehicles/catalogue/'), image: FIVEM_VEHICLE('zentorno'), fit: 'contain', text: t.vehicles.catalogueText(vehicles.length) },
    { title: T.brands, url: link(lang, '/gta-v/vehicles/brands/'), image: brands.find(b => b.slug === 'pegassi').logo, fit: 'logo', logo_w: logoWidth(brands.find(b => b.slug === 'pegassi').logoRatio), text: t.vehicles.brandsText(gtavBrands.length) },
    { title: T.classes, url: link(lang, '/gta-v/vehicles/classes.html'), image: FIVEM_VEHICLE('police'), fit: 'contain', text: t.vehicles.classesText(CLASSES.length) },
  ] }, `
# ${T.vehicles}

{% include cards.html items=page.cards %}
`);
  page(lang, 'gta-v/vehicles/classes.md', { title: T.classes, parent: T.vehicles, grand_parent: T.gtav, nav_order: 3 }, `
# ${T.classes}

${t.classes.intro}

| ${t.classes.head.join(' | ')} |
|---|---|---|
${CLASSES.map((c, i) => `| ${i} | [${c}](catalogue/${CLASS_SLUG[i]}.md) | ${vehicles.filter(v => v.class === i).length} |`).join('\n')}

${sourcesLine(t)}
`);

  // catalogue: one page per class
  page(lang, 'gta-v/vehicles/catalogue/index.md', { title: T.catalogue, parent: T.vehicles, grand_parent: T.gtav, nav_order: 1, has_children: true, has_toc: false,
    cards: CLASSES.map((c, i) => ({ title: c, url: link(lang, `/gta-v/vehicles/catalogue/${CLASS_SLUG[i]}.html`), image: FIVEM_VEHICLE(CLASS_PIC[i]), fit: 'contain', badge: n('vehicle', vehicles.filter(v => v.class === i).length) })) }, `
# ${T.catalogue}

${t.catalogue.intro(vehicles.length)}

{% include cards.html items=page.cards %}

${t.catalogue.noBrand(vehicles.filter(v => !v.make).length)}

## ${K.head}

${K.legend.map(x => '- ' + x).join('\n')}

## ${K.enhancedHead}

${K.enhancedIntro} ${enhanced.map(v => `[${v.name}](${CLASS_SLUG[v.class]}.md#${v.spawn}) (\`${v.spawn}\`)`).join(', ')}.

## ${F.head}

${F.intro(...['electric', 'none', 'petrol'].map(f => vehicles.filter(v => v.fuel === f).length))}

${F.list} ${vehicles.filter(v => v.fuel === 'electric').sort(byName).map(v => `[${v.name}](${CLASS_SLUG[v.class]}.md#${v.spawn}) (\`${v.spawn}\`)`).join(', ')}.

${t.catalogue.sources} ${sourcesLine(t)}
`);
  CLASSES.forEach((c, i) => {
    const list = vehicles.filter(v => v.class === i).sort(byName);
    const cards = list.map(v => vehicleCard(v, t, L, { brands: '../brands/', catalogue: '', groups: '../../groups/' }, { withId: true }));
    page(lang, `gta-v/vehicles/catalogue/${CLASS_SLUG[i]}.md`, { title: c, parent: T.catalogue, grand_parent: T.vehicles, nav_order: i + 1, nav_exclude: true }, `
# ${c}

${t.catalogue.classIntro(list.length, i)}

${vgrid(cards)}

${t.catalogue.sources}${wikiPictures(list, t)} ${sourcesLine(t)}
`);
  });

  // brands
  const modelLink = (spawn, label) => { const v = bySpawn[spawn]; return `[${label || v.name}](../catalogue/${CLASS_SLUG[v.class]}.md#${spawn})`; };
  const brandCards = brands.map(b => {
    const list = vehicles.filter(v => v.make === b.make && b.make);
    const all = list.concat(vehicles.filter(v => (b.related || []).includes(v.spawn)));
    return { title: b.name, url: link(lang, `/gta-v/vehicles/brands/${b.slug}.html`), ...(b.logo ? { image: b.logo, fit: 'logo', logo_w: logoWidth(b.logoRatio) } : { placeholder: 'brand' }), text: kinds(all).map(k => t.kinds[k]).join(', ') || t.words.noModel, badge: list.length ? n('model', list.length) : '' };
  });
  const B = t.brands;
  const pick = v => typeof v === 'object' ? (v[lang] || (t.otherText || {})[v.en] || v.en) : v;
  page(lang, 'gta-v/vehicles/brands/index.md', { title: T.brands, parent: T.vehicles, grand_parent: T.gtav, nav_order: 2, has_children: true, has_toc: false, cards: brandCards }, `
# ${T.brands}

${B.intro}

## ${B.gtavHead(brands.length)}

{% include cards.html items=page.cards size="small" %}

${B.tableLink}

${B.notes.map(x => '- ' + (typeof x === 'function' ? x(vehicles.filter(v => !v.make).length) : x)).join('\n')}

## ${B.mentionedHead}

${B.mentionedIntro}

| ${B.mentionedCols.join(' | ')} |
|---|---|
${others.mentioned.map(o => `| ${o.name} | ${pick(o.note)} |`).join('\n')}

## ${B.otherHead}

${B.otherIntro}

| ${B.otherCols.join(' | ')} |
|---|---|---|
${others.other.map(o => `| ${pick(o.name)} | ${pick(o.games)} | ${o.inspiration || '—'} |`).join('\n')}

${B.otherNote}

## ${t.words.sources}

${B.sourcesList.map(x => '- ' + x).join('\n')}

${sourcesLine(t)}
`);
  page(lang, 'gta-v/vehicles/brands/table.md', { title: T.brandsTable, parent: T.brands, grand_parent: T.vehicles, nav_order: 0 }, `
# ${T.brandsTable}

${B.tableIntro(brands.length)} ${sourcesLine(t)}

| ${B.tableCols.join(' | ')} |
|---|---|---|---|
${brands.map(b => `| ${b.logo ? logoImg(b.logo, b.name, b.logoRatio, 'sm') : ''} | [${b.name}](${b.slug}.md) | ${b.inspiration || '—'} | ${kinds(vehicles.filter(v => (v.make === b.make && b.make) || (b.related || []).includes(v.spawn))).map(k => t.kinds[k]).join(', ') || '—'} |`).join('\n')}
`);
  const Br = t.brand;
  for (const b of brands) {
    const list = vehicles.filter(v => v.make === b.make && b.make).sort(byName);
    const notes = [];
    const related = (b.related || []).map(s => vehicles.find(v => v.spawn === s)).filter(Boolean).sort(byName);
    if (b.slug === 'western' || b.slug === 'westerncompany') notes.push(Br.western('[Western Company](westerncompany.md)', '[Western Motorcycle Company](western.md)', ['cargobob', 'annihilator'].map(s => modelLink(s)).join(', ')));
    if (b.slug === 'vomfeuer') notes.push(Br.vomfeuer);
    if (b.slug === 'coil') notes.push(Br.coil);
    if (b.slug === 'pedcycles') notes.push(Br.pedcycles);
    notes.push(`${t.words.sources}: GTA Wiki ([${b.wiki}](${wikiUrl(b.wiki).replace(/\(/g, '%28').replace(/\)/g, '%29')})). ${sourcesLine(t)}`);
    const grid = vs => vgrid(vs.map(v => vehicleCard(v, t, L, { brands: '', catalogue: '../catalogue/', groups: '../../groups/' }, { nameHref: `../catalogue/${CLASS_SLUG[v.class]}.html#${v.spawn}` })));
    const models = [
      list.length ? `## ${Br.modelsHead}\n\n${Br.modelsIntro(list.length)}\n\n${Br.imagesLine}${wikiPictures([...list, ...related], t)}\n\n${grid(list)}` : '',
      related.length ? `## ${Br.relatedHead}\n\n${Br.relatedIntro}${list.length ? '' : '\n\n' + Br.imagesLine + wikiPictures(related, t)}\n\n${grid(related)}` : '',
    ].filter(Boolean).join('\n\n');
    page(lang, `gta-v/vehicles/brands/${b.slug}.md`, { title: b.name, parent: T.brands, grand_parent: T.vehicles, nav_exclude: true }, `
# ${b.name}

${b.logo ? `${logoImg(b.logo, 'Logo ' + b.name, b.logoRatio, 'lg')}

<small>${Br.logoSource}${lang === 'fr' ? ' :' : ':'} [GTA Wiki](${fileUrl(b.logoFile)}) (Rockstar Games)</small>` : ''}

${b.desc[lang] || (t.brandDesc || {})[b.slug] || b.desc.en}

${factsList([
  [Br.info[1], esc(b.games || '—')],
  [Br.info[2], esc(b.inspiration || '—')],
  [Br.info[3], b.make ? `<code>${b.make.startsWith('Western') ? 'Western' : b.make}</code>` : Br.noData],
  [Br.info[4], kinds(list.concat(related)).map(k => t.kinds[k]).join(', ') || '—'],
  [Br.info[5], b.logoFile ? `<code>${esc(b.logoFile)}</code>` : '—'],
])}

${models}

## ${t.words.notes}

${notes.map(x => '- ' + x).join('\n')}
`);
  }

};
