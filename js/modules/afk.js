/* Klikbare afkortingen: klik op een afkorting in de leesstof en zie wat hij betekent. Bewaren met de ster. Bron: scripts/afk_js (VPAZ). */
(function(){
var A={
 'HMV':['Hartminuutvolume','De hoeveelheid bloed die het hart per minuut rondpompt. HMV = hartfrequentie (HF) x slagvolume (SV). Normaal ongeveer 5 liter per minuut.'],
 'CO':['Cardiac output','Engelse naam voor het hartminuutvolume (HMV): hoeveel bloed het hart per minuut rondpompt.'],
 'SV':['Slagvolume','De hoeveelheid bloed die de kamer per hartslag uitpompt. Normaal ongeveer 70 ml.'],
 'HF':['Hartfrequentie','Het aantal hartslagen per minuut.'],
 'MAP':['Gemiddelde arteriële druk','De gemiddelde druk in de slagaders tijdens één hartslag: (bovendruk + 2 x onderdruk) : 3. Onder 65 mmHg krijgen organen te weinig bloed.'],
 'SVR':['Systemische vaatweerstand','De weerstand die de vaten van de grote circulatie bieden. Nauwe vaten: hoge SVR. Wijde vaten: lage SVR.'],
 'CVD':['Centraal veneuze druk','De druk in de grote holle ader vlak bij het hart. Zegt iets over de vulling en over stuwing voor het rechterhart.'],
 'EF':['Ejectiefractie','Het percentage bloed dat de linker kamer per slag uitpompt. Normaal 50 tot 70 procent.'],
 'HFrEF':['Hartfalen met verminderde ejectiefractie','Systolisch hartfalen: de kamer knijpt slecht, de EF is lager dan 40 procent.'],
 'HFmrEF':['Hartfalen met licht verminderde ejectiefractie','De EF ligt tussen 40 en 49 procent.'],
 'HFpEF':['Hartfalen met behouden ejectiefractie','Diastolisch hartfalen: de kamer is stijf en vult slecht, de EF is 50 procent of meer.'],
 'EDV':['Einddiastolisch volume','De hoeveelheid bloed in de kamer aan het eind van de vulling, vlak voor het knijpen.'],
 'ESV':['Eindsystolisch volume','De hoeveelheid bloed die na het knijpen nog in de kamer achterblijft.'],
 'BNP':['B-type natriuretisch peptide','Een stof die de hartkamers afgeven als ze worden uitgerekt. Een hoog BNP in het bloed past bij hartfalen.'],
 'RAAS':['Renine-angiotensine-aldosteronsysteem','Hormoonsysteem van de nieren dat de vaten nauwer maakt en zout en water vasthoudt, zodat de bloeddruk stijgt.'],
 'ADH':['Antidiuretisch hormoon','Hormoon uit de hypofyse waardoor de nieren water vasthouden. Er wordt minder urine gemaakt.'],
 'ACE':['Angiotensine-converterend enzym','Enzym in het RAAS. Een ACE-remmer remt dit enzym: de vaten worden wijder en er wordt minder vocht vastgehouden.'],
 'ECG':['Elektrocardiogram','Een hartfilmpje: een registratie van de elektrische activiteit van het hart.'],
 'PCI':['Percutane coronaire interventie','Dotterbehandeling: een vernauwde kransslagader wordt via een katheter opengemaakt, vaak met een stent.'],
 'CABG':['Coronary artery bypass graft','Bypassoperatie: een omleiding om een vernauwde kransslagader heen.'],
 'ICD':['Implanteerbare cardioverter-defibrillator','Een kastje onder de huid dat een gevaarlijk hartritme herkent en met een schok herstelt.'],
 'LVAD':['Left ventricular assist device','Een steunhart: een pompje dat de linker kamer helpt het bloed rond te pompen.'],
 'NSAID':['Non-steroidal anti-inflammatory drug','Ontstekingsremmende pijnstiller, zoals ibuprofen of diclofenac. Houdt zout en vocht vast: slecht bij hartfalen.'],
 'NYHA':['New York Heart Association','Indeling van hartfalen in klasse I tot IV, naar hoeveel klachten iemand heeft bij inspanning.'],
 'IC':['Intensive care','Afdeling voor patiënten die intensieve bewaking en ondersteuning van vitale functies nodig hebben.'],
 'CCU':['Coronary care unit','Hartbewaking: afdeling voor patiënten met ernstige hartproblemen.'],
 'MODS':['Multiple organ dysfunction syndrome','Falen van meerdere organen tegelijk, bijvoorbeeld door langdurige Shock.'],
 'SIRS':['Systemic inflammatory response syndrome','Een ontstekingsreactie in het hele lichaam, gemeten met temperatuur, pols, ademhaling en leukocyten.'],
 'SOFA':['Sequential organ failure assessment','Score die meet hoe goed zes orgaansystemen werken. Wordt gebruikt om sepsis vast te stellen.'],
 'MEWS':['Modified early warning score','Vroegsignaleringsscore: punten voor afwijkende vitale functies. Een hoge score betekent: arts waarschuwen.'],
 'ABCDE':['Airway, Breathing, Circulation, Disability, Exposure','Vaste volgorde om een acuut zieke patiënt te beoordelen: luchtweg, ademhaling, circulatie, bewustzijn en de rest van het lichaam.'],
 'GCS':['Glasgow Coma Scale','Score voor het bewustzijn: ogen openen, motoriek en verbale reactie (EMV). Van 3 tot 15.'],
 'IgE':['Immunoglobuline E','Antistof die bij een allergie op de mestcellen zit en bij contact met het allergeen histamine laat vrijkomen.'],
 'TNF':['Tumornecrosefactor','Een cytokine: ontstekingsstof die afweercellen afgeven, onder andere bij sepsis.'],
 'NO':['Stikstofmonoxide','Gas dat het endotheel maakt. Het laat de spierlaag van de vaten ontspannen, zodat de vaten wijder worden.'],
 'DIS':['Diffuse intravasale stolling','Ontspoorde stolling: overal kleine stolsels, waarna de stollingsfactoren opraken en bloedingen ontstaan.'],
 'DVT':['Diepe veneuze trombose','Een stolsel in een diepe ader, meestal in het been. Kan losschieten en een longembolie geven.'],
 'DOAC':['Direct werkend oraal anticoagulans','Antistollingsmiddel in tabletvorm, zoals apixaban of rivaroxaban.'],
 'IVC':['Inferior vena cava','De onderste holle ader, die bloed uit de onderste helft van het lichaam naar het hart brengt.'],
 'CT':['Computertomografie','Een scan met röntgenstraling die dwarsdoorsneden van het lichaam maakt.'],
 'CTA':['CT-angiografie','Een CT-scan met contrastvloeistof om de bloedvaten in beeld te brengen.'],
 'MRI':['Magnetic resonance imaging','Een scan met een sterke magneet in plaats van röntgenstraling.'],
 'VIP':['Ventilate, Infuse, Pump','Volgorde bij de behandeling van Shock: zuurstof en ademhaling, vullen, en de pompfunctie ondersteunen.'],
 'NaCl':['Natriumchloride','Keukenzout. NaCl 0,9 procent is een veelgebruikte infuusvloeistof (fysiologisch zout).'],
 'ATP':['Adenosinetrifosfaat','De energiedrager van de cel. Met zuurstof maakt de cel veel ATP, zonder zuurstof weinig.'],
 'COPD':['Chronic obstructive pulmonary disease','Chronische longziekte met vernauwde luchtwegen, zoals chronische bronchitis en longemfyseem.'],
 'CPAP':['Continuous positive airway pressure','Beademing of ondersteuning met een continue overdruk, zodat de longblaasjes open blijven.'],
 'PEEP':['Positive end-expiratory pressure','Een overdruk aan het eind van de uitademing, zodat de longblaasjes niet dichtvallen.'],
 'PaCO':['Partiële druk van koolstofdioxide in het arteriële bloed','Zegt hoe goed de longen CO2 afvoeren. Normaal 4,7 tot 6,0 kPa.'],
 'PaO':['Partiële druk van zuurstof in het arteriële bloed','Hoeveel zuurstof er in het slagaderlijk bloed is opgelost. Normaal 10 tot 13 kPa.'],
 'FiO':['Fractie ingeademde zuurstof','Het deel zuurstof in de ingeademde lucht. Kamerlucht is 21 procent.'],
 'SpO':['Perifere zuurstofsaturatie','Saturatie gemeten met een saturatiemeter aan de vinger: hoeveel procent van het hemoglobine zuurstof draagt.'],
 'MCV':['Mean corpuscular volume','De gemiddelde grootte van de rode bloedcellen. Wordt gebruikt om anemie in te delen.'],
 'EPO':['Erytropoëtine','Hormoon uit de nier dat het beenmerg aanzet om meer rode bloedcellen te maken.'],
 'HbS':['Hemoglobine S','Afwijkend hemoglobine bij sikkelcelziekte.'],
 'HbCO':['Carboxyhemoglobine','Hemoglobine waaraan koolmonoxide vastzit. Dat hemoglobine kan geen zuurstof meer vervoeren.'],
 'CZS':['Centraal zenuwstelsel','De hersenen en het ruggenmerg.'],
 'PZS':['Perifeer zenuwstelsel','Alle zenuwen buiten de hersenen en het ruggenmerg.'],
 'GABA':['Gamma-aminoboterzuur','De belangrijkste remmende neurotransmitter in de hersenen.'],
 'MAO':['Monoamineoxidase','Enzym dat neurotransmitters zoals serotonine, dopamine en noradrenaline afbreekt.'],
 'COMT':['Catechol-O-methyltransferase','Enzym dat dopamine, noradrenaline en adrenaline afbreekt.'],
 'SERT':['Serotoninetransporter','Eiwit dat serotonine terugpompt in de presynaptische cel.'],
 'HNP':['Hernia nuclei pulposi','Hernia: de kern van een tussenwervelschijf puilt uit en drukt op een zenuwwortel.'],
 'CVA':['Cerebrovasculair accident','Beroerte: een herseninfarct of hersenbloeding.'],
 'TSH':['Thyroïdstimulerend hormoon','Hormoon uit de hypofyse dat de schildklier aanzet.'],
 'LH':['Luteïniserend hormoon','Hormoon uit de hypofyse dat de eierstokken of de zaadballen aanstuurt.'],
 'FSH':['Follikelstimulerend hormoon','Hormoon uit de hypofyse dat de eicel- en zaadcelrijping aanstuurt.'],
 'ITP':['Immuuntrombocytopenie','Het lichaam maakt antistoffen tegen de eigen bloedplaatjes, waardoor er te weinig zijn.'],
 'TF':['Tissue factor','Weefselfactor: start de extrinsieke route van de stolling.'],
 'PT':['Protrombinetijd','Bloedtest die vooral de extrinsieke route van de stolling meet.'],
 'DNA':['Desoxyribonucleïnezuur','Het erfelijk materiaal in de celkern.'],
 'AV':['Atrioventriculair','Tussen boezem en kamer, zoals de AV-kleppen en de AV-knoop.'],
 'RATT':['Restless, Anxiety, Tachycardia, Tachypnea','Ezelsbruggetje voor de vroege tekenen van hypoxie: onrust, angst, een snelle pols en een snelle ademhaling.'],
 'BEDC':['Bradycardia, Extreme restlessness, Dyspnea, Cyanosis','Ezelsbruggetje voor de late tekenen van hypoxie: een trage pols, extreme onrust, zware benauwdheid en een blauwe huid.']
};
var CO_KOOL=['Koolmonoxide','Giftig gas dat zich veel sterker aan hemoglobine bindt dan zuurstof. Daardoor kan het bloed minder zuurstof vervoeren.'];
var KEY='vpaz-afk-bewaard', bewaard=[];
try{ bewaard=JSON.parse(localStorage.getItem(KEY)||'[]')||[]; }catch(e){ bewaard=[]; }
function opslaan(){ try{ localStorage.setItem(KEY, JSON.stringify(bewaard)); }catch(e){} tel(); }
var keys=Object.keys(A).sort(function(a,b){return b.length-a.length;});
var RE=new RegExp('(^|[^A-Za-z0-9À-ÿ_-])('+keys.join('|')+')(?![A-Za-z0-9À-ÿ_])','g');
var SKIP='button,.opt,.optgrid,.lv-kaart,.sl-kaart,.sl-bak,svg,script,style,input,textarea,select,a,.afk-k,.afk-pop,.afk-lijst,h1,h2,h3,h4,.caps,.kruimel,.leeskopje,.bgx-rk,.bgx-it,.feedback,.waarom-rij';
var css=document.createElement('style');
css.textContent='.afk-k{border-bottom:1.5px dotted #7B5299;cursor:pointer;border-radius:3px;transition:background .15s}'+
'.afk-k:hover,.afk-k:focus{background:var(--accent-soft,#efe7f2);outline:none}.afk-k.bw{border-bottom-style:solid}'+
'.afk-pop{position:absolute;z-index:9999;width:320px;background:var(--surface,#fff);color:var(--ink,#2b2230);border:1px solid var(--line,#e4dce7);border-radius:14px;box-shadow:0 12px 32px rgba(40,20,50,.18);padding:16px 18px 14px;font-size:14.5px;line-height:1.5}'+
'.afk-pop .afk-kop{display:flex;align-items:center;gap:10px;margin-bottom:4px}.afk-pop .afk-ab{font-size:12px;font-weight:700;letter-spacing:.06em;background:#4C2E52;color:#fff;border-radius:999px;padding:3px 10px}'+
'.afk-pop b.afk-term{display:block;font-size:16px;color:#4C2E52;margin:6px 0 4px}.afk-pop p{margin:0}'+
'.afk-pop .afk-voet{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid var(--line,#e4dce7)}'+
'.afk-pop .afk-ster,.afk-lijst .afk-ster{border:1px solid var(--line,#e4dce7);background:transparent;border-radius:999px;padding:5px 12px;font:inherit;font-size:13px;font-weight:600;color:#4C2E52;cursor:pointer}'+
'.afk-pop .afk-ster.aan{background:#4C2E52;color:#fff;border-color:#4C2E52}.afk-pop .afk-alle{background:none;border:0;color:#7B5299;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;padding:0}'+
'.afk-pop .afk-x{margin-left:auto;background:none;border:0;font-size:18px;line-height:1;color:var(--muted,#7a6f7e);cursor:pointer}'+
'.afk-tab{position:fixed;top:14px;right:18px;z-index:900;background:#4C2E52;color:#fff;border:0;border-radius:999px;padding:7px 14px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 4px 14px rgba(40,20,50,.2)}'+
'.afk-achter{position:fixed;inset:0;background:rgba(30,15,35,.35);z-index:9998;display:grid;place-items:center}'+
'.afk-lijst{background:var(--surface,#fff);color:var(--ink,#2b2230);border-radius:16px;width:min(560px,92vw);max-height:80vh;overflow:auto;padding:22px 24px;box-shadow:0 20px 50px rgba(40,20,50,.25)}'+
'.afk-lijst h3{margin:0 0 4px;color:#4C2E52;font-size:20px}.afk-lijst .afk-sub{margin:0 0 14px;color:var(--muted,#7a6f7e);font-size:14px}'+
'.afk-rij{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:start;padding:12px 0;border-top:1px solid var(--line,#e4dce7)}'+
'.afk-rij .afk-ab{font-size:12px;font-weight:700;background:#4C2E52;color:#fff;border-radius:999px;padding:3px 10px;margin-top:2px}.afk-rij b{color:#4C2E52}.afk-rij p{margin:2px 0 0;font-size:14px}'+
'.afk-leeg{padding:12px 0;color:var(--muted,#7a6f7e)}';
document.head.appendChild(css);
function uitleg(k){
  if(k==='CO'){ var m=document.getElementById('midden'); if(m && /koolmonoxide/i.test(m.textContent) && !/hartminuutvolume/i.test(m.textContent)) return CO_KOOL; }
  return A[k];
}
function wikkel(root){
  if(!root) return;
  var w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
    if(!n.nodeValue || !/[A-Z]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
    var p=n.parentElement; if(!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; }});
  var lijst=[],n; while((n=w.nextNode())) lijst.push(n);
  /* Dani: per pagina alleen de eerste keer dat een afkorting voorkomt een stippellijn. */
  var al={}; root.querySelectorAll('.afk-k[data-afk]').forEach(function(x){ al[x.dataset.afk]=1; });
  lijst.forEach(function(t){
    var s=t.nodeValue; RE.lastIndex=0; if(!RE.test(s)) return; RE.lastIndex=0;
    var f=document.createDocumentFragment(), last=0, m;
    while((m=RE.exec(s))){
      if(al[m[2]]) continue; al[m[2]]=1;
      var start=m.index+m[1].length;
      if(start>last) f.appendChild(document.createTextNode(s.slice(last,start)));
      var sp=document.createElement('span'); sp.className='afk-k'+(bewaard.indexOf(m[2])>=0?' bw':''); sp.setAttribute('role','button'); sp.tabIndex=0;
      sp.dataset.afk=m[2]; sp.title='Wat betekent '+m[2]+'?'; sp.textContent=m[2]; f.appendChild(sp);
      last=start+m[2].length;
    }
    if(last<s.length) f.appendChild(document.createTextNode(s.slice(last)));
    if(!last) return;
    t.parentNode.replaceChild(f,t);
  });
}
/* Begrippen in de leesstof: woord -> sleutel in de begrippenlijst (GLOS). */
var B={'lippenademhaling':'lippen','diepe veneuze trombose':'dvt'};
var RE2=new RegExp('(^|[^A-Za-zÀ-ÿ])('+Object.keys(B).join('|')+')(?![A-Za-zÀ-ÿ])','gi');
function kaal(h){ var d=document.createElement('div'); d.innerHTML=h||''; return d.textContent; }
function bwB(k){ return !!(typeof S!=='undefined' && S && S.bewaardBegrip && S.bewaardBegrip[k]); }
function wikkelB(root){
  if(!root || typeof GLOS==='undefined') return;
  var w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:function(n){
    if(!n.nodeValue) return NodeFilter.FILTER_REJECT; RE2.lastIndex=0; if(!RE2.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
    var p=n.parentElement; if(!p || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT; }});
  var lijst=[],n; while((n=w.nextNode())) lijst.push(n);
  var al={}; root.querySelectorAll('.afk-k[data-bg]').forEach(function(x){ al[x.dataset.bg]=1; });
  lijst.forEach(function(t){
    var s=t.nodeValue, f=document.createDocumentFragment(), last=0, m; RE2.lastIndex=0;
    while((m=RE2.exec(s))){
      var k=B[m[2].toLowerCase()]; if(!k || !GLOS[k] || al[k]) continue; al[k]=1;
      var start=m.index+m[1].length;
      if(start>last) f.appendChild(document.createTextNode(s.slice(last,start)));
      var sp=document.createElement('span'); sp.className='afk-k afk-bg'+(bwB(k)?' bw':''); sp.setAttribute('role','button'); sp.tabIndex=0;
      sp.dataset.bg=k; sp.title='Wat betekent '+m[2]+'?'; sp.textContent=m[2]; f.appendChild(sp);
      last=start+m[2].length;
    }
    if(!last) return;
    if(last<s.length) f.appendChild(document.createTextNode(s.slice(last)));
    t.parentNode.replaceChild(f,t);
  });
}
function toonB(el){
  sluit(); var k=el.dataset.bg, g=(typeof GLOS!=='undefined')&&GLOS[k]; if(!g) return;
  pop=document.createElement('div'); pop.className='afk-pop'; pop.setAttribute('role','dialog');
  var aan=bwB(k);
  pop.innerHTML='<div class="afk-kop"><span class="afk-ab">Begrip</span><button class="afk-x" aria-label="Sluiten">×</button></div><b class="afk-term"></b><p class="afk-tekst"></p>'+
    '<div class="afk-voet"><button class="afk-ster'+(aan?' aan':'')+'">'+(aan?'★ Bewaard':'☆ Bewaren')+'</button><button class="afk-alle">Naar de begrippenlijst</button></div>';
  pop.querySelector('.afk-term').textContent=kaal(g.t); pop.querySelector('.afk-tekst').textContent=kaal(g.d);
  document.body.appendChild(pop);
  var r=el.getBoundingClientRect(), x=r.left+window.scrollX, y=r.bottom+window.scrollY+8, bw=pop.offsetWidth, bh=pop.offsetHeight;
  if(x+bw>window.scrollX+document.documentElement.clientWidth-12) x=window.scrollX+document.documentElement.clientWidth-bw-12;
  if(r.bottom+8+bh>window.innerHeight-8 && r.top-8-bh>0) y=r.top+window.scrollY-bh-8;
  pop.style.left=Math.max(8,x)+'px'; pop.style.top=y+'px';
  pop.querySelector('.afk-x').onclick=sluit;
  pop.querySelector('.afk-ster').onclick=function(e){ e.stopPropagation(); if(!S.bewaardBegrip) S.bewaardBegrip={}; if(S.bewaardBegrip[k]) delete S.bewaardBegrip[k]; else S.bewaardBegrip[k]=true; try{ bewaar(); }catch(e2){} tel();
    document.querySelectorAll('.afk-bg').forEach(function(x){ x.classList.toggle('bw', bwB(x.dataset.bg)); }); toonB(el); };
  pop.querySelector('.afk-alle').onclick=function(e){ e.stopPropagation(); sluit(); S.scherm='begrippen'; S.begrip=k; try{ bewaar(); render(); window.scrollTo({top:0}); }catch(e3){} };
}
var pop=null;
function sluit(){ if(pop){ pop.remove(); pop=null; } }
function toon(el){
  sluit(); var k=el.dataset.afk, u=uitleg(k); if(!u) return;
  pop=document.createElement('div'); pop.className='afk-pop'; pop.setAttribute('role','dialog');
  var aan=bewaard.indexOf(k)>=0;
  pop.innerHTML='<div class="afk-kop"><span class="afk-ab"></span><button class="afk-x" aria-label="Sluiten">×</button></div><b class="afk-term"></b><p class="afk-tekst"></p>'+
    '<div class="afk-voet"><button class="afk-ster'+(aan?' aan':'')+'">'+(aan?'★ Bewaard':'☆ Bewaren')+'</button><button class="afk-alle">Mijn begrippen ('+totaal()+')</button></div>';
  pop.querySelector('.afk-ab').textContent=k; pop.querySelector('.afk-term').textContent=u[0]; pop.querySelector('.afk-tekst').textContent=u[1];
  document.body.appendChild(pop);
  var r=el.getBoundingClientRect(), x=r.left+window.scrollX, y=r.bottom+window.scrollY+8;
  var bw=pop.offsetWidth, bh=pop.offsetHeight;
  if(x+bw>window.scrollX+document.documentElement.clientWidth-12) x=window.scrollX+document.documentElement.clientWidth-bw-12;
  if(r.bottom+8+bh>window.innerHeight-8 && r.top-8-bh>0) y=r.top+window.scrollY-bh-8;
  pop.style.left=Math.max(8,x)+'px'; pop.style.top=y+'px';
  pop.querySelector('.afk-x').onclick=sluit;
  pop.querySelector('.afk-ster').onclick=function(e){ e.stopPropagation(); wissel(k); toon(el); };
  pop.querySelector('.afk-alle').onclick=function(e){ e.stopPropagation(); sluit(); lijst(); };
}
function wissel(k){
  var i=bewaard.indexOf(k); if(i>=0) bewaard.splice(i,1); else bewaard.push(k);
  opslaan();
  document.querySelectorAll('.afk-k').forEach(function(s){ s.classList.toggle('bw', bewaard.indexOf(s.dataset.afk)>=0); });
}
function bgBewaard(){ var uit=[]; try{ if(typeof S!=='undefined'&&S&&S.bewaardBegrip&&typeof GLOS!=='undefined') for(var k in S.bewaardBegrip) if(S.bewaardBegrip[k]&&GLOS[k]) uit.push(k); }catch(e){} return uit; }
function totaal(){ return bewaard.length+bgBewaard().length; }
function lijst(){
  var a=document.createElement('div'); a.className='afk-achter';
  var h='<div class="afk-lijst" role="dialog"><h3>Mijn begrippen</h3><p class="afk-sub">Afkortingen en begrippen die je hebt bewaard. Ze staan ook in de begrippenlijst onder Mijn begrippen.</p>';
  if(!totaal()) h+='<div class="afk-leeg">Je hebt nog geen begrippen bewaard.</div>';
  h+='<div class="afk-rijen"></div><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px"><button class="afk-ster afk-naar">Naar de begrippenlijst</button><button class="afk-ster afk-dicht">Sluiten</button></div></div>';
  a.innerHTML=h;
  var rijen=a.querySelector('.afk-rijen');
  bewaard.slice().sort().forEach(function(k){
    var u=A[k]||[k,'']; var r=document.createElement('div'); r.className='afk-rij';
    r.innerHTML='<span class="afk-ab"></span><div><b></b><p></p></div><button class="afk-ster" title="Weghalen">Weghalen</button>';
    r.querySelector('.afk-ab').textContent=k; r.querySelector('b').textContent=u[0]; r.querySelector('p').textContent=u[1];
    r.querySelector('button').onclick=function(){ wissel(k); r.remove(); };
    rijen.appendChild(r);
  });
  bgBewaard().forEach(function(k){
    var g=GLOS[k]; var r=document.createElement('div'); r.className='afk-rij';
    r.innerHTML='<span class="afk-ab">Begrip</span><div><b></b><p></p></div><button class="afk-ster" title="Weghalen">Weghalen</button>';
    r.querySelector('b').textContent=kaal(g.t); r.querySelector('p').textContent=kaal(g.d);
    r.querySelector('button').onclick=function(){ delete S.bewaardBegrip[k]; try{ bewaar(); }catch(e){} r.remove(); tel(); };
    rijen.appendChild(r);
  });
  a.onclick=function(e){ if(e.target===a || e.target.classList.contains('afk-dicht')) a.remove();
    if(e.target.classList.contains('afk-naar')){ a.remove(); S.scherm='begrippen'; S.bgxMijn=true; try{ bewaar(); render(); window.scrollTo({top:0}); }catch(e2){} } };
  document.body.appendChild(a);
}
window.VPAZ_AFK={bewaard:function(){return bewaard.slice();},is:function(k){return bewaard.indexOf(k)>=0;},uitleg:function(k){return A[k];},wissel:function(k){wissel(k);}};
var tab=null;
function tel(){
  if(!tab){ tab=document.createElement('button'); tab.className='afk-tab'; tab.onclick=function(e){ e.stopPropagation(); sluit(); lijst(); }; document.body.appendChild(tab); }
  var n=totaal(); tab.textContent='★ Mijn begrippen ('+n+')'; var leren=(typeof S!=='undefined'&&S&&S.scherm==='onderdeel'); tab.style.display=(n&&leren)?'':'none';
}
document.addEventListener('click',function(e){
  var t=e.target.closest && e.target.closest('.afk-k');
  if(t){ e.preventDefault(); e.stopPropagation(); if(t.dataset.bg) toonB(t); else toon(t); return; }
  if(pop && !e.target.closest('.afk-pop')) sluit();
},true);
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){ sluit(); var a=document.querySelector('.afk-achter'); if(a) a.remove(); }
  if((e.key==='Enter'||e.key===' ') && document.activeElement && document.activeElement.classList.contains('afk-k')){ e.preventDefault(); if(document.activeElement.dataset.bg) toonB(document.activeElement); else toon(document.activeElement); }
});
var bezig=null;
function plan(){ if(bezig) return; bezig=setTimeout(function(){ bezig=null; tel(); var m=document.getElementById('midden'); if(typeof S==='undefined' || S.scherm==='onderdeel') { wikkel(m||document.body); wikkelB(m||document.body); } else if(m) m.querySelectorAll('.afk-k').forEach(function(x){ x.replaceWith(document.createTextNode(x.textContent)); }); },60); }
function start(){
  tel(); plan();
  var m=document.getElementById('midden')||document.body;
  new MutationObserver(function(){ sluit(); plan(); }).observe(m,{childList:true,subtree:true});
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
