/* Oefentoetsen: vragen uit de leerstof (tussenvragen en opdrachtvragen) als toets.
   Je krijgt pas na het inleveren te zien wat goed en fout was. Bron: scripts/toets.js (VPAZ). */
(function(){
var OPSLAG = 'vpaz-toets';
var T = null; /* de lopende toets */

function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function schud(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function lees(){ try{ return JSON.parse(localStorage.getItem(OPSLAG) || '{}') || {}; }catch(e){ return {}; } }
function bewaar(id, goed, n){
  var d = lees(), oud = d[id] || {};
  var pct = n ? Math.round(goed / n * 100) : 0;
  d[id] = {laatst:pct, best:Math.max(oud.best || 0, pct), keer:(oud.keer || 0) + 1};
  try{ localStorage.setItem(OPSLAG, JSON.stringify(d)); }catch(e){}
}

/* ---------- vragen verzamelen ---------- */
var _cache = {};
/* Vragen die bij een casus horen missen buiten de casus hun informatie: die gaan niet in een toets. */
var CASUSKOP = /casus|meneer|mevrouw/i;
var CASUSVRAAG = /\b(meneer|mevrouw|deze patiënt|de patiënt|bij hem|bij haar|zijn|haar|hij|zij)\b|\bhet verlaagde\b|\bde verhoogde\b|\bdeze (waarden|uitslag|uitslagen|klachten|casus)\b/i;
function losseVraag(tekst){ return !CASUSVRAAG.test(String(tekst || '').replace(/<[^>]+>/g, ' ')); }
function vragenVan(c){
  if(_cache[c.id]) return _cache[c.id];
  var uit = [], i, j;
  if(/casus/i.test(c.id + ' ' + (c.naam || ''))){ _cache[c.id] = uit; return uit; }
  /* Opdrachtvragen (meerkeuze, zonder plaatje of sleepdeel) */
  for(i=0;i<(c.vragen || []).length;i++){
    var q = c.vragen[i];
    if(!q || !q.o || q.sleep || q.plaat || q.o.length < 2) continue;
    var goed = 0; for(j=0;j<q.o.length;j++) if(q.o[j].goed) goed++;
    if(goed !== 1) continue;
    if(!losseVraag(q.v) || CASUSKOP.test(q.thema || '')) continue;
    uit.push({v:q.v, opts:q.o.map(function(o){ return {t:o.t, goed:!!o.goed, w:o.w || ''}; }), uitleg:q.uitleg || '', bron:c.naam});
  }
  /* Tussenvragen uit de leesstof */
  var tmp = document.createElement('div');
  for(i=0;i<(c.lees || []).length;i++){
    var html = c.lees[i].html || '';
    if(html.indexOf('lv-nat') < 0 || CASUSKOP.test(c.lees[i].kop || '')) continue;
    tmp.innerHTML = html;
    var kaarten = tmp.querySelectorAll('.lv-kaart.lv-nat');
    for(j=0;j<kaarten.length;j++){
      var k = kaarten[j], vr = k.querySelector('.vraag'), bt = k.querySelectorAll('.opt');
      if(!vr || bt.length < 2) continue;
      var opts = [], uitleg = '', n = 0;
      for(var b=0;b<bt.length;b++){
        var sp = bt[b].querySelector('span:last-child');
        var g = bt[b].getAttribute('data-goed') === '1';
        if(g){ n++; uitleg = (bt[b].getAttribute('data-fb') || '').replace(/^Klopt[.!]?\s*/, ''); }
        opts.push({t:sp ? sp.innerHTML : bt[b].textContent, goed:g, w:g ? '' : (bt[b].getAttribute('data-fb') || '')});
      }
      if(n !== 1 || !losseVraag(vr.innerHTML)) continue;
      uit.push({v:vr.innerHTML, opts:opts, uitleg:uitleg, bron:c.naam + ' · ' + (c.lees[i].kop || '')});
    }
  }
  tmp.innerHTML = '';
  _cache[c.id] = uit;
  return uit;
}
function vragenLes(L){ var uit = []; for(var i=0;i<L.onderdelen.length;i++) uit = uit.concat(vragenVan(L.onderdelen[i]).map(function(q){ q.les = L.titel; return q; })); return uit; }
function lesNr(L, i){ return L.lesnr || i; }

/* De toetsen: per les een toets, plus een paar grote toetsen over meerdere lessen. */
function toetsen(){
  var lijst = [], i, L;
  var groot = [
    {id:'t-hypoxie', titel:'Hypoxie', sub:'Longen en de vier vormen van hypoxie', van:0, tot:4},
    {id:'t-circulatie', titel:'Circulatie', sub:'Hart, bloeddruk, hartfalen, shock en stolling', van:5, tot:11},
    {id:'t-zenuw', titel:'Zenuwstelsel', sub:'Van neuron tot centraal en perifeer zenuwstelsel', van:12, tot:18},
    {id:'t-alles', titel:'Eindtoets', sub:'Vragen uit alle lessen', van:0, tot:99}
  ];
  for(var g=0;g<groot.length;g++){
    var q = [];
    for(i=groot[g].van;i<=Math.min(groot[g].tot, LESSEN.length-1);i++) q = q.concat(vragenLes(LESSEN[i]));
    if(q.length >= 10) lijst.push({id:groot[g].id, titel:groot[g].titel, kop:groot[g].kop, sub:groot[g].sub, vragen:q, groot:true, std:groot[g].id === 't-alles' ? 40 : 30});
  }
  for(i=0;i<LESSEN.length;i++){
    L = LESSEN[i];
    var qs = vragenLes(L);
    if(qs.length < 8) continue;
    lijst.push({id:'t-les-' + (L.onderdelen[0] ? L.onderdelen[0].id : i), titel:L.titel, label:(i === 0 ? 'Introductie' : 'Les ' + lesNr(L, i)), sub:L.sub || '', vragen:qs, std:20});
  }
  return lijst;
}
function naam(t){ return t.id === 't-alles' ? esc(t.titel) : 'Oefentoets ' + esc(t.titel); }
function zoekToets(id){ var l = toetsen(); for(var i=0;i<l.length;i++) if(l[i].id === id) return l[i]; return null; }

/* ---------- het blok op de Oefenen-pagina ---------- */
function blokHTML(){
  var l = toetsen(), d = lees();
  if(!l.length) return '';
  function kaart(t){
    var s = d[t.id];
    var stand = s ? '<span class="tt-stand' + (s.best >= 55 ? ' ok' : '') + '">Beste ' + s.best + '%</span>' : '<span class="tt-stand">Nog niet gemaakt</span>';
    return '<button class="tt-kaart' + (t.groot ? ' groot' : '') + '" data-toets="' + t.id + '">'
      + (t.label ? '<span class="tt-label">' + esc(t.label) + '</span>' : '<span class="tt-label">Grote toets</span>')
      + '<b>' + esc(t.titel) + '</b><small>' + esc(t.sub) + '</small>'
      + '<span class="tt-voet"><span>' + t.vragen.length + ' vragen</span>' + stand + '</span></button>';
  }
  var gr = l.filter(function(t){ return t.groot; }), les = l.filter(function(t){ return !t.groot; });
  return '<section class="tt-blok"><div class="tt-kop"><div><h2>Oefentoetsen</h2>'
    + '<p>Toets jezelf met vragen uit de leerstof. Je ziet pas na het inleveren wat goed en fout was, net als bij een echte toets.</p></div></div>'
    + '<div class="tt-grid tt-grid-groot">' + gr.map(kaart).join('') + '</div>'
    + '<p class="tt-sub">Per les</p><div class="tt-grid">' + les.map(kaart).join('') + '</div></section>';
}

/* Per onderdeel hoeveel vragen er in de toets kunnen komen. */
function herkomst(t){
  var tel = {}, volg = [];
  for(var i=0;i<t.vragen.length;i++){
    var b = t.groot ? (t.vragen[i].les || '') : String(t.vragen[i].bron || '').split(' · ')[0];
    if(!(b in tel)){ tel[b] = 0; volg.push(b); }
    tel[b]++;
  }
  return volg.map(function(b){ return '<span class="tt-uit-pil">' + esc(b) + ' <small>' + tel[b] + '</small></span>'; }).join('');
}

/* ---------- het toetsscherm ---------- */
function vlak(){
  var v = document.getElementById('ttvlak');
  if(!v){
    v = document.createElement('div'); v.id = 'ttvlak'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
    document.body.appendChild(v);
    v.addEventListener('click', klik);
  }
  var rail = document.querySelector('.rail');
  var r = rail ? rail.getBoundingClientRect() : null;
  v.style.left = (r && r.width && r.right < window.innerWidth / 2) ? Math.round(r.right + 12) + 'px' : '0px';
  return v;
}
function sluit(){ var v = document.getElementById('ttvlak'); if(v) v.remove(); T = null; document.body.classList.remove('tt-open'); try{ render(); }catch(e){} }

function startScherm(t){
  T = {toets:t, aantal:Math.min(t.std, t.vragen.length), fase:'start'};
  teken();
}
function begin(alleenFout){
  var t = T.toets, bron;
  if(alleenFout && T.lijst){
    bron = [];
    for(var i=0;i<T.lijst.length;i++) if(T.antw[i] == null || !T.lijst[i].opts[T.antw[i]].goed) bron.push(T.lijst[i].orig);
  } else {
    bron = schud(t.vragen).slice(0, T.aantal === 'alle' ? t.vragen.length : T.aantal);
  }
  T.lijst = bron.map(function(q){ return {orig:q, v:q.v, uitleg:q.uitleg, bron:q.bron, opts:schud(q.opts)}; });
  T.antw = []; T.nu = 0; T.fase = 'vraag'; T.herkansing = !!alleenFout; T.filter = 'alle';
  teken();
}
function teken(){
  var v = vlak(), t = T.toets, h = '';
  document.body.classList.add('tt-open');
  if(T.fase === 'start'){
    var keuzes = [10, 20, 30, 40].filter(function(n){ return n < t.vragen.length; });
    var knoppen = keuzes.map(function(n){ return '<button class="tt-chip' + (T.aantal === n ? ' aan' : '') + '" data-tt="aantal" data-n="' + n + '">' + n + '</button>'; }).join('')
      + '<button class="tt-chip' + (T.aantal === 'alle' || T.aantal === t.vragen.length ? ' aan' : '') + '" data-tt="aantal" data-n="alle">Alle ' + t.vragen.length + '</button>';
    var s = lees()[t.id];
    h = '<div class="tt-in tt-startvlak"><button class="tt-stop" data-tt="stop">' + svgIcoon('pijl', 14) + ' Terug naar oefenen</button>'
      + '<span class="tt-label">' + esc(t.label || 'Grote toets') + '</span><h1>' + naam(t) + '</h1><p class="tt-intro">' + esc(t.sub) + '</p>'
      + '<div class="tt-regels"><div><b>Zo werkt het</b><ul><li>Je beantwoordt de vragen een voor een. Je kunt terug om een antwoord te veranderen.</li>'
      + '<li>Pas na het inleveren zie je je score en wat goed en fout was, met uitleg.</li><li>De vragen en antwoorden staan elke keer in een andere volgorde.</li></ul></div>'
      + '<div><b>Hoeveel vragen?</b><div class="tt-chips">' + knoppen + '</div>'
      + (s ? '<p class="tt-eerder">Eerder gemaakt: ' + s.keer + 'x. Beste score ' + s.best + '%, laatste ' + s.laatst + '%.</p>' : '<p class="tt-eerder">Je hebt deze toets nog niet gemaakt.</p>') + '</div></div>'
      + '<div class="tt-uit"><b>Waar komen de vragen vandaan?</b><div class="tt-uit-lijst">' + herkomst(t) + '</div></div>'
      + '<div class="tt-acties"><button class="btn" data-tt="begin">Start de toets</button></div></div>';
  } else if(T.fase === 'vraag'){
    var q = T.lijst[T.nu], n = T.lijst.length, gedaan = T.antw.filter(function(a){ return a != null; }).length;
    var opts = q.opts.map(function(o, i){
      return '<button class="opt tt-opt' + (T.antw[T.nu] === i ? ' gekozen' : '') + '" data-tt="kies" data-i="' + i + '"><span class="l">' + 'ABCDEF'.charAt(i) + '</span><span>' + o.t + '</span></button>';
    }).join('');
    var stip = '';
    for(var i=0;i<n;i++) stip += '<button class="tt-stip' + (T.antw[i] != null ? ' af' : '') + (i === T.nu ? ' nu' : '') + '" data-tt="naar" data-i="' + i + '" aria-label="Vraag ' + (i+1) + '"></button>';
    var laatste = T.nu === n - 1;
    h = '<div class="tt-in"><div class="tt-boven"><button class="tt-stop" data-tt="stop">' + svgIcoon('pijl', 14) + ' Stoppen</button>'
      + '<span class="tt-titel">' + naam(t) + (T.herkansing ? ' · foute vragen' : '') + '</span><span class="tt-teller">' + gedaan + ' van ' + n + ' beantwoord</span></div>'
      + '<div class="tt-balk"><i style="width:' + Math.round(gedaan / n * 100) + '%"></i></div>'
      + '<div class="tt-stippen">' + stip + '</div>'
      + '<div class="tt-vraagkaart"><span class="tt-nr">Vraag ' + (T.nu + 1) + ' van ' + n + '</span><h2 class="tt-vraag">' + q.v + '</h2><div class="optgrid tt-optgrid">' + opts + '</div></div>'
      + '<div class="tt-acties"><button class="btn sec" data-tt="vorige"' + (T.nu ? '' : ' disabled') + '>Vorige</button>'
      + (laatste ? '<button class="btn" data-tt="inleveren">Inleveren</button>' : '<button class="btn" data-tt="volgende">Volgende</button>') + '</div>'
      + (laatste && gedaan < n ? '<p class="tt-let">Let op: je hebt nog ' + (n - gedaan) + ' ' + (n - gedaan === 1 ? 'vraag' : 'vragen') + ' open. Die tellen als fout.</p>' : '')
      + '</div>';
  } else {
    h = uitslagHTML();
  }
  v.innerHTML = h;
  v.scrollTop = 0;
}
function uitslagHTML(){
  var t = T.toets, n = T.lijst.length, goed = 0, i;
  for(i=0;i<n;i++) if(T.antw[i] != null && T.lijst[i].opts[T.antw[i]].goed) goed++;
  var pct = n ? Math.round(goed / n * 100) : 0, cijfer = n ? Math.max(1, Math.round((1 + 9 * goed / n) * 10) / 10) : 1;
  var ok = cijfer >= 5.5, fout = n - goed;
  var rij = '';
  for(i=0;i<n;i++){
    var q = T.lijst[i], a = T.antw[i], isGoed = a != null && q.opts[a].goed;
    if(T.filter === 'fout' && isGoed) continue;
    var juist = 0; for(var j=0;j<q.opts.length;j++) if(q.opts[j].goed) juist = j;
    rij += '<div class="tt-na ' + (isGoed ? 'goed' : 'fout') + '"><div class="tt-na-kop"><span class="tt-na-ico">' + (isGoed ? '&#10003;' : '&#10007;') + '</span>'
      + '<span class="tt-na-nr">Vraag ' + (i+1) + '</span><span class="tt-na-bron">' + esc(q.bron) + '</span></div>'
      + '<p class="tt-na-v">' + q.v + '</p>'
      + (isGoed ? '<p class="tt-na-a"><b>Jouw antwoord:</b> ' + q.opts[a].t + '</p>'
        : '<p class="tt-na-a mis"><b>Jouw antwoord:</b> ' + (a == null ? '<i>niet beantwoord</i>' : q.opts[a].t) + (a != null && q.opts[a].w ? '<br><small>' + q.opts[a].w + '</small>' : '') + '</p>'
          + '<p class="tt-na-a ok"><b>Goed antwoord:</b> ' + q.opts[juist].t + '</p>')
      + (q.uitleg ? '<p class="tt-na-u">' + q.uitleg + '</p>' : '') + '</div>';
  }
  return '<div class="tt-in"><div class="tt-boven"><button class="tt-stop" data-tt="stop">' + svgIcoon('pijl', 14) + ' Terug naar oefenen</button><span class="tt-titel">' + naam(t) + '</span><span></span></div>'
    + '<div class="tt-uitslag ' + (ok ? 'ok' : 'nietok') + '"><div class="tt-cijfer"><small>Cijfer</small><b>' + String(cijfer).replace('.', ',') + '</b></div>'
    + '<div class="tt-uitslag-tekst"><h2>' + (pct >= 80 ? 'Goed gedaan!' : ok ? 'Voldoende!' : 'Nog even oefenen') + '</h2>'
    + '<p>Je had <b>' + goed + ' van de ' + n + '</b> vragen goed (' + pct + '%). '
    + (fout ? 'Hieronder zie je per vraag wat het goede antwoord is, met uitleg.' : 'Alles goed: knap!') + '</p>'
    + '<div class="tt-balk wit"><i style="width:' + pct + '%"></i></div></div></div>'
    + '<div class="tt-acties links">' + (fout ? '<button class="btn" data-tt="foutopnieuw">Foute vragen opnieuw (' + fout + ')</button>' : '')
    + '<button class="btn sec" data-tt="nieuw">Nieuwe toets</button></div>'
    + '<div class="tt-filter"><span class="caps">Nakijken</span><button class="tt-chip' + (T.filter !== 'fout' ? ' aan' : '') + '" data-tt="filter" data-f="alle">Alle vragen</button>'
    + '<button class="tt-chip' + (T.filter === 'fout' ? ' aan' : '') + '" data-tt="filter" data-f="fout">Alleen fout (' + fout + ')</button></div>'
    + '<div class="tt-nalijst">' + (rij || '<p class="tt-eerder">Geen foute vragen.</p>') + '</div></div>';
}
function klik(e){
  var b = e.target.closest ? e.target.closest('[data-tt]') : null;
  if(!b || !T) return;
  var w = b.getAttribute('data-tt');
  if(w === 'stop'){ sluit(); return; }
  if(w === 'aantal'){ var n = b.getAttribute('data-n'); T.aantal = n === 'alle' ? 'alle' : +n; teken(); return; }
  if(w === 'begin' || w === 'nieuw'){ begin(false); return; }
  if(w === 'foutopnieuw'){ begin(true); return; }
  if(w === 'kies'){ T.antw[T.nu] = +b.getAttribute('data-i'); teken(); return; }
  if(w === 'naar'){ T.nu = +b.getAttribute('data-i'); teken(); return; }
  if(w === 'vorige'){ if(T.nu) T.nu--; teken(); return; }
  if(w === 'volgende'){ if(T.nu < T.lijst.length - 1) T.nu++; teken(); return; }
  if(w === 'filter'){ T.filter = b.getAttribute('data-f'); teken(); return; }
  if(w === 'inleveren'){
    var g = 0; for(var i=0;i<T.lijst.length;i++) if(T.antw[i] != null && T.lijst[i].opts[T.antw[i]].goed) g++;
    if(!T.herkansing) bewaar(T.toets.id, g, T.lijst.length);
    T.fase = 'uitslag'; teken(); return;
  }
}

/* ---------- inhaken ---------- */
function installeer(){
  if(typeof vOpdrachtenPagina !== 'function' || typeof LESSEN === 'undefined' || typeof svgIcoon !== 'function') return false;
  var oud = vOpdrachtenPagina;
  vOpdrachtenPagina = function(){
    var h = oud(), blok = '';
    try{ blok = blokHTML(); }catch(e){}
    if(!blok) return h;
    var m = h.indexOf('</p></div>', h.indexOf('class="lees-top"'));
    if(m < 0) return h;
    m += '</p></div>'.length;
    h = h.replace('<h1>Opdrachten</h1>', '<h1>Oefenen</h1>').replace('Oefen hier per onderwerp met vragenreeksen en casussen.', 'Maak een oefentoets over alles, of oefen per les.');
    m = h.indexOf('</p></div>', h.indexOf('class="lees-top"')) + '</p></div>'.length;
    /* De lijsten per les met opdrachten zijn weg: de toetsen hierboven dekken alles. */
    return h.slice(0, m) + blok + '</div>';
  };
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('[data-toets]') : null;
    if(!b) return;
    e.preventDefault(); e.stopPropagation();
    var t = zoekToets(b.getAttribute('data-toets'));
    if(t) startScherm(t);
  }, true);
  document.addEventListener('keydown', function(e){
    if(!T || T.fase !== 'vraag') return;
    var k = e.key;
    if(/^[a-dA-D1-4]$/.test(k)){
      var i = /\d/.test(k) ? +k - 1 : 'abcd'.indexOf(k.toLowerCase());
      if(i < T.lijst[T.nu].opts.length){ T.antw[T.nu] = i; teken(); }
    } else if(k === 'ArrowRight' && T.nu < T.lijst.length - 1){ T.nu++; teken(); }
    else if(k === 'ArrowLeft' && T.nu){ T.nu--; teken(); }
  });
  /* De stof kan later binnenkomen (lesbestanden): dan opnieuw tellen. */
  var oudInh = window.inhUitBestand;
  if(typeof oudInh === 'function') inhUitBestand = function(){ _cache = {}; return oudInh.apply(this, arguments); };

  var css = document.createElement('style');
  css.textContent = ''
    + '.tt-blok{margin:8px 0 34px}.tt-kop h2{margin:0 0 4px;font-size:24px}.tt-kop p{margin:0 0 16px;color:var(--muted);max-width:720px}'
    + '.tt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.tt-grid-groot{grid-template-columns:repeat(4,minmax(0,1fr))}'
    + '.tt-sub{margin:20px 0 10px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600}.tt-sub2{margin:8px 0 14px;font-size:24px}'
    + '.tt-kaart{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:16px 16px 14px;border:1px solid var(--line);border-radius:16px;background:var(--surface);font:inherit;color:var(--ink);cursor:pointer;transition:border-color .15s,transform .15s,box-shadow .15s}'
    + '.tt-kaart:hover{border-color:#4C2E52;transform:translateY(-2px);box-shadow:0 10px 24px -14px rgba(76,46,82,.5)}'
    + '.tt-kaart b{font-size:16px;line-height:1.25}.tt-kaart small{color:var(--muted);font-size:13px;line-height:1.4;flex:1}'
    + '.tt-kaart.groot{background:linear-gradient(145deg,#4C2E52,#6d4a74);border-color:#4C2E52;color:#fff}.tt-kaart.groot small{color:rgba(255,255,255,.8)}.tt-kaart.groot .tt-label{background:rgba(255,255,255,.18);color:#fff}'
    + '.tt-kaart.groot .tt-voet{border-top-color:rgba(255,255,255,.2);color:rgba(255,255,255,.85)}.tt-kaart.groot .tt-stand{background:rgba(255,255,255,.18);color:#fff}'
    + '.tt-label{display:inline-block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--accent-soft);color:#4C2E52;margin-bottom:4px}'
    + '.tt-voet{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)}'
    + '.tt-stand{padding:2px 9px;border-radius:999px;background:var(--surface-2,#f1edf2);font-weight:600}.tt-stand.ok{background:#E4F2E9;color:#2F7D52}'
    + '#ttvlak{position:fixed;top:0;right:0;bottom:0;z-index:58;overflow-y:auto;background:var(--paper,#f5f2f6);animation:modaalin .18s ease-out}'
    + '.tt-in{max-width:980px;margin:0 auto;padding:28px 28px 40px}'
    + '.tt-stop{display:inline-flex;align-items:center;gap:6px;border:0;background:none;font:inherit;font-size:14px;font-weight:600;color:#4C2E52;cursor:pointer;padding:4px 0}.tt-stop svg{transform:scaleX(-1)}'
    + '.tt-startvlak h1{margin:6px 0 6px;font-size:34px;line-height:1.15}.tt-startvlak .tt-stop{display:flex;margin-bottom:18px}.tt-intro{color:var(--muted);margin:0 0 22px;font-size:16px}'
    + '.tt-regels{display:grid;grid-template-columns:1.3fr 1fr;gap:16px}.tt-regels>div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px 20px}'
    + '.tt-regels ul{margin:10px 0 0;padding-left:18px;line-height:1.6;color:var(--ink-2)}.tt-chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}'
    + '.tt-chip{padding:7px 14px;border:1px solid var(--line-2);border-radius:999px;background:var(--surface);font:inherit;font-size:14px;color:var(--ink);cursor:pointer}.tt-chip:hover{border-color:#4C2E52}.tt-chip.aan{background:#4C2E52;border-color:#4C2E52;color:#fff;font-weight:600}'
    + '.tt-eerder{margin:4px 0 0;font-size:13.5px;color:var(--muted)}'
    + '.tt-acties{display:flex;justify-content:space-between;gap:10px;margin-top:22px}.tt-acties.links{justify-content:flex-start;margin:18px 0 8px}.tt-startvlak .tt-acties{justify-content:flex-start}'
    + '.tt-boven{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;margin-bottom:12px}.tt-titel{font-weight:700;text-align:center}.tt-teller{font-size:13.5px;color:var(--muted)}'
    + '.tt-balk{height:6px;border-radius:999px;background:var(--line);overflow:hidden}.tt-balk i{display:block;height:100%;background:#4C2E52;border-radius:999px;transition:width .25s}'
    + '.tt-balk.wit{background:rgba(255,255,255,.25);margin-top:12px}.tt-balk.wit i{background:#fff}'
    + '.tt-stippen{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 16px}.tt-stip{width:14px;height:14px;padding:0;border-radius:50%;border:1.5px solid var(--line-2);background:var(--surface);cursor:pointer}'
    + '.tt-stip.af{background:#4C2E52;border-color:#4C2E52}.tt-stip.nu{box-shadow:0 0 0 3px var(--accent-soft);border-color:#4C2E52}'
    + '.tt-vraagkaart{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:26px 28px;min-height:calc(100vh - 300px);display:flex;flex-direction:column;justify-content:center}'
    + '.tt-nr{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#4C2E52}.tt-vraag{font-size:24px;line-height:1.3;margin:8px 0 20px}'
    + '.tt-optgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tt-opt{text-align:left;padding:16px 18px;font-size:15.5px}'
    + '.tt-opt.gekozen{border-color:#4C2E52;background:var(--accent-soft);box-shadow:0 0 0 2px #4C2E52 inset}.tt-opt.gekozen .l{background:#4C2E52;color:#fff;border-color:#4C2E52}'
    + '.tt-opt.gekozen .l{color:#fff!important}'
    + '.tt-uit{margin-top:16px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:18px 20px}.tt-uit-lijst{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}'
    + '.tt-uit-pil{padding:6px 12px;border-radius:999px;background:var(--accent-soft);color:#4C2E52;font-size:13.5px;font-weight:600}.tt-uit-pil small{margin-left:4px;opacity:.7;font-weight:500}'
    + '.tt-let{margin:10px 0 0;text-align:right;font-size:13.5px;color:#9B3B3B}'
    + '.tt-uitslag{display:grid;grid-template-columns:150px 1fr;gap:22px;align-items:center;margin-top:10px;padding:24px 26px;border-radius:20px;background:linear-gradient(135deg,#4C2E52,#6d4a74);color:#fff}'
    + '.tt-uitslag.ok{background:linear-gradient(135deg,#2F7D52,#3f9a68)}'
    + '.tt-cijfer{display:flex;flex-direction:column;align-items:center;justify-content:center;width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.16)}'
    + '.tt-cijfer small{font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.85}.tt-cijfer b{font-size:44px;line-height:1}'
    + '.tt-uitslag-tekst h2{margin:0 0 6px;font-size:26px;color:#fff}.tt-uitslag-tekst p{margin:0;font-size:15.5px;opacity:.95}'
    + '.tt-filter{display:flex;align-items:center;gap:8px;margin:22px 0 12px}.tt-filter .caps{margin-right:6px;color:var(--muted)}'
    + '.tt-nalijst{display:grid;gap:10px}.tt-na{background:var(--surface);border:1px solid var(--line);border-left:4px solid #2F7D52;border-radius:14px;padding:14px 18px}.tt-na.fout{border-left-color:#B5484A}'
    + '.tt-na-kop{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--muted)}.tt-na-ico{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#E4F2E9;color:#2F7D52;font-weight:700}'
    + '.tt-na.fout .tt-na-ico{background:#F6E3E3;color:#B5484A}.tt-na-nr{font-weight:700;color:var(--ink)}.tt-na-bron{margin-left:auto;text-align:right}'
    + '.tt-na-v{margin:8px 0 8px;font-weight:600;font-size:15.5px}.tt-na-a{margin:4px 0;font-size:14.5px}.tt-na-a.mis{color:#9B3B3B}.tt-na-a.mis small{color:var(--muted)}.tt-na-a.ok{color:#2F7D52}'
    + '.tt-na-u{margin:8px 0 0;padding:9px 12px;border-radius:10px;background:var(--accent-soft);font-size:14px;color:var(--ink-2)}'
    + '@media(max-width:760px){.tt-grid-groot{grid-template-columns:1fr 1fr}.tt-regels,.tt-optgrid,.tt-uitslag{grid-template-columns:1fr}.tt-in{padding:18px 14px 30px}.tt-vraag{font-size:20px}.tt-boven{grid-template-columns:auto 1fr}.tt-teller{display:none}}';
  document.head.appendChild(css);
  return true;
}
function probeer(n){ if(!installeer() && n < 40) setTimeout(function(){ probeer(n + 1); }, 100); }
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ probeer(0); });
else probeer(0);
window.vpazToetsen = toetsen;
})();
