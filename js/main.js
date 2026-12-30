// Fills the construction list and the Home lab, Gear and Travels pages from the files in data/.
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

  const note = (id, data) => { if ($(id)) $(id).hidden = !data.sample; };

  if ($('build-list')) {
    const d = window.CONSTRUCTION;
    note('build-note', d);
    $('build-list').innerHTML = d.companies.map(c => `<section class="side"><h3>${esc(c.company)}</h3><div>${c.projects.map(x => `<article>
      <div><h4>${esc(x.name)}</h4><p class="soft">${[x.type, x.place].filter(Boolean).map(esc).join('<br>')}</p></div>
      <div>${x.text ? `<p>${esc(x.text)}</p>` : ''}${x.value || x.years ? `<p class="soft">${[x.value, x.years].filter(Boolean).map(esc).join(', ')}</p>` : ''}</div></article>`).join('')}</div></section>`).join('');
  }

  if ($('lab-hardware')) {
    const d = window.HOMELAB;
    const rows = list => list.map(x => `<div><b>${esc(x.name)}</b><span class="soft">${esc(x.detail)}</span><p>${esc(x.text)}</p></div>`).join('');
    const steps = list => list.map(x => `<li><h3>${esc(x.title)}</h3><p class="soft">${esc(x.text)}</p></li>`).join('');
    $('lab-grew').hidden = !d.story.length;
    $('lab-story').innerHTML = steps(d.story);
    $('lab-hardware').innerHTML = rows(d.hardware);
    $('lab-software').innerHTML = rows(d.software);
    $('lab-next').innerHTML = steps(d.next);
  }

  if ($('gear-list')) {
    const icons = {
      laptop: '<rect class="f" x="60" y="20" width="120" height="80" rx="6"/><path d="M40 112h160l-8 14H48zM78 42h40M78 56h62M78 70h28"/><path class="o" d="M112 70h14"/>',
      monitor: '<rect class="f" x="40" y="14" width="160" height="92" rx="6"/><path d="M120 106v24M86 132h68M58 34h44M58 48h70M58 62h30"/><path class="o" d="M140 82l14-16 12 10 16-24"/>',
      keyboard: '<rect class="f" x="24" y="42" width="192" height="72" rx="8"/><path d="M42 60h10M64 60h10M86 60h10M108 60h10M130 60h10M152 60h10M174 60h24M42 78h16M70 78h10M92 78h10M114 78h10M136 78h10M158 78h10M180 78h18M42 96h22M178 96h20"/><path class="o" d="M80 96h82"/>',
      mouse: '<rect class="f" x="86" y="24" width="68" height="108" rx="34"/><path d="M86 70h68M120 24v14M120 58v12"/><path class="o" d="M120 42v12"/>',
      headphones: '<path d="M68 92V76a52 52 0 0 1 104 0v16"/><rect class="f" x="56" y="82" width="26" height="46" rx="10"/><rect class="f" x="158" y="82" width="26" height="46" rx="10"/><path class="o" d="M69 96v18M171 96v18"/>',
      phone: '<rect class="f" x="86" y="12" width="68" height="124" rx="12"/><path d="M112 24h16M100 48h26M100 62h40M100 76h32"/><path class="o" d="M108 122h24"/>',
      tablet: '<rect class="f" x="46" y="26" width="148" height="94" rx="8"/><path d="M64 50h44M64 64h58M64 78h34M64 100h20"/><circle cx="164" cy="60" r="7"/><circle cx="148" cy="84" r="7"/>',
      tvbox: '<path class="f" d="M34 94l14-22h104l14 22v14H34z"/><path d="M34 94h132M52 101h16"/><rect class="f" x="184" y="34" width="20" height="76" rx="5"/><circle cx="194" cy="48" r="4"/><path d="M190 62h8M190 72h8M190 82h8"/>',
      console: '<rect class="f" x="60" y="34" width="120" height="78" rx="3"/><path class="f" d="M60 34H48a18 18 0 0 0-18 18v42a18 18 0 0 0 18 18h12zM180 34h12a18 18 0 0 1 18 18v42a18 18 0 0 1-18 18h-12z"/><circle cx="45" cy="56" r="6"/><circle cx="195" cy="90" r="6"/><path d="M45 78v14M38 85h14M195 50v14M188 57h14M74 48h92v50H74z"/>',
      handheld: '<rect class="f" x="36" y="38" width="168" height="70" rx="16"/><path d="M76 48h88v50H76z"/><circle cx="56" cy="60" r="6"/><circle cx="184" cy="86" r="6"/><path d="M56 78v14M49 85h14M184 54v12M178 60h12"/>',
      earbuds: '<rect class="f" x="84" y="66" width="72" height="60" rx="16"/><path d="M84 86h72M114 98h12"/><path class="f" d="M74 58V36a11 11 0 1 0-14 10v12a7 7 0 0 0 14 0zM166 58V36a11 11 0 1 1 14 10v12a7 7 0 0 1-14 0z"/>'
    };
    const pc = '<path class="f" d="M40 62h280a10 10 0 0 1 10 10v120a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10z"/><path d="M58 202v10h28v-10M274 202v10h28v-10M66 62v140"/>' +
      '<rect class="w" x="42" y="74" width="12" height="116" rx="3"/><path d="' + Array.from({ length: 21 }, (_, i) => `M${84 + i * 11.4} 84v96`).join('') + '"/>';
    const d = window.GEAR;
    const fill = (x, key) => x[key] || (d.sample ? d.filler[key] : '');
    const line = t => t ? `<p>${esc(t)}</p>` : '';
    const card = x => { const again = fill(x, 'again'); return `<article>
      ${x.photo ? `<img src="${esc(x.photo)}" alt="${esc(x.name)}">` : `<div class="pic"><svg viewBox="0 0 240 146" aria-hidden="true">${icons[x.icon] || icons.laptop}</svg></div>`}
      <h3>${esc(x.name)}</h3><p class="soft">${esc(x.use)}</p>${line(fill(x, 'text'))}
      ${again ? `<p><span class="soft">Would I buy it again?</span> ${esc(again)}</p>` : ''}</article>`; };
    const build = g => `<div class="build">${g.photo ? `<img src="${esc(g.photo)}" alt="${esc(g.group)}">` : `<div class="pic"><svg viewBox="0 40 360 184" aria-hidden="true">${pc}</svg></div>`}
      ${line(fill(g, 'text'))}<dl class="facts">${g.parts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></div>`;
    note('gear-note', d);
    $('gear-list').innerHTML = d.groups.map(g => `<section class="side"><h2>${esc(g.group)}</h2>${g.parts ? build(g) : g.items ? `<div class="spots">${g.items.map(card).join('')}</div>` :
      `<div>${line(g.text)}<p><a href="${esc(g.link[0])}">${esc(g.link[1])}</a></p></div>`}</section>`).join('');
  }

  if ($('world')) {
    const d = window.TRAVELS, svg = $('world'), been = new Set(d.mapCountries);
    note('travel-note', d);
    const places = d.regions.flatMap((r, ri) => r.places.map(p => ({ ...p, ri, x: p.lng + 180, y: 80 - p.lat })));
    const WORLD = [8, 0, 346, 138], RATIO = WORLD[3] / WORLD[2];
    let view = WORLD, region = -1, active = -1, hover = -1, frame;
    const land = (dots, id) => `<g id="${id}">` + Object.entries(dots).map(([n, p]) => `<path class="${been.has(n) ? 'been' : 'land'}" d="${p}"/>`).join('') + '</g>';

    svg.innerHTML = land(window.MAP_DOTS, 'coarse') + land(window.MAP_DETAIL, 'fine') +
      places.map((p, i) => `<g class="pin" data-i="${i}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle class="ring" r="9"/><circle class="dot" r="5"/></g>`).join('') +
      '<text id="pin-label"></text>';
    $('map-views').innerHTML = ['World', ...d.regions.map(r => r.region)].map((n, i) => `<button type="button" data-r="${i - 1}">${esc(n)}</button>`).join('');
    let n = 0;
    const say = (p, key, lead) => { const t = p[key] || (d.sample ? d.filler[key] : ''); return t ? `<p>${lead}${esc(t)}</p>` : ''; };
    $('places').innerHTML = d.regions.map(r => `<section class="side"><h2>${esc(r.region)}</h2><div class="spots">${r.places.map(p => `<article class="place" data-i="${n}">
      ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}">` : d.sample ? '<div class="photo">Photo goes here</div>' : ''}<button type="button" data-i="${n++}">${esc(p.name)}</button>
      ${[p.area, p.when].filter(Boolean).map(t => `<p class="soft">${esc(t)}</p>`).join('')}${say(p, 'text', '')}${say(p, 'tip', '<span class="soft">My tip:</span> ')}</article>`).join('')}</div></section>`).join('');

    const pins = [...svg.querySelectorAll('.pin')], label = $('pin-label');
    // Pins and the label keep the same size on screen at every zoom.
    const draw = () => {
      const u = view[2] / svg.clientWidth, k = u * (region < 0 || svg.clientWidth < 600 ? .7 : 1);
      svg.setAttribute('viewBox', view.join(' '));
      pins.forEach((g, i) => g.setAttribute('transform', `translate(${places[i].x} ${places[i].y}) scale(${k})`));
      const p = places[hover < 0 ? active : hover];
      label.textContent = p ? p.name : '';
      if (!p) return;
      const left = p.x > view[0] + view[2] * .7;
      label.setAttribute('transform', `translate(${p.x + (left ? -14 : 14) * u} ${p.y + 5 * u}) scale(${u})`);
      label.setAttribute('text-anchor', left ? 'end' : 'start');
    };
    const frameFor = (r, i) => {
      if (r < 0) return WORLD;
      const ps = places[i]?.far ? [places[i]] : places.filter(p => p.ri === r && !p.far), xs = ps.map(p => p.x), ys = ps.map(p => p.y);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const w = Math.max(places[i]?.far ? 30 : 44, (x1 - x0) * 1.35, (y1 - y0) * 1.5 / RATIO), h = w * RATIO;
      return [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h];
    };
    const zoom = (r, i) => {
      region = r;
      $('coarse').style.display = r < 0 ? '' : 'none';
      $('fine').style.display = r < 0 ? 'none' : '';
      document.querySelectorAll('#map-views button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.r === r));
      const from = view, to = frameFor(r, i), t0 = performance.now(), ms = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 450;
      cancelAnimationFrame(frame);
      const step = t => {
        const q = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1, e = 1 - (1 - q) ** 3;
        view = from.map((v, i) => v + (to[i] - v) * e);
        draw();
        if (q < 1) frame = requestAnimationFrame(step);
      };
      step(t0);
    };
    const pick = i => {
      active = i;
      document.querySelectorAll('.pin,.place').forEach(e => e.classList.toggle('on', +e.dataset.i === i));
      draw();
    };
    $('map-views').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(-1); zoom(+b.dataset.r); } });
    $('places').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(+b.dataset.i); zoom(places[active].ri, active); $('map').scrollIntoView({ block: 'start' }); } });
    // The pin closest to the pointer wins, so cities that sit close together can all be picked.
    const nearest = e => {
      const b = svg.getBoundingClientRect(), u = view[2] / b.width, x = view[0] + (e.clientX - b.left) * u, y = view[1] + (e.clientY - b.top) * u;
      let best = -1, dist = 18 * u;
      places.forEach((p, i) => { const q = Math.hypot(p.x - x, p.y - y); if (q < dist) { dist = q; best = i; } });
      return best;
    };
    const point = i => {
      if (i === hover) return;
      hover = i;
      pins.forEach((g, j) => g.classList.toggle('near', j === i));
      svg.style.cursor = i < 0 ? '' : 'pointer';
      draw();
    };
    svg.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') point(nearest(e)); });
    svg.addEventListener('pointerleave', () => point(-1));
    svg.addEventListener('click', e => { const i = nearest(e); if (i >= 0) go(i); });
    const go = i => { pick(i); document.querySelector(`.place[data-i="${i}"]`).scrollIntoView({ block: 'center' }); };
    pins.forEach((g, i) => {
      g.addEventListener('focus', () => point(i));
      g.addEventListener('blur', () => point(-1));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } });
    });
    new ResizeObserver(() => { if (svg.clientWidth) draw(); }).observe(svg);
    zoom(-1);
  }
}
