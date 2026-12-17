/* Mobiele weergave: de telefoonregels stonden op 0px en deden dus nooit mee. Hier krijgen ze weer een echte grens. */
(function(){
  var GRENS='760px', re=/max-width:\s*0px/g, reMin=/min-width:\s*0px/g;
  var mm=window.matchMedia&&window.matchMedia.bind(window);
  if(mm){window.matchMedia=function(q){return mm(String(q).replace(re,'max-width:'+GRENS).replace(reMin,'min-width:761px'));};}
  function loop(regels){
    if(!regels)return;
    for(var i=0;i<regels.length;i++){
      var r=regels[i];
      if(r.media&&re.test(r.media.mediaText)){re.lastIndex=0;r.media.mediaText=r.media.mediaText.replace(re,'max-width: '+GRENS);}
      re.lastIndex=0;
      /* de desktopregels (zijmenu, zoekvak rechtsboven) stonden op min-width:0px en golden dus ook op de telefoon */
      if(r.media&&reMin.test(r.media.mediaText)){reMin.lastIndex=0;r.media.mediaText=r.media.mediaText.replace(reMin,'min-width: 761px');}
      reMin.lastIndex=0;
      if(r.cssRules)loop(r.cssRules);
    }
  }
  function fix(){
    for(var i=0;i<document.styleSheets.length;i++){
      try{loop(document.styleSheets[i].cssRules);}catch(e){}
    }
    try{window.dispatchEvent(new Event('resize'));}catch(e){}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fix);}else{fix();}
  window.addEventListener('load',fix);
})();
/* Op de telefoon: de lessen als een rij om opzij te vegen, en de welkomstkaart compacter. */
(function(){
  var klein=window.matchMedia('(max-width:760px)');
  function tag(){
    if(!klein.matches||!document.body)return;
    var alle=document.body.getElementsByTagName('*'),blad=[];
    for(var i=0;i<alle.length;i++){var e=alle[i];if(e.children.length===0&&/^\s*\d+\s+vragen\s*$/i.test(e.textContent||''))blad.push(e);}
    function tel(x){var n=0;for(var j=0;j<blad.length;j++)if(x.contains(blad[j]))n++;return n;}
    for(var k=0;k<blad.length;k++){
      var el=blad[k];
      while(el.parentElement&&el.parentElement!==document.body&&tel(el.parentElement)===1)el=el.parentElement;
      var rij=el.parentElement;
      if(rij&&rij!==document.body&&tel(rij)>1&&el.querySelector('img,[style*="background"]')!==null||rij&&tel(rij)>1){
        el.classList.add('m-les');rij.classList.add('m-lesrij');
      }
    }
    var kop=document.body.querySelectorAll('h1,h2,h3');
    for(var h=0;h<kop.length;h++){
      if(/^\s*Welkom bij/i.test(kop[h].textContent||'')){
        var c=kop[h].parentElement;
        while(c&&c!==document.body&&!c.querySelector('button'))c=c.parentElement;
        if(c&&c!==document.body){
          c.classList.add('m-hero');
          /* ook de kaart eromheen met de foto: een paar niveaus omhoog zolang er geen lessen of groet in zit */
          var d=c;
          for(var lv=0;lv<5&&d.parentElement&&d.parentElement!==document.body;lv++){
            var heeftFoto=d.querySelector('img')||getComputedStyle(d).backgroundImage!=='none';
            if(heeftFoto)break;
            var p=d.parentElement;
            if(p.querySelector('h1,.m-les,.m-kaart,.m-lijst,.m-tegel,.m-vvv'))break;
            d=p;
          }
          if(!d.classList.contains('m-hero'))d.classList.add('m-hero');
        }
      }
    }
  }
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;tag();});}
  function start(){tag();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  if(klein.addEventListener)klein.addEventListener('change',plan);
})();
/* Op de telefoon: de vier tellers in een rij, statistieken inklapbaar, klassement als smalle balk. */
(function(){
  var klein=window.matchMedia('(max-width:760px)');
  var MERK={vvv:/^\s*Vraag van vandaag\s*$/i,stat:/^\s*Jouw statistieken\s*$/i,klas:/^\s*Doe mee met het klassement\s*$/i,
    tegel:/^\s*(Onderdelen\s*afgerond|Onderdelen\s*bezig|Vragen\s*gemaakt|Dagen\s*op\s*een\s*rij)\s*$/i,
    les:/^\s*\d+\s+vragen\s*$/i,welkom:/^\s*Welkom bij/i};
  var open=false;
  function sectie(blad,alle){
    var el=blad;
    while(el.parentElement&&el.parentElement!==document.body){
      var p=el.parentElement,ander=false;
      for(var i=0;i<alle.length;i++){if(alle[i]!==blad&&p.contains(alle[i])&&!el.contains(alle[i])){ander=true;break;}}
      if(ander)break;el=p;
    }
    return el;
  }
  /* alles in de statistiekenkaart behalve de kopregel krijgt een merkje, hoe diep het ook zit */
  function markeer(el,kop){
    for(var i=0;i<el.children.length;i++){
      var c=el.children[i];if(c===kop)continue;
      if(c.contains(kop))markeer(c,kop);
      else if(!c.classList.contains('m-verberg'))c.classList.add('m-verberg');
    }
  }
  function tag(){
    if(!document.body)return;
    var els=document.body.getElementsByTagName('*'),gevonden=[],soort=[];
    for(var i=0;i<els.length;i++){
      var e=els[i];if(e.children.length>2)continue;
      if(e.closest('.m-vs,.m-vvvkop,.m-vvk'))continue;
      var t=(e.textContent||'').replace(/\s+/g,' ');if(t.length>40)continue;
      for(var k in MERK){if(MERK[k].test(t)){
        var dubbel=false;for(var j=0;j<gevonden.length;j++)if(gevonden[j].contains(e)||e.contains(gevonden[j])){dubbel=true;if(e.contains(gevonden[j])){}break;}
        if(!dubbel){gevonden.push(e);soort.push(k);}break;}}
    }
    var tegels=[];
    for(var n=0;n<gevonden.length;n++){
      var s=soort[n];if(s==='les'||s==='welkom')continue;
      var root=sectie(gevonden[n],gevonden);
      if(s==='tegel'){root.classList.add('m-tegel');tegels.push(root);continue;}
      root.classList.add('m-'+s);
      if(s==='stat'&&!root.dataset.mKlap){
        root.dataset.mKlap='1';
        var binnen=root;while(binnen.children.length===1)binnen=binnen.children[0];
        var kop=gevonden[n];while(kop.parentElement&&kop.parentElement!==binnen)kop=kop.parentElement;
        kop.classList.add('m-statkop');binnen.classList.add('m-statbinnen');
        var pijl=document.createElement('span');pijl.className='m-pijl';pijl.setAttribute('aria-hidden','true');
        pijl.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
        kop.appendChild(pijl);
        kop.addEventListener('click',function(ev){
          if(!klein.matches)return;
          var b=ev.target.closest('button,a');if(b&&!b.classList.contains('m-pijl'))return;
          open=!open;var r=this.closest('.m-stat');if(r)r.classList.toggle('m-open',open);
        });
      }
      if(s==='stat'){
        if(root.classList.contains('m-open')!==open)root.classList.toggle('m-open',open);
        var kp=root.querySelector('.m-statkop');if(kp)markeer(root,kp);
      }
    }
    if(tegels.length>1){var rij=tegels[0].parentElement;var allemaal=true;for(var q=1;q<tegels.length;q++)if(tegels[q].parentElement!==rij)allemaal=false;if(allemaal&&rij)rij.classList.add('m-tegelrij');}
  }
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;tag();});}
  function start(){tag();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* App-volgorde op de telefoon: groet, tellers, verder leren, lessen, vraag van vandaag, statistieken, klassement. */
(function(){
  var VOLG=[['.m-groet',1],['.m-tegelrij',2],['.m-hero',3],['.m-lesrij',4],['.m-vvv',5],['.m-stat',6],['.m-klas',7]];
  function groet(){
    var h=document.body.querySelectorAll('h1');
    for(var i=0;i<h.length;i++){if(/^\s*Goe(de|ie)\s?(morgen|middag|avond|nacht|dag)/i.test(h[i].textContent||'')){
      if(!h[i].classList.contains('m-groet'))h[i].classList.add('m-groet');
      var nm=((h[i].textContent||'').split(',')[1]||'').trim(),ini=nm?nm.charAt(0).toUpperCase():'';
      if(h[i].getAttribute('data-i')!==ini)h[i].setAttribute('data-i',ini);
    }}
  }
  function orden(){
    if(!document.body)return;
    groet();
    var gevonden=[];
    for(var i=0;i<VOLG.length;i++){var n=document.body.querySelector(VOLG[i][0]);if(n)gevonden.push([n,VOLG[i][1]]);}
    if(gevonden.length<3)return;
    var bak=gevonden[0][0];
    while(bak&&!gevonden.every(function(g){return bak.contains(g[0]);}))bak=bak.parentElement;
    if(!bak||bak===document.body||bak===document.documentElement)return;
    var vast=new Map();
    gevonden.forEach(function(g){var n=g[0];while(n.parentElement&&n.parentElement!==bak)n=n.parentElement;
      vast.set(n,Math.min(vast.has(n)?vast.get(n):99,g[1]));});
    var c=bak.children,dragen=8;
    for(var j=c.length-1;j>=0;j--){
      var el=c[j];
      if(vast.has(el))dragen=vast.get(el);
      if(el.style.getPropertyValue('--m-volg')!==String(dragen))el.style.setProperty('--m-volg',dragen);
    }
    if(!bak.classList.contains('m-stapel'))bak.classList.add('m-stapel');
  }
  var wacht=false;
  /* uitgezet: het herschikken maakte de pagina breder dan het scherm. Alleen de groet krijgt nog zijn klasse. */
  function start(){groet();new MutationObserver(function(){groet();}).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  void orden;
})();
/* Op de telefoon: lessen en oefenblokken als compacte rijen, zoals in een leerapp. */
(function(){
  var TAG=/^\s*(LES\s+\d+|START HIER|OEFENEN|NASLAG|HERHALEN|EXTRA|TOETS)\s*$/i;
  var SPEEL='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
  var PIJLR='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
  function tekst(el){return (el.textContent||'').replace(/\s+/g,' ').trim();}
  function blad(kaart,re){var a=kaart.getElementsByTagName('*');for(var i=0;i<a.length;i++){var e=a[i];if(e.closest('.m-rij'))continue;if(e.children.length===0&&re.test(tekst(e)))return tekst(e);}return '';}
  function plaatje(kaart){
    var img=kaart.querySelector('img');if(img&&!img.closest('.m-rij'))return img.currentSrc||img.src;
    var a=kaart.getElementsByTagName('*');
    for(var i=0;i<a.length;i++){if(a[i].closest('.m-rij'))continue;var b=getComputedStyle(a[i]).backgroundImage;if(b&&b.indexOf('url(')===0)return b.slice(4,-1).replace(/^["']|["']$/g,'');}
    return '';
  }
  function voortgang(kaart){
    var a=kaart.querySelectorAll('[style*="width"]');
    for(var i=0;i<a.length;i++){if(a[i].closest('.m-rij'))continue;var w=a[i].style.width;if(/%$/.test(w))return parseFloat(w)||0;}
    return 0;
  }
  function titel(kaart){
    var sel=['h1,h2,h3,h4,h5','.kaart-titel,[class*="titel"],[class*="title"]','b,strong'];
    for(var s=0;s<sel.length;s++){
      var h=kaart.querySelectorAll(sel[s]);
      for(var i=0;i<h.length;i++){var t=tekst(h[i]);if(!h[i].closest('.m-rij')&&t.length>2&&t.length<80&&!TAG.test(t)&&!/^\d+\s/.test(t))return t;}
    }
    return '';
  }
  function bouw(kaart,tag){
    var t=titel(kaart);if(!t)return;
    /* eigen namen voor lessen in de lijst */
    if(/^het zenuwstelsel$/i.test(t))t='Zenuwstelsel I';
    else if(/^zenuwstelsel ii\b/i.test(t))t='Zenuwstelsel II';
    var vragen=blad(kaart,/^\d+\s+(vragen|vraag|casussen|casus|begrippen|ziektebeelden|kaarten)$/i);
    var ond=blad(kaart,/^\d+\s+onderde(len|el)$/i);
    var stand=blad(kaart,/begonnen|afgerond|voltooid|bezig|klaar|^\d+%$/i);
    var pct=voortgang(kaart),src=plaatje(kaart);
    var sleutel=[t,tag,vragen,ond,stand,pct,src].join('|');
    kaart.__m={t:t,tag:tag,vragen:vragen,ond:ond,stand:stand,pct:pct,src:src};
    var rij=kaart.querySelector(':scope > .m-rij');
    if(rij&&rij.dataset.s===sleutel)return;
    if(!rij){rij=document.createElement('div');rij.className='m-rij';kaart.appendChild(rij);
      rij.addEventListener('click',function(ev){
        /* is de kaart zelf een knop of link, dan handelt die het tikken af; anders de eerste knop of link erin */
        if(kaart.matches('button,a,[role=button],[onclick]'))return;
        var doel=kaart.querySelector('button:not(.m-rij *):not(.pin-knop):not(.opd-herstart),a:not(.m-rij *),[role=button]:not(.m-rij *),[onclick]:not(.m-rij *)');
        if(doel){ev.stopPropagation();doel.click();}
      });
    }
    rij.dataset.s=sleutel;
    var boven=[tag.replace(/\s+/g,' ')];if(ond)boven.push(ond.toLowerCase());
    var onder=[];if(vragen)onder.push(vragen);if(stand)onder.push(stand);
    var e=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
    var tegel='';
    rij.innerHTML=(tegel||'<span class="m-duim"'+(src?' style="background-image:url(&quot;'+e(src)+'&quot;)"':'')+'></span>')+
      '<span class="m-tekst"><span class="m-label">'+e(boven.join(' · '))+'</span><b>'+e(t)+'</b>'+
      (onder.length?'<span class="m-meta">'+e(onder.join(' · '))+'</span>':'')+
      '<span class="m-balk"><i style="width:'+Math.max(0,Math.min(100,pct))+'%"></i></span></span>'+
      '<span class="m-speel">'+(/^(les|start)/i.test(tag)?SPEEL:PIJLR)+'</span>';
  }
  function ga(){
    if(!document.body)return;
    var alle=document.body.getElementsByTagName('*'),tags=[];
    for(var i=0;i<alle.length;i++){var el=alle[i];
      if(el.closest('.m-rij,.zij,.top,.tabbalk,.modaal,.rail'))continue;
      if(!TAG.test(tekst(el)))continue;
      var binnenste=true;for(var c=0;c<el.children.length;c++)if(TAG.test(tekst(el.children[c]))){binnenste=false;break;}
      if(binnenste)tags.push(el);}
    function tel(x){var n=0;for(var j=0;j<tags.length;j++)if(x.contains(tags[j]))n++;return n;}
    tags.forEach(function(tl){
      var k=tl;while(k.parentElement&&k.parentElement!==document.body&&tel(k.parentElement)===1)k=k.parentElement;
      if(!k.parentElement||k.parentElement===document.body)return;
      if(!titel(k))return;
      if(!k.classList.contains('m-kaart'))k.classList.add('m-kaart');
      if(!k.parentElement.classList.contains('m-lijst'))k.parentElement.classList.add('m-lijst');
      bouw(k,tekst(tl));
    });
    try{groepeer();}catch(err){}
  }
  /* ---- groepen per thema en de kaart 'Ga verder' ---- */
  /* gekleurde vlakken met een icoon, zoals 'My courses' in de inspiratie */
  var ICOON={
    les:'<path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/>',
    opd:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM8.5 13l2.5 2.5 4.5-5"/>',
    ziek:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/>',
    beg:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    overig:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2.5"/>'
  };
  function tegelVoor(t){
    var k=/opdracht|casus/i.test(t)?'opd':/ziekte/i.test(t)?'ziek':/begrip/i.test(t)?'beg':/les/i.test(t)?'les':'overig';
    var vul=k==='les'?' fill="currentColor" stroke="none"':' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
    return '<span class="m-duim m-icoontegel m-t-'+k+'"><svg width="26" height="26" viewBox="0 0 24 24"'+vul+'>'+ICOON[k]+'</svg></span>';
  }
  var LAGEN='<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/></svg>';
  var PIJL='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  var OPEN=null;
  function leesOpen(){if(OPEN)return OPEN;try{OPEN=JSON.parse(localStorage.getItem('m-groepen')||'{}')||{};}catch(e){OPEN={};}return OPEN;}
  function bewaarOpen(){try{localStorage.setItem('m-groepen',JSON.stringify(OPEN));}catch(e){}}
  function groepVan(t){
    if(/shock|sepsis|anafylax/i.test(t))return 'Shock';
    if(/hart|circul|bloeddruk|bloedvat|vaat|pomp/i.test(t))return 'Circulatie';
    if(/zenuw|brein|herse|neuro|pijn|sympathic|anesthe/i.test(t))return 'Zenuwstelsel';
    if(/long|adem|gaswissel|hypox|zuurstof/i.test(t))return 'Ademhaling';
    return 'Overig';
  }
  function zet(el,k,v){if(el.style.getPropertyValue(k)!==String(v))el.style.setProperty(k,String(v));}
  /* ---- de lessen op een eigen pagina ---- */
  var TERUG='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
  function verbergRest(bak){
    var el=bak;
    while(el&&el!==document.body&&el.parentElement){
      var p=el.parentElement;
      for(var i=0;i<p.children.length;i++){
        var c=p.children[i];
        if(c===el||c.classList.contains('m-lpverberg')||/^(SCRIPT|STYLE|LINK|TITLE)$/.test(c.tagName))continue;
        if(c.matches('.tabbalk,.zij,.modaal,.m-zoekachter,.zoekbalk,.lade-achter,#tip')||c.querySelector('.tabbalk,.zij,.modaal'))continue;
        c.classList.add('m-lpverberg');
      }
      el=p;
    }
  }
  function openLessen(bak){
    if(!window.matchMedia('(max-width:760px)').matches||!bak)return;
    window.__mScroll=window.scrollY||0;
    document.body.classList.add('m-lespagina');
    /* het dashboard staat vast (niet scrollen); deze pagina moet juist wel kunnen scrollen */
    document.body.classList.remove('m-vast');
    verbergRest(bak);
    window.scrollTo(0,0);
    plan();
  }
  function sluitLessen(herstel){
    if(!document.body.classList.contains('m-lespagina'))return;
    document.body.classList.remove('m-lespagina');
    var a=document.querySelectorAll('.m-lpverberg');for(var i=0;i<a.length;i++)a[i].classList.remove('m-lpverberg');
    plan();
    if(herstel)setTimeout(function(){window.scrollTo(0,window.__mScroll||0);},0);
  }
  /* tik je een les of de tabbalk aan, dan eerst de pagina netjes opruimen zodat het leerpad zelf verder kan */
  /* onthouden waar je vandaan kwam: uit de lessenlijst of van het dashboard */
  document.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    if(e.isTrusted&&t.closest('.tabbalk'))window.__mVanLessen=false;
    else if(t.closest('.m-kaart,.m-verder'))window.__mVanLessen=document.body.classList.contains('m-lespagina');
  },true);
  document.addEventListener('click',function(e){
    if(!document.body.classList.contains('m-lespagina'))return;
    var t=e.target;if(!t||!t.closest||t.closest('.m-terug'))return;
    if(t.closest('.m-kaart')||t.closest('.tabbalk'))sluitLessen(false);
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')sluitLessen(true);});
  /* naar rechts vegen op de lessenpagina of statistieken: terug naar het dashboard, zoals in een app */
  (function(){
    var sx=0,sy=0,st=0,actief=false;
    document.addEventListener('touchstart',function(e){
      var b=document.body;actief=false;
      if(e.touches.length!==1||!window.matchMedia('(max-width:760px)').matches)return;
      var g=document.querySelector('.m-groet'),opDash=g&&g.offsetParent!==null&&!b.classList.contains('m-lespagina')&&!b.classList.contains('m-statpagina');
      if(opDash)return;
      if(e.target&&e.target.closest&&e.target.closest('input,textarea,select,[contenteditable],input[type=range]'))return;
      if(b.classList.contains('m-vsopen')||b.classList.contains('m-zoekt'))return;
      sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();actief=true;
    },{passive:true});
    document.addEventListener('touchend',function(e){
      if(!actief)return;actief=false;
      var t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy);
      if(dx<70||dy>dx*0.6||Date.now()-st>800)return;
      var b=document.body;
      if(b.classList.contains('m-lespagina')){sluitLessen(true);return;}
      /* in een groep begrippen: terug naar de tegels */
      if(window.S && S.scherm === 'begrippen' && S.begripGroep){ S.begripGroep = ''; S.begrip = null; if(typeof render === 'function') render(); window.scrollTo(0, 0); return; }
      /* elke andere pagina (een les, opdrachten, ziektebeelden, begrippen, klassement): terug naar waar je vandaan kwam */
      if(!b.classList.contains('m-statpagina')){
        var terugNaarLessen=!!window.__mVanLessen;
        var thuis=document.querySelector('.tabbalk .tab:not(.m-zoektab):not(.m-extratab):not(.m-inhoudtab)');if(thuis)thuis.click();
        window.__mTab=null;
        if(terugNaarLessen){
          var n=0;(function probeer(){var gr=document.querySelector('.m-groet'),l=document.querySelector('.m-lijst > .m-lessen');
            if(l&&gr&&gr.offsetParent!==null){l.click();return;}
            /* staat er een venster 'Weet je zeker...?', dan wachten tot je kiest */
            if(document.body.classList.contains('m-dlg')){setTimeout(probeer,150);return;}
            if(++n<25)setTimeout(probeer,60);})();
        }
        return;
      }
      if(b.classList.contains('m-statpagina')){var d=document.querySelector('.tabbalk .tab:not(.m-zoektab):not(.m-extratab):not(.m-inhoudtab)');if(d)d.click();}
    },{passive:true});
  })();
  /* de foto van de VPAZ-welkomstkaart (die zelf op de telefoon verborgen is) */
  function vpazFoto(){
    var h=document.querySelector('.m-hero');if(!h)return '';
    var c=h;
    for(var i=0;i<6&&c&&c!==document.body;i++){
      if(c.querySelector('.m-lijst,.m-groet'))break;
      var img=c.querySelector('img');if(img&&(img.currentSrc||img.src))return img.currentSrc||img.src;
      var a=[c].concat(Array.prototype.slice.call(c.querySelectorAll('*')));
      for(var j=0;j<a.length;j++){var b=getComputedStyle(a[j]).backgroundImage;var m=b&&b.match(/url\(["']?([^"')]+)["']?\)/);if(m)return m[1];}
      c=c.parentElement;
    }
    return '';
  }
  function groepeer(){
    var lijsten=document.querySelectorAll('.m-lijst');
    for(var L=0;L<lijsten.length;L++){
      var bak=lijsten[L],kaarten=[];
      for(var c=0;c<bak.children.length;c++){var k=bak.children[c];if(k.classList.contains('m-kaart')&&k.__m)kaarten.push(k);}
      var isLes=kaarten.some(function(k){return /^(les|start)/i.test(k.__m.tag);});
      var kopEl=bak.previousElementSibling;if(kopEl&&kopEl.classList.contains('m-verder'))kopEl=kopEl.previousElementSibling;
      if(kopEl&&!kopEl.querySelector('img')&&tekst(kopEl).length>0&&tekst(kopEl).length<40){
        var kk=isLes?'m-sectiekop':'m-weg';if(!kopEl.classList.contains(kk))kopEl.classList.add(kk);
      }
      if(!isLes)continue;
      var nu=null,i;
      for(i=0;i<kaarten.length;i++){var p=kaarten[i].__m.pct;if(p>0&&p<100){nu=kaarten[i];break;}}
      if(!nu)for(i=0;i<kaarten.length;i++){if(kaarten[i].__m.pct<100){nu=kaarten[i];break;}}
      var namen=[],per={};
      kaarten.forEach(function(k){var g=groepVan(k.__m.t);if(!per[g]){per[g]=[];namen.push(g);}per[g].push(k);});
      var open=leesOpen();
      namen.forEach(function(g,gi){
        var isOpen=(g in open)?!!open[g]:(nu?per[g].indexOf(nu)>=0:gi===0);
        var kop=null;
        for(var x=0;x<bak.children.length;x++){var ch=bak.children[x];if(ch.classList.contains('m-gkop')&&ch.dataset.g===g){kop=ch;break;}}
        if(!kop){
          kop=document.createElement('button');kop.type='button';kop.className='m-gkop';kop.dataset.g=g;
          kop.addEventListener('click',function(ev){ev.stopPropagation();var o=leesOpen();o[this.dataset.g]=!this.classList.contains('m-open');bewaarOpen();plan();});
          bak.insertBefore(kop,per[g][0]);
        }
        var af=per[g].filter(function(k){return k.__m.pct>=100;}).length;
        var html='<b>'+esc(g)+'</b><small>'+per[g].length+(per[g].length===1?' les':' lessen')+(af?' · '+af+' af':'')+'</small><span class="m-gpijl">'+PIJL+'</span>';
        if(kop.dataset.h!==html){kop.dataset.h=html;kop.innerHTML=html;}
        if(kop.classList.contains('m-open')!==isOpen)kop.classList.toggle('m-open',isOpen);
        kop.setAttribute('aria-expanded',isOpen?'true':'false');
        zet(kop,'--m-o',gi*1000);
        per[g].forEach(function(k,ki){zet(k,'--m-o',gi*1000+1+ki);if(k.classList.contains('m-gdicht')===isOpen)k.classList.toggle('m-gdicht',!isOpen);});
      });
      for(var y=bak.children.length-1;y>=0;y--){var hk=bak.children[y];if(hk.classList.contains('m-gkop')&&namen.indexOf(hk.dataset.g)<0)hk.remove();}
      /* alle lessen samen achter een kaart 'Lessen', net als Opdrachten en Ziektebeelden */
      var sam=bak.querySelector(':scope > .m-lessen');
      if(!sam){
        sam=document.createElement('div');sam.className='m-lessen';sam.setAttribute('role','button');sam.tabIndex=0;
        sam.addEventListener('click',function(ev){ev.stopPropagation();openLessen(this.parentElement);});
        bak.insertBefore(sam,bak.firstChild);
      }
      zet(sam,'--m-o',-1);
      var lesOpen=document.body.classList.contains('m-lespagina');
      var totaal=0,klaar=0;kaarten.forEach(function(k){totaal+=Math.max(0,Math.min(100,k.__m.pct));if(k.__m.pct>=100)klaar++;});
      var gem=kaarten.length?totaal/kaarten.length:0;
      var fotoSrc=vpazFoto();if(!fotoSrc)for(var f=0;f<kaarten.length;f++){if(kaarten[f].__m.src){fotoSrc=kaarten[f].__m.src;break;}}
      var smeta=kaarten.length+' lessen · '+namen.length+(namen.length===1?' thema':' thema’s')+(klaar?' · '+klaar+' af':'');
      var shtml='<div class="m-rij"><span class="m-duim"'+(fotoSrc?' style="background-image:url(&quot;'+esc(fotoSrc)+'&quot;)"':'')+'></span>'+
        '<span class="m-tekst"><span class="m-label">Leren</span><b>Lessen</b><span class="m-meta">'+esc(smeta)+'</span>'+
        '<span class="m-balk"><i style="width:'+gem+'%"></i></span></span><span class="m-speel m-klap">'+PIJL+'</span></div>';
      if(sam.dataset.h!==shtml){sam.dataset.h=shtml;sam.innerHTML=shtml;}
      if(sam.classList.contains('m-open')!==lesOpen)sam.classList.toggle('m-open',lesOpen);
      sam.setAttribute('aria-expanded',lesOpen?'true':'false');
      if(bak.classList.contains('m-allesdicht')===lesOpen)bak.classList.toggle('m-allesdicht',!lesOpen);
      /* de kop van de lessenpagina: terugknop, titel en aantallen */
      var lk=bak.querySelector(':scope > .m-lpkop');
      if(!lk){
        lk=document.createElement('div');lk.className='m-lpkop';
        lk.innerHTML='<button type="button" class="m-terug" aria-label="Terug naar het dashboard">'+TERUG+'</button><div class="m-lptekst"><b>Lessen</b><small></small></div>';
        lk.querySelector('.m-terug').addEventListener('click',function(e){e.stopPropagation();sluitLessen(true);});
        bak.insertBefore(lk,bak.firstChild);
      }
      zet(lk,'--m-o',-2);
      var sm=lk.querySelector('small');if(sm.textContent!==smeta)sm.textContent=smeta;
      if(lesOpen)verbergRest(bak);
      verder(bak,nu);
    }
  }
  function verder(bak,nu){
    var kaart=document.querySelector('.m-verder');
    /* nog nergens begonnen: geen 'Ga verder', de VPAZ-welkomstkaart blijft staan */
    if(!nu||!(nu.__m.pct>0)){if(kaart)kaart.remove();if(document.body.classList.contains('m-heeft-verder'))document.body.classList.remove('m-heeft-verder');return;}
    var vorige=bak.previousElementSibling,anker=bak;
    if(vorige&&!vorige.classList.contains('m-verder')&&!vorige.querySelector('img')&&tekst(vorige).length>0&&tekst(vorige).length<40)anker=vorige;
    if(!kaart){
      kaart=document.createElement('div');kaart.className='m-verder';kaart.setAttribute('role','button');kaart.tabIndex=0;
      kaart.addEventListener('click',function(){var d=kaart.__doel;if(!d)return;var r=d.querySelector(':scope > .m-rij');(r||d).click();});
    }
    if(kaart.parentElement!==anker.parentElement||kaart.nextElementSibling!==anker)anker.parentElement.insertBefore(kaart,anker);
    kaart.__doel=nu;
    var m=nu.__m,bezig=m.pct>0,pct=Math.max(0,Math.min(100,m.pct));
    var meta=[m.tag?m.tag.charAt(0)+m.tag.slice(1).toLowerCase():'',m.vragen,bezig?Math.round(pct)+'% gedaan':''].filter(Boolean).join(' · ');
    var pills=[m.tag?m.tag.charAt(0)+m.tag.slice(1).toLowerCase():'',m.vragen,bezig?Math.round(pct)+'% gedaan':''].filter(Boolean)
      .map(function(p){return '<i>'+esc(p)+'</i>';}).join('');
    void meta;
    var html='<span class="m-vicoon">'+LAGEN+'</span><span class="m-vlabel">'+(bezig?'Ga verder':'Begin hier')+'</span>'+
      '<b class="m-vtitel">'+esc(m.t)+'</b><span class="m-pills">'+pills+'</span>'+
      '<span class="m-vbalk"><i style="width:'+pct+'%"></i></span>';
    if(kaart.dataset.h!==html){kaart.dataset.h=html;kaart.innerHTML=html;}
    if(!document.body.classList.contains('m-heeft-verder'))document.body.classList.add('m-heeft-verder');
  }
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;try{ga();}catch(err){}});}
  function start(){try{ga();}catch(err){}new MutationObserver(plan).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['style']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  window.addEventListener('load',plan);
})();
/* Op de telefoon: zoeken zit als knop in de balk onderaan; het zoekveld komt bovenin tevoorschijn. */
(function(){
  var LOEP='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  function vak(){
    var a=document.querySelectorAll('.zoekvak');
    for(var i=0;i<a.length;i++){if(!a[i].closest('.zij,.tabbalk,.modaal,.rail'))return a[i];}
    return null;
  }
  var TANDWIEL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
  /* opent de instellingenpagina van het leerpad zelf, via zijn eigen knop (tandwiel of zijbalk) */
  function instellingen(){
    var kand=document.querySelectorAll('button,a,[role=button]');
    for(var i=0;i<kand.length;i++){
      var k=kand[i];if(k.classList.contains('m-zoektab'))continue;
      var naam=(k.getAttribute('aria-label')||'')+' '+(k.getAttribute('title')||'')+' '+(k.textContent||'');
      if(/instelling/i.test(naam)){k.click();return;}
    }
    var tw=document.querySelector('.tandwiel');if(tw)tw.click();
  }
  function tab(){return document.querySelector('.m-zoektab');}
  var GRAFIEK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M7 16v-5"/><path d="M12 16V6"/><path d="M17 16v-8"/></svg>';
  var BEKER='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4"/><path d="M12 13v4M9 20h6M10 17h4"/></svg>';
  /* opent de pagina via de eigen knoppen van het leerpad (zijbalk op de laptop, of een knop op het dashboard) */
  function klikOp(re){
    var groepen=[document.querySelectorAll('.railknop'),document.querySelectorAll('button,a,[role=button]')];
    for(var g=0;g<groepen.length;g++){
      for(var i=0;i<groepen[g].length;i++){
        var k=groepen[g][i];if(k.closest('.tabbalk')||k.disabled)continue;
        var naam=(k.getAttribute('aria-label')||'')+' '+(k.getAttribute('title')||'')+' '+(k.textContent||'');
        if(re.test(naam)){k.click();return true;}
      }
    }
    return false;
  }
  function naarPagina(wat){
    window.__mTab=wat;
    if(wat==='klas'){klikOp(/klassement/i);plan();return;}
    if(klikOp(/statistiek|voortgang/i)){plan();return;}
    /* geen eigen pagina in het leerpad: de tellers en de grafiek van het dashboard op een eigen scherm */
    var dash=document.querySelector('.tabbalk .tab:not(.m-zoektab):not(.m-extratab)');if(dash)dash.click();
    window.__mTab='stat';
    setTimeout(openStat,60);
  }
  var STATDOEL='.m-tegelrij,.m-stat';
  function verbergBehalve(doelen,cls){
    doelen.forEach(function(t){
      var el=t;
      while(el&&el!==document.body&&el.parentElement){
        var p=el.parentElement;
        for(var i=0;i<p.children.length;i++){
          var c=p.children[i];
          if(c.classList.contains(cls)||/^(SCRIPT|STYLE|LINK|TITLE)$/.test(c.tagName))continue;
          if(doelen.some(function(d){return c===d||c.contains(d);}))continue;
          if(c.matches('.tabbalk,.zij,.modaal,.m-zoekachter,.zoekbalk,.lade-achter,#tip,.m-spkop')||c.querySelector('.tabbalk,.modaal'))continue;
          c.classList.add(cls);
        }
        el=p;
      }
    });
  }
  function openStat(){
    var doelen=Array.prototype.slice.call(document.querySelectorAll(STATDOEL));
    if(!doelen.length)return;
    document.body.classList.add('m-statpagina');
    document.body.classList.remove('m-vast');
    verbergBehalve(doelen,'m-spverberg');
    var s=document.querySelector('.m-stat');
    if(s&&!s.classList.contains('m-open')){var k=s.querySelector('.m-statkop');if(k)k.click();}
    var bak=doelen[0];while(bak&&!doelen.every(function(d){return bak.contains(d);}))bak=bak.parentElement;
    if(bak&&!document.querySelector('.m-spkop')){
      var kind=doelen[0];while(kind.parentElement&&kind.parentElement!==bak)kind=kind.parentElement;
      var kop=document.createElement('div');kop.className='m-spkop';
      kop.innerHTML='<b>Statistieken</b><small>Hoe je ervoor staat</small>';
      bak.insertBefore(kop,kind===bak?bak.firstChild:kind);
    }
    window.scrollTo(0,0);
    plan();
  }
  function sluitStat(){
    if(!document.body.classList.contains('m-statpagina'))return;
    document.body.classList.remove('m-statpagina');
    var a=document.querySelectorAll('.m-spverberg');for(var i=0;i<a.length;i++)a[i].classList.remove('m-spverberg');
    var k=document.querySelector('.m-spkop');if(k)k.remove();
  }
  function sluit(){
    if(!document.body.classList.contains('m-zoekt'))return;
    document.body.classList.remove('m-zoekt');
    var t=tab();if(t)t.classList.remove('aan');
    var v=document.querySelector('.m-zoekvak input');if(v)v.blur();
  }
  function open(){
    var v=vak();if(!v)return;
    if(!v.classList.contains('m-zoekvak'))v.classList.add('m-zoekvak');
    document.body.classList.add('m-zoekt');
    var t=tab();if(t)t.classList.add('aan');
    var inp=v.querySelector('input');if(inp){try{inp.focus({preventScroll:true});}catch(e){inp.focus();}}
  }
  function zorg(){
    if(!document.body)return;
    var bar=document.querySelector('.tabbalk');
    if(bar&&!bar.querySelector('.m-zoektab')){
      var b=document.createElement('button');b.type='button';b.className='tab m-zoektab m-instab';b.setAttribute('aria-label','Instellingen');
      b.innerHTML=TANDWIEL+'<span>Instellingen</span>';
      b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();sluit();instellingen();});
      var tabs=bar.querySelectorAll('.tab:not(.m-zoektab)');
      bar.insertBefore(b,tabs.length?tabs[tabs.length-1]:null);
    }
    /* statistieken en klassement als knoppen in de balk, voor het tandwiel */
    if(bar){
      var ins=bar.querySelector('.m-instab');
      [['stat','Statistieken',GRAFIEK],['klas','Klassement',BEKER]].forEach(function(d){
        if(d[0]==='klas'&&window.VPAZ_KLASSEMENT_AAN===false){var oud=bar.querySelector('.m-tab-klas');if(oud)oud.remove();return;}
        if(bar.querySelector('.m-tab-'+d[0]))return;
        var x=document.createElement('button');x.type='button';x.className='tab m-extratab m-tab-'+d[0];x.setAttribute('aria-label',d[1]);
        x.innerHTML=d[2]+'<span>'+d[1]+'</span>';
        x.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();sluit();naarPagina(d[0]);});
        bar.insertBefore(x,ins||null);
      });
      var tabs2=bar.querySelectorAll('.tab');
      for(var w=0;w<tabs2.length;w++){
        var eigen=tabs2[w].classList.contains('m-extratab');
        var moet=eigen?tabs2[w].classList.contains('m-tab-'+window.__mTab):(window.__mTab?false:null);
        if(moet===true&&!tabs2[w].classList.contains('aan'))tabs2[w].classList.add('aan');
        if(moet===false&&tabs2[w].classList.contains('aan'))tabs2[w].classList.remove('aan');
      }
    }
    /* het inhoudsmenu is op de telefoon overbodig: de lessen hebben hun eigen pagina */
    if(bar){var tt=bar.querySelectorAll('.tab:not(.m-zoektab)');for(var q=0;q<tt.length;q++){
      var nm=(tt[q].getAttribute('aria-label')||'')+' '+(tt[q].getAttribute('title')||'')+' '+(tt[q].textContent||'');
      if(/inhoud/i.test(nm)&&!tt[q].classList.contains('m-inhoudtab'))tt[q].classList.add('m-inhoudtab');}}
    var v=vak();if(v&&!v.classList.contains('m-zoekvak'))v.classList.add('m-zoekvak');
    /* een zoekbalk bovenaan het dashboard, onder de groet, zoals in de inspiratie */
    var g=document.querySelector('.m-groet');
    if(g&&g.parentElement){
      var nx=g.nextElementSibling;
      if(!(nx&&nx.classList.contains('m-zoekpil'))){
        var oud=document.querySelector('.m-zoekpil');if(oud)oud.remove();
        var p=document.createElement('button');p.type='button';p.className='m-zoekpil';
        p.innerHTML=LOEP+'<span>Zoek een les, onderdeel of begrip</span>';
        p.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open();});
        g.parentElement.insertBefore(p,g.nextSibling);
      }
    }
    if(!document.querySelector('.m-zoekachter')){var a=document.createElement('div');a.className='m-zoekachter';a.addEventListener('click',sluit);document.body.appendChild(a);}
  }
  document.addEventListener('click',function(e){
    var t=e.target;if(!t.closest)return;
    if(t.closest('.tabbalk .tab:not(.m-zoektab):not(.m-extratab)')){window.__mTab=null;sluit();sluitStat();}
    else if(t.closest('.tabbalk .m-instab')){window.__mTab=null;sluitStat();}
    else if(t.closest('.tabbalk .m-tab-klas'))sluitStat();
    else if(t.closest('.zoekrij,.zoekspring'))setTimeout(sluit,0);
  },true);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')sluit();});
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;try{zorg();}catch(err){}});}
  function start(){plan();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Op de telefoon: Vraag van vandaag als klein uitdagingskaartje; de vraag schuift van onderen in beeld. */
(function(){
  var klein=window.matchMedia('(max-width:760px)');
  var LAMP='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/></svg>';
  var VINK='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var VLAM='<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5-1.5 8 0 1.5 1 2.5 2 2.5 1.6 0 2.3-1.5 2-3.5 2.5 1.8 4 4.6 4 7.2C18.5 20 15.6 22 12 22s-6.5-2-6.5-5.8C5.5 11.5 10 8.5 12 2z"/></svg>';
  function tekst(e){return (e.textContent||'').replace(/\s+/g,' ').trim();}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  /* de vraag zelf iets groter in het paneel: het langste stuk tekst dat op een vraagteken eindigt */
  function markeerVraag(v){
    var a=v.getElementsByTagName('*');
    for(var i=0;i<a.length;i++){var e=a[i];if(e.children.length>1||e.closest('button')||e.closest('.m-vvvkop'))continue;
      if(/\?$/.test(tekst(e))&&tekst(e).length>15){if(!e.classList.contains('m-vvvvraag'))e.classList.add('m-vvvvraag');return;}}
  }
  function info(v){
    markeerVraag(v);
    var a=v.getElementsByTagName('*'),onderwerp='';
    for(var i=0;i<a.length;i++){
      var e=a[i];if(e.children.length||e.closest('button,.m-vvvdicht'))continue;
      var t=tekst(e);if(!t||/vraag van vandaag/i.test(t)||/\?$/.test(t)||t.length>40)continue;
      onderwerp=t;break;
    }
    var af=!!v.querySelector('button:disabled,.feedback,.goed,.fout,.lv-fb,[aria-pressed="true"]');
    return {onderwerp:onderwerp,af:af};
  }
  function streak(){
    var t=document.querySelectorAll('.m-tegel');
    for(var i=0;i<t.length;i++){
      if(!/dagen\s*op\s*een\s*rij/i.test(tekst(t[i])))continue;
      var a=t[i].getElementsByTagName('*');
      for(var j=0;j<a.length;j++){if(!a[j].children.length&&/^\d+$/.test(tekst(a[j])))return tekst(a[j]);}
    }
    return '';
  }
  /* een foto die bij het onderwerp past: een les met een woord uit het onderwerp, anders de tweede les (de eerste staat al op Lessen) */
  function fotoVoor(onderwerp){
    var ks=document.querySelectorAll('.m-kaart'),woorden=(onderwerp||'').toLowerCase().split(/\s+/).filter(function(w){return w.length>4;});
    var lessen=[];
    for(var i=0;i<ks.length;i++){
      var m=ks[i].__m;if(!m||!m.src)continue;
      if(woorden.some(function(w){return (m.t||'').toLowerCase().indexOf(w)>=0;}))return m.src;
      if(/^(les|start)/i.test(m.tag||''))lessen.push(m.src);
    }
    return lessen[1]||lessen[0]||'';
  }
  /* waar het witte antwoordpaneel begint: daar stopt het paarse vlak */
  function paneel(){
    if(!document.body.classList.contains('m-vvvopen'))return;
    var v=document.querySelector('.m-vvv');if(!v)return;
    /* meten vanaf de eerste antwoordknop, niet vanaf het vak eromheen (daar kan de vraag ook in zitten) */
    var eerste=null,bs=v.querySelectorAll('button:not(.m-vvvdicht):not(.m-vvvklap)');
    for(var i=0;i<bs.length;i++){if(tekst(bs[i]).length>1&&bs[i].offsetParent!==null){eerste=bs[i];break;}}
    var vt=v.getBoundingClientRect().top,vr=v.querySelector('.m-vvvvraag'),y=null;
    /* het paneel begint onder de vraag, zodat die altijd op het paars staat */
    if(vr&&vr.offsetParent!==null){y=Math.round(vr.getBoundingClientRect().bottom-vt+v.scrollTop+26);}
    if(eerste){var yb=Math.round(eerste.getBoundingClientRect().top-vt+v.scrollTop-30);y=(y===null)?yb:Math.max(y,Math.min(yb,y+400));}
    void y;
    /* de grens tussen paars en wit ligt precies waar de antwoorden beginnen, en minstens op 40% van het scherm */
    var o=v.querySelector('.m-vvvbodem')||v.querySelector('.m-vvvopties');if(!o)return;
    var b=o.getBoundingClientRect().top-vt+v.scrollTop;
    var cur=parseFloat(v.style.getPropertyValue('--m-boven'))||0;
    var extra=Math.max(0,Math.round(cur+(v.clientHeight*0.4-b)));
    var grens=Math.round(b+(extra-cur));
    if(v.style.getPropertyValue('--m-boven')!==extra+'px')v.style.setProperty('--m-boven',extra+'px');
    if(v.style.getPropertyValue('--m-paneel')!==grens+'px')v.style.setProperty('--m-paneel',grens+'px');
  }
  window.addEventListener('resize',function(){setTimeout(paneel,50);});
  function open(){
    var v=document.querySelector('.m-vvv');if(!v)return;
    if(appOpties(v).length<2){var kl=v.querySelector('.m-vvvklap');if(kl)kl.click();setTimeout(bouwScherm,150);}else bouwScherm();
  }
  function openOud(){
    document.body.classList.add('m-vvvopen');
    requestAnimationFrame(function(){paneel();[60,200,450,700].forEach(function(t){setTimeout(paneel,t);});});
    /* stond de vraag dichtgeklapt, dan eerst openklappen */
    var v=document.querySelector('.m-vvv');if(!v)return;
    var opties=0,bs=v.querySelectorAll('button:not(.m-vvvdicht):not(.m-vvvklap)');
    for(var i=0;i<bs.length;i++){if(tekst(bs[i]).length>1&&bs[i].offsetParent!==null)opties++;}
    if(opties<2){var k=v.querySelector('.m-vvvklap');if(k)k.click();}
  }
  function sluit(){document.body.classList.remove('m-vvvopen');document.body.classList.remove('m-vsopen');var s=document.querySelector('.m-vs');if(s)s.remove();}
  /* ===== een eigen, schoon vraagscherm; antwoorden worden doorgegeven aan het leerpad zelf ===== */
  function appOpties(v){
    var bs=v.querySelectorAll('button'),kand=[];
    for(var i=0;i<bs.length;i++){var b=bs[i];
      if(b.classList.contains('m-vvvdicht')||b.classList.contains('m-vvvklap')||b.closest('.feedback,.lv-fb'))continue;
      if(tekst(b).length>1)kand.push(b);}
    function kies(niveau){
      var tel=new Map();
      kand.forEach(function(b){var p=b;for(var n=0;n<niveau&&p;n++)p=p.parentElement;if(p)tel.set(p,(tel.get(p)||0)+1);});
      var beste=null,max=0;tel.forEach(function(c,p){if(c>max){max=c;beste=p;}});
      if(max<2)return [];
      return kand.filter(function(b){var p=b;for(var n=0;n<niveau&&p;n++)p=p.parentElement;return p===beste;});
    }
    var r=kies(1);return r.length>=2?r:kies(2);
  }
  function vraagTekst(v){
    var a=v.getElementsByTagName('*'),best='';
    for(var i=0;i<a.length;i++){var e=a[i];if(e.children.length>1||e.closest('button,.m-vvvkop'))continue;
      var t=tekst(e);if(/\?$/.test(t)&&t.length>best.length&&t.length<300)best=t;}
    return best;
  }
  function sync(){
    var s=document.querySelector('.m-vs'),v=document.querySelector('.m-vvv');if(!s||!v)return;
    var q=vraagTekst(v),b=s.querySelector('.m-vs-kop b');if(b.textContent!==q){b.textContent=q;requestAnimationFrame(pasAan);}
    var app=appOpties(v),box=s.querySelector('.m-vs-opties');
    while(box.children.length>app.length)box.lastChild.remove();
    app.forEach(function(ab,i){
      var mb=box.children[i];
      if(!mb){
        mb=document.createElement('button');mb.type='button';mb.className='m-vs-opt';
        mb.addEventListener('click',function(){var cur=appOpties(document.querySelector('.m-vvv'))[i];if(cur)cur.click();setTimeout(sync,40);setTimeout(sync,300);});
        box.appendChild(mb);
      }
      var t=tekst(ab);if(mb.textContent!==t)mb.textContent=t;
      var goed=ab.classList.contains('goed'),fout=ab.classList.contains('fout');
      var uit=ab.classList.contains('uit')||ab.classList.contains('dim')||(ab.disabled&&!goed&&!fout);
      if(mb.classList.contains('goed')!==goed)mb.classList.toggle('goed',goed);
      if(mb.classList.contains('fout')!==fout)mb.classList.toggle('fout',fout);
      if(mb.classList.contains('uit')!==uit)mb.classList.toggle('uit',uit);
      if(mb.disabled!==!!ab.disabled)mb.disabled=!!ab.disabled;
    });
    var fbEl=v.querySelector('.feedback,.lv-fb,[class*="feedback"],[class*="uitleg"]'),fb=s.querySelector('.m-vs-fb');
    var ft=fbEl?tekst(fbEl):'';if(fb.textContent!==ft)fb.textContent=ft;
  }
  /* de vraag zo groot maken dat hij het paarse blok (40% van het scherm) precies vult */
  function pasAan(){
    var s=document.querySelector('.m-vs');if(!s)return;
    var kop=s.querySelector('.m-vs-kop'),b=kop&&kop.querySelector('b'),sm=kop&&kop.querySelector('small');if(!b||!b.textContent)return;
    var cs=getComputedStyle(kop);
    var hoog=s.clientHeight*0.4-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-(sm?sm.offsetHeight+parseFloat(getComputedStyle(sm).marginBottom):0);
    var lo=22,hi=96;
    for(var n=0;n<14;n++){
      var mid=(lo+hi)/2;b.style.setProperty('font-size',mid+'px','important');
      if(b.scrollHeight<=hoog&&b.scrollWidth<=b.clientWidth+1)lo=mid;else hi=mid;
    }
    b.style.setProperty('font-size',Math.floor(lo*0.85)+'px','important');
  }
  window.addEventListener('resize',function(){setTimeout(pasAan,60);});
  function bouwScherm(){
    var v=document.querySelector('.m-vvv');if(!v)return;
    var s=document.querySelector('.m-vs');
    if(!s){
      s=document.createElement('div');s.className='m-vs';s.setAttribute('role','dialog');s.setAttribute('aria-label','Vraag van vandaag');
      s.innerHTML='<button type="button" class="m-vs-dicht" aria-label="Sluiten">&times;</button>'+
        '<div class="m-vs-kop"><small>Vraag van vandaag</small><b></b></div>'+
        '<div class="m-vs-lijf"><div class="m-vs-opties"></div><p class="m-vs-fb"></p></div>';
      s.querySelector('.m-vs-dicht').addEventListener('click',sluit);
      document.body.appendChild(s);
    }
    document.body.classList.add('m-vsopen');
    sync();
    requestAnimationFrame(function(){pasAan();setTimeout(pasAan,120);});
  }
  function zorg(){
    if(!document.body)return;
    var v=document.querySelector('.m-vvv'),k=document.querySelector('.m-vvk');
    if(!v||!klein.matches){if(k)k.remove();try{vul();}catch(err){}return;}
    if(!k){k=document.createElement('button');k.type='button';k.className='m-vvk';k.addEventListener('click',function(e){e.preventDefault();open();});}
    var anker=document.querySelector('.m-zoekpil');
    if(anker){if(k.previousElementSibling!==anker)anker.parentElement.insertBefore(k,anker.nextSibling);}
    else if(!k.parentElement)v.parentElement.insertBefore(k,v);
    var i=info(v),s=streak();
    /* een weekrij van maandag t/m zondag; vandaag staat op zijn eigen dag */
    if(!k.classList.contains('m-week'))k.classList.add('m-week');
    var DAGEN=['ma','di','wo','do','vr','za','zo'];
    var SPEEL='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
    var VINKJE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var nuDag=(new Date().getDay()+6)%7,reeks=parseInt(s,10)||0;
    /* welke dagen de vraag gemaakt is: zelf bijgehouden, plus wat het leerpad zelf met een datum bewaart */
    function dagSleutel(dt){return dt.getFullYear()+'-'+('0'+(dt.getMonth()+1)).slice(-2)+'-'+('0'+dt.getDate()).slice(-2);}
    var vandaag=dagSleutel(new Date()),gedaan={};
    try{
      var eigen=JSON.parse(localStorage.getItem('m-vvv-dagen')||'[]')||[];
      if(i.af&&eigen.indexOf(vandaag)<0){eigen.push(vandaag);eigen=eigen.slice(-60);localStorage.setItem('m-vvv-dagen',JSON.stringify(eigen));}
      eigen.forEach(function(x){gedaan[x]=1;});
      for(var li=0;li<localStorage.length;li++){
        var sk=localStorage.key(li);if(!sk||/^m-/.test(sk)||!/vraag|vvv|daily|dag/i.test(sk))continue;
        var waarde=(localStorage.getItem(sk)||'').slice(0,20000)+' '+sk;
        (waarde.match(/\d{4}-\d{2}-\d{2}/g)||[]).forEach(function(x){gedaan[x]=1;});
      }
    }catch(err){}
    var rij='';
    for(var d=0;d<7;d++){
      var cls='m-wk-dag',inh='';
      if(d===nuDag){cls+=' nu'+(i.af?' af':'');inh=i.af?VINKJE:SPEEL;}
      else if(d<nuDag){var geleden=nuDag-d,dd=new Date();dd.setDate(dd.getDate()-geleden);
        if(gedaan[dagSleutel(dd)]||geleden<=(i.af?reeks-1:reeks)){cls+=' af';inh=VINKJE;}else cls+=' gemist';}
      else cls+=' straks';
      rij+='<span class="'+cls+'"><i>'+DAGEN[d]+'</i><span class="m-wk-bol">'+inh+'</span></span>';
    }
    var html='<span class="m-wk-kop"><b>Vraag van vandaag</b><small></small>'+
      (reeks>0?'<span class="m-wk-streak">'+VLAM+reeks+'</span>':'')+'</span>'+
      '<span class="m-wk-rij">'+rij+'</span>';
    void fotoVoor;
    if(k.dataset.h!==html){k.dataset.h=html;k.innerHTML=html;}
    if(k.classList.contains('m-af')!==i.af)k.classList.toggle('m-af',i.af);
    /* de antwoorden onderaan het scherm: hun gezamenlijke vak en de lagen erboven rekken mee */
    var opts=[],alleB=v.querySelectorAll('button:not(.m-vvvdicht)');
    for(var o=0;o<alleB.length;o++){if(tekst(alleB[o]).length>1)opts.push(alleB[o]);}
    if(opts.length>=2){
      var bak=opts[0].parentElement;while(bak&&bak!==v&&!opts.every(function(x){return bak.contains(x);}))bak=bak.parentElement;
      if(bak&&bak!==v){
        if(!bak.classList.contains('m-vvvopties'))bak.classList.add('m-vvvopties');
        var r=bak.parentElement;while(r&&r!==v){if(!r.classList.contains('m-vvvrek'))r.classList.add('m-vvvrek');r=r.parentElement;}
      }
    }
    /* het deel met de vraag (boven) en het deel met de antwoorden (onder) als twee lagen naast elkaar */
    var vrq=v.querySelector('.m-vvvvraag:not(.m-vvvkop *)'),opd=v.querySelector('.m-vvvopties');
    if(vrq&&opd&&!opd.contains(vrq)){
      var lca=opd;while(lca&&!lca.contains(vrq))lca=lca.parentElement;
      if(lca){
        var top=vrq;while(top.parentElement&&top.parentElement!==lca)top=top.parentElement;
        var bod=opd;while(bod.parentElement&&bod.parentElement!==lca)bod=bod.parentElement;
        if(!top.classList.contains('m-vvvtop'))top.classList.add('m-vvvtop');
        if(!bod.classList.contains('m-vvvbodem'))bod.classList.add('m-vvvbodem');
        var c2=lca;while(c2&&c2!==v){if(!c2.classList.contains('m-vvvrek'))c2.classList.add('m-vvvrek');c2=c2.parentElement;}
      }
    }
    /* een eigen paars kopblok bovenin het scherm, met het label en de tekst van de vraag */
    var vraagEl=v.querySelector('.m-vvvvraag:not(.m-vvvkop *)');
    if(vraagEl){
      var kopB=v.querySelector(':scope > .m-vvvkop');
      if(!kopB){kopB=document.createElement('div');kopB.className='m-vvvkop';v.insertBefore(kopB,v.firstChild);}
      var kh='<small>Vraag van vandaag</small><b>'+esc(tekst(vraagEl))+'</b>';
      if(kopB.dataset.h!==kh){kopB.dataset.h=kh;kopB.innerHTML=kh;}
    }
    /* het eigen in-/uitklapknopje van de vraag: in het paneel niet nodig */
    var ks=v.querySelectorAll('button');
    for(var q=0;q<ks.length;q++){var kb=ks[q];if(kb.classList.contains('m-vvvdicht'))continue;
      if(!tekst(kb)&&kb.querySelector('svg')&&!kb.classList.contains('m-vvvklap'))kb.classList.add('m-vvvklap');}
    if(!v.querySelector(':scope > .m-vvvdicht')){
      var d=document.createElement('button');d.type='button';d.className='m-vvvdicht';d.setAttribute('aria-label','Sluiten');d.innerHTML='&times;';
      d.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();sluit();});v.appendChild(d);
    }
    if(!document.querySelector('.m-vvvachter')){var b=document.createElement('div');b.className='m-vvvachter';b.addEventListener('click',sluit);document.body.appendChild(b);}
    try{vul();}catch(err){}
    try{paneel();}catch(err){}
    try{if(document.querySelector('.m-vs'))sync();}catch(err){}
  }
  document.addEventListener('keydown',function(e){if(e.key==='Escape')sluit();});
  document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('.tabbalk'))sluit();},true);
  /* de kaarten van het dashboard precies tot boven de balk laten lopen, en de afstanden gelijk */
  function px(n){var v=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n));return isNaN(v)?0:v;}
  function zetPx(n,v){v=Math.round(v);if(px(n)!==v)document.documentElement.style.setProperty(n,v+'px');}
  function vast(aan){var b=document.body;if(b.classList.contains('m-lespagina')||b.classList.contains('m-statpagina'))aan=false;if(b.classList.contains('m-vast')!==aan)b.classList.toggle('m-vast',aan);}
  function vul(){
    var b=document.body;
    var groet=document.querySelector('.m-groet');
    if(!klein.matches||!groet||groet.offsetParent===null||b.classList.contains('m-lespagina')||b.classList.contains('m-statpagina')){vast(false);}
    if(!klein.matches||b.classList.contains('m-lespagina')||b.classList.contains('m-statpagina')||b.classList.contains('m-vvvopen'))return;
    var les=document.querySelector('.m-lijst > .m-lessen');
    var ander=document.querySelector('.m-lijst:not(:has(> .m-lessen))');
    if(!les||les.offsetParent===null)return;
    var kaarten=[les];
    if(ander){var ks=ander.querySelectorAll(':scope > .m-kaart');for(var i=0;i<ks.length;i++)if(ks[i].offsetParent!==null)kaarten.push(ks[i]);}
    /* afstand onder Lessen gelijk aan die tussen de andere kaarten */
    if(kaarten.length>2){
      var g1=kaarten[1].getBoundingClientRect().top-les.getBoundingClientRect().bottom;
      var g2=kaarten[2].getBoundingClientRect().top-kaarten[1].getBoundingClientRect().bottom;
      if(Math.abs(g1-g2)>1)zetPx('--m-gapfix',px('--m-gapfix')+(g2-g1));
    }
    /* de vrije ruimte boven de balk verdelen over de kaarten */
    var bar=document.querySelector('.tabbalk');if(!bar)return;
    var onder=kaarten[kaarten.length-1].getBoundingClientRect().bottom+window.scrollY;
    var vrij=(bar.getBoundingClientRect().top+window.scrollY)-16-onder;
    var oud=px('--m-extra');
    var extra=Math.max(0,Math.min(70,oud+vrij/kaarten.length));
    if(Math.abs(extra-oud)>1)zetPx('--m-extra',extra);
    /* past alles op het scherm (met de nieuwe kaarthoogte), dan staat het dashboard vast: niet scrollen of swipen */
    var nieuwVrij=vrij-(extra-oud)*kaarten.length;
    var past=nieuwVrij>=-4&&groet&&groet.offsetParent!==null;
    vast(!!past);
    if(past&&window.scrollY)window.scrollTo(0,0);
  }
  window.addEventListener('resize',function(){setTimeout(vul,50);});
  window.addEventListener('load',function(){setTimeout(vul,100);});
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;try{zorg();}catch(err){}});}
  function start(){plan();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Op de telefoon: de tegels van de begrippenlijst lopen door tot boven de menubalk */
(function(){
  var klein=window.matchMedia('(max-width:760px)');
  function vul(){
    var t=document.querySelector('.bg-tegels');if(!t)return;
    if(!klein.matches){if(t.style.minHeight)t.style.minHeight='';return;}
    var bar=document.querySelector('.tabbalk'),onder=bar?bar.getBoundingClientRect().top-14:window.innerHeight-24;
    /* de pagina kan geschaald zijn: reken terug naar de eigen maat van het vak */
    var r=t.getBoundingClientRect(),sc=(t.offsetHeight&&r.height)?r.height/t.offsetHeight:1;
    var h=Math.round((onder-r.top)/(sc||1));
    var w=Math.max(0,h)+'px';if(t.style.minHeight!==w)t.style.minHeight=w;
  }
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;try{vul();}catch(e){}});}
  function start(){plan();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true});window.addEventListener('resize',plan);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
