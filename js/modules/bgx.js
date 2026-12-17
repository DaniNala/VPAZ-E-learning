/* Begrippenlijst: links de groepen per les, rechts alle begrippen van die groep met uitleg.
   Bron: scripts/bgx.js (VPAZ). */
(function(){
var LES = [
  ['Hypoxie', ['De cel', 'Vocht en druk', 'De long en de gaswisseling', 'Bloed en hemoglobine', 'Vormen van hypoxie']],
  ['Circulatie', ['Hart en vaten', 'Shock', 'Bloedstolling']],
  ['Zenuwstelsel', ['Het zenuwstelsel']]
];
var ICO = {'De cel':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  'Vocht en druk':'<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/>',
  'De long en de gaswisseling':'<path d="M12 3v8M12 11c-2 0-4-1-5 2-1 3-1 7 1 7s4-2 4-5M12 11c2 0 4-1 5 2 1 3 1 7-1 7s-4-2-4-5"/>',
  'Bloed en hemoglobine':'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',
  'Vormen van hypoxie':'<path d="M12 4v16M4 12h16"/>',
  'Hart en vaten':'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  'Shock':'<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l4-5"/>',
  'Bloedstolling':'<path d="M4 7h16M4 17h16"/><ellipse cx="12" cy="12" rx="4" ry="3"/>',
  'Het zenuwstelsel':'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a3 3 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
  'Overig':'<circle cx="12" cy="12" r="8"/><path d="M12 8v5M12 16v.5"/>',
  'ster':'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'};
function ic(n, s){ return '<svg viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICO[n] || ICO['Overig']) + '</svg>'; }
var GROEP = '', ZOEK = '', OPEN = {};

function alle(){ return begrippenLijst(); }
function groepVan(k){ return BEGRIP_GROEP[k] || 'Overig'; }
function geleerd(k){ var c = S.kaart && S.kaart[k]; return !!(c && c.n > 0); }
function bewaard(k){ if(k.indexOf('afk-') === 0) return !!(window.VPAZ_AFK && VPAZ_AFK.is(k.slice(4))); return !!(S.bewaardBegrip && S.bewaardBegrip[k]); }
/* Bewaarde afkortingen uit de leesstof horen ook bij Mijn begrippen. */
function afkItems(){
  if(!window.VPAZ_AFK) return [];
  return VPAZ_AFK.bewaard().map(function(a){ var u = VPAZ_AFK.uitleg(a) || [a, '']; return {k:'afk-' + a, t:a + ' (' + u[0] + ')', d:u[1]}; })
    .sort(function(x, y){ return plat(x.t) < plat(y.t) ? -1 : 1; });
}
function mijn(lijst){ return lijst.filter(function(b){ return bewaard(b.k); }).concat(afkItems()).sort(function(x, y){ return plat(x.t) < plat(y.t) ? -1 : 1; }); }
function indeling(lijst){
  /* welke groepen er echt zijn, per les; wat nergens past komt onder Overig */
  var tel = {}, i, uit = [], gezien = {};
  for(i=0;i<lijst.length;i++){ var g = groepVan(lijst[i].k); tel[g] = (tel[g] || 0) + 1; }
  for(i=0;i<LES.length;i++){
    var gs = LES[i][1].filter(function(g){ return tel[g]; });
    gs.forEach(function(g){ gezien[g] = 1; });
    if(gs.length) uit.push([LES[i][0], gs]);
  }
  var rest = Object.keys(tel).filter(function(g){ return !gezien[g]; });
  if(rest.length) uit.push(['Overig', rest]);
  return {lessen:uit, tel:tel};
}

function menuHTML(ind, lijst){
  var h = '';
  for(var i=0;i<ind.lessen.length;i++){
    h += '<span class="bgx-sh">' + ind.lessen[i][0] + '</span>';
    ind.lessen[i][1].forEach(function(g){
      var n = ind.tel[g], af = lijst.filter(function(b){ return groepVan(b.k) === g && geleerd(b.k); }).length;
      h += '<button class="bgx-it' + (!ZOEK && GROEP === g ? ' aan' : '') + '" data-bgx="groep" data-g="' + ontsnap(g) + '">'
        + '<span class="bgx-ii">' + ic(g) + '</span><span class="bgx-in">' + ontsnap(g)
        + (af ? '<i class="bgx-mini"><b style="width:' + Math.round(af / n * 100) + '%"></b></i>' : '') + '</span><em>' + (af ? af + '/' : '') + n + '</em></button>';
    });
  }
  var nb = mijn(lijst).length;
  h += '<span class="bgx-sh">Jouw lijst</span><button class="bgx-it' + (!ZOEK && GROEP === '*' ? ' aan' : '') + '" data-bgx="groep" data-g="*">'
    + '<span class="bgx-ii">' + ic('ster') + '</span><span class="bgx-in">Mijn begrippen</span><em>' + nb + '</em></button>';
  return h;
}
function rijHTML(b){
  var bw = bewaard(b.k), lang = b.d.length > 150, open = !!OPEN[b.k];
  var lb = open && typeof leesstofBij === 'function' ? leesstofBij(b.t) : null;
  return '<div class="bgx-r' + (geleerd(b.k) ? ' af' : '') + '" id="bgx-' + b.k + '" data-letter="' + (b.t.charAt(0) || '').toUpperCase() + '">'
    + '<div class="bgx-rk"><b>' + (ZOEK ? licht(b.t, ZOEK) : ontsnap(b.t)) + '</b>'
    + (geleerd(b.k) ? '<span class="bgx-ok" title="Geleerd met flashcards">&#10003;</span>' : '')
    + '<button class="bgx-bw' + (bw ? ' aan' : '') + '" data-bgx="bw" data-k="' + b.k + '" title="' + (bw ? 'Bewaard' : 'Bewaar dit begrip') + '" aria-pressed="' + bw + '">'
    + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6.5 3.5H17.5V20.5L12 15.8 6.5 20.5Z" fill="' + (bw ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button></div>'
    + '<p class="' + (lang && !open ? 'kort' : '') + '">' + (ZOEK ? licht(b.d, ZOEK) : ontsnap(b.d)) + '</p>'
    + ((lang || lb) ? '<div class="bgx-onder">' + (lang ? '<button class="bgx-meer" data-bgx="open" data-k="' + b.k + '">' + (open ? 'Minder' : 'Lees meer') + '</button>' : '')
      + (lb ? '<button class="zoekspring" data-zoekga="' + lb.id + '" data-zoekstap="' + lb.stap + '">Lees erover bij ' + ontsnap(lb.bij) + svgIcoon('pijl', 12) + '</button>' : '') + '</div>' : '')
    + '</div>';
}
function hoofdHTML(lijst, ind){
  var items, titel, sub;
  if(ZOEK){
    var f = plat(ZOEK).trim();
    items = lijst.filter(function(b){ return plat(b.t + ' ' + b.d).indexOf(f) >= 0; });
    titel = 'Zoeken: ' + ontsnap(ZOEK); sub = items.length + (items.length === 1 ? ' begrip' : ' begrippen');
  } else if(GROEP === '*'){
    items = mijn(lijst);
    titel = 'Mijn begrippen'; sub = items.length + (items.length === 1 ? ' bewaard begrip' : ' bewaarde begrippen');
  } else {
    items = lijst.filter(function(b){ return groepVan(b.k) === GROEP; });
    var af = items.filter(function(b){ return geleerd(b.k); }).length;
    titel = ontsnap(GROEP); sub = items.length + ' begrippen &middot; ' + af + ' geleerd';
  }
  var letters = [], h = '';
  items.forEach(function(b){ var l = (b.t.charAt(0) || '').toUpperCase(); if(letters.indexOf(l) < 0) letters.push(l); });
  var fk = (!ZOEK && items.length) ? '<button class="bgx-fk" data-bgx="flash" data-g="' + ontsnap(GROEP) + '">' + svgIcoon('kaarten', 15) + ' Flashcards</button>' : '';
  h += '<div class="bgx-mh"><div class="bgx-mt"><h2>' + titel + '</h2><span>' + sub + '</span></div>' + fk + '</div>';
  if(letters.length > 1) h += '<div class="bgx-az">' + letters.map(function(l){ return '<button data-bgx="letter" data-l="' + ontsnap(l) + '">' + ontsnap(l) + '</button>'; }).join('') + '</div>';
  if(!items.length){
    h += '<p class="bgx-leeg">' + (GROEP === '*' && !ZOEK ? 'Je hebt nog geen begrippen bewaard. Klik op het bladwijzertje bij een begrip, of bewaar een afkorting in de leesstof, om hem hier te zetten.' : 'Geen begrippen gevonden.') + '</p>';
  } else {
    /* twee kolommen die elk hun eigen hoogte houden */
    /* een echt raster: links de eerste helft, rechts de tweede, en elke rij even hoog */
    var half = Math.ceil(items.length / 2), r = '';
    for(var i=0;i<items.length;i++) r += rijHTML(items[i]);
    h += '<div class="bgx-bg" style="grid-template-rows:repeat(' + half + ',auto)">' + r + '</div>';
  }
  return h;
}
function paginaHTML(){
  var lijst = alle(), ind = indeling(lijst);
  if(S.begrip && GLOS[S.begrip]){ GROEP = groepVan(S.begrip); ZOEK = ''; var spring = S.begrip; S.begrip = null;
    OPEN[spring] = true;
    setTimeout(function(){ var el = document.getElementById('bgx-' + spring); if(el){ el.scrollIntoView({block:'center'}); el.classList.add('flits'); } }, 60); }
  if(S.bgxMijn){ S.bgxMijn = false; GROEP = '*'; ZOEK = ''; }
  if(!GROEP || (GROEP !== '*' && !ind.tel[GROEP])) GROEP = ind.lessen.length ? ind.lessen[0][1][0] : '*';
  var due = typeof kaartenTeHerhalen === 'function' ? kaartenTeHerhalen().length : 0, nw = typeof kaartenNieuw === 'function' ? kaartenNieuw().length : 0;
  var ftekst = due ? due + (due === 1 ? ' kaart te herhalen' : ' kaarten te herhalen') : nw ? nw + ' nieuwe kaarten' : 'alles bij';
  return '<div class="ov inst bgx">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<div class="paginakop"><h1>Begrippenlijst</h1>' + (typeof pinKnop === 'function' ? pinKnop('pagina', 'begrippen') : '') + '</div>'
    + '<p class="ziekte-kort">De begrippen uit de leesstof, per les. Kies links een groep; rechts staat de uitleg.</p>'
    + '<div class="bgx-balk"><div class="bgx-zoekvak">' + svgIcoon('loep', 15) + '<input class="bgx-zoek" type="search" placeholder="Zoek in alle ' + lijst.length + ' begrippen" value="' + ontsnap(ZOEK) + '" autocomplete="off" spellcheck="false"></div>'
    + '<button class="btn' + (due ? '' : ' sec') + ' klein" data-flash="start"' + ((due || nw) ? '' : ' disabled') + '>' + svgIcoon('kaarten', 15) + ' Flashcards <span class="tel">' + ftekst + '</span></button></div>'
    + '<div class="bgx-w"><nav class="bgx-side">' + menuHTML(ind, lijst) + '</nav><section class="bgx-main">' + hoofdHTML(lijst, ind) + '</section></div>'
    + '</div>';
}
function herteken(){
  var m = document.querySelector('.bgx-main'), s = document.querySelector('.bgx-side');
  if(!m){ try{ render(); }catch(e){} return; }
  var lijst = alle(), ind = indeling(lijst);
  m.innerHTML = hoofdHTML(lijst, ind); s.innerHTML = menuHTML(ind, lijst);
}

/* Flashcards per groep: FG is de groep waaruit de kaarten komen (null = alle begrippen). */
var FG = null;
function groepLijst(g){
  return g === '*' ? mijn(alle()) : alle().filter(function(b){ return groepVan(b.k) === g; });
}
function installeer(){
  if(typeof vBegrippenPagina !== 'function' || typeof begrippenLijst !== 'function' || typeof BEGRIP_GROEP === 'undefined' || typeof vFlash !== 'function') return false;
  vBegrippenPagina = paginaHTML;
  var oudFlash = vFlash;
  vFlash = function(){
    var h = oudFlash();
    if(!FG || !S.flash) return h;
    var naam = FG === '*' ? 'Mijn Begrippen' : ontsnap(FG), F = S.flash;
    var lab = '<p class="bgx-fg">' + svgIcoon('kaarten', 14) + ' ' + naam + (F.pos < F.lijst.length ? ' <span>kaart ' + (F.pos + 1) + ' van ' + F.lijst.length + '</span>' : '') + '</p>';
    if(F.pos < F.lijst.length) h = h.replace('<div class="ov flash">', '<div class="ov flash">' + lab);
    else {
      h = h.replace('<span class="kr-rest">klaar</span>', '<span class="kr-rest">' + naam + ' klaar</span>');
      var n = groepLijst(FG).length;
      h = h.replace(/<p class="onderkop">[\s\S]*?<\/p>/, '<p class="onderkop">'
        + (F.opnieuw ? F.opnieuw + ' keer op Opnieuw gedrukt; die kaarten komen bij de volgende ronde als eerste terug. ' : 'Niets gemist. ')
        + 'Je hebt alle ' + n + ' begrippen van ' + naam + ' gehad.</p>');
      h = h.replace(/<button[^>]*data-nav="overzicht"[^>]*>[^<]*<\/button>/, '');
    }
    if(F.pos >= F.lijst.length){
      h = h.replace(/<button class="btn" data-flash="start">[^<]*<\/button>/, '');
      h = h.replace('<div class="btnrow">', '<div class="btnrow"><button class="btn" data-bgx="flash" data-g="' + ontsnap(FG) + '">' + naam + ' nog een keer</button><button class="btn sec" data-bgx="fterug">Terug naar de begrippen</button>');
    }
    return h;
  };
  /* Flashcards van buiten de begrippenlijst (rail, header) zijn weer alle begrippen. */
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-flash="start"]') : null;
    if(b) FG = null;
  }, true);
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-bgx]') : null;
    if(!b) return;
    e.preventDefault(); e.stopPropagation();
    var w = b.getAttribute('data-bgx');
    if(w === 'groep'){
      GROEP = b.getAttribute('data-g'); ZOEK = ''; var z = document.querySelector('.bgx-zoek'); if(z) z.value = '';
      herteken();
      var m = document.querySelector('.bgx-w'); if(m && m.getBoundingClientRect().top < 0) m.scrollIntoView({behavior:'smooth'});
      return;
    }
    if(w === 'bw'){
      var k = b.getAttribute('data-k');
      if(k.indexOf('afk-') === 0){ if(window.VPAZ_AFK) VPAZ_AFK.wissel(k.slice(4)); herteken(); return; }
      if(!S.bewaardBegrip) S.bewaardBegrip = {};
      if(S.bewaardBegrip[k]) delete S.bewaardBegrip[k]; else S.bewaardBegrip[k] = true;
      try{ bewaar(); }catch(e2){}
      herteken(); return;
    }
    if(w === 'flash'){
      FG = b.getAttribute('data-g'); var fl = groepLijst(FG);
      if(!fl.length){ FG = null; return; }
      startFlash(fl); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
    }
    if(w === 'fterug'){ GROEP = FG || GROEP; ZOEK = ''; FG = null; S.scherm = 'begrippen'; render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
    if(w === 'open'){ var k2 = b.getAttribute('data-k'); OPEN[k2] = !OPEN[k2]; herteken(); return; }
    if(w === 'letter'){
      var l = b.getAttribute('data-l'), el = document.querySelector('.bgx-r[data-letter="' + l + '"]');
      if(el){ el.scrollIntoView({behavior:'smooth', block:'center'}); el.classList.remove('flits'); void el.offsetWidth; el.classList.add('flits'); }
      return;
    }
  }, true);
  document.addEventListener('input', function(e){
    if(!e.target.classList || !e.target.classList.contains('bgx-zoek')) return;
    ZOEK = e.target.value;
    var lijst = alle(), ind = indeling(lijst), m = document.querySelector('.bgx-main'), s = document.querySelector('.bgx-side');
    if(m) m.innerHTML = hoofdHTML(lijst, ind);
    if(s) s.innerHTML = menuHTML(ind, lijst);
  }, true);
  var css = document.createElement('style');
  css.textContent = ''
    + '.bgx-balk{display:flex;gap:12px;align-items:stretch;margin:4px 0 18px}.bgx-balk .btn{height:auto;padding-left:16px;padding-right:16px}.bgx-zoekvak{flex:0 1 440px}.bgx-zoekvak{display:flex;align-items:center;gap:8px;padding:10px 14px;border:1px solid var(--line-2);border-radius:12px;background:var(--surface)}.bgx-zoekvak input{flex:1;min-width:0;border:0;outline:none;background:none;font:inherit;font-size:15px;color:var(--ink)}.bgx-zoekvak:focus-within{border-color:#4C2E52;box-shadow:0 0 0 3px var(--accent-soft)}'
    + '.bgx-w{display:grid;grid-template-columns:290px minmax(0,1fr);gap:16px;align-items:stretch}'
    + '.bgx-side{align-self:start;position:sticky;top:16px;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:8px 10px 10px;max-height:calc(100vh - 32px);overflow-y:auto}'
    + '.bgx-sh{display:block;font-size:11px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--muted);margin:12px 10px 4px}'
    + '.bgx-it{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border:0;border-radius:11px;background:none;font:inherit;font-size:14px;color:var(--ink);text-align:left;cursor:pointer}'
    + '.bgx-it:hover{background:var(--accent-soft)}.bgx-it.aan{background:#4C2E52;color:#fff}'
    + '.bgx-ii{display:grid;place-items:center;color:#4C2E52;flex:none}.bgx-it.aan .bgx-ii{color:#fff}'
    + '.bgx-in{flex:1;display:flex;flex-direction:column;gap:5px;line-height:1.25}.bgx-it em{font-style:normal;font-size:12.5px;color:var(--muted)}.bgx-it.aan em{color:rgba(255,255,255,.8)}'
    + '.bgx-mini{display:block;height:3px;border-radius:9px;background:var(--line);overflow:hidden}.bgx-mini b{display:block;height:100%;background:#2F7D52}.bgx-it.aan .bgx-mini{background:rgba(255,255,255,.25)}.bgx-it.aan .bgx-mini b{background:#fff}'
    + '.bgx-main{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:20px 24px 14px;min-height:100%}'
    + '.bgx-mh{display:flex;justify-content:space-between;align-items:center;gap:12px}.bgx-mt{display:flex;align-items:baseline;gap:12px;min-width:0}.bgx-mh h2{margin:0;font-size:24px}.bgx-mh span{color:var(--muted);font-size:13.5px;white-space:nowrap}'
    + '.bgx-fk{display:inline-flex;align-items:center;gap:7px;flex:none;padding:8px 14px;border-radius:999px;border:1px solid #4C2E52;background:#4C2E52;color:#fff;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;white-space:nowrap}.bgx-fk:hover{filter:brightness(1.15)}'
    + '.bgx-fg{display:flex;align-items:center;gap:8px;justify-content:center;margin:0 0 14px;font-weight:600;color:#4C2E52;font-size:14px}.bgx-fg span{color:var(--muted);font-weight:500}'
    + '.bgx-az{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}.bgx-az button{min-width:28px;height:28px;padding:0 6px;border:0;border-radius:8px;background:var(--accent-soft);color:#4C2E52;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.bgx-az button:hover{background:#4C2E52;color:#fff}'
    + '.bgx-bg{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;gap:0 24px;align-items:stretch;margin-top:6px}'
    + '.bgx-r{display:flex;flex-direction:column;padding:12px 0;border-bottom:1px solid var(--line);scroll-margin:90px;border-radius:6px;transition:background .4s}.bgx-r.flits{animation:bgxflits 1.6s ease}'
    + '@keyframes bgxflits{0%,40%{background:var(--accent-soft)}100%{background:transparent}}'
    + '.bgx-rk{display:flex;align-items:center;gap:8px}.bgx-rk b{font-size:15px;flex:1}'
    + '.bgx-ok{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#E4F2E9;color:#2F7D52;font-size:11px;font-weight:700}'
    + '.bgx-bw{display:grid;place-items:center;width:26px;height:26px;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer}.bgx-bw:hover,.bgx-bw.aan{color:#4C2E52;background:var(--accent-soft)}'
    + '.bgx-r p{margin:4px 0 0;font-size:13.5px;line-height:1.5;color:var(--ink-2)}.bgx-r p.kort{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.bgx-onder{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:auto;padding-top:6px}.bgx-meer{border:0;background:none;padding:0;font:inherit;font-size:13px;font-weight:600;color:#4C2E52;cursor:pointer}'
    + '.bgx-onder .zoekspring{display:inline-flex;align-items:center;gap:6px;margin:0;padding:4px 10px;border:0;border-radius:999px;background:var(--accent-soft);color:#4C2E52;font:inherit;font-size:13px;font-weight:600;line-height:1.4;cursor:pointer}'
    + '.bgx-onder .zoekspring:hover{background:#4C2E52;color:#fff}.bgx-meer{line-height:1.4;padding:4px 0}'
        + '.bgx-leeg{color:var(--muted);margin:18px 0}'
    + '@media(max-width:760px){.bgx-w{grid-template-columns:1fr}.bgx-side{position:static;max-height:none}.bgx-bg{grid-template-columns:1fr;grid-auto-flow:row;grid-template-rows:none!important}.bgx-balk{flex-wrap:wrap}}';
  document.head.appendChild(css);
  return true;
}
function probeer(n){ if(!installeer() && n < 40) setTimeout(function(){ probeer(n + 1); }, 100); }
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ probeer(0); });
else probeer(0);
})();
