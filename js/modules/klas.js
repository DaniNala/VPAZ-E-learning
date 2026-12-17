/* Klassement met XP. Meedoen is een eigen keuze (standaard doe je niet mee).
   XP verdien je met leren; elke vraag die je in een keer goed hebt telt mee.
   Laadt voor de hoofdcode, dus alles wordt pas na het laden overschreven. Bron: scripts/klas.js (VPAZ). */
(function(){
var KEUS = 'vpaz-klas-keus', SCHOON = 'vpaz-klas-schoon';
var XP = {pagina:5, vraag:2, goed:8, kaart:1, onderdeel:20};
/* Dani (17 dec): klassement en XP staan voorlopig uit. Zet dit op true om ze terug te zetten. */
var AAN = false;
window.VPAZ_KLASSEMENT_AAN = AAN;

function keus(){
  var k = ''; try{ k = localStorage.getItem(KEUS) || ''; }catch(e){}
  return (k === 'naam' || k === 'anoniem') ? k : 'uit';
}
function keusRuw(){ var k = ''; try{ k = localStorage.getItem(KEUS) || ''; }catch(e){} return k; }
function naarKlassement(){
  S.scherm = 'klassement'; S.reeks = null;
  try{ render(); }catch(e){}
  try{ window.scrollTo(0, 0); }catch(e){}
}
/* De keuze wordt in een venster gevraagd, zodra je het klassement opent. */
function keusPopup(){
  var oud = document.getElementById('klxpop'); if(oud) oud.remove();
  var nu = keusRuw() === 'uit';
  var d = document.createElement('div');
  d.id = 'klxpop'; d.className = 'modaal';
  d.innerHTML = '<div class="modaal-vlak smal klx-vlak" role="dialog" aria-modal="true" aria-labelledby="klxkop">'
    + '<button class="modaal-dicht" data-klxpop="dicht" aria-label="Venster sluiten">&times;</button>'
    + '<span class="klx-icoon">' + svgIcoon('beker', 26) + '</span>'
    + '<h2 id="klxkop">Doe je mee aan het klassement?</h2>'
    + '<p>' + (nu ? 'Je doet nu niet mee. ' : '') + 'Met leren verdien je XP. In het klassement zie je hoe je ervoor staat ten opzichte van je medestudenten. Doe je niet mee, dan wordt er niets van je gedeeld.</p>'
    + '<div class="klx-opties">'
    + '<button class="klx-optie" data-klxpop="naam"><b>Ja, met mijn naam</b><small>Anderen zien je naam en je XP.</small></button>'
    + '<button class="klx-optie" data-klxpop="anoniem"><b>Ja, anoniem</b><small>Je XP telt mee, je naam blijft verborgen.</small></button>'
    + '<button class="klx-optie nee" data-klxpop="uit"><b>Nee, ik doe niet mee</b><small>Je ziet het klassement dan niet.</small></button>'
    + '</div><p class="klx-later">Je kunt dit later altijd veranderen door weer op Klassement te klikken.</p></div>';
  d.addEventListener('click', function(e){
    var t = e.target.closest ? e.target.closest('[data-klxpop]') : null;
    if(!t){ if(e.target === d) d.remove(); return; }
    var k = t.getAttribute('data-klxpop');
    d.remove();
    if(k === 'dicht') return;
    klKeusZet(k);
    if(k === 'uit'){ if(S.scherm === 'klassement'){ S.scherm = 'overzicht'; try{ render(); }catch(e2){} } return; }
    naarKlassement();
  });
  document.body.appendChild(d);
  var eerste = d.querySelector('.klx-optie'); if(eerste) try{ eerste.focus(); }catch(e){}
}
window.vpazKlasKeus = keusPopup;

function telScore(){
  var xp = 0, goed = 0, af = 0, kaarten = 0, i, k;
  /* Leesstof en tussenvragen */
  for(var ond in S.leesAf){
    if(!S.leesAf.hasOwnProperty(ond)) continue;
    var la = S.leesAf[ond] || {}, basis = {};
    for(k in la){
      if(!la.hasOwnProperty(k) || !la[k]) continue;
      var m = k.match(/^(.*)\|v(\d+)$/);
      if(m){ xp += XP.vraag; if(!la[k + '|f']){ goed++; xp += XP.goed; } continue; }
      if(k.indexOf('|') < 0) basis[k] = 1;
      else if(/\|stof$/.test(k)) basis[k.replace(/\|stof$/, '')] = 1;
    }
    xp += Object.keys(basis).length * XP.pagina;
  }
  /* Vragen bij de opdrachten */
  for(k in S.pogingen){
    if(!S.pogingen.hasOwnProperty(k) || !S.pogingen[k]) continue;
    xp += XP.vraag; if(S.pogingen[k] === 1){ goed++; xp += XP.goed; }
  }
  /* Flashcards */
  for(k in S.kaart) if(S.kaart.hasOwnProperty(k) && S.kaart[k] && S.kaart[k].n > 0){ kaarten++; xp += S.kaart[k].n * XP.kaart; }
  /* Afgeronde onderdelen */
  for(i=0;i<PAD.length;i++){ var c = PAD[i]; try{ if(typeof ndOndAf === 'function' ? ndOndAf(c) : klaar(c)) af++; }catch(e){} }
  xp += af * XP.onderdeel;
  return {xp:xp, goed:goed, onderdelen:af, kaarten:kaarten};
}
window.vpazXp = telScore;

function regelHTML(r, plek){
  var ik = (r.id === KL.uid), naam = klNaamVan(r.id, r.naam);
  return '<div class="kl-rij' + (ik ? ' ik' : '') + '">'
    + '<span class="kl-plek' + (plek <= 3 ? ' eerste' : '') + '">' + plek + '</span>'
    + '<span class="kl-naam">' + klNaamHTML(naam) + (ik ? ' <small>jij</small>' : '') + '</span>'
    + '<span class="kl-getal"><b>' + (r.punten || 0) + '</b><small>XP</small></span>'
    + '<span class="kl-getal"><b>' + (r.goed || 0) + '</b><small>goed</small></span>'
    + '<span class="kl-getal"><b>' + (r.onderdelen || 0) + '</b><small>onderdelen</small></span>'
    + '<span class="kl-getal"><b>' + (r.streak || 0) + '</b><small>dagen op rij</small></span>'
    + '</div>';
}
function legeHTML(aantal){
  var h = '<div class="kl-lijst kl-rest">';
  for(var i=1;i<=aantal;i++){
    h += '<div class="kl-rij leeg"><span class="kl-plek' + (i <= 3 ? ' eerste' : '') + '">' + i + '</span>'
      + '<span class="kl-naam"><i class="naam-wacht"></i></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>XP</small></span><span class="kl-getal"><b>&middot;</b><small>goed</small></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>onderdelen</small></span><span class="kl-getal"><b>&middot;</b><small>dagen op rij</small></span></div>';
  }
  return h + '</div>';
}

function installeer(){
  if(typeof KL === 'undefined' || typeof railBalk !== 'function') return false;

  klKeus = keus;
  klKeusZet = function(k){
    try{ localStorage.setItem(KEUS, k); }catch(e){}
    KL.laatst = '';
    if(k === 'uit'){ klWisRegel(); KL.rijen = (KL.rijen || []).filter(function(r){ return r.id !== KL.uid; }); }
    else { if(KL.status === 'uit' || KL.status === 'wacht') klVerbind(); klSchrijf(); }
    klTeken();
    if(k === 'uit' && S.scherm === 'klassement'){ S.scherm = 'overzicht'; try{ render(); }catch(e){} }
  };
  klKeusHTML = function(){
    var k = keus(), r = [['naam','Doe mee met mijn naam'],['anoniem','Doe anoniem mee'],['uit','Niet meedoen']], h = '';
    for(var i=0;i<r.length;i++) h += '<button class="keusknop' + (k === r[i][0] ? ' aan' : '') + '" data-klkeus="' + r[i][0] + '">' + r[i][1] + '</button>';
    return '<div class="kl-keus"><span class="caps">Meedoen</span><div class="keusrij">' + h + '</div>'
      + '<p class="doeltoel">' + (k === 'uit'
          ? 'Je doet niet mee. Er wordt niets van je gedeeld; je kunt de lijst wel bekijken. Meedoen kan altijd, en ook weer stoppen.'
          : k === 'anoniem'
            ? 'Je doet mee als Anoniem: je XP telt mee, maar anderen zien je naam niet.'
            : 'Je doet mee met je naam. Dat is de naam uit Instellingen, of die van je account.') + '</p></div>';
  };
  klMijnScore = function(){
    var t = telScore();
    var uit = {mee:true, punten:t.xp, xp:t.xp, goed:t.goed, onderdelen:t.onderdelen, kaarten:t.kaarten, streak:streakNu()};
    if(keus() === 'anoniem'){ uit.naam = 'Anoniem'; return uit; }
    var eigen = '';
    try{ if(localStorage.getItem('vpaz-naam-eigen') === '1') eigen = (localStorage.getItem('vpaz-naam') || '').trim().slice(0, 32); }catch(e){}
    if(eigen) uit.naam = eigen;
    return uit;
  };
  klRegel = regelHTML;
  klLegeLijst = legeHTML;
  klLuister = function(){
    if(KL.stop || !KL.db) return;
    /* Wie vroeger automatisch in de lijst kwam, gaat eruit tot hij zelf kiest om mee te doen. */
    var schoon = ''; try{ schoon = localStorage.getItem(SCHOON) || ''; }catch(e){}
    if(!schoon && keus() === 'uit'){ klWisRegel(); try{ localStorage.setItem(SCHOON, '1'); }catch(e){} }
    KL.stop = KL.db.collection('klassement').orderBy('punten', 'desc').limit(200).onSnapshot(function(snap){
      var uit = [], ids = [];
      for(var i=0;i<snap.docs.length;i++){
        var d = snap.docs[i], v = d.data() || {};
        if(v.mee !== true) continue; /* alleen wie zelf meedoet */
        uit.push({id:d.id, punten:+v.punten || 0, goed:+v.goed || 0, streak:+v.streak || 0,
                  onderdelen:+v.onderdelen || 0, kaarten:+v.kaarten || 0,
                  naam:(typeof v.naam === 'string' ? v.naam.slice(0, 32) : '')});
        ids.push(d.id);
      }
      KL.rijen = uit; klTeken();
      if(KL.wie && ids.length) KL.wie.profiles(ids).then(function(ps){ KL.namen = ps; KL.namenKlaar = true; klTeken(); });
    }, function(){ KL.status = 'geenopslag'; KL.stop = null; klTeken(); });
  };

  /* De pagina: uitleg over XP en meedoen. */
  var oudV = vKlassement;
  vKlassement = function(){
    if(!AAN){ setTimeout(function(){ if(S.scherm === 'klassement'){ S.scherm = 'overzicht'; try{ render(); }catch(e){} } }, 0); return ''; }
    if(keus() === 'uit'){
      setTimeout(function(){ if(S.scherm === 'klassement' && !document.getElementById('klxpop')) keusPopup(); }, 0);
      return '<div class="klx-niet"><span class="klx-icoon">' + svgIcoon('beker', 26) + '</span><h1>Klassement</h1>'
        + '<p>Je doet niet mee aan het klassement, dus je ziet de lijst niet.</p>'
        + '<div class="btnrow"><button class="btn" data-klxopen="1">Toch meedoen</button><button class="btn sec" data-railnaar="overzicht">Naar het dashboard</button></div></div>';
    }
    var h = oudV(), t = telScore();
    h = h.replace(/<p class="ziekte-kort">Iedereen die dit leerpad opent staat hier\.[\s\S]*?<\/p>/,
      '<div class="klx-uitleg"><div class="klx-mijn"><span class="caps">Jouw XP</span><b>' + t.xp + '</b><small>' + t.goed + ' vragen in één keer goed</small></div>'
      + '<div class="klx-tekst"><p>Met leren verdien je XP. Hoe meer je leest en oefent, hoe hoger je komt. Alleen wie zelf kiest om mee te doen staat in de lijst.</p>'
      + '<ul><li><b>+' + XP.pagina + '</b> per pagina leesstof die je af hebt</li><li><b>+' + XP.vraag + '</b> per vraag die je maakt, <b>+' + XP.goed + '</b> extra als hij in één keer goed is</li>'
      + '<li><b>+' + XP.kaart + '</b> per keer dat je een flashcard oefent</li><li><b>+' + XP.onderdeel + '</b> per onderdeel dat je helemaal af hebt</li></ul></div></div>');
    h = h.replace(/<p class="punt-slot">Jij staat er nog niet bij:[\s\S]*?<\/p>/,
      keus() === 'uit' ? '<p class="punt-slot">Je doet nog niet mee. Kies hierboven of je met je naam of anoniem meedoet.</p>'
                       : '<p class="punt-slot">Je staat er zo bij: je score wordt over een paar tellen bijgewerkt.</p>');
    h = h.replace(/Nog niemand heeft punten\. Maak een paar vragen, dan sta jij hier als eerste\./, 'Nog niemand doet mee. Kies hierboven om mee te doen, dan sta jij hier als eerste.');
    return h;
  };
  if(typeof ndPromo === 'function'){
    var oudP = ndPromo;
    ndPromo = function(){
      var h0 = oudP();
      if(!AAN && h0.indexOf('data-railnaar="klassement"') > -1)
        return '<div class="nd-promo"><div><h3>Herhaal met flashcards</h3><p>Oefen de begrippen uit de lessen met flashcards. Een paar minuten per dag helpt al.</p>'
          + '<button class="btn klein nd-knop" data-flash="start">Naar de flashcards</button></div>'
          + '<span class="nd-promo-ico">' + svgIcoon('kaarten', 64) + '</span></div>';
      return h0.replace('Elke vraag levert punten op. Kijk hoe je ervoor staat ten opzichte van je medestudenten.',
        'Met leren verdien je XP. Doe mee als je wilt en kijk hoe je ervoor staat.');
    };
  }
  /* Klassement in de zijbalk */
  var oudR = railBalk;
  railBalk = function(){
    var aan = S.scherm === 'klassement';
    if(!AAN) return oudR().replace(/(data-railnaar="opdrachten"[^>]*title=")Opdrachten("[\s\S]*?<span>)Opdrachten<\/span>/, '$1Oefenen$2Oefenen</span>');
    var knop = '<button class="railknop' + (aan ? ' aan' : '') + '" data-railnaar="klassement"' + (aan ? ' aria-current="page"' : '') + ' title="Klassement">'
             + svgIcoon('beker', 21) + '<span>Klasse&shy;ment</span></button>';
    return oudR().replace('<span class="railvul"></span>', knop + '<span class="railvul"></span>')
      .replace(/(data-railnaar="opdrachten"[^>]*title=")Opdrachten("[\s\S]*?<span>)Opdrachten<\/span>/, '$1Oefenen$2Oefenen</span>');
  };
  /* Plaatjes uit een map img/ bestaan in het leerpad niet: dan geen kapot plaatje maar het getekende icoon. */
  if(typeof lesIcoon === 'function'){
    var oudI = lesIcoon;
    lesIcoon = function(L, maat){
      /* Dani: geen icoontjes voor de lestitels. */
      return '';
      if(L && L.beeld && /^img\//.test(L.beeld)){
        var kopie = {}; for(var k in L) kopie[k] = L[k];
        kopie.beeld = ''; return oudI(kopie, maat);
      }
      return oudI(L, maat);
    };
  }
  /* Het Leerdoelen-tabje alleen in de leerstof, niet op het dashboard of andere pagina's. */
  if(typeof ldTab === 'function'){
    var oudLd = ldTab;
    ldTab = function(){
      if(S.scherm !== 'onderdeel'){ var z = document.getElementById('ld-zweef'); if(z) z.remove(); S.ldOpen = false; return; }
      return oudLd.apply(this, arguments);
    };
    try{ ldTab(); }catch(e){}
  }
  /* Op de lessenkaart: tel ook de vragen tussen de stof, in plaats van 'leesstof'. */
  if(typeof ndLesKaart === 'function'){
    var oudK = ndLesKaart;
    ndLesKaart = function(L, i){
      var h = oudK(L, i);
      if(h.indexOf('>leesstof</span>') < 0) return h;
      var n = 0;
      for(var a=0;a<L.onderdelen.length;a++){
        var lees = L.onderdelen[a].lees || [];
        for(var b=0;b<lees.length;b++) n += (String(lees[b].html || '').match(/class="lv-kaart/g) || []).length;
      }
      return h.replace('>leesstof</span>', '>' + (n ? n + (n === 1 ? ' vraag' : ' vragen') : 'stof en vragen') + '</span>');
    };
  }
  /* Via Leesstof lees je alleen: de tussenvragen worden overgeslagen. */
  if(typeof leesSlides === 'function'){
    var oudLS = leesSlides;
    leesSlides = function(c, stap){
      var r = oudLS(c, stap);
      if(!S.alleenLees || !r || r.length < 2) return r;
      var f = r.filter(function(x){ return String(x).indexOf('lv-kaart') < 0; });
      return f.length ? f : r;
    };
  }
  document.addEventListener('click', function(e){
    var t = e.target.closest ? e.target.closest('[data-railnaar="klassement"],[data-klxopen]') : null;
    if(!t) return;
    if(!t.hasAttribute('data-klxopen') && keus() !== 'uit') return; /* je doet al mee: gewoon naar de lijst */
    e.preventDefault(); e.stopPropagation();
    keusPopup();
  }, true);
  var css = document.createElement('style');
  css.textContent = '.klx-uitleg{display:grid;grid-template-columns:200px 1fr;gap:16px;margin:6px 0 18px}'
    + '.klx-mijn{background:#4C2E52;color:#fff;border-radius:16px;padding:18px;display:flex;flex-direction:column;justify-content:center}'
    + '.klx-mijn .caps{color:rgba(255,255,255,.75);font-size:11px;letter-spacing:.08em}.klx-mijn b{font-size:40px;line-height:1.1;margin:4px 0}.klx-mijn small{font-size:13px;opacity:.85}'
    + '.klx-tekst{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 18px}.klx-tekst p{margin:0 0 8px}'
    + '.klx-tekst ul{margin:0;padding-left:18px;display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;font-size:14px}.klx-tekst li b{color:#4C2E52}'
    + '.klx-vlak{text-align:left}.klx-vlak h2{margin:12px 0 8px;font-size:23px;line-height:1.25}.klx-vlak p{margin:0 0 16px;color:var(--ink-2);line-height:1.55;font-size:14.5px}'
    + '.klx-icoon{display:inline-grid;place-items:center;width:48px;height:48px;border-radius:14px;background:var(--accent-soft);color:#4C2E52}'
    + '.klx-opties{display:grid;gap:10px}.klx-optie{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:13px 16px;border:1px solid var(--line-2);border-radius:14px;background:var(--surface);font:inherit;color:var(--ink);cursor:pointer;transition:border-color .15s,background .15s}'
    + '.klx-optie b{font-size:15px}.klx-optie small{font-size:13px;color:var(--muted)}.klx-optie:hover,.klx-optie:focus-visible{border-color:#4C2E52;background:var(--accent-soft);outline:none}'
    + '.klx-optie.nee b{color:var(--ink-2)}.klx-vlak .klx-later{margin:14px 0 0;font-size:12.5px;color:var(--muted)}'
    + '.klx-niet{max-width:560px;margin:40px auto;text-align:center}.klx-niet h1{margin:14px 0 8px}.klx-niet p{color:var(--ink-2)}.klx-niet .btnrow{justify-content:center;margin-top:18px}'
    + '.nd-kaart{container-type:inline-size}.nd-kaart-meta{flex-wrap:nowrap!important;gap:6px}'
    + '.nd-tag{white-space:nowrap!important;font-size:clamp(7.5px,3.1cqw,10.5px)!important;letter-spacing:.06em;padding:3px clamp(5px,2.2cqw,8px)}'
    + '.nd-meta-r{white-space:nowrap!important;font-size:clamp(9px,3.7cqw,12.5px)!important}'
    + '.nd-kaart-tekst{font-size:clamp(11px,4cqw,13.5px)}'
        + '@media(max-width:760px){.klx-uitleg{grid-template-columns:1fr}.klx-tekst ul{grid-template-columns:1fr}}';
  document.head.appendChild(css);
  /* Doe je mee, dan wordt je score ook bijgehouden als je het klassement niet open hebt. */
  if(keus() !== 'uit'){ try{ klVerbind(); }catch(e){} }
  try{ render(); }catch(e){}
  return true;
}
function probeer(n){ if(!installeer() && n < 40) setTimeout(function(){ probeer(n + 1); }, 100); }
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ probeer(0); });
else probeer(0);

/* Vangnet: lukt het inladen van een lesbestand een keer niet (bijvoorbeeld net tijdens
   een update), dan wordt het opnieuw opgehaald en de stof alsnog toegevoegd. */
function lesVangnet(poging){
  var nodig = {les0:'i0doel', les1:'hhdoel', les2:'ihdoel', les3:'andoel', les4:'hxdoel', les7:'hfdoel', les8:'shcvdoel', les9:'shobdoel', les10:'shdidoel'};
  var v = window.VPAZ_INHOUD || {}, mist = [], f;
  for(f in nodig) if(!v[nodig[f]]) mist.push(f);
  if(!mist.length || poging > 3) return;
  var open = mist.length;
  mist.forEach(function(f){
    var sc = document.createElement('script');
    sc.src = 'js/lessen/' + f + '.js?r=' + Date.now();
    sc.onload = sc.onerror = function(){
      if(--open) return;
      try{ if(typeof inhUitBestand === 'function') inhUitBestand(); }catch(e){}
      setTimeout(function(){ lesVangnet(poging + 1); }, 1500 * (poging + 1));
    };
    document.head.appendChild(sc);
  });
}
setTimeout(function(){ lesVangnet(0); }, 600);
})();