/* Op de telefoon: vensters als 'Weet je zeker dat je terug wilt?' als nette kaart onderin, zonder de menubalk ervoor */
(function(){
  var klein=window.matchMedia('(max-width:760px)');
  function zichtbaar(e){return e&&e.offsetParent!==null||(e&&getComputedStyle(e).position==='fixed'&&getComputedStyle(e).display!=='none');}
  function zoek(){
    if(!document.body)return;
    var open=false;
    if(klein.matches){
      var kop=document.body.querySelectorAll('h1,h2,h3,h4,b,strong');
      for(var i=0;i<kop.length;i++){
        var h=kop[i];
        if(h.closest('.m-vs,.m-lijst,.m-vvk'))continue;
        var t=(h.textContent||'').trim();
        var inDlg=h.closest('[role=dialog],[role=alertdialog],.modaal,dialog');
        if(!inDlg&&!/^weet je (het )?zeker/i.test(t))continue;
        if(!zichtbaar(h))continue;
        /* het witte vlak en de laag eromheen */
        var vel=h.parentElement;
        while(vel&&vel!==document.body){var bg=getComputedStyle(vel).backgroundColor;if(bg&&bg!=='transparent'&&!/rgba\(.*,\s*0\)$/.test(bg))break;vel=vel.parentElement;}
        if(!vel||vel===document.body)continue;
        var laag=vel;
        while(laag&&laag!==document.body&&getComputedStyle(laag).position!=='fixed')laag=laag.parentElement;
        if(!vel.classList.contains('m-vel'))vel.classList.add('m-vel');
        if(laag&&laag!==document.body&&laag!==vel&&!laag.classList.contains('m-dlglaag'))laag.classList.add('m-dlglaag');
        open=true;
      }
    }
    if(document.body.classList.contains('m-dlg')!==open)document.body.classList.toggle('m-dlg',open);
  }
  var wacht=false;
  function plan(){if(wacht)return;wacht=true;requestAnimationFrame(function(){wacht=false;try{zoek();}catch(e){}});}
  function start(){plan();new MutationObserver(plan).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden','open','style']});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
