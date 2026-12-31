/* ==========================================================
   't Palletje — sitebrede JavaScript
   Overgenomen uit palletje-home-v43-logo90.html, met één
   verschil: elk onderdeel controleert eerst of het op deze
   pagina bestaat. Zo draait hetzelfde bestand op de homepage
   én op elke subpagina zonder fouten.
   ========================================================== */
(function () {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));


  /* ====== 0. VERSIESTEMPEL VOOR BEELDEN ======
     Gemeten op palletwinkel.com op 8 september 2026:
         HTML     Cache-Control: public, s-maxage=604800, max-age=0
         bestanden idem
     max-age=0 betekent dat de browser elke keer navraag doet — daar zit het
     probleem dus niet. s-maxage=604800 betekent dat de CDN van Hostinger een
     pagina zeven dagen vasthoudt. Vervang je een foto zonder de naam te
     wijzigen, dan blijft de oude daar hangen; dat is hier al twee keer gebeurd.
     Verhoog deze waarde samen met de ?v= in de HTML zodra een beeld vervangen
     wordt, dan is de URL nieuw en heeft de CDN niets om terug te geven. */
  const ASSET_V = "20261223a";
  const metStempel = src => !src || /^data:|^https?:/.test(src)
    ? src
    : src + (src.indexOf("?") === -1 ? "?v=" : "&v=") + ASSET_V;

  /* ====== 0b. WAAR DE FORMULIEREN NAARTOE GAAN ======
     Vul hier het adres van de formulierdienst in (Web3Forms, Formspree,
     Basin — om het even welke die een gewone POST met FormData aanvaardt).
     Bijvoorbeeld: "https://api.web3forms.com/submit".

     Leeg  → de formulieren blijven werken zoals nu: de velden worden omgezet
             in een e-mail die opent in het programma van de bezoeker, met de
             gele waarschuwing erbij dat bijlagen niet vanzelf meegaan.
     Ingevuld → gewone POST met FormData, bijlage inbegrepen, en daarna door
             naar /bedankt/. De gele waarschuwing verdwijnt vanzelf.

     Meer staat er niet te gebeuren: dit is de enige regel die moet wijzigen.
     Vergeet dan wel de ?v=-stempel te verhogen, anders blijft de oude versie
     van dit bestand in de cache hangen. */
  const FORM_ENDPOINT = location.hostname==='127.0.0.1' && location.search==='?proef' ? '/api/proef' : '';

  /* Sommige diensten willen een sleutel als verborgen veld. Laat leeg als
     die van u dat niet vraagt. */
  const FORM_SLEUTEL  = { naam: "access_key", waarde: "" };

  /* ====== 1. CONFIGURATOR — pas deze twee regels aan en alle knoppen kloppen ====== */
  /* Sinds 3 okt 2026 (testsite) weer de eigen configurator. Moet het tijdelijk
     terug naar de oude, vul dan "https://configurator.palletje.be/" in: de
     knoppen sturen dan de kale URL, zonder ?product= of anker. */
  const CONFIGURATOR_URL = "/configurator/";
  const PRODUCT_PARAM    = "product";   // wordt CONFIGURATOR_URL?product=pallet

  /* data-product springt meteen naar dat product; data-anker laat de bezoeker
     eerst kiezen, maar dan wel bij de juiste groep in de productkiezer.
     De oude configurator kent die twee niet, dus naar buiten gaat de kale URL. */
  const CONFIGURATOR_EXTERN = /^https?:/.test(CONFIGURATOR_URL);
  $$('a.cfg').forEach(a => {
    if (CONFIGURATOR_EXTERN) { a.href = CONFIGURATOR_URL; return; }
    const p = a.dataset.product;
    const anker = a.dataset.anker ? '#' + a.dataset.anker : '';
    a.href = (p ? `${CONFIGURATOR_URL}?${PRODUCT_PARAM}=${encodeURIComponent(p)}` : CONFIGURATOR_URL) + anker;
  });

  /* ====== 1b. woordmerk: strak of met verfresten ======
     Feedback Durieu (okt 2026): het stencilwoordmerk van de configurator, en
     "beide versies uitproberen". ?logo=verf toont de versie met verfresten,
     ?logo=strak de gewone; de keuze blijft in deze browser bewaard. */
  try {
    const q = new URLSearchParams(location.search).get('logo');
    if (q === 'verf' || q === 'strak') localStorage.setItem('logo', q);
    if (localStorage.getItem('logo') === 'verf') document.documentElement.dataset.logo = 'verf';
  } catch (e) { /* geen opslag: dan de strakke versie */ }

  /* ====== 1c. kopbalk krimpt bij het scrollen ======
     De hele kopbalk schuift mee (Durieu: "niet enkel producten en realisaties,
     ook werkwijze, over ons"). Bovenaan krijgt hij lucht; zodra de bezoeker
     scrolt, wordt hij smaller, zodat hij niet de helft van het scherm opeist.
     De hoogte zelf staat in de CSS (--kop), hier zetten we enkel de klasse. */
  {
    const html = document.documentElement;
    const meet = () => html.classList.toggle('kop-klein', window.scrollY > 24);
    window.addEventListener('scroll', meet, { passive: true });
    meet();
  }

  /* De menubalk klapt in tot een burgermenu onder deze breedte. Zelfde waarde
     als in site.css (blok "Kopbalk, okt 2026"). */
  const BREED = window.matchMedia('(min-width: 1241px)');

  /* ====== 2. mobiel menu ====== */
  const burger = $('#burger'), menu = $('#menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    $$('a', menu).forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ====== 3. dropdown — werkt met muis, toetsenbord en op mobiel ====== */
  const ddBtn = $('#ddBtn'), ddMenu = $('#ddMenu');
  if (ddBtn && ddMenu) {
    const closeDd = () => { ddMenu.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false'); };
    ddBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = ddMenu.classList.toggle('open');
      ddBtn.setAttribute('aria-expanded', open);
    });
    ddBtn.parentElement.addEventListener('mouseenter', () => { if (BREED.matches) { ddMenu.classList.add('open'); ddBtn.setAttribute('aria-expanded', 'true'); } });
    ddBtn.parentElement.addEventListener('mouseleave', () => { if (BREED.matches) closeDd(); });
    document.addEventListener('click', closeDd);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDd(); });
  }

  /* ====== 4. dialogen — vervallen ==============================================
     De productmodals uit het ontwerp zijn echte pagina's geworden, dus er staan
     nergens nog [data-dialog]- of [data-close]-knoppen in de HTML. Het enige
     dialoogvenster dat overblijft is het fotoalbum (#lightbox); dat opent en
     sluit zichzelf in blok 6. Een algemene dialooglus hier hing daar enkel een
     tweede, identieke achtergrondsluiter bovenop.
     ========================================================================== */

  /* ====== 4b. een link naar een FAQ-antwoord opent dat antwoord ====== */
  function openFaq() {
    let el = null;
    try { el = location.hash ? document.querySelector(location.hash) : null; } catch (e) { return; }
    if (el && el.tagName === 'DETAILS') { el.open = true; el.scrollIntoView({ block: 'center' }); }
  }
  $$('a[href^="#"]').forEach(a => {
    let doel = null;
    try { doel = document.querySelector(a.getAttribute('href') || '#geen'); } catch (e) { return; }
    if (doel && doel.tagName === 'DETAILS') a.addEventListener('click', () => { doel.open = true; });
  });
  window.addEventListener('hashchange', openFaq);
  openFaq();

  /* ====== 4c. zoekfunctie ======================================================
     De index bestaat uit twee delen:
     1. wat op deze pagina staat (kaarten, diensten, stappen, vragen) — zo blijft
        hij kloppen wanneer je teksten aanpast;
     2. een vaste lijst van alle pagina's, zodat je vanaf elke pagina de hele
        site doorzoekt. Nieuwe pagina toegevoegd? Zet ze in PAGINAS hieronder.
     ========================================================================== */
  const PAGINAS = [
    { soort: 'Pagina',  titel: 'Home', tekst: "Startpagina van 't Palletje: pallets, kisten, glasbokken, opzetranden en houten transportoplossingen op maat.", url: '/' },
    { soort: 'Product', titel: 'Pallets op maat', tekst: 'Blokpallet of balkpallet, elke afmeting en elke belasting. Voor intern transport, verzending en herhaalbare logistiek.', url: '/producten/pallet-op-maat/' },
    { soort: 'Product', titel: 'Kisten en kratten', tekst: 'Open of gesloten houten verpakking, afgestemd op product en toepassing. Stapelbaar, nestbaar, met deksel of scharnieren.', url: '/producten/kisten-en-kratten/' },
    { soort: 'Product', titel: 'Exportkisten', tekst: 'Houten exportkisten met ISPM-15-markering onder onze eigen registratie, voor zendingen buiten de Europese Unie.', url: '/producten/exportkisten/' },
    { soort: 'Product', titel: 'Glasbokken', tekst: 'Voor glas dat niet mag breken, verschuiven of beschadigen. Van standaard bokken tot multiplex bakjes op klanttekening.', url: '/producten/glasbokken/' },
    { soort: 'Product', titel: 'Palletranden en opzetranden', tekst: 'Standaard en op maat gemaakte randen om palletlading te verhogen, af te schermen en stapelbaar te maken.', url: '/producten/opzetranden/' },
    { soort: 'Product', titel: 'Hout en plaatmateriaal op maat', tekst: 'Planken en plaatmateriaal op maat gezaagd, in grote en kleine oplagen. Ook als vloer- of wandpaneel.', url: '/producten/hout-en-plaatmateriaal/' },
    { soort: 'Product', titel: 'Houten constructies op maat', tekst: 'Skids, transportwiegen, machineverpakking, verdeelbakjes en inlays voor kwetsbare onderdelen.', url: '/producten/houten-constructies-op-maat/' },
    { soort: 'Pagina',  titel: 'Alle producten', tekst: 'Overzicht van alles wat wij maken: pallets, kisten, kratten, exportkisten, glasbokken, opzetranden, platen en constructies.', url: '/producten/' },
    { soort: 'Pagina',  titel: 'Configurator', tekst: 'Stel zelf uw pallet, kist, krat, houten vloer of wand samen. Met 3D-weergave en een bestand voor de zagerij.', url: CONFIGURATOR_URL },
    { soort: 'Pagina',  titel: 'Werkwijze', tekst: 'Van vraag naar veilige oplossing: u bezorgt de info, wij bezorgen een voorstel, produceren en leveren.', url: '/werkwijze/' },
    { soort: 'Pagina',  titel: 'Realisaties', tekst: 'Bewijs uit de praktijk. Glasbakjes voor restauratieglas, exportkisten, skids en maatwerkconstructies.', url: '/realisaties/' },
    { soort: 'Pagina',  titel: 'Duurzaamheid', tekst: 'Wat er van een maand produceren aan restafval overblijft, waar het hout vandaan komt, en waarom maatwerk minder materiaal gebruikt dan een te grote standaardmaat.', url: '/duurzaamheid/' },
    { soort: 'Pagina',  titel: 'Over ons', tekst: 'Houten transportoplossingen op maat uit Wingene. Technisch genoeg om mee te denken, praktisch genoeg om vooruit te gaan.', url: '/over-ons/' },
    { soort: 'Pagina',  titel: 'Veelgestelde vragen', tekst: 'Prijs en offerte, kiezen en afmetingen, bestellen, levering, laden en lossen, verpakken, export en hergebruik.', url: '/faq/' },
    { soort: 'Pagina',  titel: 'Contact', tekst: 'Morellestraat 1, 8750 Wingene. Bel +32 499 19 68 02 of mail info@palletje.be.', url: '/contact/' },
    { soort: 'Pagina',  titel: 'Offerte aanvragen', tekst: 'Stuur uw project door met maten, gewicht, aantal en bestemming. Een foto of tekening erbij versnelt alles.', url: '/offerte/' },
    { soort: 'Onderwerp', titel: 'ISPM-15 en export', tekst: 'Exportkisten met onze eigen ISPM-15-markering. Wij kopen behandeld hout aan, produceren zelf en merken onder onze eigen registratie.', url: '/#ispm15' },
    { soort: 'Onderwerp', titel: 'PPWR-beslisroute', tekst: 'Welke PPWR-route past bij uw onderneming? Loop de vragen door en zie welke beslissingen u moet nemen en welke documentatie wij kunnen aanleveren.', url: '/ppwr/' },
    { soort: 'Onderwerp', titel: 'Diensten', tekst: 'Verpakkingsontwikkeling, prototyping, kleine testseries, R en D, verpakken in ons atelier, op locatie of inclusief levering.', url: '/diensten/' },
    { soort: 'Pagina',  titel: 'Privacyverklaring', tekst: 'Hoe wij met uw gegevens omgaan.', url: '/privacy/' },
    { soort: 'Pagina',  titel: 'Cookiebeleid', tekst: 'Welke cookies deze site gebruikt.', url: '/cookies/' },
    { soort: 'Pagina',  titel: 'Algemene voorwaarden', tekst: 'De voorwaarden bij onze offertes en leveringen.', url: '/voorwaarden/' }
  ];

  const zoekknop = $('#zoekknop'), zoekbalk = $('#zoekbalk'),
        zoekveld = $('#zoekveld'), zoeklijst = $('#zoekresultaten');

  if (zoekknop && zoekbalk && zoekveld && zoeklijst) {
    const index = [];
    const kort = t => t.replace(/\s+/g, ' ').trim();

    /* --- wat op deze pagina staat --- */
    $$('#producten .card').forEach(c => index.push({
      soort: 'Product', titel: kort(c.querySelector('h3').textContent),
      tekst: kort(c.querySelector('p').textContent), doel: '#producten'
    }));
    $$('.service').forEach(s => index.push({
      soort: 'Dienst', titel: kort(s.querySelector('h3').textContent),
      tekst: kort(s.querySelector('p').textContent), doel: '#diensten'
    }));
    $$('#duurzaamheid .path, #werkwijze .step').forEach(s => index.push({
      soort: s.closest('#werkwijze') ? 'Werkwijze' : 'Regelgeving',
      titel: kort(s.querySelector('h3').textContent),
      tekst: kort(s.textContent).slice(0, 160),
      doel: s.closest('#werkwijze') ? '#werkwijze' : '#' + (s.id || 'duurzaamheid')
    }));
    $$('.faq details').forEach(dt => index.push({
      soort: 'Vraag', titel: kort(dt.querySelector('summary').textContent),
      tekst: kort((dt.querySelector('.faq-copy') || dt.querySelector('p') || dt).textContent),
      doel: '#faq', details: dt
    }));
    [['#ispm15', 'Export', 'Exportkisten met onze eigen ISPM-15-markering'],
     ['#realisaties', 'Realisatie', 'Precisie voor restauratieglas'],
     ['#contact', 'Contact', 'Liever meteen iemand spreken?']].forEach(([doel, soort, titel]) => {
      const el = $(doel); if (!el) return;
      index.push({ soort, titel, tekst: kort(el.textContent).slice(0, 160), doel });
    });
    $$('.sector-list li').forEach(li => index.push({
      soort: 'Sector', titel: kort(li.textContent), tekst: 'Wij werken voor deze sector.', doel: '#producten'
    }));

    /* --- en de rest van de site --- */
    const alHier = new Set(index.map(i => i.titel.toLowerCase()));
    PAGINAS.forEach(p => { if (!alHier.has(p.titel.toLowerCase())) index.push(p); });

    const accentloos = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const veilig = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    function markeer(tekst, term) {
      const i = accentloos(tekst).indexOf(term);
      if (i < 0) return veilig(tekst.slice(0, 90)) + (tekst.length > 90 ? '…' : '');
      const start = Math.max(0, i - 30);
      return (start ? '…' : '') + veilig(tekst.slice(start, i)) +
        '<mark>' + veilig(tekst.slice(i, i + term.length)) + '</mark>' +
        veilig(tekst.slice(i + term.length, i + term.length + 60)) + '…';
    }

    function zoek() {
      const term = accentloos(zoekveld.value.trim());
      zoeklijst.innerHTML = '';
      if (term.length < 2) return;
      const treffers = index.map(it => {
        const t = accentloos(it.titel), x = accentloos(it.tekst);
        let score = 0;
        if (t.startsWith(term)) score = 3; else if (t.includes(term)) score = 2; else if (x.includes(term)) score = 1;
        return { it, score };
      }).filter(r => r.score).sort((a, b) => b.score - a.score).slice(0, 7);

      if (!treffers.length) {
        const leeg = document.createElement('li');
        leeg.className = 'zoekleeg';
        leeg.textContent = 'Niets gevonden. Probeer bijvoorbeeld kist, ISPM, glas of levertermijn.';
        zoeklijst.append(leeg);
        return;
      }
      treffers.forEach(({ it }) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = `<span class="soort">${veilig(it.soort)}</span><span class="titel">${veilig(it.titel)}</span>` +
                      `<span class="fragment">${markeer(it.tekst, term)}</span>`;
        b.addEventListener('click', () => {
          sluitZoek();
          if (it.url) { location.href = it.url; return; }
          if (it.details) { it.details.hidden = false; it.details.open = true; }
          const doel = $(it.doel);
          if (doel) doel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (it.details) setTimeout(() => it.details.scrollIntoView({ behavior: 'smooth', block: 'center' }), 350);
        });
        li.append(b); zoeklijst.append(li);
      });
    }
    function openZoek() {
      zoekbalk.classList.add('open');
      zoekknop.setAttribute('aria-expanded', 'true');
      zoekveld.focus();
    }
    function sluitZoek() {
      zoekbalk.classList.remove('open');
      zoekknop.setAttribute('aria-expanded', 'false');
      zoekveld.value = ''; zoeklijst.innerHTML = '';
    }
    let hoverMoment = 0;
    zoekknop.addEventListener('mouseenter', () => {
      if (window.innerWidth > 820 && !zoekbalk.classList.contains('open')) { hoverMoment = Date.now(); openZoek(); }
    });
    zoekknop.addEventListener('click', e => {
      e.stopPropagation();
      // net door de muisbeweging geopend? dan niet meteen weer sluiten
      if (Date.now() - hoverMoment < 600) { zoekveld.focus(); return; }
      zoekbalk.classList.contains('open') ? sluitZoek() : openZoek();
    });
    const zoeksluit = $('#zoeksluit');
    if (zoeksluit) zoeksluit.addEventListener('click', sluitZoek);
    zoekveld.addEventListener('input', zoek);
    zoekbalk.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', () => { if (zoekbalk.classList.contains('open')) sluitZoek(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && zoekbalk.classList.contains('open')) sluitZoek(); });
  }

  /* ====== 4d. Vraagbaak: themas, zoeken en vaste antwoordlinks ====== */
  (function () {
    const root = $('#faq');
    if (!root) return;
    const items = $$('details', root);
    const query = $('#faq-query', root), clear = $('#faq-clear', root);
    const buttons = $$('[data-topic-button]', root), heading = $('#faq-heading', root),
          status = $('#faq-status', root), reset = $('#faq-reset', root);
    const controls = $('.faq-controls', root), leeg = $('#faq-empty', root);
    if (!items.length || !query || !buttons.length || !heading || !status) return;

    let selected = null;
    const normalize = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const synonyms = { bache: 'zijkant', schuifzeil: 'zijkant', meubelbak: 'gesloten vrachtwagen', camionette: 'bestelwagen', kabinet: 'bestelwagen', remorque: 'aanhangwagen', laadkai: 'laadkade', laadkaai: 'laadkade', palletwagen: 'transpallet', leveringstermijn: 'levertijd', levertermijn: 'levertijd', kostprijs: 'prijs' };
    const searchable = new Map(items.map(d => {
      const knop = buttons[Number(d.dataset.topic)];
      const kop = d.querySelector('summary'), body = d.querySelector('.faq-copy');
      return [d, normalize((kop ? kop.textContent : '') + ' ' + (body ? body.textContent : '') + ' ' + (knop ? knop.textContent : ''))];
    }));

    function render() {
      const raw = normalize(query.value.trim());
      const terms = raw.split(/\s+/).filter(Boolean).flatMap(t => (synonyms[t] || t).split(' '));
      let count = 0;
      items.forEach(d => {
        const show = raw ? terms.every(t => searchable.get(d).includes(t))
                         : (selected === null ? d.dataset.popular === 'true' : d.dataset.topic === selected);
        d.hidden = !show; if (!show) d.open = false; if (show) count++;
      });
      buttons.forEach(b => b.setAttribute('aria-pressed', String(!raw && b.dataset.topicButton === selected)));
      const gekozen = buttons.find(b => b.dataset.topicButton === selected);
      heading.textContent = raw ? 'Zoekresultaten' : selected === null ? 'Vaak gevraagd' : gekozen.querySelector('strong').textContent;
      status.textContent = raw ? count + ' ' + (count === 1 ? 'antwoord gevonden' : 'antwoorden gevonden')
                               : selected === null ? 'Drie veelgestelde vragen om mee te starten.' : count + ' vragen over dit thema.';
      if (clear) clear.hidden = !query.value;
      if (reset) reset.hidden = !raw && selected === null;
      if (leeg) leeg.hidden = count !== 0;
    }
    function setHash(hash) { try { history.replaceState(null, '', location.pathname + location.search + hash); } catch (e) { /* preview mag history blokkeren */ } }
    buttons.forEach(b => b.addEventListener('click', () => { selected = b.dataset.topicButton; query.value = ''; items.forEach(d => d.open = false); setHash('#faq'); render(); }));
    query.addEventListener('input', () => { setHash('#faq'); render(); });
    if (clear) clear.addEventListener('click', () => { query.value = ''; render(); query.focus(); });
    if (reset) reset.addEventListener('click', () => { selected = null; query.value = ''; items.forEach(d => d.open = false); setHash('#faq'); render(); });

    function openTarget(scroll = true) {
      let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
      const d = document.getElementById(id);
      if (!d || !items.includes(d)) return;
      query.value = ''; selected = d.dataset.topic; render();
      items.forEach(other => other.open = other === d);
      if (scroll) requestAnimationFrame(() => d.scrollIntoView({ block: 'center', behavior: 'auto' }));
    }
    items.forEach(d => d.addEventListener('toggle', () => {
      if (d.open && !d.hidden) { items.forEach(other => { if (other !== d) other.open = false; }); setHash('#' + d.id); }
    }));
    /* De antwoorden verwijzen naar elkaar met /faq/#faq-… en niet met #faq-…,
       want dezelfde tekst staat ook in de uittreksels op de productpagina's;
       daar bestaat het doel niet en moet de link naar de FAQ springen. Zijn we
       al op /faq/, dan handelen we hem hier af in plaats van te navigeren. */
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href*="#faq-"]'); if (!a) return;
      const href = a.getAttribute('href');
      const pad = href.slice(0, href.indexOf('#'));
      if (pad && pad !== location.pathname) return;   // wijst echt naar een andere pagina
      const id = href.slice(href.indexOf('#') + 1);
      if (!items.some(d => d.id === id)) return;
      e.preventDefault(); setHash('#' + id); openTarget();
    });
    window.addEventListener('hashchange', () => openTarget());
    $$('[data-copy]', root).forEach(b => b.addEventListener('click', async () => {
      const url = new URL(location.href); url.hash = b.dataset.copy;
      const msg = $('#faq-copy-status', root);
      try {
        if (!navigator.clipboard) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(url.href);
        if (msg) msg.textContent = 'Link gekopieerd.';
        b.textContent = 'Gekopieerd'; setTimeout(() => b.textContent = 'Kopieer link', 2000);
      } catch (e) {
        setHash('#' + b.dataset.copy);
        if (msg) msg.textContent = 'Kopieer de link uit de adresbalk of via Link naar dit antwoord.';
        b.textContent = 'Kopieer via adresbalk';
      }
    }));
    if (controls) controls.hidden = false;
    render(); openTarget();
  })();

  /* ====== 5. actief menu-item tijdens scrollen (alleen op de homepage) ====== */
  if (document.body.dataset.pagina === 'home' && 'IntersectionObserver' in window) {
    const secties = ['producten', 'diensten', 'werkwijze', 'faq', 'contact'];
    const waarnemer = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        $$('.links > a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-75px 0px -70% 0px' });
    secties.forEach(id => { const el = document.getElementById(id); if (el) waarnemer.observe(el); });
  }

  /* ====== 6. FOTOS ============================================================
     Hier zet je de foto's per product. Leg de bestanden in /assets/img/.
     Bestaat een bestand nog niet, dan toont de site automatisch een blauw vlak
     (CSS .slide.mist) — de site blijft dus werken terwijl je foto's verzamelt.
     Op de productkaarten staat het bijschrift niet, maar het blauwe vlak valt op
     tussen de lichte banners. De renders (render: true) staan op <naam>-podium.jpg:
     zie README, "Productrenders".
     ========================================================================== */
  const ALBUMS = {
    pallets: { titel: 'Pallets op maat', pagina: '/producten/pallet-op-maat/', fotos: [
      { src: '/assets/img/pallet-op-maat-blokpallet-1800x800-podium.jpg', bijschrift: 'Pallet op maat — 1800 × 800 mm', render: true },
      { src: '/assets/img/pallet-op-maat-blokuitvoering.webp', bijschrift: 'Blokuitvoering, langs vier zijden onderrijdbaar' },
      { src: '/assets/img/pallet-op-maat-1000x1000-met-onderlat.webp', bijschrift: 'Pallet 1000 × 1000 mm met onderlatten' },
      { src: '/assets/img/pallet-op-maat-brede-planken.webp', bijschrift: 'Brede vloerplanken voor puntlast' },
      { src: '/assets/img/pallet-op-maat-gesloten-dek.webp', bijschrift: 'Gesloten dek, voor kleine of losse onderdelen' },
      { src: '/assets/img/pallet-op-maat-onderbouw.webp', bijschrift: 'De onderbouw bepaalt van welke kant de vorken erin kunnen' },
      { src: '/assets/img/pallet-op-maat-open-kader.webp', bijschrift: 'Open kader, licht in gewicht' },
      { src: '/assets/img/pallet-op-maat-bovenaanzicht.webp', bijschrift: 'Bovenaanzicht: de latverdeling volgt de last' },
      { src: '/assets/img/pallet-op-maat-plaatdek-buiten.webp', bijschrift: 'Plaatdek, klaar om geladen te worden' },
      { src: '/assets/img/pallet-onderdelen-latten.webp', bijschrift: 'Latten op maat, klaar om te monteren' },
      { src: '/assets/img/pallets-productie-stapels.webp', bijschrift: 'Productie in serie' },
      { src: '/assets/img/pallets-gestapeld-zijaanzicht.webp', bijschrift: 'Gestapeld voor transport' },
      { src: '/assets/img/pallets-stapelen-met-heftruck.webp', bijschrift: 'Stapelen met de heftruck' },
      { src: '/assets/img/pallets-geladen-op-oplegger.webp', bijschrift: 'Volle oplegger, klaar voor vertrek' },
      { src: '/assets/img/pallets-geladen-bestelwagen-aanhangwagen.webp', bijschrift: 'Kleinere levering met bestelwagen en aanhangwagen' }
    ]},
    kisten: { titel: 'Kisten & kratten', pagina: '/producten/kisten-en-kratten/', fotos: [
      { src: '/assets/img/houten-exportkist-gesloten-machinebouw-podium.jpg', bijschrift: 'Gesloten exportkist, blokken onderaan', render: true },
      { src: '/assets/img/houten-exportkist-gesloten-4weg-podium.jpg', bijschrift: 'Gesloten kist met langs vier zijden onderrijdbare onderbouw', render: true },
      { src: '/assets/img/houten-krat-open-intern-transport-podium.jpg', bijschrift: 'Open krat voor intern transport', render: true },
      { src: '/assets/img/houten-exportkist-gesloten-magazijn.webp', bijschrift: 'Kist op palletbodem, klaar in het magazijn' },
      { src: '/assets/img/houten-exportkist-plaatmateriaal.webp', bijschrift: 'Kist in plaatmateriaal met verticale latten' },
      { src: '/assets/img/houten-kist-hoog-plaatmateriaal.webp', bijschrift: 'Hoge kist, panelen op een houten frame' },
      { src: '/assets/img/houten-kisten-twee-stuks-atelier.webp', bijschrift: 'Twee kisten naast elkaar in het atelier' },
      { src: '/assets/img/houten-kist-groot-plaatdeksel.webp', bijschrift: 'Grote kist met vlak plaatdeksel' },
      { src: '/assets/img/houten-kist-laag-gesloten.webp', bijschrift: 'Lage gesloten kist' },
      { src: '/assets/img/houten-kist-lang-smal.webp', bijschrift: 'Lange smalle kist voor langwerpige onderdelen' },
      { src: '/assets/img/houten-krat-lang-open-bovenzijde.webp', bijschrift: 'Lang krat, open aan de bovenzijde' },
      { src: '/assets/img/houten-kist-in-opbouw-spanbanden.webp', bijschrift: 'Kist in opbouw, lading vastgezet met spanbanden' },
      { src: '/assets/img/houten-kisten-serieproductie.webp', bijschrift: 'Reeks identieke kisten, klaar voor verzending' },
      { src: '/assets/img/houten-kist-transportklaar-buiten.webp', bijschrift: 'Kist transportklaar buiten' },
      { src: '/assets/img/houten-exportkist-op-aanhangwagen.webp', bijschrift: 'Kist geladen op een aanhangwagen' }
    ]},
    glas: { titel: 'Glasbokken', pagina: '/producten/glasbokken/', fotos: [
      { src: '/assets/img/glasbok-op-maat-glastransport-podium.jpg', bijschrift: 'Glasbok op maat', render: true },
      { src: '/assets/img/glasbok-a-frame-vlakglas.webp', bijschrift: 'Dubbelzijdige A-bok voor grote glasplaten' },
      { src: '/assets/img/glasbok-a-frame-transportklaar.webp', bijschrift: 'Enkelzijdige bok met volledig beplankte voet' },
      { src: '/assets/img/glasbok-a-frame-dubbelzijdig.webp', bijschrift: 'A-bok met schuine steunen, smalle voetafdruk' },
      { src: '/assets/img/glasbok-a-frame-detail.webp', bijschrift: 'Bok met rubberen aanslagblokken tegen beschadiging' },
      { src: '/assets/img/glasbok-a-frame-beladen.webp', bijschrift: 'Meerlaagse bok voor plaatmateriaal' },
      { src: '/assets/img/glasbok-a-frame-werkplaats.webp', bijschrift: 'Lage transportbok, vooraanzicht' },
      { src: '/assets/img/glasbok-liggend-glastransport.webp', bijschrift: 'Reeks bokken, klaar voor levering' },
      { src: '/assets/img/glasbakjes-multiplex-restauratieglas.webp', bijschrift: 'Multiplex glasbakjes voor restauratieglas' }
    ]},
    randen: { titel: 'Palletranden / opzetranden', pagina: '/producten/opzetranden/', fotos: [
      { src: '/assets/img/opzetrand-europallet-stapelen-podium.jpg', bijschrift: 'Opzetrand op europallet', render: true },
      { src: '/assets/img/opzetrand-2.jpg', bijschrift: 'Gestapelde randen', nogTeLeveren: true }
    ]},
    platen: { titel: 'Hout en platen op maat', pagina: '/producten/hout-en-plaatmateriaal/', fotos: [
      { src: '/assets/img/houten-vloerpaneel-pallethout-werfvloer-podium.jpg', bijschrift: 'Op maat gezaagde panelen', render: true },
      { src: '/assets/img/platen-2.jpg', bijschrift: 'Zaagwerk in serie', nogTeLeveren: true },
      { src: '/assets/img/platen-3.jpg', bijschrift: 'Wandpanelen', nogTeLeveren: true }
    ]},
    constructies: { titel: 'Constructies op maat', pagina: '/producten/houten-constructies-op-maat/', fotos: [
      { src: '/assets/img/houten-skid-zware-machine-transport-podium.jpg', bijschrift: 'Skid voor een zware machine', render: true },
      { src: '/assets/img/houten-kader-op-maat.webp', bijschrift: 'Houten kader op maat' },
      { src: '/assets/img/houten-kist-ronde-lading-vastgezet.webp', bijschrift: 'Ronde lading vastgezet in een open kist' },
      { src: '/assets/img/houten-stellingen-op-maat.webp', bijschrift: 'Stellingen op maat, in serie' },
      { src: '/assets/img/houten-stelling-detail.webp', bijschrift: 'Detail van de opbouw' },
      { src: '/assets/img/houten-kaders-gebundeld.webp', bijschrift: 'Kaders gebundeld voor verzending' },
      { src: '/assets/img/houten-kaders-gestapeld.webp', bijschrift: 'Gestapeld nemen ze weinig plaats in' },
      { src: '/assets/img/houten-kaders-op-maat-stapel.webp', bijschrift: 'Kaders op maat, klaar in het atelier' },
      { src: '/assets/img/houten-kaders-stapel-buiten.webp', bijschrift: 'Klaar om opgehaald te worden' },
      { src: '/assets/img/houten-constructies-klaar-voor-vertrek.webp', bijschrift: 'Constructies klaar voor vertrek' },
      { src: '/assets/img/houten-constructies-buiten-opgesteld.webp', bijschrift: 'Opgesteld op de werf' }
    ]},
    verpakken: { titel: 'Verpakken, in het atelier en op locatie', pagina: '/diensten/', fotos: [
      { src: '/assets/img/verpakken-atelier-machine-in-kist.webp', bijschrift: 'Machine ingepakt en vastgezet in ons atelier' },
      { src: '/assets/img/verpakken-op-locatie-kist-gevuld.webp', bijschrift: 'Op locatie: de kist wordt rond de lading gebouwd' },
      { src: '/assets/img/verpakken-op-locatie-product-ingepakt.webp', bijschrift: 'Product ingepakt en klaar om te sluiten' },
      { src: '/assets/img/verpakken-lading-vastgezet-in-kist.webp', bijschrift: 'Lading vastgezet zodat ze niet kan schuiven' },
      { src: '/assets/img/verpakken-schuimblokken-fixatie.webp', bijschrift: 'Fixatie met schuimblokken op maat' },
      { src: '/assets/img/verpakken-op-locatie-lange-kist.webp', bijschrift: 'Lange kist, ter plaatse gevuld' }
    ]},
    /* Voor het ISPM-blok op de homepage. Begint met het merkteken zelf en toont
       daarna de kisten die wij bouwen. De renders uit het kistenalbum staan er
       bewust niet in: hier hoort te zien wat er echt buitengaat. */
    export: { titel: 'Exportkisten', pagina: '/producten/exportkisten/', fotos: [
      { src: '/assets/img/houten-exportkist-ispm15-merkteken.jpg', bijschrift: 'Onze eigen ISPM-15-markering, hier aangebracht' },
      { src: '/assets/img/houten-kisten-serieproductie.webp', bijschrift: 'Reeks identieke kisten, klaar voor verzending' },
      { src: '/assets/img/houten-exportkist-gesloten-magazijn.webp', bijschrift: 'Kist op palletbodem, klaar in het magazijn' },
      { src: '/assets/img/houten-exportkist-plaatmateriaal.webp', bijschrift: 'Kist in plaatmateriaal met verticale latten' },
      { src: '/assets/img/houten-kist-hoog-plaatmateriaal.webp', bijschrift: 'Hoge kist, panelen op een houten frame' },
      { src: '/assets/img/houten-kisten-twee-stuks-atelier.webp', bijschrift: 'Twee kisten naast elkaar in het atelier' },
      { src: '/assets/img/houten-kist-groot-plaatdeksel.webp', bijschrift: 'Grote kist met vlak plaatdeksel' },
      { src: '/assets/img/houten-kist-laag-gesloten.webp', bijschrift: 'Lage gesloten kist' },
      { src: '/assets/img/houten-kist-lang-smal.webp', bijschrift: 'Lange smalle kist voor langwerpige onderdelen' },
      { src: '/assets/img/houten-kist-in-opbouw-spanbanden.webp', bijschrift: 'Kist in opbouw, lading vastgezet met spanbanden' },
      { src: '/assets/img/houten-kist-transportklaar-buiten.webp', bijschrift: 'Kist transportklaar buiten' },
      { src: '/assets/img/houten-exportkist-op-aanhangwagen.webp', bijschrift: 'Kist geladen op een aanhangwagen' }
    ]},
    transport: { titel: 'Levering en transport', pagina: '/werkwijze/', fotos: [
      { src: '/assets/img/levering-heftruck-laden.webp', bijschrift: 'Volle lading nieuwe pallets, klaar om te vertrekken' },
      { src: '/assets/img/levering-heftruck-pallets-oplegger.webp', bijschrift: 'Laden met de heftruck op de oplegger' },
      { src: '/assets/img/levering-zware-kist-heftruck.webp', bijschrift: 'Vastgesjorde stapels pallets op de oplegger' },
      { src: '/assets/img/levering-kisten-op-oplegger.webp', bijschrift: 'Beladen zeiloplegger met verpakte goederen' },
      { src: '/assets/img/levering-vrachtwagen-laadklep.webp', bijschrift: 'Twee kisten vastgesjord op de aanhanger' },
      { src: '/assets/img/levering-oplegger-vertrek.webp', bijschrift: 'Bestelwagen met aanhanger voor grote kisten' },
      { src: '/assets/img/levering-laadkade-lossen.webp', bijschrift: 'Zwaar hout en balken op de laadvloer' },
      { src: '/assets/img/levering-oplegger-beladen.webp', bijschrift: 'Levering tot in Parijs' }
    ]}
  };

  /* Foto's met nogTeLeveren staan hier al met hun bijschrift, zodat duidelijk is
     welk beeld er nog moet komen. Tot dan slaan we ze over: anders toont de
     lightbox een gebroken beeld en klopt de teller "2 / 3" niet. */
  Object.values(ALBUMS).forEach(a => { a.fotos = a.fotos.filter(f => !f.nogTeLeveren); });

  /* De Exportkisten-kaart op /producten/: begint met een render op de
     podiumkleur, net als de andere kaarten, en toont daarna de exportfoto's.
     Het album "export" zelf blijft zoals het is (het ISPM-blok op de homepage). */
  if (ALBUMS.export) ALBUMS.exportkaart = { titel: 'Exportkisten', pagina: '/producten/exportkisten/', fotos: [
    { src: '/assets/img/houten-exportkist-gesloten-4weg-podium.jpg', bijschrift: 'Gesloten exportkist met langs vier zijden onderrijdbare onderbouw', render: true },
    ...ALBUMS.export.fotos
  ]};

  /* Eén album met alles erin, voor de knop "Bekijk realisaties" bovenaan de
     homepage. Om beurten een foto uit elke familie, zodat de bezoeker niet
     eerst vijftien kisten voorbij moet voor hij een pallet ziet.
     De pictogrammen blijven eruit — dit gaat over werk dat geleverd is — en het
     exportalbum ook, want dat is een selectie uit de kisten en zou de foto's
     dubbel tonen. Nieuwe foto's in een familie komen hier vanzelf in mee. */
  ALBUMS.alles = { titel: 'Realisaties', pagina: '/realisaties/', fotos: (() => {
    const families = ['pallets', 'kisten', 'glas', 'constructies', 'verpakken', 'transport', 'randen', 'platen']
      .map(k => (ALBUMS[k] ? ALBUMS[k].fotos.filter(f => !f.render) : []));
    const uit = [], langste = Math.max(0, ...families.map(f => f.length));
    for (let i = 0; i < langste; i++) families.forEach(f => { if (f[i]) uit.push(f[i]); });
    return uit;
  })() };

  const pijl = r => `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${r < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;

  /* --- carrousel op elk vak met data-album ---
     Werkt op de productkaarten (.photo) én op een uitgelicht beeld
     (.feature-visual): zet data-album="transport" op het vak en het krijgt
     dezelfde pijltjes en teller. Stond er al een vaste <img> of <span> in de
     HTML, dan gaan die eruit — de carrousel vult het vak zelf. */
  $$('[data-album]').forEach(vak => {
    const album = ALBUMS[vak.dataset.album];
    if (!album || !album.fotos.length) { vak.classList.add('mist'); return; }   // tikfout of leeg album: blauw vlak
    let i = 0;

    vak.querySelectorAll(':scope > img, :scope > span').forEach(el => el.remove());

    album.fotos.forEach((f, n) => {
      const s = document.createElement('div');
      s.className = 'slide' + (n === 0 ? ' on' : '') + (f.render ? ' render' : '');
      const img = new Image();
      if(n===0) img.src=metStempel(f.src); else img.dataset.src=metStempel(f.src); img.alt = f.bijschrift; img.loading = 'lazy'; img.decoding = 'async';
      img.onerror = () => { s.classList.add('mist'); img.remove(); };   // geen bestand? dan een blauw vlak
      /* Op een productkaart (.photo, verhouding 1,35) vult een foto (geen render)
         met bijna dezelfde verhouding het vak helemaal, als banner: bij 1,30-1,40
         valt er hooguit 3,7 % af (bij de gewone 4:3-foto's 1,2 %). Andere foto's
         blijven volledig zichtbaar op de podiumkleur, zodat een staande bok of
         kist niet doormidden gaat. */
      if (!f.render && vak.classList.contains('photo')) img.addEventListener('load', () => {
        const r = img.naturalWidth / img.naturalHeight;
        if (r >= 1.30 && r <= 1.40) s.classList.add('vult');
      });
      s.append(img);
      const bs = document.createElement('span');
      bs.className = 'bijschrift'; bs.textContent = f.bijschrift;
      s.append(bs);
      vak.append(s);
    });

    /* Bolletjes zijn 28 px breed. Bij een album van 23 foto's wordt die rij
       688 px, terwijl de kaart er 379 is — de rij liep dan dwars door het
       bijschrift en zag eruit als strepen door de tekst. Vanaf zeven foto's
       tonen we daarom een teller in plaats van bolletjes: die blijft even
       breed, hoeveel foto's er ook bij komen. */
    const VEEL = 7;
    const metTeller = album.fotos.length >= VEEL;

    function toon(n) {
      const s = vak.querySelectorAll('.slide'), d = vak.querySelectorAll('.dots button');
      i = (n + s.length) % s.length;
      const nextPhoto=s[i].querySelector('img[data-src]'); if(nextPhoto){nextPhoto.src=nextPhoto.dataset.src; delete nextPhoto.dataset.src;}
      s.forEach((el, k) => el.classList.toggle('on', k === i));
      d.forEach((el, k) => el.classList.toggle('on', k === i));
      const t = $('.foto-teller', vak);
      if (t) t.textContent = (i + 1) + ' / ' + s.length;
    }

    if (album.fotos.length > 1) {
      ['prev', 'next'].forEach((r, n) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'photo-nav ' + r;
        b.setAttribute('aria-label', r === 'prev' ? 'Vorige foto' : 'Volgende foto');
        b.innerHTML = pijl(n === 0 ? -1 : 1);
        b.onclick = e => { e.stopPropagation(); toon(i + (n === 0 ? -1 : 1)); };
        vak.append(b);
      });

      if (metTeller) {
        const t = document.createElement('span');
        t.className = 'foto-teller';
        t.setAttribute('aria-hidden', 'true');   // de knoppen dragen al een label
        t.textContent = '1 / ' + album.fotos.length;
        vak.classList.add('met-teller');
        vak.append(t);
      } else {
        const dots = document.createElement('div'); dots.className = 'dots';
        album.fotos.forEach((_, n) => {
          const d = document.createElement('button');
          d.type = 'button'; d.setAttribute('aria-label', `Foto ${n + 1}`);
          if (n === 0) d.classList.add('on');
          d.onclick = e => { e.stopPropagation(); toon(n); };
          dots.append(d);
        });
        vak.append(dots);
      }
    }
  });

  /* --- productkaarten: eerst een icoon, dan de foto ---
     Feedback Durieu (okt 2026): de kaarten openen rustig met een icoon. Om de
     vijf seconden wordt één willekeurige kaart een foto, tot ze allemaal een
     foto tonen. Het aftellen begint pas als de kaarten in beeld komen; anders
     is alles al voorbij voor de bezoeker zo ver gescrold is. Wie een kaart
     aanwijst of er met het toetsenbord op komt, krijgt die foto meteen. Vraagt
     het systeem om minder beweging, dan staan de foto's er meteen.
     Werkt op elk .photo-vak met data-icoon; het icoon is
     /assets/img/iconen/<data-icoon>.svg. */
  const ICOON_TEMPO = 5000;
  const iconVakken = $$('.photo[data-icoon]').filter(v => v.querySelector('.slide'));
  if (iconVakken.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    iconVakken.forEach(vak => {
      const ic = document.createElement('div');
      ic.className = 'foto-icoon';
      ic.setAttribute('aria-hidden', 'true');
      ic.style.setProperty('--icoon', `url("/assets/img/iconen/${vak.dataset.icoon}.svg?v=${ASSET_V}")`);
      ic.append(document.createElement('span'));
      vak.append(ic);
      vak.classList.add('met-icoon');
    });

    let wachtrij = iconVakken.slice(), klok = null;
    const onthul = vak => {
      if (!vak.classList.contains('met-icoon')) return;
      vak.classList.remove('met-icoon');
      wachtrij = wachtrij.filter(v => v !== vak);
      if (!wachtrij.length && klok) clearInterval(klok);
    };
    iconVakken.forEach(vak => {
      const kaart = vak.closest('.card') || vak;
      kaart.addEventListener('pointerenter', () => onthul(vak));
      kaart.addEventListener('focusin', () => onthul(vak));
    });
    const tik = () => { if (wachtrij.length) onthul(wachtrij[Math.floor(Math.random() * wachtrij.length)]); };
    const start = () => { if (!klok) klok = setInterval(tik, ICOON_TEMPO); };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(en => {
        if (en.some(e => e.isIntersecting)) { start(); io.disconnect(); }
      }, { rootMargin: '0px 0px -30% 0px' });
      io.observe(iconVakken[0].closest('.grid') || iconVakken[0]);
    } else start();
  }

  /* --- het fotoalbum (lightbox) ---
     De markup stond met de hand in drie pagina's, terwijl er op vier pagina's
     een albumknop staat. Op /diensten/ deed die knop dus niets. In plaats van
     dezelfde twaalf regels een vierde keer te kopiëren, bouwt het script het
     venster nu zelf zodra er een knop op de pagina staat. Staat #lightbox al in
     de HTML, dan blijft die gewoon gebruikt worden. */
  if (!$('#lightbox') && $('[data-album-open]')) {
    const pijltje = r => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${r < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
    const d = document.createElement('dialog');
    d.id = 'lightbox';
    d.setAttribute('aria-label', 'Fotoalbum');
    d.innerHTML =
      '<button class="lb-sluit" data-lb-sluit aria-label="Sluiten">&times;</button>' +
      '<div class="lb-stage" id="lbStage"></div>' +
      '<button class="lb-nav prev" data-lb="-1" aria-label="Vorige foto">' + pijltje(-1) + '</button>' +
      '<button class="lb-nav next" data-lb="1" aria-label="Volgende foto">' + pijltje(1) + '</button>' +
      '<div class="lb-bar"><div><strong id="lbTitel"></strong><span id="lbBijschrift"></span></div>' +
      '<a class="lb-teller" id="lbMeer" href="/producten/" hidden>Naar de productpagina</a>' +
      '<span class="lb-teller" id="lbTeller"></span></div>';
    document.body.appendChild(d);
  }

  const lb = $('#lightbox');
  if (lb) {
    let lbFotos = [], lbI = 0, lbTitelTekst = '';

    function lbToon(n) {
      if (!lbFotos.length) return;
      lbI = (n + lbFotos.length) % lbFotos.length;
      const f = lbFotos[lbI];
      const stage = $('#lbStage', lb);
      stage.innerHTML = '';
      const img = new Image();
      if(n===0) img.src=metStempel(f.src); else img.dataset.src=metStempel(f.src); img.alt = f.bijschrift;
      img.onerror = () => {
        img.remove();
        const leegvak = document.createElement('div');
        leegvak.className = 'lb-leeg';
        leegvak.innerHTML = 'Hier komt de foto<br><small></small>';
        leegvak.querySelector('small').textContent = f.src;
        stage.append(leegvak);
      };
      stage.append(img);
      $('#lbTitel', lb).textContent = lbTitelTekst;
      $('#lbBijschrift', lb).textContent = f.bijschrift;
      $('#lbTeller', lb).textContent = `${lbI + 1} / ${lbFotos.length}`;
      $$('.lb-nav', lb).forEach(b => b.hidden = lbFotos.length < 2);
    }
    function lbStart(fotos, titel, pagina, begin) {
      if (!fotos.length) return;
      lbFotos = fotos; lbTitelTekst = titel || '';
      const meer = $('#lbMeer', lb);
      if (meer) { meer.hidden = !pagina; if (pagina) meer.href = pagina; }
      lbToon(begin || 0); lb.showModal();
    }
    function lbOpen(slug, begin) {
      const a = ALBUMS[slug]; if (!a) return;
      lbStart(a.fotos, a.titel, a.pagina || '/producten/', begin);
    }
    $$('[data-album-open]').forEach(b => b.addEventListener('click', () => lbOpen(b.dataset.albumOpen)));

    /* ---- klik op een foto en ze springt groot op het scherm ----
       Tot nu toe kon dat alleen via de knop "Bekijk realisaties". Een bezoeker
       klikt echter op het beeld zelf. Een carrousel opent op de foto die op dat
       moment zichtbaar is, niet op de eerste — anders verlies je waar je was.
       De pijltjes en de bolletjes staan hun klik niet af (stopPropagation), dus
       die blijven gewoon bladeren. */
    function vergrootbaar(el, openen, label) {
      el.classList.add('vergrootbaar');
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
      el.setAttribute('aria-label', label);
      el.addEventListener('click', e => { if (e.target.closest('button, a')) return; openen(); });
      el.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault(); openen();
      });
    }

    $$('[data-album]').forEach(vak => {
      const a = ALBUMS[vak.dataset.album];
      if (!a || !a.fotos.length) return;
      vergrootbaar(vak, () => {
        const slides = Array.from(vak.querySelectorAll('.slide'));
        const n = slides.findIndex(s => s.classList.contains('on'));
        lbOpen(vak.dataset.album, n < 0 ? 0 : n);
      }, 'Bekijk ' + a.titel + ' in het groot');
    });

    /* Losse foto's buiten een album — het ISPM-beeld, een realisatiebeeld, een
       uitgelicht beeld zonder carrousel. Die openen als album van één. */
    $$('.case-visual:not([data-album]), .export-beeld:not([data-album]), .feature-visual:not([data-album])').forEach(vak => {
      const img = $('img', vak);
      if (!img) return;
      const bijschrift = ($('span', vak) || {}).textContent || img.alt || '';
      vergrootbaar(vak, () => lbStart(
        [{ src: img.getAttribute('src').split('?')[0], bijschrift }], bijschrift, null, 0
      ), 'Bekijk deze foto in het groot');
    });
    $$('[data-lb]', lb).forEach(b => b.addEventListener('click', () => lbToon(lbI + Number(b.dataset.lb))));
    const sluit = $('[data-lb-sluit]', lb);
    if (sluit) sluit.addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    document.addEventListener('keydown', e => {
      if (!lb.open) return;
      if (e.key === 'ArrowLeft') lbToon(lbI - 1);
      if (e.key === 'ArrowRight') lbToon(lbI + 1);
    });
  }

  /* ====== 7. jaartal in de voettekst ====== */
  $$('[data-year], [data-jaar]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ====== 8. de formulieren ====================================================
     Twee formulieren gedragen zich hetzelfde: het projectformulier op /offerte/
     en het contactformulier op /contact/. Beide dragen data-formulier met een
     onderwerp erin.

     Werkt met FORM_ENDPOINT bovenaan dit bestand:
       leeg     → mailto, zoals vandaag, met de gele waarschuwing erbij
       ingevuld → POST met FormData (bijlage gaat mee) en door naar /bedankt/

     Zonder deze afhandeling levert de knop niets op: de hosting stuurt een POST
     gewoon dezelfde pagina terug met status 200, en de bezoeker denkt dat zijn
     aanvraag verstuurd is terwijl er niets gebeurd is.
     ========================================================================== */
  const ONTVANGER = 'info@palletje.be';

  function velden(formulier) {
    const regels = [];
    $$('input, select, textarea', formulier).forEach(veld => {
      if (!veld.name || veld.type === 'file') return;
      if ((veld.type === 'checkbox' || veld.type === 'radio') && !veld.checked) return;
      const label = formulier.querySelector('label[for="' + veld.id + '"]');
      const naam = label ? label.textContent.replace('*', '').trim() : veld.name;
      const waarde = (veld.value || '').trim();
      if (waarde) regels.push(naam + ': ' + waarde);
    });
    return regels;
  }

  $$('form[data-formulier]').forEach(formulier => {
    const onderwerp = formulier.dataset.formulier || 'Aanvraag via de website';
    const bestand = $('input[type=file]', formulier);

    /* De waarschuwing over bijlagen geldt alleen zolang er geen endpoint is.
       Staat die er wel, dan gaat de bijlage gewoon mee en is de tekst onjuist. */
    if (FORM_ENDPOINT) $$('[data-mailto-waarschuwing]', formulier).forEach(el => el.remove());

    if(FORM_ENDPOINT){
      formulier.querySelector('[type=submit]').textContent='Test met fictieve gegevens';
      const note=document.createElement('p'); note.textContent='Lokale test. Alleen fictieve gegevens. Geen verzending naar het bedrijf.'; formulier.prepend(note);
      if(bestand) bestand.nextElementSibling.textContent='Maximaal twee bestanden, PDF, JPEG of PNG, samen maximaal 5 MB.';
    }
    const melding = document.createElement('p');
    melding.className = 'hint';
    melding.setAttribute('role', 'status');
    melding.setAttribute('aria-live', 'polite');
    formulier.append(melding);

    formulier.addEventListener('submit', ev => {
      ev.preventDefault();
      if (!formulier.reportValidity()) return;

      if (!FORM_ENDPOINT) {
        const regels = velden(formulier);
        if (bestand && bestand.files && bestand.files.length) {
          regels.push('', 'Bijlagen (voeg ze toe in uw e-mail): ' +
            Array.from(bestand.files).map(f => f.name).join(', '));
        }
        location.href = 'mailto:' + ONTVANGER +
          '?subject=' + encodeURIComponent(onderwerp) +
          '&body=' + encodeURIComponent(regels.join('\n') + '\n\n— verstuurd via palletje.be');

        melding.textContent = 'Uw aanvraag staat klaar in uw e-mailprogramma. ' +
          (bestand && bestand.files && bestand.files.length
            ? 'Voeg daar uw bestand nog toe en verstuur de mail. '
            : 'Verstuur de mail om ze bij ons te krijgen. ') +
          'Gaat er niets open? Mail dan rechtstreeks naar ' + ONTVANGER + ' of bel +32 499 19 68 02.';
        return;
      }

      const knop = $('button[type=submit]', formulier);
      if (knop) { knop.disabled = true; knop.dataset.tekst = knop.textContent; knop.textContent = 'Bezig met versturen…'; }
      melding.textContent = '';

      const data = new FormData(formulier);
      data.append('_onderwerp', onderwerp);
      if (FORM_SLEUTEL.waarde) data.append(FORM_SLEUTEL.naam, FORM_SLEUTEL.waarde);

      fetch(FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(r => { if (r.status!==201 || !r.headers.get('content-type')?.includes('application/json')) throw new Error('Geen ontvangst'); return r.json(); })
        .then(data => { if(!data.ontvangen)throw new Error('Geen ontvangst'); melding.textContent='Testdossier ontvangen met '+data.aantal+' bijlage(n).'; formulier.reset(); })
        .catch(() => {
          if (knop) { knop.disabled = false; knop.textContent = knop.dataset.tekst; }
          melding.textContent = 'Het versturen is niet gelukt. Probeer het opnieuw, ' +
            'of mail rechtstreeks naar ' + ONTVANGER + ' of bel +32 499 19 68 02.';
        });
    });
  });

  /* ====== 8b. afdrukknop op een juridisch document ======
     Staat op /voorwaarden/. Los van site.js zou hier een inline onclick moeten
     staan; dit houdt de HTML schoon en werkt op elke pagina met [data-print]. */
  $$('[data-print]').forEach(k => k.addEventListener('click', () => window.print()));

  /* ====== 9. FAQ-uittreksel op een productpagina ===============================
     <div class="faq faq-uittreksel" data-faq="id,id,id"></div> wordt hier
     gevuld uit assets/js/faq-data.js — hetzelfde uitklapcomponent als op /faq/,
     maar zonder de tekst een tweede keer in de HTML te zetten. Staat het
     databestand er niet, dan blijft het blok gewoon leeg.
     ========================================================================== */
  $$('[data-faq]').forEach(vak => {
    const data = window.FAQ_DATA;
    if (!data) return;
    const gevraagd = vak.dataset.faq.split(',').map(s => s.trim()).filter(Boolean);
    const stukken = gevraagd.map(id => data.vragen.find(v => v.id === id)).filter(Boolean);

    const ontbreekt = gevraagd.filter(id => !data.vragen.some(v => v.id === id));
    if (ontbreekt.length) console.warn('FAQ-uittreksel: onbekende id(s)', ontbreekt);

    vak.innerHTML = stukken.map(v =>
      '<details id="' + v.id + '" data-topic="' + v.topic + '">' +
        '<summary>' + v.vraag + '</summary>' +
        '<div class="faq-answer"><div class="faq-copy">' + v.antwoord + '</div>' +
        '<div class="faq-share"><a href="/faq/#' + v.id + '" class="faq-permalink">Lees dit antwoord op de FAQ</a></div>' +
      '</div></details>').join('');
  });
})();
