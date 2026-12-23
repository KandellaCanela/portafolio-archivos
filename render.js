/* Arma toda la página a partir de window.UGC (data.js) con la estructura de la plantilla Mira / Cue */
(() => {
  const D = window.UGC;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ext = 'target="_blank" rel="noopener"';
  const isVideo = src => /\.(mp4|webm|mov)(\?|$)/i.test(src);
  const roll = t => `<span class="roll"><span>${esc(t)}</span><span aria-hidden="true">${esc(t)}</span></span>`;
  const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const icons = {
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7.2A4.8 4.8 0 1 0 16.8 12 4.8 4.8 0 0 0 12 7.2zm0 7.9A3.1 3.1 0 1 1 15.1 12 3.1 3.1 0 0 1 12 15.1zM17 5.9a1.1 1.1 0 1 0 1.1 1.1A1.1 1.1 0 0 0 17 5.9zM12 3.6c2.7 0 3 0 4.1.1a5.6 5.6 0 0 1 1.9.4 3.3 3.3 0 0 1 1.9 1.9 5.6 5.6 0 0 1 .4 1.9c.1 1.1.1 1.4.1 4.1s0 3-.1 4.1a5.6 5.6 0 0 1-.4 1.9 3.3 3.3 0 0 1-1.9 1.9 5.6 5.6 0 0 1-1.9.4c-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1a5.6 5.6 0 0 1-1.9-.4 3.3 3.3 0 0 1-1.9-1.9 5.6 5.6 0 0 1-.4-1.9C3.6 15 3.6 14.7 3.6 12s0-3 .1-4.1a5.6 5.6 0 0 1 .4-1.9A3.3 3.3 0 0 1 6 4.1a5.6 5.6 0 0 1 1.9-.4C9 3.6 9.3 3.6 12 3.6M12 2C9.3 2 8.9 2 7.8 2.1a7.3 7.3 0 0 0-2.4.4 5 5 0 0 0-2.9 2.9 7.3 7.3 0 0 0-.4 2.4C2 8.9 2 9.3 2 12s0 3.1.1 4.2a7.3 7.3 0 0 0 .4 2.4 5 5 0 0 0 2.9 2.9 7.3 7.3 0 0 0 2.4.4c1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1a7.3 7.3 0 0 0 2.4-.4 5 5 0 0 0 2.9-2.9 7.3 7.3 0 0 0 .4-2.4c.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2a7.3 7.3 0 0 0-.4-2.4 5 5 0 0 0-2.9-2.9 7.3 7.3 0 0 0-2.4-.4C15.1 2 14.7 2 12 2z"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6 2.7 2.7 0 0 1 .8.1V9.7a5.8 5.8 0 0 0-.8-.1 5.8 5.8 0 1 0 5.8 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/></svg>'
  };
  const mail = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  const navL = [['#marcas', 'Marcas'], ['#trabajo', 'Mi trabajo'], ['#nichos', 'Lo que cuento'], ['#paquetes', 'Paquetes']];
  const navR = [['#sobre-mi', 'Sobre mí'], ['#contacto', 'Contacto']];
  const nav = [...navL, ...navR];
  const piezas = D.contenido.piezas;
  const heroWords = D.palabrasPortada;
  const nicheWords = D.nichos.palabras;
  const pocas = piezas.length < 4; // con pocas piezas no hay scroll horizontal

  const panel = (p, i) => `
    <figure class="panel img ${i % 3 === 0 ? 'small' : ''}">
      <button class="panel-btn" type="button" data-i="${i}" aria-label="Ver ${esc(p.titulo)} (${esc(p.tipo)})">
        <span class="panel-media">${isVideo(p.src)
          ? `<video src="${esc(p.src)}#t=0.1" data-src="${esc(p.src)}" muted loop playsinline preload="metadata" aria-hidden="true"></video>`
          : `<img src="${esc(p.src)}" alt="${esc(p.titulo)}" loading="lazy" decoding="async" draggable="false">`}</span>
      </button>
      <figcaption><span>${esc(p.titulo)}</span><span class="label">${esc(p.tipo)} · ${esc(p.nicho)}</span></figcaption>
    </figure>`;

  document.getElementById('app').innerHTML = `

  <nav class="navbar" aria-label="Principal">
    <div class="nav-side">
      <button class="menu-btn nav-link" type="button" aria-expanded="false" aria-controls="menu">${roll('Menú')}</button>
      ${navL.map(([h, t]) => `<a class="nav-link nav-desk" href="${h}">${roll(t)}</a>`).join('')}
    </div>
    <a href="#top" class="logo script" aria-label="${esc(D.nombre)}, inicio">${esc(D.nombre.toLowerCase())}</a>
    <div class="nav-side right">
      ${navR.slice(0, 2).map(([h, t]) => `<a class="nav-link nav-desk" href="${h}">${roll(t)}</a>`).join('')}
      <a class="nav-link nav-cta" href="#contacto">${roll('Contáctame →')}</a>
    </div>
  </nav>

  <div class="menu" id="menu" aria-hidden="true">
    <nav class="menu-links" aria-label="Móvil">${nav.map(([h, t], i) => `<a href="${h}" style="--i:${i}"><span>${esc(t)}</span></a>`).join('')}</nav>
    <div class="menu-foot">${D.redes.map(r => `<a href="${esc(r.url)}" ${ext}>${esc(r.nombre)}</a>`).join('')}<a href="mailto:${esc(D.contacto.email)}">${esc(D.contacto.email)}</a></div>
    <div class="menu-brand script" aria-hidden="true">${esc(D.nombre.toLowerCase())}</div>
  </div>

  <main id="top">
    <!-- 01 · HERO: wordmark gigante, foto que crece, se achica y abre el collage -->
    <header class="header">
      <h1 class="sr">${esc(D.nombre)}, ${esc(D.rol.charAt(0).toLowerCase() + D.rol.slice(1))}</h1>
      <div class="header_sticky">
        <div class="header_brand script" aria-hidden="true">${D.nombre.toLowerCase().split(' ').map(w => `<span>${esc(w)}</span>`).join(' ')}</div>
        <div class="collage" aria-hidden="true">${D.medios.collage.map((src, i) => `<div class="collage_img c${i}"><img src="${esc(src)}" alt="" decoding="async"></div>`).join('')}</div>
        <div class="header_main-image">
          <div class="hero_image-reveal"><img src="${esc(D.medios.hero)}" alt="Ella, de Kandella Canela" fetchpriority="high" decoding="async"></div>
        </div>
        ${heroWords.map((w, i) => `<div class="header_word hw${i}" aria-hidden="true"><span>${esc(w)}</span></div>`).join('')}
        <div class="header_foot">
          <div class="header_socials">${D.redes.map(r => `<a href="${esc(r.url)}" ${ext} class="nav-link">${roll(r.nombre)}</a>`).join('')}</div>
          <div class="header_ctas">
            <a href="#trabajo" class="nav-link">${roll('Ver mi trabajo')}</a>
            <a href="#contacto" class="nav-link">${roll('Contáctame →')}</a>
          </div>
        </div>
      </div>
    </header>

    <!-- 02 · MARCAS: títulos que viajan al centro -->
    <section class="section applause container" id="marcas">
      <p class="label center">Colaboraciones</p>
      <h2 class="sr">${esc(D.marcas.titulo)}</h2>
      <div class="row h-l" data-center aria-hidden="true"><span>Marcas que</span><div class="thumb mask_reveal"><img src="${esc(D.medios.marcas)}" alt="" loading="lazy" decoding="async"></div></div>
      <div class="row h-l row-right" data-center="left" aria-hidden="true"><span>confiaron en mí</span></div>
      <ul class="logos">${D.marcas.lista.map(m => `<li>${m.url ? `<a href="${esc(m.url)}" ${ext}>${esc(m.nombre)}</a>` : esc(m.nombre)}</li>`).join('')}</ul>

      <div class="intro">
        <span class="label">${esc(D.nombre)}</span>
        <p class="h-m color-change"><span class="indent"></span>${esc(D.intro)}</p>
      </div>
    </section>

    <!-- 03 · CONTENIDO: scroll horizontal fijado (en móvil, carrusel con swipe) -->
    <section class="is-green work ${pocas ? 'few' : ''}" id="trabajo">
      <div class="manifesto">
        <p class="label">${esc(D.contenido.titulo)}</p>
        <h2 class="h-m manifesto-line" data-reveal>${esc(D.contenido.manifiesto)}</h2>
      </div>
      <div class="hpin">
      <div class="hscroll" data-reel>
        <div class="hscroll_track">
          <div class="panel text">
            <span class="label">La serie</span>
            <p class="h-m"><span class="indent"></span>${esc(D.contenido.nota)}</p>
            <a href="#contacto" class="nav-link">${roll('Contáctame →')}</a>
          </div>
          ${piezas.map(panel).join('')}
        </div>
      </div>
      <div class="hscroll_ui container">
        <div class="reel-bar" aria-hidden="true"><span></span></div>
        <div class="reel-arrows">
          <button class="round" type="button" data-dir="-1" aria-label="Anterior"><span class="flip-x">${arrow}</span></button>
          <button class="round" type="button" data-dir="1" aria-label="Siguiente">${arrow}</button>
        </div>
      </div>
      </div>
    </section>

    ${D.instagram ? (() => {
      const I = D.instagram, max = Math.max(...I.paises.map(p => p.pct));
      return `
    <!-- 04b · INSTAGRAM: comunidad y audiencia -->
    <section class="is-green section ig" id="instagram">
      <div class="container">
        <p class="label">Mi comunidad en Instagram</p>
        <h2 class="h-l" data-reveal>${esc(I.titulo)}</h2>
        <p class="ig-text">${esc(I.texto)} <a href="${esc(I.url)}" ${ext}>${esc(I.usuario)}</a></p>
        <ul class="ig-stats">${I.cifras.map(c => `
          <li><span class="ig-num">${esc(c.valor)}</span><span class="ig-lbl">${esc(c.texto)}</span></li>`).join('')}
        </ul>
        <div class="ig-grid">
          <div>
            <p class="label">De dónde me siguen</p>
            <ol class="ig-bars" aria-label="Seguidores por país">${I.paises.map(p => `
              <li title="${esc(p.nombre)}: ${p.n.toLocaleString('es-CO')} seguidores (${p.pct} %)">
                <span class="ig-country">${esc(p.nombre)}</span>
                <span class="ig-track"><span class="ig-bar" style="width:calc((100% - 3.6rem) * ${(p.pct / max).toFixed(3)})"></span><span class="ig-pct">${p.pct} %</span></span>
              </li>`).join('')}
            </ol>
          </div>
          <div>
            <p class="label">Ciudades donde más me ven</p>
            <p class="ig-cities">${I.ciudades.map(esc).join('<span aria-hidden="true">&nbsp;·</span> ')}</p>
            <p class="ig-extra">${esc(I.extra)}</p>
          </div>
        </div>
        <p class="ig-source">${esc(I.fuente)}</p>
      </div>
    </section>`;
    })() : ''}

    ${D.fotografia ? (() => {
      const F = D.fotografia, [lead, ...resto] = F.fotos;
      const fig = (f, cls) => `<figure class="g-fig ${cls}"><div class="g-img mask_reveal"><img src="${esc(f.src)}" alt="${esc(f.pie)}" loading="lazy" decoding="async"></div><figcaption>${esc(f.pie)}</figcaption></figure>`;
      return `
    <!-- 03b · FOTOGRAFÍA: una grande y tres debajo -->
    <section class="section container gallery" id="fotografia">
      <p class="label">Fotografía</p>
      <h2 class="h-l" data-reveal>${esc(F.titulo)} <span class="script">${esc(F.script)}</span></h2>
      <p class="gallery-note">${esc(F.nota)}</p>
      <figure class="g-fig g-lead"><div class="g-img mask_reveal"><img src="${esc(lead.src)}" alt="${esc((lead.titulo ? lead.titulo + '. ' : '') + lead.pie)}" loading="lazy" decoding="async"></div>
        <figcaption>${lead.titulo ? `<em class="g-title">«${esc(lead.titulo)}»</em> ` : ''}${esc(lead.pie)}${lead.expo ? ` <span class="g-expo">${lead.expoUrl ? `<a href="${esc(lead.expoUrl)}" ${ext}>${esc(lead.expo)}</a>` : esc(lead.expo)}</span>` : ''}</figcaption></figure>
      ${F.serie && F.serie.length ? `<div class="g-serie">${F.serie.map(f => `<div class="g-img mask_reveal ${f.forma === 'horizontal' ? 'wide' : 'sq'}"><img src="${esc(f.src)}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div>` : ''}
      ${resto.length ? `<div class="g-grid">${resto.map((f, i) => fig(f, i === 0 ? 'g-tall' : '')).join('')}</div>` : ''}
    </section>`;
    })() : ''}

    <!-- 04 · NICHOS Y CONTENIDO -->
    <section class="steps" id="nichos">
      <h2 class="steps-title h-xl" data-reveal>Lo que me gusta <span class="script">contar</span></h2>
      ${D.nichos.items.map((n, i) => `
      <article class="step ${i % 2 ? 'flip' : ''}">
        <div class="copy">
          <h3 class="h-m"><span class="num">${String(i + 1).padStart(2, '0')}</span><span class="indent"></span>${esc(n.titulo)}</h3>
          <p>${esc(n.texto)}</p>
        </div>
        <div><div class="media ${i % 2 ? 'tall' : ''} mask_reveal">${isVideo(D.fotosNichos[i]) ? `<video src="${esc(D.fotosNichos[i])}" data-src="${esc(D.fotosNichos[i])}" muted loop playsinline preload="metadata" aria-label="${esc(n.titulo)}"></video>` : `<img src="${esc(D.fotosNichos[i])}" alt="${esc(n.titulo)}" loading="lazy" decoding="async">`}</div><div class="caption">${esc(n.titulo)}</div></div>
      </article>
      ${i === 1 ? `
      <div class="heads" aria-hidden="true">
        <div class="heads_script script">${esc(D.lema)}</div>
        <div class="heads_img mask_reveal"><img src="${esc(D.medios.nichos)}" alt="" loading="lazy" decoding="async"></div>
        ${nicheWords.map((w, k) => `<div class="heads_word hd${k}" data-speed="${[1.2, 0.8, 0.95, 1.1, 0.9][k]}">${esc(w)}</div>`).join('')}
      </div>` : ''}`).join('')}

      <div class="types container">
        <p class="label">Servicios</p>
        <h2 class="h-l" data-reveal>${esc(D.servicios.titulo)}</h2>
        <ol class="type-list">${D.servicios.items.map((t, i) => `
          <li class="type">
            <span class="num">${String(i + 1).padStart(2, '0')}</span>
            <span class="h-m">${esc(t.titulo)}</span>
            <p>${esc(t.texto)}</p>
          </li>`).join('')}
        </ol>
      </div>
    </section>


    ${D.tarifas ? (() => {
      const T = D.tarifas, check = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      return `
    <!-- 04d · PAQUETES: pestañas, sin precios -->
    <section class="section container tarifas" id="paquetes">
      <p class="label">${esc(T.label)}</p>
      <h2 class="h-l" data-reveal>${esc(T.titulo)} <span class="script">${esc(T.script)}</span></h2>
      <div class="tf-tabs" role="tablist" aria-label="Paquetes">${T.paquetes.map((p, i) => `
        <button type="button" class="tf-tab" role="tab" id="tf-tab-${i}" aria-controls="tf-panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(p.nombre)}</button>`).join('')}
      </div>
      ${T.paquetes.map((p, i) => `
      <div class="tf-panel" role="tabpanel" id="tf-panel-${i}" aria-labelledby="tf-tab-${i}" ${i === 0 ? '' : 'hidden'}>
        <div class="tf-left">
          <p class="tf-name">${esc(p.nombre)}</p>
          ${p.meta && p.meta.length ? `<p class="tf-meta">${p.meta.map(m => `<span>${esc(m)}</span>`).join('')}</p>` : ''}
          ${p.frase ? `<p class="tf-frase">${esc(p.frase)}</p>` : ''}
          <a class="tf-btn" href="#contacto" data-paquete="${i}">Pedir tarifas →</a>
        </div>
        <div class="tf-right">
          <p class="tf-lbl">Incluye</p>
          <ul>${p.incluye.map(x => `<li><span class="tf-check">${check}</span>${esc(x)}</li>`).join('')}</ul>
        </div>
        <p class="tf-note">${esc(T.nota)}</p>
      </div>`).join('')}
    </section>`;
    })() : ''}

    ${D.documental ? (() => {
      const M = D.documental, [tall, ...otras] = M.fotos;
      const fig = (f, cls) => `<figure class="g-fig ${cls}"><div class="g-img mask_reveal"><img src="${esc(f.src)}" alt="${esc(f.pie)}" loading="lazy" decoding="async"></div><figcaption>${esc(f.pie)}</figcaption></figure>`;
      return `
    <!-- 03c · DOCUMENTAL: video horizontal con sonido y fotos del mismo viaje -->
    <section class="section container doc" id="documental">
      <p class="label">Documental</p>
      <div class="doc-head">
        <h2 class="h-l" data-reveal>${esc(M.titulo)} <span class="script">${esc(M.lugar)}</span></h2>
        <p class="doc-text">${esc(M.texto)}</p>
      </div>
      <div class="doc-grid">
        <figure class="doc-video">
          <video src="${esc(M.video)}#t=6" controls playsinline preload="metadata" aria-label="${esc(M.titulo)}, tráiler documental"></video>
          <figcaption>${esc(M.ficha)}</figcaption>
        </figure>
        ${fig(tall, 'doc-tall')}
      </div>
      <div class="doc-row">${otras.map(f => fig(f, '')).join('')}</div>
    </section>`;
    })() : ''}

    ${D.chispa ? `
    <!-- 04c · FRASE: creo como quien enciende una chispa -->
    <section class="chispa container" aria-label="${esc(D.chispa.antes)} ${esc(D.chispa.script)}">
      <h2 class="h-xl" data-reveal>${esc(D.chispa.antes)} <span class="script">${esc(D.chispa.script)}</span></h2>
    </section>` : ''}

    <!-- 05 · SOBRE MÍ -->
    <section class="section container about" id="sobre-mi">
      <div class="about-grid">
        <div class="about-media mask_reveal"><img src="${esc(D.medios.sobreMi)}" alt="Ella en un viaje" loading="lazy" decoding="async"></div>
        <div class="about-copy"><h2 class="about-h">${esc(D.sobreMi.titulo)}</h2>${D.sobreMi.parrafos.map(p => `<p>${esc(p)}</p>`).join('')}</div>
      </div>
    </section>
  </main>

  <!-- 07 · CONTACTO + MIS REDES -->
  <footer class="footer" id="contacto">
    <div class="container footer-head">
      <span class="label">Contacto</span>
      <h2 class="h-l color-change">${esc(D.contacto.titulo)}</h2>
      <p class="footer-text">${esc(D.contacto.texto)}</p>
    </div>
    ${D.contacto.form ? (() => {
      const C = D.contacto.form, paquetes = D.tarifas ? D.tarifas.paquetes : [];
      return `
    <div class="container">
      <form class="cf" id="cf" novalidate>
        <h3 class="cf-title">${esc(C.titulo)}</h3>
        <label>Nombre *<input name="nombre" required autocomplete="name" placeholder="¿Cómo te llamas?"></label>
        <label>Correo electrónico *<input name="correo" type="email" required autocomplete="email" placeholder="tu@marca.com"></label>
        <label>Paquete<select name="presupuesto">${paquetes.map(p => `<option>${esc(p.nombre)}</option>`).join('')}<option>Todavía no lo sé</option></select></label>
        <label>Servicio<select name="servicio">${C.servicios.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
        <label class="cf-full">Cuéntame tu idea *<textarea name="detalles" rows="4" required placeholder="¿Qué quieres contar, para cuándo y dónde se va a ver?"></textarea></label>
        <p class="cf-error cf-full" role="alert" hidden></p>
        <div class="cf-actions cf-full">
          <button type="submit" class="cf-btn" data-via="correo">Enviar por correo →</button>
          <button type="button" class="cf-btn alt" data-via="instagram">Enviar por Instagram</button>
        </div>
        <p class="cf-note cf-full" aria-live="polite">Se abre tu correo con el mensaje listo para enviar. Si prefieres Instagram, copio el mensaje y abro mi chat: solo tienes que pegarlo.</p>
      </form>
    </div>`;
    })() : ''}
    <div class="loc-list">
      <a href="mailto:${esc(D.contacto.email)}" class="loc"><span class="h-m">${esc(D.contacto.email)}</span><span class="phone">Email <span class="circle">${mail}</span></span></a>
    </div>
    <div class="container socials-head"><span class="label">Mis redes</span></div>
    <div class="socials">${D.redes.map(r => `
      <a href="${esc(r.url)}" class="social" ${ext}>
        <span class="social-icon">${icons[r.nombre] || ''}</span>
        <span class="social-name">${esc(r.nombre)}</span>
        <span class="social-user">${esc(r.usuario)}</span>
        <span class="social-go">${arrow}</span>
      </a>`).join('')}
    </div>
    <div class="footer_brand script" aria-hidden="true">${esc(D.nombre.toLowerCase())}</div>
    <div class="footer_bottom"><span>${esc(D.footer)}</span><a href="#top" class="nav-link">${roll('Volver arriba ↑')}</a></div>
  </footer>

  <div class="viewer" id="viewer" role="dialog" aria-modal="true" aria-label="Contenido" hidden>
    <button class="viewer-close round" type="button" aria-label="Cerrar">✕</button>
    <div class="viewer-stage"></div>
    <p class="viewer-cap"></p>
  </div>`;

  /* ---------- Tarifas: pestañas ---------- */
  const tabs = [...document.querySelectorAll('.tf-tab')];
  const showTab = (i, focus) => tabs.forEach((t, k) => {
    const on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    if (on && focus) t.focus();
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => showTab(i));
    t.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
      e.preventDefault(); showTab((i + k + tabs.length) % tabs.length, true);
    });
  });

  /* ---------- Formulario de contacto: correo o Instagram, sin celular ---------- */
  const form = document.getElementById('cf');
  if (form) {
    const sel = form.elements.presupuesto, err = form.querySelector('.cf-error'), note = form.querySelector('.cf-note');
    document.querySelectorAll('.tf-btn[data-paquete]').forEach(a => a.addEventListener('click', () => { sel.selectedIndex = +a.dataset.paquete; }));
    const read = () => {
      const f = form.elements, faltan = [];
      ['nombre', 'correo', 'detalles'].forEach(n => { const ok = f[n].value.trim() && (n !== 'correo' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f[n].value.trim())); f[n].setAttribute('aria-invalid', !ok); if (!ok) faltan.push(f[n]); });
      if (faltan.length) { err.textContent = 'Falta tu nombre, un correo válido o contarme tu idea.'; err.hidden = false; faltan[0].focus(); return null; }
      err.hidden = true;
      const v = n => f[n].value.trim();
      return {
        asunto: `Quiero contar una historia contigo: ${v('presupuesto')}`,
        texto: `¡Hola, Ella! Vi tu portafolio y me gustaría que contemos una historia juntos.\n\nSoy ${v('nombre')} · ${v('correo')}\nMe interesa: ${v('presupuesto')}${v('presupuesto').startsWith(v('servicio')) ? '' : `\nServicio: ${v('servicio')}`}\n\nMi idea:\n${v('detalles')}\n\n¿Hablamos?`
      };
    };
    form.addEventListener('submit', e => {
      e.preventDefault(); const m = read(); if (!m) return;
      location.href = `mailto:${D.contacto.email}?subject=${encodeURIComponent(m.asunto)}&body=${encodeURIComponent(m.texto)}`;
    });
    form.querySelector('[data-via="instagram"]').addEventListener('click', async () => {
      const m = read(); if (!m) return;
      const win = window.open(D.contacto.form.instagram, '_blank', 'noopener');
      try { await navigator.clipboard.writeText(m.texto); note.textContent = 'Listo: copié tu mensaje. Pégalo en el chat de Instagram que se acaba de abrir.'; }
      catch (x) { note.textContent = 'Se abrió mi chat de Instagram. Copia tu mensaje y pégalo allí.'; }
      if (!win) location.href = D.contacto.form.instagram;
    });
  }
})();
