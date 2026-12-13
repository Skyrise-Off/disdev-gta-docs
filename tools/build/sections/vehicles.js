// Vehicles: section page, classes, catalogue (one page per class), brands (index, table, one page per brand).
const { vehicles, brands, others, CLASSES, CLASS_SLUG, CLASS_PIC, FIVEM_VEHICLE, wikiUrl, fileUrl, esc, bySpawn, byName } = require('../lib/data.js');
const { logoWidth, logoImg, row, vehicleCard } = require('../lib/html.js');
const { page, link, sourcesLine } = require('../lib/writer.js');

module.exports = function buildVehicles(lang, s) {
  const { t, L, T, n, kinds } = s;
  const K = L.trunk;
  const enhanced = vehicles.filter(v => v.edition === 'enhanced').sort(byName);
  const gtavBrands = brands;
  page(lang, 'gta-v/vehicles/index.md', { title: T.vehicles, parent: T.gtav, nav_order: 1, has_children: true, has_toc: false, cards: [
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

${t.catalogue.sources} ${sourcesLine(t)}
`);
  CLASSES.forEach((c, i) => {
    const list = vehicles.filter(v => v.class === i).sort(byName);
    const cards = list.map(v => vehicleCard(v, t, L, { brands: '../brands/', catalogue: '' }, { withId: true }));
    page(lang, `gta-v/vehicles/catalogue/${CLASS_SLUG[i]}.md`, { title: c, parent: T.catalogue, grand_parent: T.vehicles, nav_order: i + 1, nav_exclude: true }, `
# ${c}

${t.catalogue.classIntro(list.length, i)} ${t.catalogue.backLinks}

<div class="vgrid">
${cards.join('\n')}
</div>

${t.catalogue.sources} ${sourcesLine(t)}
`);
  });

  // brands
  const modelLink = (spawn, label) => { const v = bySpawn[spawn]; return `[${label || v.name}](../catalogue/${CLASS_SLUG[v.class]}.md#${spawn})`; };
  const brandCards = brands.map(b => {
    const list = vehicles.filter(v => v.make === b.make && b.make);
    return { title: b.name, url: link(lang, `/gta-v/vehicles/brands/${b.slug}.html`), ...(b.logo ? { image: b.logo, fit: 'logo', logo_w: logoWidth(b.logoRatio) } : { emoji: b.name[0] }), text: kinds(list).map(k => t.kinds[k]).join(', ') || t.words.noModel, badge: list.length ? n('model', list.length) : '' };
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
|---|---|---|
${others.mentioned.map(o => `| ${o.name} | ${pick(o.note)} | [wiki](${o.wiki}) |`).join('\n')}

## ${B.otherHead}

${B.otherIntro}

| ${B.otherCols.join(' | ')} |
|---|---|---|---|
${others.other.map(o => `| ${pick(o.name)} | ${pick(o.games)} | ${o.inspiration || '—'} | [wiki](${wikiUrl(o.wiki)}) |`).join('\n')}

${B.otherNote}

## ${t.words.sources}

${B.sourcesList.map(x => '- ' + x).join('\n')}

${sourcesLine(t)}
`);
  page(lang, 'gta-v/vehicles/brands/table.md', { title: T.brandsTable, parent: T.brands, grand_parent: T.vehicles, nav_order: 0 }, `
# ${T.brandsTable}

${B.tableIntro(brands.length)} ${sourcesLine(t)}

| ${B.tableCols.join(' | ')} |
|---|---|---|---|---|
${brands.map(b => `| ${b.logo ? logoImg(b.logo, b.name, b.logoRatio, 'sm') : ''} | [${b.name}](${b.slug}.md) | ${b.inspiration || '—'} | ${kinds(vehicles.filter(v => v.make === b.make && b.make)).map(k => t.kinds[k]).join(', ') || '—'} | [wiki](${wikiUrl(b.wiki)}) |`).join('\n')}
`);
  const Br = t.brand;
  for (const b of brands) {
    const list = vehicles.filter(v => v.make === b.make && b.make).sort(byName);
    const notes = [];
    if (b.wikiModels.length) notes.unshift(Br.wikiModels(b.wikiModels.map(m => modelLink(m.spawn, m.label)).join(', '), wikiUrl('Category:Vehicles manufactured by ' + b.wiki)));
    if (b.slug === 'western' || b.slug === 'westerncompany') notes.push(Br.western('[Western Company](westerncompany.md)', '[Western Motorcycle Company](western.md)', ['maverick', 'cargobob', 'annihilator'].map(s => modelLink(s)).join(', ')));
    if (b.slug === 'vomfeuer') notes.push(Br.vomfeuer);
    if (b.slug === 'coil') notes.push(Br.coil);
    if (b.slug === 'pedcycles') notes.push(Br.pedcycles);
    notes.push(sourcesLine(t));
    const models = list.length ? `${Br.modelsIntro(list.length)}

${Br.imagesLine}

<div class="vgrid">
${list.map(v => vehicleCard(v, t, L, { brands: '', catalogue: '../catalogue/' }, { nameHref: `../catalogue/${CLASS_SLUG[v.class]}.html#${v.spawn}` })).join('\n')}
</div>` : '';
    page(lang, `gta-v/vehicles/brands/${b.slug}.md`, { title: b.name, parent: T.brands, grand_parent: T.vehicles, nav_exclude: true }, `
# ${b.name}

${b.logo ? `${logoImg(b.logo, 'Logo ' + b.name, b.logoRatio, 'lg')}

<small>${Br.logoSource}${lang === 'fr' ? ' :' : ':'} [GTA Wiki](${fileUrl(b.logoFile)}) (Rockstar Games)</small>` : ''}

${b.desc[lang] || (t.brandDesc || {})[b.slug] || b.desc.en}

<dl class="dd-facts">
${[
  [Br.info[0], `<a href="${wikiUrl(b.wiki)}">${esc(b.wiki)}</a>`],
  [Br.info[1], esc(b.games || '—')],
  [Br.info[2], esc(b.inspiration || '—')],
  [Br.info[3], b.make ? `<code>${b.make.startsWith('Western') ? 'Western' : b.make}</code>` : Br.noData],
  [Br.info[4], kinds(list).map(k => t.kinds[k]).join(', ') || '—'],
  [Br.info[5], b.logoFile ? `<a href="${fileUrl(b.logoFile)}">${esc(b.logoFile)}</a>` : '—'],
].map(([k, v]) => row(k, v)).join('\n')}
</dl>

## ${Br.modelsHead}

${models}

## ${t.words.notes}

${notes.map(x => '- ' + x).join('\n')}
`);
  }

};
