/* =======================================================================
   VPAZ LEERPAD
   Een pad van vier colleges. De opzet staat, de stof vullen we per week.
   Alles wat een onderdeel nodig heeft staat in LESSEN hieronder: een naam,
   waar het over gaat, en straks de vragen. Zodra er vragen in 'vragen'
   staan doet de rest van de app de rest vanzelf.
   ======================================================================= */

/* De foto boven de kaarten van Anemische hypoxie. Een keer opgeslagen, zes keer getoond,
   elke kaart met een eigen uitsnede zodat ze niet als kopie lezen. */
/* ---- de platen bij de leesstof ----
   De tekeningen staan hier en niet in de stof zelf: zo blijft een
   onderdeel in het gedeelde leerpad klein, en heeft elke uitvoering van
   het leerpad dezelfde platen bij zich. In de stof staat alleen de naam,
   als data-foto; die wordt hier ingevuld zodra de stof binnen is. */
var PLATEN = {
  anemie:'img/leerstof/anem.webp',
  vqbalans:'img/leerstof/vqbalans.webp',
  shunt:'img/leerstof/shunt.webp',
  doderuimte:'img/leerstof/doderuimte.webp'
};
function platenInvullen(html){
  return String(html).replace(/<img([^>]*?)data-foto="([a-z0-9_-]+)"([^>]*?)>/g, function(heel, voor, naam, na){
    if(!PLATEN[naam]) return heel;
    /* In de stof staat al een kleinere versie van de plaat, zodat een oudere
       uitvoering van deze pagina ook iets laat zien. Kent deze pagina de plaat,
       dan zetten we de scherpe versie ervoor in de plaats. */
    var rest = (voor + na).replace(/\s*src="[^"]*"/g, '');
    return '<img' + rest + ' src="' + PLATEN[naam] + '">';
  });
}
var CURVEALT = 'De zuurstofdissociatiecurve uit het college: de S-vormige relatie tussen de zuurstofspanning en de saturatie, met de P50, het steile deel en het plateau, en de oorzaken van een verschuiving naar rechts en naar links';
var VATALT = 'Doorsnede van twee bloedvaten: links een vat dat vernauwd is door een gele plaque, rechts een open vat met rode bloedcellen';
var SATALT = 'Doorkijktekening van een bovenlichaam met de luchtpijp en de longen oranje opgelicht';

var CELALT = 'Doorsnede van een cel: de kern in het midden, met daaromheen het endoplasmatisch reticulum, mitochondrien en het Golgi-apparaat';

var BLOEDALT = 'Rode bloedcellen: ronde schijfjes met een deuk in het midden, die door het bloed zweven';

/* LESSEN staat in js/data/lessen.js */

/* =======================================================================
   BEGRIPPEN
   Woorden die in de tekst een rondje met een i krijgen.
   ======================================================================= */
var GLOS = {
  preload:{t:'Preload', d:'De voorbelasting van de hartkamer: hoe ver de wand is uitgerekt op het moment dat de kamer net vol is, vlak voordat hij gaat knijpen. Hoe verder uitgerekt, hoe krachtiger de slag die volgt. In het Engels heet dit preload.'},
  edv:{t:'Eindvolume', d:'Het eindvolume van de diastole: hoeveel bloed er in de kamer zit als de vulling klaar is. In het Engels het end-diastolic volume of EDV. Het is de maat die in de meeste boeken voor de preload wordt gebruikt.'},
  wandspanning:{t:'Wandspanning', d:'De trek die in de wand van de hartkamer staat. Volgens de wet van Laplace hangt die af van de druk in de kamer, de straal van de kamer en de dikte van de wand. In het Engels wall stress.'},
  venterug:{t:'Veneuze terugvloed', d:'Hoeveel bloed er per tijd via de aders terugkomt bij het hart. Dit bepaalt samen met de vullingstijd hoe vol de kamer raakt. In het Engels venous return.'},
  laplace:{t:'Wet van Laplace', d:'De wandspanning is de druk maal de straal, gedeeld door tweemaal de wanddikte. Een wijdere kamer geeft dus bij dezelfde druk meer spanning, en een dikkere wand juist minder.'},
  afterload:{t:'Afterload', d:'De nabelasting van de hartkamer: de tegendruk waar hij doorheen moet om de klep te openen en het bloed weg te krijgen. Hoe hoger de afterload, hoe meer kracht en zuurstof elke slag kost.'},
  vaatweerstand:{t:'Perifere vaatweerstand', d:'De weerstand van alle vaten van het lichaam samen. Vernauwen de vaten, dan loopt de weerstand op en daarmee de afterload; verwijden ze, dan daalt hij. In het Engels systemic vascular resistance.'},
  stenose:{t:'Stenose', d:'Een klep die niet ver genoeg opengaat. Het bloed moet door een te kleine opening, en de kamer erachter moet daar harder voor knijpen. Bij een aortaklepstenose betekent dat een hogere afterload.'},
  insufficientie:{t:'Insufficientie', d:'Een klep die niet goed sluit, zodat een deel van het bloed terugstroomt waar het net vandaan kwam. De kamer moet dat de volgende slag opnieuw wegwerken: een hogere preload.'},
  harttonen:{t:'Harttonen', d:'De twee tonen die je met de stethoscoop hoort zijn kleppen die dichtslaan. De eerste toon is de tricuspidalis en de mitralis aan het begin van de samentrekking, de tweede toon zijn de pulmonalisklep en de aortaklep als de kamer weer ontspant.'},
  papillair:{t:'Papillairspieren', d:'Kleine spiertjes in de wand van de kamer. Via draden, de chordae, houden zij de slippen van de boezem-kamerklep op hun plek, zodat die niet doorslaan als de kamer knijpt.'},
  slagvolume:{t:'Slagvolume', d:'De hoeveelheid bloed die de kamer bij een slag wegpompt. Slagvolume maal hartfrequentie is het hartminuutvolume.'},
  hemoglobine:{t:'Hemoglobine', d:'Een eiwit in de rode bloedcellen dat zuurstof vasthoudt. In de longen pakt het zuurstof op en in het lichaam geeft het die weer af aan de weefsels. Het geeft bloed ook zijn rode kleur.'},
  hemolyse:{t:'Hemolyse', d:'Het kapotgaan van rode bloedcellen, waardoor de inhoud (zoals hemoglobine) vrijkomt in het bloed. Gebeurt dit te veel, dan krijg je een tekort aan rode bloedcellen (anemie) en kan er geelzucht ontstaan door de extra bilirubine.'},
  mcv:{t:'MCV', d:'De gemiddelde grootte van de rode bloedcellen (mean corpuscular volume). Zijn ze te klein, dan past dat bijvoorbeeld bij ijzertekort. Zijn ze te groot, dan kan dat wijzen op een tekort aan vitamine B12 of foliumzuur.'},
  anemie:{t:'Anemie', d:'Een tekort aan rode bloedcellen of hemoglobine, waardoor het bloed minder zuurstof kan vervoeren.'},
  vasoocclusie:{t:'Vaso-occlusie', d:'Het afsluiten van een bloedvat, waardoor het bloed er niet meer goed doorheen kan en het weefsel erachter te weinig zuurstof krijgt. Dit gebeurt bijvoorbeeld bij sikkelcelziekte, waarbij de vervormde rode bloedcellen in kleine bloedvaten vast blijven zitten en veel pijn veroorzaken.'},
  co:{t:'Koolstofmonoxide', d:'Een giftig gas zonder kleur en geur dat ontstaat bij onvolledige verbranding, bijvoorbeeld van een slecht werkende cv-ketel of geiser. Het bindt veel sterker aan hemoglobine dan zuurstof, waardoor het bloed minder zuurstof kan vervoeren.'},
  hbco:{t:'Carboxyhemoglobine', d:'Hemoglobine waar koolmonoxide aan vastzit in plaats van zuurstof. Koolmonoxide plakt veel steviger vast, waardoor er minder plek is voor zuurstof en je lichaam te weinig zuurstof krijgt.'},
  anaeroob:{t:'Anaerobe verbranding', d:'Glucose wordt zonder zuurstof afgebroken tot melkzuur. Daarbij komt een kleine hoeveelheid (2) ATP vrij.'},
  atp:{t:'ATP', d:'De energiedrager van de cel. Alles wat een cel doet, van pompen tot samentrekken, kost ATP. Zonder zuurstof valt de aanmaak grotendeels weg.'},
  osmose:{t:'Osmose', d:'Water verplaatst zich naar de kant met de meeste opgeloste deeltjes die er zelf niet doorheen kunnen. Daarom heeft een infuus dezelfde zoutconcentratie als bloed.'},
  actief:{t:'Actief transport', d:'Het verplaatsen van stoffen door een celmembraan van weinig naar veel, tegen de concentratie in. Dat gaat niet vanzelf en kost daarom energie (ATP).'},
  isotoon:{t:'Isotoon', d:'Een vloeistof met dezelfde concentratie opgeloste deeltjes als het bloed of de cellen. Daardoor stroomt er geen water de cel in of uit en blijft de cel even groot.'},
  extracel:{t:'Extracellulair vocht', d:'Al het vocht buiten de cellen: het vocht tussen de cellen en het plasma in de bloedvaten. Samen ongeveer een derde van al het lichaamswater.'},
  hydro:{t:'Hydrostatische druk', d:'De druk waarmee het bloed van binnenuit tegen de vaatwand duwt. In een haarvat perst die druk vocht het weefsel in: aan het begin ongeveer 35 mmHg, aan het eind nog ongeveer 15. Loopt hij op, bijvoorbeeld bij hartfalen of een trombose, dan ontstaat oedeem.'},
  cod:{t:'Colloid-osmotische druk (C.O.D.)', d:'De zuigkracht waarmee de eiwitten in het bloed, vooral albumine, water in het vat vasthouden. Normaal ongeveer 25 mmHg. Zakt hij, dan blijft gefiltreerd vocht in het weefsel staan.'},
  oedeem:{t:'Oedeem', d:'Vocht dat in het weefsel blijft staan doordat de balans in het haarvat omslaat: de druk is te hoog of de zuigkracht is te laag. Een kilo op de weegschaal is een liter vocht.'},
  exsudaat:{t:'Ontstekingsexsudaat', d:'Het vocht dat bij een ontsteking uit de haarvaten lekt, met eiwit en witte bloedcellen erin. In de long loopt het longblaasje ermee vol, waardoor de zuurstof niet meer bij het bloed komt.'},
  surfactant:{t:'Surfactant', d:'Surfactant is een soort zeepje dat de longblaasjes zelf maken. De binnenkant van een longblaasje is nat, en dat vocht trekt het blaasje dicht door oppervlaktespanning. Surfactant verlaagt die oppervlaktespanning, waardoor de longblaasjes open blijven en ademen minder moeite kost.'},
  bicarbonaat:{t:'Bicarbonaat (HCO<sub>3</sub><sup>&minus;</sup>)', d:'De buffer in het bloed die zuur opvangt. Het bindt een waterstofion en wordt daarbij omgezet in water en koolzuurgas, dat je uitademt. De nieren regelen hoeveel bicarbonaat er is, en dat gaat traag: uren tot dagen. Op een bloedgas zie je aan het bicarbonaat of de nieren al meebewegen met een ademhalingsprobleem.'},
  respacidose:{t:'Respiratoire acidose', d:'Een te lage pH doordat er te weinig wordt geademd en het koolzuurgas zich opstapelt. Een hoge pCO<sub>2</sub> bij een bicarbonaat dat nog niet is meebewogen.'},
  respinsuf:{t:'Respiratoire insuffici&euml;ntie', d:'De long houdt de gaswaarden niet meer op peil. Type 1: de zuurstof zakt, het koolzuurgas niet. Type 2: de zuurstof zakt en het koolzuurgas loopt op, doordat er te weinig lucht wordt verplaatst.'},
  vq:{t:'V/Q-balans', d:'De verhouding tussen ventilatie en perfusie in de long, normaal rond de 0,8. Het lichaam stuurt hierop bij, en daardoor kunnen de waarden in het begin nog kloppen terwijl er al iets mis is.'},
  hypoxemie:{t:'Hypoxemie', d:'Te weinig zuurstof in het bloed. Een meetwaarde uit het bloedgas. Hypoxie is te weinig zuurstof in het weefsel, en dat kan ook bestaan bij een prima gevuld bloed.'},
  west:{t:'Zones van West', d:'Drie zones in de long, bepaald door welke druk de baas is: die in de slagader, in de ader, of van de lucht in het blaasje. Zone 1 is lucht zonder bloed, zone 2 stroom in pulsen, zone 3 continue stroom.'},
  curve:{t:'Dissociatiecurve', d:'De S-vormige relatie tussen de zuurstofspanning en de saturatie. Boven de 90 procent vlak, eronder steil. Naar rechts (losser, makkelijker afgeven) schuiven: meer koolzuurgas, een lagere pH, een hogere temperatuur en meer 2,3-BPG. Naar links (steviger vasthouden) schuiven het omgekeerde, en koolstofmonoxide.'},
  peep:{t:'PEEP', d:'Een positieve druk die aan het eind van de uitademing in de luchtwegen blijft staan, zodat blaasjes niet dichtvallen. Het verkleint de shunt, maar knijpt de vulling van het hart af. Wat er wordt ingesteld beslist de arts.'},
  ischemie2:{t:'Ischemie', d:'Te weinig bloed door een weefsel, terwijl het bloed zelf goed gevuld is. Door een leiding die dichtzit of een pomp die tekortschiet. Duurt het te lang, dan sterft het weefsel af en heet het een infarct.'},
  trombus:{t:'Trombus', d:'Een stolsel dat op zijn plek in een vat ontstaat en dat vat vernauwt of afsluit. Laat een stuk los en reist het mee met de bloedstroom, dan heet het een embolus.'},
  hartfalen:{t:'Hartfalen', d:'Het hart pompt te weinig weg voor wat het lichaam nodig heeft. Faalt links, dan stuwt het bloed op in de long. Faalt rechts, dan in de halsvenen, de lever, de benen en de buik.'},
  shock:{t:'Shock', d:'Te weinig doorstroming in het hele lichaam, waardoor de cellen zuurstof tekortkomen. Vier vormen: te weinig vulling, een falende pomp, een geblokkeerde stroom, of te wijde vaten. De bloeddruk zakt pas laat.'},
  saturatie:{t:'Saturatie', d:'Het deel van het hemoglobine dat met zuurstof bezet is, in procenten. Het zegt niets over hoeveel hemoglobine er is.'},
  bilirubine:{t:'Bilirubine', d:'Een geel afvalstofje dat ontstaat als oude rode bloedcellen worden afgebroken. De lever verwerkt het en voert het af via de gal naar de darm, waar het de ontlasting bruin kleurt. Bij te veel in het bloed, bijvoorbeeld bij een leverprobleem of als er veel rode bloedcellen kapotgaan, worden de huid en het oogwit geel (geelzucht).'},
  ademteug:{t:'Ademteug', d:'E&eacute;n keer in- en uitademen. In rust is dat ongeveer een halve liter lucht.'},
  po2:{t:'Zuurstofdruk (PO<sub>2</sub>)', d:'De P staat voor parti&euml;le druk, de O<sub>2</sub> voor zuurstof: de druk van de zuurstof alleen, los van de andere gassen. Het gaat om de zuurstof die los in het plasma is opgelost, dus niet om de bloeddruk. Dat is maar een klein deel van alle zuurstof in het bloed, want het meeste zit gebonden aan hemoglobine, maar het bepaalt wel hoe vol dat hemoglobine raakt. In de longen is de PO<sub>2</sub> ongeveer 13,3 kPa, in het weefsel nog zo&#39;n 5,3 kPa.'}
};
/* Korte uitleg voor een i-icoon in een vraag: zegt wat de term is, zonder het antwoord te verklappen. */
var TIPS = {
  monhr:{t:'Hartfrequentie (HR)', d:'Het aantal hartslagen per minuut, geteld door de monitor aan het ecg. In rust is 60 tot 100 normaal. Pijn, angst, koorts, bloedverlies en zuurstoftekort jagen hem omhoog.'},
  monspo2:{t:'Saturatie (SpO<sub>2</sub>)', d:'Het percentage hemoglobine dat met zuurstof bezet is, gemeten met een klemmetje aan de vinger. Normaal 95 tot 100 procent; onder de 90 is er een probleem. Het zegt niets over hoeveel hemoglobine er is.'},
  monaf:{t:'Ademfrequentie (AF)', d:'Het aantal ademteugen per minuut, een volle minuut geteld. In rust 12 tot 20. Het is het vroegste signaal dat iemand achteruitgaat, eerder dan de saturatie of de bloeddruk.'},
  monbp:{t:'Bloeddruk (NIBD)', d:'De niet-invasieve bloeddruk, met een manchet om de arm gemeten, in millimeter kwikdruk. Bovendruk over onderdruk. Een dalende bloeddruk met een stijgende pols wijst op een pomp die het niet meer trekt.'},
  montemp:{t:'Temperatuur', d:'De lichaamstemperatuur in graden Celsius. Vanaf 38 graden spreek je van koorts. Koorts verhoogt het zuurstofverbruik, en daarmee de vraag die de long moet opvangen.'},
  respinsuf:{t:'Respiratoire insuffici&euml;ntie', d:'De long houdt de gaswaarden in het bloed niet meer op peil: er komt te weinig zuurstof in, of er gaat te weinig koolzuurgas uit. Welke van de twee, dat bepaalt het type.'}
};
function info(k, kort){
  var g = GLOS[k] || TIPS[k];
  return g ? '<button class="info" data-tip="' + k + '"' + (kort ? ' data-tipkort="1"' : '') + ' aria-label="Wat betekent ' + g.t + '">i</button>' : '';
}

/* =======================================================================
   ICONEN
   ======================================================================= */
/* De instapquiz: vijftien vragen over de long en de ademhaling, uit de stof die al in het pad zit.
   Elke vraag hoort bij een onderdeel, zodat een fout antwoord meteen een zwak onderwerp aanwijst.
   Het gebied (anatomie, fysiologie, pathologie) wordt gemeten, maar niet genoemd. */
/* De uitslag van de instaptoets gaat per onderwerp, niet per vak: de
   onderwerpen zijn precies de onderdelen van het leerpad. */
var GEBIED = {};
/* De instaptoets wordt opnieuw opgebouwd zodra de nieuwe stof er staat.
   Zolang deze lijst leeg is wordt de toets overgeslagen. */
var INSTAP = [];
/* Staat er geen eigen instaptoets, dan wordt er een samengesteld uit de vragen
   die er al zijn: een paar per onderwerp, verspreid over de reeks. Zo werkt
   'vind mijn niveau' zodra er stof in het leerpad staat. */
var INSTAP_EIGEN = INSTAP.length > 0;
var INSTAP_PER = 3, INSTAP_MAX = 12;
/* De instapquiz staat voorlopig uit: geen kaart op het dashboard en geen
   toets in de introductie. Weer aanzetten: deze schakelaar op true. */
var INSTAP_AAN = false;
/* Punten staan voorlopig uit; dit zetten we later weer aan. */
var PUNTEN_AAN = false;
/* Het widgetmenu (greepje, pijltjes en kruisje bij elk dashboardblok) staat
   voorlopig uit. Weer aanzetten: deze schakelaar op true. */
var WIDGETS_AAN = false;
function instapBouw(){
  GEBIED = {};
  for(var g=0;g<PAD.length;g++) GEBIED[PAD[g].id] = {t:PAD[g].naam, sub:PAD[g].sub || ''};
  if(!INSTAP_AAN){ INSTAP.length = 0; return; }
  if(INSTAP_EIGEN) return;
  INSTAP.length = 0;
  var met = [];
  for(var i=0;i<PAD.length;i++) if(PAD[i].vragen.length) met.push(PAD[i]);
  if(!met.length) return;
  var perOnd = Math.max(1, Math.min(INSTAP_PER, Math.floor(INSTAP_MAX / met.length)));
  for(var m=0;m<met.length;m++){
    var c = met[m], n = Math.min(perOnd, c.vragen.length);
    for(var k=0;k<n;k++){
      /* Gelijkmatig over de reeks, zodat het niet alleen de eerste vragen zijn. */
      var idx = (n === 1) ? 0 : Math.round(k * (c.vragen.length - 1) / (n - 1));
      var v = c.vragen[idx];
      if(!v || !v.o || !v.o.length) continue;
      INSTAP.push({v:v.v, o:v.o, uitleg:v.uitleg, g:c.id, bij:c.id});
    }
  }
  /* Was de toets eerder overgeslagen omdat er niets was, dan mag hij nu alsnog. */
  if(INSTAP.length && S.instap && S.instap.leeg) S.instap = null;
}

/* Lessen die nog komen: alleen een titel en een regel, nog geen inhoud. */
var BINNENKORT = [
  {titel:'ABCDE-methode', sub:'De vaste volgorde waarin je een zieke pati&euml;nt beoordeelt en wat je per stap controleert'},
  {titel:'Ziektebeelden', sub:'Per aandoening wat er misgaat, wat je aan de pati&euml;nt ziet en wat je ermee doet'}
];
function binnenkortRij(B){
  return '<div class="ov-deel dicht slot">'
       + '<div class="ov-deel-kop" aria-disabled="true">'
         + '<div class="ov-deel-tekst"><h2>' + B.titel + '</h2>' + (B.sub ? '<p>' + B.sub + '</p>' : '') + '</div>'
         + '<div class="ov-deel-tel"><span class="slotje">' + svgIcoon('slot', 15) + 'komt binnenkort</span></div>'
       + '</div></div>';
}
var ICOON = {
  brein:'<path d="M9.2 4.2a2.8 2.8 0 0 0-2.8 2.6 3 3 0 0 0-2 4.6 3 3 0 0 0 1 4.9 2.9 2.9 0 0 0 3.8 3.3 2.2 2.2 0 0 0 2.8-.8V5.6a2.4 2.4 0 0 0-2.8-1.4z"/><path d="M14.8 4.2a2.8 2.8 0 0 1 2.8 2.6 3 3 0 0 1 2 4.6 3 3 0 0 1-1 4.9 2.9 2.9 0 0 1-3.8 3.3 2.2 2.2 0 0 1-2.8-.8V5.6a2.4 2.4 0 0 1 2.8-1.4z"/><path d="M8.4 9.6c.9.2 1.6.8 1.8 1.6M15.6 9.6c-.9.2-1.6.8-1.8 1.6M7.6 14.2c1 0 1.9.5 2.4 1.3M16.4 14.2c-1 0-1.9.5-2.4 1.3"/>',
  video:'<rect x="2.6" y="4.8" width="18.8" height="14.4" rx="3.2"/><path d="M10.4 9.1l4.8 2.9-4.8 2.9z"/>',
  zones:'<rect x="4.4" y="3.4" width="15.2" height="17.2" rx="3.2"/><path d="M4.4 9.1h15.2"/><path d="M4.4 14.9h15.2"/>',
  druk:'<path d="M4.6 4.4h14.8"/><path d="M12 20.4V9.2"/><path d="M8.1 13 12 9.1l3.9 3.9"/>',
  curve:'<path d="M4 3.6v16.8h16"/><path d="M6 18.6c3.4 0 4.6-2.4 6-7.2s3.4-5.4 8-5.4"/>',
  vat:'<path d="M3 7.4h18"/><path d="M3 16.6h18"/><path d="M10.8 7.4c-1.9 1.5-2.5 3-2.5 4.6s.6 3.1 2.5 4.6"/><path d="M13.6 7.4c1.9 1.5 2.5 3 2.5 4.6s-.6 3.1-2.5 4.6"/>',
  omleiding:'<circle cx="8.4" cy="8.4" r="4.4"/><path d="M5.3 11.5 11.5 5.3"/><path d="M3 18.4h12.6"/><path d="M13.6 16.3 15.9 18.4 13.6 20.5"/>',
  boek:'<path d="M4 5.2a1.6 1.6 0 0 1 1.6-1.6H10a2 2 0 0 1 2 2v13a1.7 1.7 0 0 0-1.7-1.7H5.6A1.6 1.6 0 0 1 4 15.3z"/><path d="M20 5.2a1.6 1.6 0 0 0-1.6-1.6H14a2 2 0 0 0-2 2v13a1.7 1.7 0 0 1 1.7-1.7h4.7a1.6 1.6 0 0 0 1.6-1.6z"/>',
  drup:'<path d="M12 3.6c3.4 4 5.5 6.7 5.5 9.3a5.5 5.5 0 0 1-11 0c0-2.6 2.1-5.3 5.5-9.3z"/>',
  hart:'<path d="M12 19.6C9.3 17.6 4.6 14 4.6 10.2A3.9 3.9 0 0 1 12 8.2a3.9 3.9 0 0 1 7.4 2c0 3.8-4.7 7.4-7.4 9.4z"/>',
  long:'<path d="M12 3.6v6.6"/><path d="M12 10.2 8.2 12"/><path d="M12 10.2l3.8 1.8"/><path d="M8.2 12c-1.7.9-2.8 2.7-2.9 4.6l-.1 2c-.1 1.3 1 2.3 2.3 2.1 1.6-.2 2.8-1.6 2.8-3.2V12.9"/><path d="M15.8 12c1.7.9 2.8 2.7 2.9 4.6l.1 2c.1 1.3-1 2.3-2.3 2.1-1.6-.2-2.8-1.6-2.8-3.2V12.9"/>',
  ontst:'<circle cx="12" cy="12" r="3.2"/><path d="M12 4v2.4M12 17.6V20M4 12h2.4M17.6 12H20M6.3 6.3l1.7 1.7M16 16l1.7 1.7M17.7 6.3 16 8M8 16l-1.7 1.7"/>',
  infuus:'<rect x="8.2" y="3.4" width="7.6" height="10.8" rx="2.2"/><path d="M8.2 6.8h7.6"/><path d="M12 14.2v2.4"/><path d="M12 16.8c1 1.2 1.6 2 1.6 2.7a1.6 1.6 0 0 1-3.2 0c0-.7.6-1.5 1.6-2.7z"/>',
  lever:'<path d="M4.3 7.6c4.3-1.6 11-1.8 15.4-.2 1.2.5 1.7 1.8 1.2 3.1-1.2 3.6-3.8 6.2-7.2 7.1-1.4.4-2.9 0-4-1l-4.6-4.3C3.7 11.1 3.2 9.1 4.3 7.6z"/><path d="M11.4 6.9 9.9 10.8"/>',
  nier:'<path d="M14.8 4.4c2.8 0 4.5 3.2 4.5 7.4 0 4.3-2 8.1-5.4 8.1-2.1 0-3.3-1.4-4.7-3.1-1.3-1.5-2.8-2.3-2.8-4.5s1.5-3 2.8-4.5c1.6-1.7 2.7-3.4 5.6-3.4z"/><path d="M12.7 9.1c-1.8 1.4-1.8 4.3 0 5.7"/>',
  lymf:'<circle cx="6.4" cy="7.4" r="2.1"/><circle cx="17.6" cy="7.4" r="2.1"/><circle cx="12" cy="14.6" r="2.1"/><circle cx="17.2" cy="19.4" r="1.7"/><path d="M8.2 8.7 10.6 13M15.8 8.7 13.4 13M13.4 16.1l2.6 2.2"/>',
  drie:'<circle cx="9.4" cy="10" r="4.4"/><circle cx="14.6" cy="10" r="4.4"/><circle cx="12" cy="14.6" r="4.4"/>',
  filter:'<path d="M4.4 5.2h15.2l-5.8 7v6.2l-3.6 1.8V12.2z"/>',
  balans:'<path d="M12 4.4v15.4M6.6 7.4h10.8M8.8 19.8h6.4"/><path d="M3.4 13.4a3.2 3.2 0 0 0 6.4 0L6.6 7.6z"/><path d="M14.2 13.4a3.2 3.2 0 0 0 6.4 0L17.4 7.6z"/>',
  molec:'<circle cx="12" cy="12" r="3.4"/><circle cx="18.6" cy="7.6" r="1.8"/><circle cx="5.6" cy="9.4" r="1.8"/><circle cx="11.2" cy="19.6" r="1.8"/><path d="M14.8 10.1 17 8.7M8.6 10.9 7.3 10.4M11.6 15.4l-.3 2.4"/>',
  buis:'<path d="M9.4 3.6h5.2"/><path d="M10.2 3.6v12.6a1.8 1.8 0 0 0 3.6 0V3.6"/><path d="M10.2 11.8h3.6"/>',
  cel:'<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M2 9.8h4.4"/><path d="M4.9 8.3 6.4 9.8 4.9 11.3"/><path d="M17.6 14.2H22"/><path d="M20.5 12.7 22 14.2l-1.5 1.5"/>',
  ecg:'<path d="M3.4 12.4h3.4l2-5.4 3.2 10.6 2.4-6.2 1.6 3.4h4.6"/>',
  capsule:'<path d="M8.2 15.8 15.8 8.2a3.6 3.6 0 0 1 5.1 5.1l-7.6 7.6a3.6 3.6 0 0 1-5.1-5.1z" transform="translate(-2.4 -2.4)"/><path d="M9.6 9.6 14.4 14.4"/>',
  dial:'<rect x="4.2" y="4" width="10.6" height="16" rx="2.2"/><rect x="6.6" y="6.6" width="5.8" height="4.4" rx="1.1"/><path d="M6.8 14.2h5.4"/><path d="M6.8 17h3.4"/><path d="M14.8 8.6h2.6a2.3 2.3 0 0 1 2.3 2.3v2.2a2.3 2.3 0 0 1-2.3 2.3h-2.6"/>',
  check:'<circle cx="12" cy="12" r="7.8"/><path d="M8.6 12.2 11 14.6l4.4-5.2"/>',
  beker:'<path d="M7.4 4.2h9.2v4.6a4.6 4.6 0 0 1-9.2 0z"/><path d="M7.4 5.8H5.2a2.2 2.2 0 0 0 2.2 4.2"/><path d="M16.6 5.8h2.2a2.2 2.2 0 0 1-2.2 4.2"/><path d="M12 13.4v3.4"/><path d="M8.6 19.8h6.8l-.8-3h-5.2z"/>',
  vink:'<path d="M4.8 12.4 9.6 17.2 19.2 6.8"/>',
  pijl:'<path d="M4.8 12h14.4"/><path d="M13.6 6.4 19.2 12l-5.6 5.6"/>',
  meter:'<path d="M3.6 17.4a8.8 8.8 0 1 1 16.8 0"/><path d="M12 17.4 16.2 10.6"/><circle cx="12" cy="17.4" r="1.5"/>',
  vlam:'<path d="M12 3.4c3 3.3 5 5.3 5 8.3a5 5 0 0 1-10 0c0-1.7.7-3.1 1.9-4.3.1 1.4.8 2.3 1.8 2.6-.3-2.7.5-4.8 1.3-6.6Z"/>',
  bloedcel:'<circle cx="12" cy="12" r="7.6"/><circle cx="12" cy="12" r="3.2"/>',
  boom:'<path d="M12 3.4v7.2"/><path d="M12 10.6 7.6 14.2M12 10.6l4.4 3.6"/><path d="M7.6 14.2 5.4 17.6M7.6 14.2l1.8 3.4M16.4 14.2l2.2 3.4M16.4 14.2l-1.8 3.4"/>',
  ribben:'<path d="M12 3.6v16.8"/><path d="M12 6.6c-2.6 0-4.8 1-6.2 2.6M12 6.6c2.6 0 4.8 1 6.2 2.6"/><path d="M12 11c-3 0-5.4 1.1-7 2.9M12 11c3 0 5.4 1.1 7 2.9"/><path d="M12 15.4c-2.6 0-4.8 1-6.2 2.6M12 15.4c2.6 0 4.8 1 6.2 2.6"/>'
};
ICOON.huis = '<path d="M4 11.2 12 4.5l8 6.7"/><path d="M6.2 9.8V19a1 1 0 0 0 1 1h3.3v-5.2h3v5.2h3.3a1 1 0 0 0 1-1V9.8"/>';
ICOON.speel = '<path d="M7.5 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L8.7 4.5a.8.8 0 0 0-1.2.7z"/>';
ICOON.doel = '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>';
ICOON.lijst = '<path d="M9 6.5h11"/><path d="M9 12h11"/><path d="M9 17.5h11"/><circle cx="4.8" cy="6.5" r="1" fill="currentColor"/><circle cx="4.8" cy="12" r="1" fill="currentColor"/><circle cx="4.8" cy="17.5" r="1" fill="currentColor"/>';
ICOON.tand = '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>';
ICOON.kaarten = '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-3"/>';
ICOON.slot = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>';
ICOON.herstart = '<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4.2 4.6v4.2h4.2"/>';
ICOON.opdracht = '<rect x="5" y="4" width="14" height="17" rx="2.2"/><path d="M9 3.2h6v2.6H9z"/><path d="M8.6 11.2 10.4 13l3.6-3.6"/><path d="M8.6 16.8h6.8"/>';
ICOON.greep = '<path d="M9 6h.01M9 12h.01M9 18h.01M15 6h.01M15 12h.01M15 18h.01"/>';
ICOON.omhoog = '<path d="M12 19.5V5"/><path d="M5.8 11.2 12 5l6.2 6.2"/>';
ICOON.omlaag = '<path d="M12 4.5V19"/><path d="M5.8 12.8 12 19l6.2-6.2"/>';
ICOON.raster = '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>';
ICOON.punaise = '<path d="M6.8 4.2h10.4v16l-5.2-4.4-5.2 4.4z" stroke-linejoin="round"/>';
ICOON.speld = '<path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.3V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.7a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>';
ICOON.loep = '<circle cx="11" cy="11" r="7"/><path d="M16.2 16.2 21 21"/>';
ICOON.kruis = '<path d="M6.8 6.8 17.2 17.2"/><path d="M17.2 6.8 6.8 17.2"/>';
ICOON.vink = '<path d="M5 12.6 9.8 17.4 19 6.9"/>';
ICOON.plusje = '<path d="M12 5.6v12.8"/><path d="M5.6 12h12.8"/>';

/* De vlam van de reeks: gevuld, met een gloed van rood naar geel. */
var _vlamNr = 0;
function vlam3d(maat){
  var id = 'vl' + (++_vlamNr);
  return '<svg class="vlam3d" viewBox="0 0 24 24" width="' + maat + '" height="' + maat + '" aria-hidden="true">'
    + '<defs>'
    + '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1">'
      + '<stop offset="0" stop-color="#FF9A3C"/><stop offset=".55" stop-color="#F0552A"/><stop offset="1" stop-color="#B8261F"/></linearGradient>'
    + '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1">'
      + '<stop offset="0" stop-color="#FFF2A8"/><stop offset="1" stop-color="#FFB03B"/></linearGradient>'
    + '</defs>'
    + '<path d="M12.2 2.2c.5 3.1 3.1 4.6 4.6 7.2 1.7 3-.1 7.3-3.2 8.7-.3-1.3-1-2.3-2.1-3.1-1.3 1-2.2 2.1-2.5 3.3C5.9 17 4 13.2 5.3 9.8c.9-2.5 3.2-3.6 4.2-6 .8 1.2 1.3 2.4 1.5 3.7.9-1.5 1.3-3.3 1.2-5.3Z" fill="url(#' + id + 'a)"/>'
    + '<path d="M12 11.3c1.7 1.4 2.8 2.9 2.8 4.5a2.8 2.8 0 0 1-5.6 0c0-1 .5-1.9 1.2-2.7.1.8.5 1.4 1.1 1.6-.1-1.3.1-2.3.5-3.4Z" fill="url(#' + id + 'b)"/>'
    + '<ellipse cx="9.2" cy="9.6" rx="1.1" ry="2.2" transform="rotate(-18 9.2 9.6)" fill="#fff" opacity=".22"/>'
    + '</svg>';
}
/* Het hart als gevuld icoon met diepte, in dezelfde trant als de vlam van de
   reeks: een verloop van licht naar donker, een glans linksboven en een zachte
   groeve in het midden waar de twee harthelften elkaar raken. */
var _hartNr = 0;
/* Een les mag een eigen icoon dragen; dat staat dan voor de titel. */
function lesIcoon(L, maat){
  if(!L) return '';
  /* Een les kan een plaatje dragen of een getekend icoon. Het plaatje wordt op
     zijn hoogte gezet; de breedte volgt vanzelf. */
  if(L.beeld){
    return '<span class="les-icoon"><img src="' + L.beeld + '" alt="" height="' + maat + '" loading="eager" decoding="sync" fetchpriority="high"></span>';
  }
  if(!L.icoon) return '';
  return '<span class="les-icoon">' + (L.icoon === 'hart3d' ? hart3d(maat) : svgIcoon(L.icoon, maat)) + '</span>';
}
function hart3d(maat){
  var i = 'h3d' + (++_hartNr);
  function g(n){ return 'url(#' + i + n + ')'; }
  var romp = 'M14.8 20.4c1.4-3.6 5.2-5.8 9.6-6 4.6-.2 9.2 1.6 12 4.8 2.9 3.3 3.4 8 2 12.1'
           + '-1.6 4.8-5.4 8.9-10.2 11.1-2.2 1-4.7.5-6.4-1.4-3.3-3.6-5.6-7.9-6.6-12.6-.6-2.8-.6-5.6-.4-8Z';
  var rechts = 'M14.8 20.4c1.2-3.1 4.3-5.2 8.1-5.8.2 5.2 1.1 10.3 2.8 15.2 1.2 3.5 2.8 6.8 4.9 9.8'
             + '-1.3 1.3-3.1 1.9-4.8 1.2-3.3-1.4-5.6-7.9-6.6-12.6-.6-2.8-.6-5.6-.4-7.8Z';
  return '<svg class="hart3d" viewBox="0 0 48 48" width="' + maat + '" height="' + maat + '" aria-hidden="true">'
    + '<defs>'
      + '<linearGradient id="' + i + 'a" x1=".25" y1="0" x2=".85" y2="1">'
        + '<stop offset="0" stop-color="#EE8676"/><stop offset=".5" stop-color="#D14A3A"/>'
        + '<stop offset="1" stop-color="#8C2A20"/></linearGradient>'
      + '<linearGradient id="' + i + 'r" x1=".1" y1="0" x2=".9" y2="1">'
        + '<stop offset="0" stop-color="#F7BCAE"/><stop offset="1" stop-color="#DE8170"/></linearGradient>'
      + '<linearGradient id="' + i + 'ao" gradientUnits="userSpaceOnUse" x1="26" y1="4" x2="38" y2="18">'
        + '<stop offset="0" stop-color="#F47963"/><stop offset="1" stop-color="#B5301F"/></linearGradient>'
      + '<linearGradient id="' + i + 'bl" gradientUnits="userSpaceOnUse" x1="18" y1="4" x2="46" y2="26">'
        + '<stop offset="0" stop-color="#A8BEE0"/><stop offset="1" stop-color="#4A6AA6"/></linearGradient>'
      + '<radialGradient id="' + i + 'g" cx=".3" cy=".18" r=".5">'
        + '<stop offset="0" stop-color="#fff" stop-opacity=".48"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
    + '</defs>'
    /* de aders achter het hart: de holle ader linksboven, de longaders rechts */
    + '<path d="M20.4 20c-.6-5.2-.5-10.3.2-15.4" fill="none" stroke="' + g('bl') + '" stroke-width="5" stroke-linecap="round"/>'
    + '<path d="M38.2 22.6c2.2-.4 4.4-.5 6.6-.3" fill="none" stroke="' + g('bl') + '" stroke-width="4.6" stroke-linecap="round"/>'
    + '<path d="M36.4 18.4c2-1.4 4.2-2 6.6-1.8" fill="none" stroke="' + g('bl') + '" stroke-width="3.8" stroke-linecap="round"/>'
    /* de aortaboog, rood, over de bovenkant heen */
    + '<path d="M27.4 17.2V9.6c0-2.7 1.8-4.6 4.3-4.6 2.6 0 4.4 2 4.3 4.7-.1 2.3-.6 4.5-1.6 6.6" fill="none" stroke="' + g('ao') + '" stroke-width="4.6" stroke-linecap="round"/>'
    /* het hart zelf, met de rechterkamer als lichter vlak */
    + '<path d="' + romp + '" fill="' + g('a') + '"/>'
    + '<path d="' + rechts + '" fill="' + g('r') + '" opacity=".9"/>'
    + '<path d="M22.9 14.6c.2 5.3 1.1 10.5 2.8 15.5 1.2 3.4 2.8 6.7 4.8 9.7" fill="none" stroke="#7A2219" stroke-width="1.1" stroke-opacity=".28" stroke-linecap="round"/>'
    /* de kransvaten over het oppervlak */
    + '<path d="M27.4 16.4c-.3 4.4.6 8.7 2.6 12.6 1 1.9 2.2 3.7 3.6 5.3" fill="none" stroke="#B8322A" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>'
    + '<path d="M28.8 22.2c2 .4 3.8 1.4 5.3 2.9M30.2 27.4c1.9.3 3.6 1.1 5 2.4" fill="none" stroke="#B8322A" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>'
    /* de longslagader loopt ervoor langs: dat geeft de diepte */
    + '<path d="M25 22.6c.4-3.4 2.6-5.9 6-6.8" fill="none" stroke="' + g('bl') + '" stroke-width="4.4" stroke-linecap="round"/>'
    + '<path d="M26.2 21.6c.5-2.3 1.9-4 4-4.8" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".35"/>'
    + '<path d="' + romp + '" fill="' + g('g') + '"/>'
    + '<ellipse cx="20" cy="25" rx="3.4" ry="2.1" transform="rotate(-36 20 25)" fill="#fff" opacity=".28"/>'
    + '</svg>';
}
function svgIcoon(naam, maat){
  return '<svg viewBox="0 0 24 24" width="' + maat + '" height="' + maat + '" fill="none" '
    + 'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" '
    + 'aria-hidden="true">' + (ICOON[naam] || '') + '</svg>';
}
/* Een meetwaarde in het monitorraster. */
var VLAG = {hoog:'&#9650; hoog', laag:'&#9660; laag'};
function meetcel(m){
  var v = String(m[1]), mm = v.match(/^([+\-]?[\d.,]+(?:\/[\d.,]+)?)\s*(.*)$/);
  var n = mm ? mm[1] : v, u = mm ? mm[2] : '';
  var afw = (m[2] === 'hoog' || m[2] === 'laag');
  return '<div>'
    + '<div class="mt-lab' + (m[3] === 'x' ? ' exact' : '') + '"><span class="mt-naam">' + m[0] + '</span>'
      + (m[4] ? info(m[4]) : '')
      + (VLAG[m[2]] ? '<span class="mt-vlag ' + m[2] + '">' + VLAG[m[2]] + '</span>' : '') + '</div>'
    + '<div class="mt-val' + (mm ? '' : ' tekst') + (afw ? ' afw' : '') + '">'
      + '<span class="n">' + n + '</span>' + (u ? '<span class="u">' + u + '</span>' : '')
    + '</div></div>';
}
/* Kleine letters in de kruimel, behalve bij namen met hoofdletters erin
   zoals V/Q-mismatch of ATP. */
function zachtKlein(t){
  return /[A-Z]/.test(String(t).slice(1)) ? t : String(t).toLowerCase();
}
function kop(tag, rest){
  return '<span class="kr-tag">' + tag + '</span>'
       + (rest ? '<span class="kr-rest">' + rest + '</span>' : '');
}

/* =======================================================================
   STATE
   ======================================================================= */
var S = {pins:[], dashOrde:null, dashUit:{}, dashBewerk:false, casusPct:{}, casusTel:{}, casKlaar:{}, casusStand:{}, reeksBest:{}, herkans:null, casusOnd:'vq', casIdx:0, 
  scherm:'overzicht', ond:null, vIdx:0, fase:'vragen', stap:0, score:0, xp:0, dicht:false,
  pogingen:{}, punten:{}, gekozen:{},
  doos:{}, terug:{}, fout:{}, hint:{}, over:{}, leesAf:{}, plek:{}, bewaardBegrip:{}, gefeest:{}, feestLes:null, reeks:null, streak:0, laatstDag:0, dagVan:0, dagXp:0, dagN:0, dagGoed:0, dagdoel:0, doelOpen:false, streakDoel:0, streakOpen:false, lesOpen:{}, opdrachtAf:{}, opdrachtPct:{}, opdrachtGedaan:{}, opdrachtStand:{}, oefen:null, instap:null, quiz:null, kaart:{}, flash:null, dagLog:{}
};
var elZij = document.getElementById('zij');
var elMid = document.getElementById('midden');
var elRe  = document.getElementById('rechts');

/* Een platte lijst van alle onderdelen, met de les waar ze bij horen. */
var PAD = [];
function bouwPad(){
  PAD.length = 0;
  for(var l=0;l<LESSEN.length;l++){
    var L = LESSEN[l];
    for(var o=0;o<L.onderdelen.length;o++){
      L.onderdelen[o].les = L;
      L.onderdelen[o].inLes = o + 1;
      PAD.push(L.onderdelen[o]);
    }
  }
}
bouwPad();
/* De antwoorden husselen, zodat het goede antwoord niet altijd bovenaan staat.
   Per onderdeel een eigen vaste volgorde: hij is elke keer hetzelfde, en een
   onderdeel dat er later bij komt verandert niets aan de rest. Per vier vragen
   komt elke plek precies een keer aan de beurt. */
function husselOpties(){
  function zaadVan(t){
    var z = 2166136261;
    for(var i=0;i<t.length;i++){ z = Math.imul(z ^ t.charCodeAt(i), 16777619); }
    return (z >>> 0) || 1;
  }
  function maakRnd(zaad){
    return function(){ zaad = (Math.imul(zaad, 1664525) + 1013904223) >>> 0; return zaad / 4294967296; };
  }
  for(var p=0;p<PAD.length;p++){
    var c = PAD[p], rnd = maakRnd(zaadVan(c.id)), blok = [];
    var hussel = (function(r){
      return function(a){
        for(var i=a.length-1;i>0;i--){ var j = Math.floor(r()*(i+1)), h = a[i]; a[i] = a[j]; a[j] = h; }
        return a;
      };
    })(rnd);
    for(var v=0;v<c.vragen.length;v++){
      if(c.vragen[v]._hu) continue;
      if(!c.vragen[v].o){ c.vragen[v]._hu = true; continue; }
      if(!blok.length) blok = hussel([0,1,2,3]);
      c.vragen[v].o = zetGoed(c.vragen[v].o, blok.shift(), hussel);
      c.vragen[v]._hu = true;
    }
  }
  /* De casussen staan in de pagina zelf; ook daar mag het goede antwoord niet
     altijd bovenaan links staan. Eenmaal gehusseld blijft de volgorde staan,
     anders wijzen de antwoorden die je al gaf opeens naar iets anders. */
  for(var ck in CASUS){
    if(!CASUS.hasOwnProperty(ck)) continue;
    var cz = CASUS[ck]; if(!cz || !cz.stappen) continue;
    var rnd2 = maakRnd(zaadVan('casus-' + ck)), blok2 = [];
    var hussel2 = (function(r){
      return function(a){
        for(var i=a.length-1;i>0;i--){ var j = Math.floor(r()*(i+1)), h = a[i]; a[i] = a[j]; a[j] = h; }
        return a;
      };
    })(rnd2);
    for(var st=0;st<cz.stappen.length;st++){
      if(cz.stappen[st]._hu) continue;
      if(!blok2.length) blok2 = hussel2([0,1,2,3]);
      cz.stappen[st].o = zetGoed(cz.stappen[st].o, blok2.shift(), hussel2);
      cz.stappen[st]._hu = true;
    }
  }
  /* Zet het goede antwoord op plek 'doel' en schud de rest. */
  function zetGoed(o, doel, hussel){
    var gi = 0;
    for(var k=0;k<o.length;k++) if(o[k].goed) gi = k;
    var goed = o[gi];
    var fout = hussel(o.slice(0, gi).concat(o.slice(gi + 1)));
    if(doel > fout.length) doel = fout.length;
    return fout.slice(0, doel).concat([goed], fout.slice(doel));
  }
}
husselOpties();

function ondVan(id){ for(var i=0;i<PAD.length;i++) if(PAD[i].id === id) return PAD[i]; return null; }
function padIdx(id){ for(var i=0;i<PAD.length;i++) if(PAD[i].id === id) return i; return -1; }

/* ---- vaste kenmerken voor vragen en leesbladzijden ----
   De voortgang hing eerst aan de plek van een vraag: hypoxie-3. Schoof er een
   vraag tussen, dan schoof het antwoord mee naar de verkeerde vraag. Nu hangt
   hij aan de vraag zelf: uit de vraagtekst rekenen we een kenmerk dat niet
   verandert als de vraag verplaatst. Invoegen, verplaatsen en weghalen kan
   daardoor zonder dat iemands voortgang verspringt. Herschrijf je de vraag
   helemaal, dan is het een andere vraag en begint hij weer open; dat is ook de
   bedoeling. */
function kenmerk(tekst){
  var t = String(tekst || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
  var h = 5381;
  for(var i=0;i<t.length;i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
/* De kenmerken van een onderdeel rekenen we een keer uit en onthouden we,
   tot er andere stof binnenkomt. Staat dezelfde tekst twee keer in hetzelfde
   onderdeel, dan krijgt de tweede een volgnummer achter zich. */
var _kenm = {};
function kenmerkLijst(soort, c, rij, veld){
  var sl = soort + ':' + c.id, in_ = _kenm[sl];
  if(in_ && in_.n === rij.length) return in_.lijst;
  var lijst = [], gezien = {};
  for(var i=0;i<rij.length;i++){
    var basis = soort + kenmerk(rij[i] ? rij[i][veld] : ''), n = gezien[basis] || 0;
    gezien[basis] = n + 1;
    lijst.push(n ? basis + '.' + n : basis);
  }
  _kenm[sl] = {n:rij.length, lijst:lijst};
  return lijst;
}
function key(c, vi){
  var l = kenmerkLijst('v', c, c.vragen || [], 'v');
  return c.id + '-' + (l[vi] === undefined ? vi : l[vi]);
}
function leesKey(c, stap){
  var l = kenmerkLijst('b', c, c.lees || [], 'kop');
  return l[stap] === undefined ? stap : l[stap];
}
/* Voortgang die nog op volgnummers staat, zetten we een keer om. Dat gebeurt
   zolang de stof nog in de oude volgorde staat, dus landt elk antwoord bij de
   vraag waar het bij hoorde. */
function sleutelsOmzetten(){
  if(S.sleutelsV2) return;
  var kaarten = [S.pogingen, S.punten, S.gekozen, S.doos, S.terug, S.fout, S.hint, S.over];
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i], lv = kenmerkLijst('v', c, c.vragen || [], 'v'), v, m;
    for(v=0;v<lv.length;v++){
      var oud = c.id + '-' + v, nw = c.id + '-' + lv[v];
      for(m=0;m<kaarten.length;m++){
        var kaart = kaarten[m];
        if(!kaart || !kaart.hasOwnProperty(oud)) continue;
        if(!kaart.hasOwnProperty(nw)) kaart[nw] = kaart[oud];
        delete kaart[oud];
      }
    }
    var la = S.leesAf[c.id];
    if(la){
      var lb = kenmerkLijst('b', c, c.lees || [], 'kop');
      for(var b=0;b<lb.length;b++){
        if(!la.hasOwnProperty(b)) continue;
        if(!la.hasOwnProperty(lb[b])) la[lb[b]] = la[b];
        delete la[b];
      }
    }
  }
  S.sleutelsV2 = true;
  bewaar();
}
function totaalVragen(){ var n = 0; for(var i=0;i<PAD.length;i++) n += PAD[i].vragen.length; return n; }
function maxScore(){ return totaalVragen() * 10; }
function gemaakt(){
  var n = 0;
  for(var i=0;i<PAD.length;i++) for(var v=0;v<PAD[i].vragen.length;v++) if(S.pogingen[key(PAD[i], v)]) n++;
  return n;
}
function gevuld(c){ return c.vragen.length > 0; }
function ondLeeg(c){ return !c.vragen.length && !(c.lees && c.lees.length); }
function lesLeeg(L){ for(var i=0;i<L.onderdelen.length;i++) if(!ondLeeg(L.onderdelen[i])) return false; return true; }
var SLOT_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/></svg>';
function klaar(c){
  if(!gevuld(c)) return false;
  for(var i=0;i<c.vragen.length;i++) if(!S.pogingen[key(c, i)]) return false;
  return true;
}
/* De score van een reeks vragen: hoeveel van je antwoorden goed waren. */
function reeksSleutel(c, van, tot){ return c.id + '|' + van + '-' + tot; }
function reeksScoreNu(c, van, tot){
  var goed = 0, keuzes = 0, af = 0;
  for(var i=van;i<tot;i++){
    var sl = key(c, i), pg = S.pogingen[sl] || 0;
    if(pg) af++;
    keuzes += Math.max(1, (S.gekozen[sl] || []).length, pg);
  }
  goed = tot - van;
  return {af:af >= (tot - van), goed:goed, keuzes:keuzes, n:tot - van,
          pct:keuzes ? Math.round(goed / keuzes * 100) : 0};
}
/* Alleen je beste score telt, en hij blijft staan als je opnieuw begint. */
function reeksBestBij(c, van, tot){
  var sl = reeksSleutel(c, van, tot), nu = reeksScoreNu(c, van, tot);
  if(!S.reeksBest) S.reeksBest = {};
  var best = S.reeksBest[sl];
  if(nu.af && (!best || nu.pct > best.pct)){
    S.reeksBest[sl] = {pct:nu.pct, goed:nu.goed, keuzes:nu.keuzes, n:nu.n};
    bewaar();
    best = S.reeksBest[sl];
  }
  return best || null;
}
function puntenVan(c){
  var t = 0; for(var i=0;i<c.vragen.length;i++) t += (S.punten[key(c, i)] || 0);
  return t;
}
function eersteOpen(c){
  for(var i=0;i<c.vragen.length;i++) if(!S.pogingen[key(c, i)]) return i;
  return c.vragen.length;
}
function vragenInLes(L){ var n = 0; for(var i=0;i<L.onderdelen.length;i++) n += L.onderdelen[i].vragen.length; return n; }
function gemaaktInLes(L){
  var n = 0;
  for(var i=0;i<L.onderdelen.length;i++)
    for(var v=0;v<L.onderdelen[i].vragen.length;v++)
      if(S.pogingen[key(L.onderdelen[i], v)]) n++;
  return n;
}
function gevuldInLes(L){ var n = 0; for(var i=0;i<L.onderdelen.length;i++) if(gevuld(L.onderdelen[i])) n++; return n; }
function afInLes(L){ var n = 0; for(var i=0;i<L.onderdelen.length;i++) if(klaar(L.onderdelen[i])) n++; return n; }
function lesStatus(L){
  if(!gevuldInLes(L)) return 'leeg';
  if(afInLes(L) === L.onderdelen.length) return 'af';
  return gemaaktInLes(L) > 0 ? 'bezig' : 'open';
}
/* De voortgang over het hele pad tellen we in onderdelen, niet in vragen,
   want er staan nog lege plekken op het pad. */
function gevuldOnderdelen(){ var n = 0; for(var i=0;i<PAD.length;i++) if(gevuld(PAD[i])) n++; return n; }
function afgerondeOnderdelen(){ var n = 0; for(var i=0;i<PAD.length;i++) if(klaar(PAD[i])) n++; return n; }
/* Een hele les afgerond: dat vieren we een keer, met een venster. De eerste
   controle na het laden is stil, zodat een les die al af was bij binnenkomst
   niet alsnog een feestje krijgt. */
var _feestStil = true;
function feestCheck(){
  if(!S.gefeest) S.gefeest = {};
  for(var l=0;l<LESSEN.length;l++){
    var L = LESSEN[l];
    if(lesStatus(L) === 'af' && !S.gefeest[L.nr]){
      S.gefeest[L.nr] = true;
      if(!_feestStil){ S.feestLes = L.titel; }
      bewaar();
    }
  }
  _feestStil = false;
}
function padPct(){ return Math.round(afgerondeOnderdelen() / PAD.length * 100); }

/* =======================================================================
   HERHALEN, STREAK EN DAGDOEL
   Elke vraag zit in een doosje. In &eacute;&eacute;n keer goed schuift hem een doosje op,
   fout laat hem terugvallen naar doosje 1.
   ======================================================================= */
var DOOS_DAGEN = [0, 1, 3, 7, 14, 30];
var MAX_DOOS = 5;
var DAGDOEL_STANDAARD = 20;
var DOELKEUZES = [10, 15, 20, 30, 50];
function dagdoel(){ return S.dagdoel || DAGDOEL_STANDAARD; }
var OEFEN_LENGTE = 15;
var OPSLAG = 'vpaz-leerpad-2';

function dagNu(){
  var d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}
/* Alles wissen: alles wat dit leerpad op dit apparaat heeft bewaard gaat weg,
   en de pagina begint overnieuw. Sta je in het klassement, dan verdwijnt je
   regel daar ook, want anders zou je oude score blijven staan. */
function wisAlles(){
  if(typeof KL === 'object' && KL.uid && KL.db){
    try{ KL.db.collection('klassement').doc(KL.uid)['delete'](); }catch(e){}
  }
  if(typeof KL === 'object' && KL.uid && KL.sb){
    try{ KL.sb.from('klassement')['delete']().eq('id', KL.uid).then(function(){}, function(){}); }catch(e2){}
  }
  try{
    var weg = [];
    for(var i=0;i<localStorage.length;i++){
      var sl = localStorage.key(i);
      if(sl && sl.indexOf('vpaz') === 0) weg.push(sl);
    }
    for(var w=0;w<weg.length;w++) localStorage.removeItem(weg[w]);
  }catch(e3){}
  try{ window.VPAZ_NAAM = ''; }catch(e4){}
  /* Opnieuw laden is de schoonste manier: alles begint dan bij nul. */
  try{ location.reload(); }catch(e5){ location.href = location.href.split('#')[0]; }
}
/* Een reeks waar je middenin zit wordt nog niet vastgelegd. Breek je af, of
   sluit je het leerpad, dan begin je die reeks de volgende keer weer vooraan.
   In het scherm zelf blijft alles gewoon staan zolang je bezig bent. */
function zonderLopend(){
  var leeg = {pogingen:S.pogingen, punten:S.punten, gekozen:S.gekozen, hint:S.hint};
  var bz = (typeof reeksBezigNu === 'function') ? reeksBezigNu() : null;
  if(!bz || bz.soort !== 'reeks') return leeg;
  var c = ondVan(bz.id); if(!c) return leeg;
  var uit = {}, velden = ['pogingen','punten','gekozen','hint'];
  for(var v=0;v<velden.length;v++){
    var bron = S[velden[v]] || {}, kop = {};
    for(var k in bron) if(bron.hasOwnProperty(k)) kop[k] = bron[k];
    for(var i=bz.van;i<bz.tot;i++) delete kop[key(c, i)];
    uit[velden[v]] = kop;
  }
  return uit;
}
function bewaar(){
  if(typeof klPlan === 'function') klPlan();
  try{
    var lp = zonderLopend();
    localStorage.setItem(OPSLAG, JSON.stringify({
      score:S.score, xp:S.xp, pogingen:lp.pogingen, punten:lp.punten, gekozen:lp.gekozen,
      doos:S.doos, terug:S.terug, fout:S.fout, hint:lp.hint, over:S.over, leesAf:S.leesAf, plek:S.plek, leesAfV2:true, sleutelsV2:S.sleutelsV2, bewaardBegrip:S.bewaardBegrip, gefeest:S.gefeest, streak:S.streak, laatstDag:S.laatstDag,
      dagVan:S.dagVan, dagXp:S.dagXp, dagN:S.dagN, dagGoed:S.dagGoed, dagdoel:S.dagdoel, streakDoel:S.streakDoel, lesOpen:S.lesOpen, opdrachtAf:S.opdrachtAf, opdrachtPct:S.opdrachtPct, opdrachtGedaan:S.opdrachtGedaan, opdrachtStand:S.opdrachtStand, instap:S.instap, kaart:S.kaart, introAf:S.introAf, casusPct:S.casusPct, casusTel:S.casusTel, casusStand:S.casusStand, reeksBest:S.reeksBest, casKlaar:S.casKlaar, herkans:S.herkans, pins:S.pins, dashOrde:S.dashOrde, dashUit:S.dashUit, dagLog:S.dagLog, dagVraag:S.dagVraag
    }));
  }catch(e){}
}
function laad(){
  try{
    var r = localStorage.getItem(OPSLAG);
    if(r){
      var d = JSON.parse(r) || {};
      var g = ['score','xp','streak','laatstDag','dagVan','dagXp','dagN','dagGoed','dagdoel','streakDoel'];
      for(var i=0;i<g.length;i++) if(typeof d[g[i]] === 'number') S[g[i]] = d[g[i]];
      var o = ['pogingen','punten','gekozen','doos','terug','fout','hint','over','leesAf','plek','bewaardBegrip','gefeest','lesOpen','opdrachtAf','opdrachtPct','opdrachtGedaan','opdrachtStand','instap','kaart','casusPct','casusTel','casusStand','reeksBest','casKlaar','dagLog','dagVraag'];
      if(d.herkans && typeof d.herkans === 'object') S.herkans = d.herkans;
      if(Object.prototype.toString.call(d.pins) === '[object Array]') S.pins = d.pins;
      if(Object.prototype.toString.call(d.dashOrde) === '[object Array]') S.dashOrde = d.dashOrde;
      if(d.dashUit && typeof d.dashUit === 'object') S.dashUit = d.dashUit;
      for(var j=0;j<o.length;j++) if(d[o[j]] && typeof d[o[j]] === 'object') S[o[j]] = d[o[j]];
      /* Eenmalige schoonmaak: vinkjes die de korte automatische versie zette
         tellen niet; alleen wat je zelf vanaf nu aanvinkt blijft staan. */
      if(d.leesAfV2 !== true) S.leesAf = {};
      if(d.sleutelsV2 === true) S.sleutelsV2 = true;
      /* Een vastgezette reeks wees vroeger naar een stuk van een onderdeel
         (bloklijst:hyp-0-11); nu is de hele halte het onderdeel. */
      for(var pz=0;pz<S.pins.length;pz++){
        var pid = S.pins[pz] && S.pins[pz].id;
        if(typeof pid === 'string' && pid.indexOf('bloklijst:') === 0)
          S.pins[pz].id = 'bloklijst:' + pid.slice(10).split('-')[0];
      }
      /* Eenmalige overzetting: wie een opdracht eerder afrondde had alleen
         opdrachtAf, en dat vlaggetje gaat uit zodra je de opdracht opnieuw
         opent. Het vinkje hoort te blijven staan. */
      if(!d.opdrachtGedaan){
        S.opdrachtGedaan = {};
        for(var og in (S.opdrachtAf || {}))
          if(S.opdrachtAf.hasOwnProperty(og) && S.opdrachtAf[og]
             && !(S.over || {})['opd:' + og]) S.opdrachtGedaan[og] = true;
        for(var op2 in (S.opdrachtPct || {}))
          if(S.opdrachtPct.hasOwnProperty(op2)) S.opdrachtGedaan[op2] = true;
      }
      /* Wie al bezig was krijgt de introductie niet alsnog voor zijn neus. */
      S.introAf = d.introAf === true || !!d.streakDoel || !!d.instap
                  || (d.punten && Object.keys(d.punten).length > 0);
    }
  }catch(e){}
  try{ if(localStorage.getItem('vpaz-naam')) S.introAf = true; }catch(e){}
  nieuweDag();
}
/* Per dag bijhouden hoeveel vragen je maakte, voor de grafiek op de voorpagina.
   Alleen de laatste zestig dagen blijven bewaard. */
function logDag(){
  var d = dagNu(), k;
  if(!S.dagLog || typeof S.dagLog !== 'object') S.dagLog = {};
  S.dagLog[d] = (S.dagLog[d] || 0) + 1;
  for(k in S.dagLog) if(S.dagLog.hasOwnProperty(k) && +k < d - 60) delete S.dagLog[k];
}
function nieuweDag(){ var d = dagNu(); if(S.dagVan !== d){ S.dagVan = d; S.dagXp = 0; S.dagN = 0; S.dagGoed = 0; } }
function streakNu(){ var d = dagNu(); return (S.laatstDag === d || S.laatstDag === d - 1) ? S.streak : 0; }
function tikDag(){
  var d = dagNu();
  nieuweDag();
  if(S.laatstDag === d) return;
  S.streak = (S.laatstDag === d - 1) ? (S.streak + 1) : 1;
  S.laatstDag = d;
}
function beloon(poging){ if(!PUNTEN_AAN) return 0; return poging === 1 ? 10 : poging === 2 ? 5 : 0; }
function boekXp(pts){ tikDag(); S.xp += pts; S.dagXp += pts; S.dagN += 1; logDag(); if(pts === 10) S.dagGoed += 1; }
function dagWoord(n){ return n === 1 ? 'dag op rij' : 'dagen op rij'; }
function doelRegel(){
  return (S.dagN >= dagdoel()) ? 'dagdoel gehaald' : 'nog ' + (dagdoel() - S.dagN) + ' voor je dagdoel';
}
/* Een vraag die je een keer mist komt in de foutenlijst. Hij gaat er pas uit als je hem
   twee keer in een keer goed hebt, op twee verschillende dagen. */
function markeerFout(k){ S.fout[k] = {n:0, dag:0}; }
/* Heb je hem in een keer goed, dan is hij af: de vraag gaat meteen uit de
   lijst met foute vragen. */
function markeerGoed(k){
  if(S.fout[k]) delete S.fout[k];
}
function foutLijst(){
  var d = dagNu();
  var uit = alleVragen().filter(function(q){ return !!S.fout[q.k]; });
  uit.sort(function(a, b){
    var fa = S.fout[a.k], fb = S.fout[b.k];
    return ((fa.dag === d) - (fb.dag === d)) || (fa.dag - fb.dag) || (fa.n - fb.n);
  });
  return uit;
}
function foutOpen(){ var d = dagNu(); return foutLijst().filter(function(q){ return S.fout[q.k].dag !== d; }); }
function planIn(k, poging){
  var doos = S.doos[k] || 0;
  if(poging === 1) doos = Math.min(MAX_DOOS, doos + 1);
  else if(poging === 2) doos = Math.max(1, doos);
  else doos = 1;
  S.doos[k] = doos;
  S.terug[k] = dagNu() + DOOS_DAGEN[doos];
}
function alleVragen(){
  var uit = [];
  for(var i=0;i<PAD.length;i++)
    for(var v=0;v<PAD[i].vragen.length;v++){
      if(PAD[i].vragen[v].sleep) continue;
      uit.push({c:PAD[i], v:v, k:key(PAD[i], v)});
    }
  return uit;
}
function teHerhalen(){
  var d = dagNu();
  var uit = alleVragen().filter(function(q){ return S.pogingen[q.k] && (S.terug[q.k] || 0) <= d; });
  uit.sort(function(a, b){
    return (S.doos[a.k] || 1) - (S.doos[b.k] || 1) || (S.terug[a.k] || 0) - (S.terug[b.k] || 0);
  });
  return uit;
}
function nogNooit(){ return alleVragen().filter(function(q){ return !S.pogingen[q.k]; }); }
function overDagen(){
  var d = dagNu(), beste = null, a = alleVragen();
  for(var i=0;i<a.length;i++){
    if(!S.pogingen[a[i].k]) continue;
    var t = S.terug[a[i].k] || 0;
    if(t > d && (beste === null || t < beste)) beste = t;
  }
  return beste === null ? null : (beste - d);
}
function husselKort(a){
  for(var i=a.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), h = a[i]; a[i] = a[j]; a[j] = h; }
  return a;
}
/* Vragen uit hetzelfde onderdeel blijven bij elkaar en in hun eigen volgorde. */
function perOnderdeel(lijst){
  var groep = {}, volgorde = [];
  for(var i=0;i<lijst.length;i++){
    var q = lijst[i];
    if(!groep[q.c.id]){ groep[q.c.id] = []; volgorde.push(q.c.id); }
    groep[q.c.id].push(q);
  }
  husselKort(volgorde);
  var uit = [];
  for(var j=0;j<volgorde.length;j++){
    groep[volgorde[j]].sort(function(a, b){ return a.v - b.v; });
    uit = uit.concat(groep[volgorde[j]]);
  }
  return uit;
}
function zonder(lijst, al){
  var gezien = {};
  for(var i=0;i<al.length;i++) gezien[al[i].k] = true;
  return lijst.filter(function(q){ return !gezien[q.k]; });
}
function oefenSet(){
  var lijst = foutOpen().slice(0, OEFEN_LENGTE);
  var ruimte = OEFEN_LENGTE - lijst.length;
  if(ruimte > 0) lijst = lijst.concat(zonder(teHerhalen(), lijst).slice(0, ruimte));
  ruimte = OEFEN_LENGTE - lijst.length;
  if(ruimte > 0) lijst = lijst.concat(nogNooit().slice(0, ruimte));
  if(!lijst.length){
    var gedaan = alleVragen().filter(function(q){ return S.pogingen[q.k]; });
    gedaan.sort(function(a, b){ return (S.terug[a.k] || 0) - (S.terug[b.k] || 0); });
    lijst = gedaan.slice(0, OEFEN_LENGTE);
  }
  return perOnderdeel(lijst);
}
function ondSet(id){
  var c = ondVan(id); if(!c) return [];
  var alle = alleVragen().filter(function(q){ return q.c.id === id; });
  var fout = alle.filter(function(q){ return !!S.fout[q.k]; });
  var nieuw = alle.filter(function(q){ return !S.fout[q.k] && !S.pogingen[q.k]; });
  var rest = alle.filter(function(q){ return !S.fout[q.k] && S.pogingen[q.k]; });
  husselKort(nieuw); husselKort(rest);
  return fout.concat(nieuw, rest).slice(0, OEFEN_LENGTE);
}
/* Alleen de vragen die bij dit onderdeel fout zijn gegaan, in de volgorde
   waarin ze in het onderdeel staan. */
function ondFoutSet(id){
  return alleVragen().filter(function(q){ return q.c.id === id && !!S.fout[q.k]; });
}
function startOefenen(soort, id){
  var lijst = (soort === 'fout') ? perOnderdeel(foutLijst().slice(0, OEFEN_LENGTE))
            : (soort === 'ondfout') ? ondFoutSet(id)
            : (soort === 'ond') ? ondSet(id)
            : oefenSet();
  S.oefen = {lijst:lijst, pos:0, goed:0, xp:0, gekozen:{}, soort:soort || 'dag', ond:id || null};
  S.scherm = 'oefen';
}
function ring(deel, tekst, klaar){
  var r = 30, omtrek = 2 * Math.PI * r;
  var vul = Math.max(0, Math.min(1, deel)) * omtrek;
  return '<svg class="ring' + (klaar ? ' klaar' : '') + '" viewBox="0 0 72 72" width="72" height="72" aria-hidden="true">'
    + '<circle class="baan" cx="36" cy="36" r="' + r + '"/>'
    + (vul > 0 ? '<circle class="vul" cx="36" cy="36" r="' + r + '" stroke-dasharray="'
        + vul.toFixed(1) + ' ' + omtrek.toFixed(1) + '" transform="rotate(-90 36 36)"/>' : '')
    + (klaar
        ? '<path class="vinkje" d="M24 37.5 32.5 46 49 28" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<text x="36" y="42" text-anchor="middle">' + tekst + '</text>')
    + '</svg>';
}
/* De keuze van het dagdoel, als rij knoppen onder de oefenkaart. */
var STREAKKEUZES = [7, 14, 21, 28, 42, 56];
/* Het leerdoel: hoeveel dagen op rij. Als kaart bij het eerste bezoek, daarna via 'wijzig'. */
function streakKiezer(kaart){
  var h = '<div class="' + (kaart ? 'doelvenster' : 'doelkies') + '">'
    + (kaart ? '<p class="kruimel" id="leerdoelkop">' + kop('Jouw leerdoel') + '</p><h2>Hoeveel dagen op rij wil je leren?</h2>'
             : '<span class="caps">Dagen op rij</span>')
    + '<div class="doelrij">';
  for(var i=0;i<STREAKKEUZES.length;i++){
    var d = STREAKKEUZES[i];
    h += '<button class="doelknop' + (d === S.streakDoel ? ' aan' : '') + '" data-streakdoel="' + d + '">' + d + ' dagen</button>';
  }
  h += '</div><p class="doeltoel">Elke dag dat je minstens &eacute;&eacute;n vraag maakt telt mee. Sla je een dag over, dan begint de reeks opnieuw. Je kunt het later altijd wijzigen.</p></div>';
  return h;
}
function instellingenHTML(){
  var h = '<div class="doelvenster instellingen"><p class="kruimel" id="instellingenkop">' + kop('Instellingen') + '</p>'
    + '<h2>Jouw leerdoel</h2>'
    + '<div class="inst-blok"><span class="caps">Dagen op rij</span><div class="doelrij">';
  for(var i=0;i<STREAKKEUZES.length;i++){
    var d = STREAKKEUZES[i];
    h += '<button class="doelknop' + (d === S.streakDoel ? ' aan' : '') + '" data-streakdoel="' + d + '">' + d + ' dagen</button>';
  }
  h += '</div><p class="doeltoel">Elke dag dat je minstens &eacute;&eacute;n vraag maakt telt mee. Sla je een dag over, dan begint de reeks opnieuw.</p></div></div>';
  return h;
}
function doelKiezer(){
  if(!S.doelOpen) return '';
  var h = '<div class="doelkies"><span class="caps">Vragen per dag</span><div class="doelrij">';
  for(var i=0;i<DOELKEUZES.length;i++){
    var d = DOELKEUZES[i];
    h += '<button class="doelknop' + (d === dagdoel() ? ' aan' : '') + '" data-doel="' + d + '">' + d + '</button>';
  }
  h += '</div><p class="doeltoel">Elke vraag die je afmaakt telt mee, in een onderdeel of in een oefenronde. Twintig vragen is ongeveer een kwartier.</p></div>';
  return h;
}

/* =======================================================================
   NAVIGATIE
   ======================================================================= */
function ITEMS(){
  var uit = [];
  for(var i=0;i<PAD.length;i++) uit.push(PAD[i].id);
  return uit;
}
/* Doorklikken blijft binnen de eigen les: naar een andere les ga je zelf,
   via de leesstofpagina of het dashboard. */
function zelfdeLes(a, b){
  return !!(a && b && a.les && b.les && a.les === b.les);
}
function volgendeId(){
  var i = padIdx(S.ond ? S.ond.id : '');
  if(i < 0 || i >= PAD.length - 1) return null;
  return zelfdeLes(PAD[i], PAD[i+1]) ? PAD[i+1].id : null;
}
function vorigeId(){
  var i = padIdx(S.ond ? S.ond.id : '');
  if(i <= 0) return null;
  return zelfdeLes(PAD[i], PAD[i-1]) ? PAD[i-1].id : null;
}
/* Het vorige of volgende onderdeel dat leesstof heeft, voor de leesmodus. */
function leesBuur(c, richting){
  var i = padIdx(c ? c.id : '');
  if(i < 0) return null;
  for(var j = i + richting; j >= 0 && j < PAD.length; j += richting){
    if(!zelfdeLes(PAD[i], PAD[j])) return null;
    if(PAD[j].lees && PAD[j].lees.length) return PAD[j].id;
  }
  return null;
}
function verderId(){
  /* Het pad houdt zijn eigen volgorde aan: het eerste deel dat je nog niet af
     hebt, ook als er nog geen vragen in staan. Zo val je niet ineens midden in
     een later blok. */
  var lz = S.plek && S.plek._laatst, lc = lz && ondVan(lz);
  if(lc && !ndOndAf(lc)) return lz;
  for(var i=0;i<PAD.length;i++) if(!ndOndAf(PAD[i])) return PAD[i].id;
  return PAD[0].id;
}
/* Waar je nu bent: het onderdeel, en de eerstvolgende open vraag of de leesstof. */
function verderStap(){
  var c = ondVan(verderId());
  if(!c) return null;
  var open = eersteOpen(c), gelezen = S.pogingen[key(c, 0)];
  var wat = (c.lees && c.lees.length && !gelezen) ? 'de leesstof'
          : (open >= c.vragen.length) ? 'de uitslag'
          : 'vraag ' + (open + 1);
  /* 'Ga verder' klopt alleen als je in dit onderdeel al iets deed; anders is
     het een frisse start en hoort daar ook een frisse knop bij. */
  var bezig = false;
  for(var bi=0;bi<c.vragen.length;bi++) if(S.pogingen[key(c, bi)]){ bezig = true; break; }
  if(!bezig && S.leesAf[c.id] && Object.keys(S.leesAf[c.id]).length) bezig = true;
  return {c:c, wat:wat, begin:!gemaakt(), bezig:bezig};
}
/* Welke les hoort bij het onderdeel waar je nu bent, en welke lessen staan open. */
function lesVan(id){ var c = ondVan(id); return c ? c.les : null; }
function lesIsOpen(L){
  if(S.lesOpen[L.nr] === true) return true;
  if(S.lesOpen[L.nr] === false) return false;
  var hier = lesVan(verderId());
  return !!(hier && hier.nr === L.nr);
}
/* ---------------- vragen tussendoor in de leesstof ----------------
   Een kaartje met een meerkeuzevraag midden in de stof. Telt niet mee voor
   punten of voortgang; je ziet alleen meteen of het klopt. */
function lvKies(b){
  var k = b.closest('.lv-kaart'); if(!k || k.classList.contains('klaar')) return;
  var goed = b.getAttribute('data-goed') === '1', bs = k.querySelectorAll('.lv-optie');
  for(var i=0;i<bs.length;i++){
    bs[i].disabled = true;
    if(bs[i].getAttribute('data-goed') === '1') bs[i].classList.add('goed');
    else if(bs[i] === b) bs[i].classList.add('fout');
    else bs[i].classList.add('uit');
  }
  k.classList.add('klaar', goed ? 'was-goed' : 'was-fout');
  var fb = k.querySelector('.lv-fb');
  fb.innerHTML = '<b>' + (goed ? 'Goed!' : 'Net niet.') + '</b> ' + b.getAttribute('data-fb')
    + (goed ? '' : (function(){ var j = k.querySelector('.lv-optie.goed');
        return ' <span class="lv-juist">Het goede antwoord is <b>' + j.innerHTML + '</b>. '
          + j.getAttribute('data-fb').replace(/^Klopt[.:]\s*/, '').replace(/^./, function(c){ return c.toUpperCase(); }) + '</span>'; })());
  fb.className = 'lv-fb ' + (goed ? 'goed' : 'fout'); fb.hidden = false;
  var r = k.closest('.leesvlak') || document, alle = r.querySelectorAll('.lv-kaart'), af = r.querySelectorAll('.lv-kaart.klaar'), g = r.querySelectorAll('.lv-kaart.was-goed');
  if(af.length === alle.length){
    var sc = r.querySelector('.lv-score');
    if(sc){ sc.textContent = g.length + ' van de ' + alle.length + ' goed.' + (g.length === alle.length ? ' Je kunt door naar het volgende onderdeel.' : ' Kijk bij twijfel nog even terug naar stap 2.'); sc.hidden = false; }
  }
}
/* Dezelfde vraag, maar in de opmaak van de gewone opdrachten. */
/* Een stap met vragen erin is pas af als de leesstof gelezen is en alle
   vragen gemaakt zijn. Leesstof gelezen staat apart onder '|stof'. */
function lvAantal(c, k){
  var m = /data-lvtot="(\d+)"/.exec((c.lees[k] || {}).html || '');
  return m ? +m[1] : 0;
}
function lvVraagHash(k){
  var t = (k.querySelector('.vraag') || k).textContent, h = 0;
  for(var i=0; i<t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0;
  return 'h' + h;
}
function lvHerreken(c, k){
  var tot = lvAantal(c, k); if(!tot) return;
  var zet = S.leesAf[c.id] || (S.leesAf[c.id] = {}), basis = leesKey(c, k);
  if(zet[basis] && !zet[basis + '|stof']) zet[basis + '|stof'] = true;
  var af = !!zet[basis + '|stof'];
  for(var v=1; v<=tot; v++) if(!zet[basis + '|v' + v]) af = false;
  if(af) zet[basis] = true; else delete zet[basis];
}
/* Sleepvraag in de leesstof: blokjes naar lege vakken in een tabel. */
var _sl = null;
function slKaart(el){ return el && el.closest ? el.closest('.lv-sleep') : null; }
function slStand(k){
  var vak = k.querySelectorAll('.sl-vak'), vol = 0;
  for(var i=0;i<vak.length;i++) if(vak[i].querySelector('.sl-kaart')) vol++;
  var b = k.querySelector('.sl-check'); if(b && !k.classList.contains('klaar') && !b.classList.contains('opnieuw')) b.disabled = vol < vak.length;
}
function slZet(chip, vak){
  var k = slKaart(vak); if(!k || k.classList.contains('klaar')) return;
  var oud = vak.querySelector('.sl-kaart');
  if(oud && oud !== chip) k.querySelector('.sl-bak').appendChild(oud);
  vak.appendChild(chip); chip.classList.remove('gekozen');
  vak.classList.remove('goed','fout'); slStand(k);
}
function slTerug(chip){
  var k = slKaart(chip); if(!k || k.classList.contains('klaar')) return;
  var vak = chip.closest('.sl-vak'); if(vak) vak.classList.remove('goed','fout');
  k.querySelector('.sl-bak').appendChild(chip); chip.classList.remove('gekozen'); slStand(k);
}
function slCheck(b){
  var k = slKaart(b); if(!k) return;
  if(b.classList.contains('opnieuw')){
    var fout = k.querySelectorAll('.sl-vak.fout');
    for(var f=0; f<fout.length; f++){ var c = fout[f].querySelector('.sl-kaart'); fout[f].classList.remove('fout'); if(c) k.querySelector('.sl-bak').appendChild(c); }
    b.classList.remove('opnieuw'); b.textContent = 'Controleer'; k.querySelector('.lv-fb').innerHTML = ''; slStand(k); return;
  }
  var vak = k.querySelectorAll('.sl-vak'), goed = 0;
  for(var i=0;i<vak.length;i++){
    var ch = vak[i].querySelector('.sl-kaart'), ok = ch && ch.getAttribute('data-id') === vak[i].getAttribute('data-goed');
    vak[i].classList.toggle('goed', !!ok); vak[i].classList.toggle('fout', !ok); if(ok) goed++;
  }
  if(goed === vak.length){ slKlaar(k, false); }
  else {
    k.querySelector('.lv-fb').innerHTML = '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + goed + ' van de ' + vak.length + ' vakken kloppen. De rode vakken staan nog verkeerd: klik op Opnieuw, dan gaan die blokjes terug.</p></div>';
    b.classList.add('opnieuw'); b.textContent = 'Opnieuw'; b.disabled = false;
  }
}
function slReset(b){
  var k = slKaart(b); if(!k) return;
  var bak = k.querySelector('.sl-bak'), ch = Array.prototype.slice.call(k.querySelectorAll('.sl-kaart'));
  for(var i=ch.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t = ch[i]; ch[i] = ch[j]; ch[j] = t; }
  for(var c=0;c<ch.length;c++){ ch[c].classList.remove('gekozen'); bak.appendChild(ch[c]); }
  var vak = k.querySelectorAll('.sl-vak'); for(var v=0;v<vak.length;v++) vak[v].classList.remove('goed','fout');
  k.classList.remove('klaar');
  var knop = k.querySelector('.sl-check'); if(knop){ knop.classList.remove('opnieuw'); knop.textContent = 'Controleer'; knop.disabled = true; }
  k.querySelector('.lv-fb').innerHTML = '';
}
function slKlaar(k, stil){
  var vak = k.querySelectorAll('.sl-vak');
  for(var i=0;i<vak.length;i++){
    var juist = k.querySelector('.sl-kaart[data-id="' + vak[i].getAttribute('data-goed') + '"]');
    if(juist && juist.parentNode !== vak[i]) vak[i].appendChild(juist);
    vak[i].classList.remove('fout'); vak[i].classList.add('goed');
  }
  k.classList.add('klaar');
  var b = k.querySelector('.sl-check'); if(b){ b.disabled = true; b.textContent = 'Alles goed'; }
  k.querySelector('.lv-fb').innerHTML = '<div class="feedback"><span class="lab">Goed</span><p>Alles staat op de goede plek.' + (k.getAttribute('data-fbgoed') ? ' ' + k.getAttribute('data-fbgoed') : '') + '</p><button type="button" class="btn sec sl-opnieuw" onclick="slReset(this)">Opnieuw doen</button></div>';
  if(!stil && S.ond && S.fase === 'lees'){
    var zet = S.leesAf[S.ond.id] || (S.leesAf[S.ond.id] = {});
    zet[leesKey(S.ond, S.stap) + '|v' + k.getAttribute('data-lvnr')] = 1;
    lvHerreken(S.ond, S.stap); bewaar();
    var bn = document.querySelector('.stapbalk .stapgroep.nu i[data-v="' + k.getAttribute('data-lvnr') + '"]'); if(bn) bn.classList.add('aan');
  }
}
document.addEventListener('pointerdown', function(ev){
  var chip = ev.target.closest && ev.target.closest('.lv-sleep .sl-kaart');
  if(!chip || slKaart(chip).classList.contains('klaar')) return;
  _sl = {chip:chip, x:ev.clientX, y:ev.clientY, sleep:false, geest:null};
});
document.addEventListener('pointermove', function(ev){
  if(!_sl) return;
  if(!_sl.sleep && Math.abs(ev.clientX - _sl.x) + Math.abs(ev.clientY - _sl.y) > 6){
    _sl.sleep = true;
    var r = _sl.chip.getBoundingClientRect(), g = _sl.chip.cloneNode(true);
    g.classList.add('sl-geest'); g.style.width = r.width + 'px';
    _sl.dx = ev.clientX - r.left; _sl.dy = ev.clientY - r.top;
    document.body.appendChild(g); _sl.geest = g; _sl.chip.classList.add('weg');
  }
  if(_sl.sleep){
    ev.preventDefault();
    _sl.geest.style.left = (ev.clientX - _sl.dx) + 'px'; _sl.geest.style.top = (ev.clientY - _sl.dy) + 'px';
    var on = document.elementFromPoint(ev.clientX, ev.clientY), vak = on && on.closest ? on.closest('.sl-vak') : null;
    var vs = document.querySelectorAll('.sl-vak.over'); for(var i=0;i<vs.length;i++) if(vs[i] !== vak) vs[i].classList.remove('over');
    if(vak && slKaart(vak) === slKaart(_sl.chip)) vak.classList.add('over');
  }
}, {passive:false});
document.addEventListener('pointerup', function(ev){
  if(!_sl) return;
  var s1 = _sl; _sl = null;
  if(s1.sleep){
    s1.geest.remove(); s1.chip.classList.remove('weg');
    var vs = document.querySelectorAll('.sl-vak.over'); for(var i=0;i<vs.length;i++) vs[i].classList.remove('over');
    var on = document.elementFromPoint(ev.clientX, ev.clientY), vak = on && on.closest ? on.closest('.sl-vak') : null;
    var bak = on && on.closest ? on.closest('.sl-bak') : null;
    if(vak && slKaart(vak) === slKaart(s1.chip)) slZet(s1.chip, vak);
    else if(bak && s1.chip.closest('.sl-vak')) slTerug(s1.chip);
    s1.chip._geenKlik = true; setTimeout(function(){ s1.chip._geenKlik = false; }, 50);
  }
});
document.addEventListener('click', function(ev){
  var k = slKaart(ev.target); if(!k || k.classList.contains('klaar')) return;
  var chip = ev.target.closest('.sl-kaart'), vak = ev.target.closest('.sl-vak');
  if(chip){
    if(chip._geenKlik) return;
    if(chip.closest('.sl-vak')){ slTerug(chip); return; }
    var was = chip.classList.contains('gekozen'), al = k.querySelectorAll('.sl-kaart.gekozen');
    for(var i=0;i<al.length;i++) al[i].classList.remove('gekozen');
    if(!was) chip.classList.add('gekozen');
    return;
  }
  if(vak){ var g = k.querySelector('.sl-bak .sl-kaart.gekozen'); if(g) slZet(g, vak); }
});
function ndlToets(b){
  var w = b.closest('.ndl-links'); if(!w) return;
  var aan = w.classList.toggle('toets');
  b.textContent = aan ? 'Toon alle uitleg' : 'Overhoor jezelf';
  var z = w.querySelectorAll('.ndl > div.zien'); for(var i=0;i<z.length;i++) z[i].classList.remove('zien');
}
function ndlZie(el){ var w = el.closest('.ndl-links'); if(w && w.classList.contains('toets')) el.classList.toggle('zien'); }
function lvNat(b, stil){
  var k = b.closest('.lv-kaart'); if(!k || k.classList.contains('klaar')) return;
  var goed = b.getAttribute('data-goed') === '1', bs = k.querySelectorAll('.opt'), juist = null;
  /* Fout gekozen bij een tussenvraag: dat antwoord valt af en je mag het
     opnieuw proberen, tot je het goede antwoord vindt. */
  if(!goed && !stil && k.classList.contains('lv-nat')){
    b.disabled = true; b.classList.add('fout');
    k.querySelector('.lv-fb').innerHTML = '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + b.getAttribute('data-fb') + ' Probeer het nog eens.</p></div>';
    /* Onthoud dat deze vraag niet in één keer goed was, voor de score aan het eind. */
    var fvnr = k.getAttribute('data-lvnr');
    if(fvnr && S.ond && S.fase === 'lees'){
      var fz = S.leesAf[S.ond.id] || (S.leesAf[S.ond.id] = {}), fk = leesKey(S.ond, S.stap) + '|v' + fvnr;
      if(!fz[fk]){ fz[fk + '|f'] = 1; bewaar(); }
    }
    return;
  }
  for(var i=0;i<bs.length;i++){
    bs[i].disabled = true;
    if(bs[i].getAttribute('data-goed') === '1'){ bs[i].classList.add('goed'); juist = bs[i]; }
    else if(bs[i] === b) bs[i].classList.add('fout');
    else if(!bs[i].classList.contains('fout')) bs[i].classList.add('dim');
  }
  k.classList.add('klaar');
  /* Een beantwoorde vraag telt als gedaan: het bolletje kleurt mee, en je keuze
     blijft bewaard, zodat hij er nog staat als je terugbladert. */
  if(!stil && S.ond && S.fase === 'lees'){
    var zet = S.leesAf[S.ond.id] || (S.leesAf[S.ond.id] = {});
    var vnr = k.getAttribute('data-lvnr');
    if(vnr){
      /* Een vraag binnen een gewone stap: eigen sleutel per vraag. Als alle
         vragen van die stap gemaakt zijn, telt de stap als gelezen. */
      var basis = leesKey(S.ond, S.stap), tot = +k.getAttribute('data-lvtot') || 1, n = 0;
      zet[basis + '|v' + vnr] = Array.prototype.indexOf.call(bs, b) + 1;
      zet[basis + '|v' + vnr + '|h'] = lvVraagHash(k);
      lvHerreken(S.ond, S.stap);
      bewaar();
      var balkNu = document.querySelector('.stapbalk .stapgroep.nu i[data-v="' + vnr + '"]'); if(balkNu) balkNu.classList.add('aan');
    } else {
      zet[leesKey(S.ond, S.stap)] = Array.prototype.indexOf.call(bs, b) + 1;
      bewaar();
      var bol = document.querySelector('.leesindex-knop.rond.nu'); if(bol) bol.classList.add('af');
    }
  }
  var uitleg = function(x){ return x.getAttribute('data-fb').replace(/^Klopt[.:]\s*/, '').replace(/^./, function(c){ return c.toUpperCase(); }); };
  /* Onder 'Goed' staat per fout antwoord, in volgorde A B C D, waarom het niet klopt. */
  var waarom = '';
  if(k.classList.contains('lv-nat')){
    for(var w=0;w<bs.length;w++){
      if(bs[w] === juist || !bs[w].getAttribute('data-fb')) continue;
      var lt = bs[w].querySelector('.l');
      waarom += '<li><span class="fb-l">' + (lt ? lt.textContent : '') + '</span><span>' + uitleg(bs[w]) + '</span></li>';
    }
    if(waarom) waarom = '<ul class="fb-waarom">' + waarom + '</ul>';
  }
  k.querySelector('.lv-fb').innerHTML = goed
    ? '<div class="feedback"><span class="lab">Goed</span>' + (k.classList.contains('lv-nat') ? waarom : '<p>' + uitleg(b) + '</p>') + '</div>'
    : '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + b.getAttribute('data-fb') + '</p>'
      + '<p>Het goede antwoord is <b>' + juist.querySelector('span:last-child').innerHTML + '</b>. ' + uitleg(juist) + '</p></div>';
  if(lvEindScore(k)) setTimeout(lvScorePop, 0);
}
/* Na de laatste tussenvraag van een onderdeel: hoeveel had je in één keer goed? */
function lvScoreData(c){
  var zet = S.leesAf[c.id] || {}, rij = [], af = 0, nr = 0;
  for(var j=0; j<c.lees.length; j++){
    var n = lvAantal(c, j); if(!n) continue;
    var bk = leesKey(c, j), tmp = document.createElement('div'); tmp.innerHTML = c.lees[j].html || '';
    var delen = (c.lees[j].html || '').split('<div class="nieuwe-dia"></div>');
    for(var v=1; v<=n; v++){
      nr++;
      var q = tmp.querySelector('.lv-kaart[data-lvnr="' + v + '"] .vraag');
      if(zet[bk + '|v' + v]) af++;
      var dl = 0; for(var e=0; e<delen.length; e++) if(delen[e].indexOf('data-lvnr="' + v + '"') >= 0){ dl = e; break; }
      rij.push({nr:nr, stap:j, deel:dl, kop:c.lees[j].kop || ('Stap ' + (j+1)), tekst:q ? q.textContent : '', goed:!zet[bk + '|v' + v + '|f']});
    }
  }
  return {rij:rij, tot:nr, af:af};
}
function lvEindScore(k){
  if(!S.ond || S.fase !== 'lees' || !k.getAttribute('data-lvnr')) return '';
  var c = S.ond, laatste = -1;
  for(var i=0; i<c.lees.length; i++) if(lvAantal(c, i)) laatste = i;
  if(laatste !== S.stap || +k.getAttribute('data-lvnr') !== lvAantal(c, laatste)) return '';
  var d = lvScoreData(c);
  if(!d.tot || d.af < d.tot) return '';
  var goed = 0; for(var r=0; r<d.rij.length; r++) if(d.rij[r].goed) goed++;
  return true;
}
function lvEsc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function lvScorePop(){
  if(!S.ond) return;
  var c = S.ond, d = lvScoreData(c), goed = 0, lijst = '', werk = {}, volg = [];
  for(var r=0; r<d.rij.length; r++){
    var x = d.rij[r]; if(x.goed) goed++;
    else { if(!werk[x.stap]){ werk[x.stap] = []; volg.push(x.stap); } werk[x.stap].push(x); }
    lijst += '<li class="' + (x.goed ? 'ok' : 'mis') + '"><i>' + (x.goed ? '✓' : '✗') + '</i><b>' + x.nr + '</b><span>' + lvEsc(x.tekst) + '</span></li>';
  }
  var pct = d.tot ? Math.round(goed / d.tot * 100) : 0;
  var zin = pct >= 80 ? 'Goed gedaan!' : pct >= 55 ? 'Goed bezig. Kijk hieronder wat je nog kunt oefenen.' : 'Lees de stof hieronder nog eens door en probeer de vragen opnieuw.';
  var oef = '';
  if(!volg.length) oef = '<p class="lv-pop-top">Je had alles in één keer goed. Je hoeft niets te herhalen.</p>';
  for(var w=0; w<volg.length; w++){
    var st = volg[w], ns = werk[st];
    var vr = '';
    for(var q=0; q<ns.length; q++) vr += '<li><button onclick="lvScoreNaar(' + st + ',' + ns[q].deel + ')"><b>' + ns[q].nr + '</b><span>' + lvEsc(ns[q].tekst) + '</span><em>Bekijk</em></button></li>';
    oef += '<div class="lv-pop-werk"><div class="lv-pop-werk-kop"><div><b>' + lvEsc(c.lees[st].kop || ('Stap ' + (st+1))) + '</b><span>' + ns.length + (ns.length === 1 ? ' vraag' : ' vragen') + ' niet in één keer goed</span></div>'
      + '<button onclick="lvScoreNaar(' + st + ',0)">Lees de stof</button></div><ul>' + vr + '</ul></div>';
  }
  var oud = document.getElementById('lv-pop'); if(oud) oud.remove();
  var el = document.createElement('div'); el.id = 'lv-pop'; el.className = 'lv-pop';
  el.onclick = function(e){ if(e.target === el) el.remove(); };
  el.innerHTML = '<div class="lv-pop-doos" role="dialog" aria-modal="true">'
    + '<button class="lv-pop-x" onclick="document.getElementById(\'lv-pop\').remove()" aria-label="Sluiten">×</button>'
    + '<div class="lv-pop-kop"><div class="lv-eind-getal"><b>' + goed + '</b><span>van ' + d.tot + '</span></div>'
    + '<div class="lv-eind-tekst"><span class="lab">Onderdeel afgerond</span><p>Je had <b>' + goed + ' van de ' + d.tot + '</b> vragen in één keer goed. ' + zin + '</p>'
    + '<div class="lv-eind-balk"><i style="width:' + pct + '%"></i></div></div></div>'
    + '<div class="lv-pop-lijf"><div class="lv-pop-kol"><h3>Per vraag</h3><ul class="lv-pop-lijst">' + lijst + '</ul></div>'
    + '<div class="lv-pop-kol"><h3>Hier moet je nog aan werken</h3>' + oef + '</div></div>'
    + '<div class="lv-pop-voet"><button class="lv-pop-sluit lv-pop-opnieuw" onclick="lvScoreOpnieuw()">Vragen opnieuw maken</button><span style="flex:1"></span><button class="lv-pop-sluit" onclick="document.getElementById(\'lv-pop\').remove()">Sluiten</button>'
    + (lvVolgKnop() ? '<button onclick="lvScoreVerder()">Volgend onderdeel</button>' : '') + '</div></div>';
  document.body.appendChild(el);
}
function lvVolgKnop(){
  var bs = document.querySelectorAll('button');
  for(var i=bs.length-1; i>=0; i--) if(!bs[i].closest('#lv-pop') && /Volgend onderdeel/.test(bs[i].textContent)) return bs[i];
  return null;
}
/* Alle tussenvragen van dit onderdeel leegmaken, zodat je een nieuwe, eerlijke score krijgt. */
function lvScoreOpnieuw(){
  var c = S.ond; if(!c) return;
  var zet = S.leesAf[c.id] || {}, eerste = -1;
  for(var j=0; j<c.lees.length; j++){
    var n = lvAantal(c, j); if(!n) continue; if(eerste < 0) eerste = j;
    var bk = leesKey(c, j);
    for(var v=1; v<=n; v++){ delete zet[bk + '|v' + v]; delete zet[bk + '|v' + v + '|h']; delete zet[bk + '|v' + v + '|f']; }
    lvHerreken(c, j);
  }
  bewaar();
  var el = document.getElementById('lv-pop'); if(el) el.remove();
  var dl = 1, d = lvScoreData(c); for(var r=0; r<d.rij.length; r++) if(d.rij[r].stap === eerste){ dl = d.rij[r].deel; break; }
  S.fase = 'lees'; S.stap = Math.max(eerste, 0); S.deel = dl; render(); window.scrollTo({top:0});
}
function lvScoreVerder(){
  var b = lvVolgKnop(), el = document.getElementById('lv-pop'); if(el) el.remove(); if(b) b.click();
}
function lvScoreNaar(st, dl){
  var el = document.getElementById('lv-pop'); if(el) el.remove();
  S.fase = 'lees'; S.stap = st; S.deel = dl || 0; render(); window.scrollTo({top:0});
}
function gaNaar(id){
  S.alleenLees = false;
  /* Via het dashboard krijg je leesstof en vragen samen. */
  S.alleenOpd = false;
  S.reeks = null;
  if(id === 'overzicht'){ S.scherm = 'overzicht'; }
  else {
    var c = ondVan(id); if(!c) return;
    S.scherm = 'onderdeel'; S.ond = c; S.vIdx = eersteOpen(c); S.stap = 0; S.deel = 0;
    /* Is er leesstof en heb je nog geen vraag gemaakt, dan begin je met lezen. */
    S.fase = (c.lees && c.lees.length && !S.pogingen[key(c, 0)]) ? 'lees' : 'vragen';
    /* Terug naar de plek waar je in dit onderdeel gebleven was. */
    var pl = S.plek && S.plek[id];
    if(S.fase === 'lees' && pl && !ndOndAf(c)){ S.stap = Math.min(pl.stap || 0, c.lees.length - 1); S.deel = pl.deel || 0; }
  }
  render();
  window.scrollTo({top:0, behavior:'smooth'});
}

/* =======================================================================
   OVERZICHT: HET PAD EN DE KAARTEN
   ======================================================================= */
function ondWoord(n){ return n === 1 ? 'onderdeel' : 'onderdelen'; }
function oefenKaart(){
  var t = totaalVragen();
  var str = streakNu(), doel = dagdoel(), deel = Math.min(1, S.dagN / doel), binnen = S.dagN >= doel;
  var regel, opSlot = !S.instap;
  if(opSlot){
    regel = 'De dagelijkse ronde begint na de instapquiz. Dan weet hij wat je moet herhalen en wat je kunt overslaan.';
  } else if(!t){
    regel = 'Zodra de eerste vragen in het pad staan kun je hier elke dag een korte ronde doen. '
          + 'Wat je fout hebt komt morgen terug, wat je in &eacute;&eacute;n keer goed hebt pas veel later.';
  } else {
    var due = zonder(teHerhalen(), foutLijst()).length, nieuw = nogNooit().length, fo = foutOpen().length;
    if(fo > 0){
      regel = '<b>' + fo + '</b> ' + (fo === 1 ? 'foute vraag gaat' : 'foute vragen gaan') + ' voor in de ronde'
            + (due > 0 ? ', daarna ' + due + ' om te herhalen' : '')
            + (nieuw > 0 ? ', en nieuwe vragen als er ruimte over is.' : '.');
    } else if(due > 0){
      regel = '<b>' + due + '</b> ' + (due === 1 ? 'vraag staat' : 'vragen staan') + ' klaar om te herhalen'
            + (nieuw > 0 ? ', en er komen nieuwe vragen bij als er ruimte over is.' : '.');
    } else {
      var over = overDagen(), wanneer = (over === null) ? ''
        : (over === 1 ? ' De eerste vragen komen morgen terug.' : ' De eerste vragen komen over ' + over + ' dagen terug.');
      regel = (nieuw > 0)
        ? 'Er staat nu niets klaar om te herhalen, dus de sessie pakt nieuwe vragen op.' + wanneer
        : 'Je bent helemaal bij.' + wanneer;
    }
  }
  return '<div class="oefkaart' + ((t && !opSlot) ? '' : ' wacht') + '">'
    + '<div>'
      + '<span class="caps" style="color:var(--muted)">Dagelijks oefenen</span>'
      + '<h2>' + (opSlot ? 'Eerst de instapquiz' : 'Een korte ronde van ' + OEFEN_LENGTE + ' vragen') + '</h2>'
      + '<p>' + regel + '</p>'
      + '<div class="btnrow"><button class="btn" data-oefen="1"' + ((t && !opSlot) ? '' : ' disabled') + '>' + (opSlot ? svgIcoon('slot', 14) + ' Oefenen' : 'Oefenen') + '</button>'
      + (!opSlot && foutLijst().length ? '<button class="btn sec" data-oefen="fout">Foute vragen <span class="tel">' + foutLijst().length + '</span></button>' : '')
      + '</div>'
    + '</div>'
    + '<div class="oef-cijfers">'
      + '<div class="oef-cel"><b>' + vlam3d(34) + str + '</b><span>'
        + (S.streakDoel ? (str >= S.streakDoel ? 'leerdoel gehaald' : 'van ' + S.streakDoel + ' dagen') : dagWoord(str))
        + ' <button class="doelwijzig" data-instellingen="1">wijzig</button></span></div>'
      + '<div class="oef-cel"><button class="doelopen" data-doelopen="1" aria-label="Dagdoel aanpassen">' + ring(deel, S.dagN + '', binnen)
        + '</button><span>' + (binnen ? 'dagdoel gehaald' : 'van ' + doel + ' vragen') + ' <button class="doelwijzig" data-doelopen="1">wijzig</button></span></div>'
    + '</div>'
    + doelKiezer()
  + '</div>';
}

function kaart(c){
  var n = c.vragen.length, g = 0;
  for(var q=0;q<n;q++) if(S.pogingen[key(c, q)]) g++;
  var pct = n ? Math.round(g / n * 100) : 0;
  var af = n && g === n;
  return '<button class="kaart' + (af ? ' kaart-af' : '') + (n ? '' : ' kaart-leeg') + '" data-nav="' + c.id + '">'
    + '<span class="kaart-kop' + (c.beeld ? ' foto' : '') + '">'
      + (c.beeld
          ? '<img src="' + c.beeld + '" alt="' + (c.beeldalt || '') + '" loading="lazy"'
            + ' style="object-position:' + (c.beeldpos || 'center')
            + ';transform:scale(' + (c.beeldzoom || 1) + ')">'
          : (c.icoon === 'hart3d' ? hart3d(54) : svgIcoon(c.icoon, 54)))
      + '<span class="kaart-soort' + (c.soort === 'casus' ? ' casus' : '') + '">'
        + (c.soort === 'casus' ? 'Casus' : c.soort === 'video' ? 'Video' : c.soort === 'gemengd' ? 'Vragen en casus' : 'Kennisvragen') + '</span>'
      + (af ? '<span class="kaart-vink">' + svgIcoon('vink', 15) + '</span>' : '')
    + '</span>'
    + '<span class="kaart-lijf">'
      + '<span class="kaart-meta">Onderdeel ' + c.inLes + '</span>'
      + '<span class="kaart-titel">' + c.naam + '</span>'
      + '<span class="kaart-sub">' + c.sub + '</span>'
    + '</span>'
    + '<span class="kaart-voet"><span>' + (n ? n + ' vragen' : 'nog te vullen') + '</span>'
      + '<span class="kaart-pijl">' + svgIcoon('pijl', 17) + '</span></span>'
    + (n ? '<span class="kaart-bar"><i style="width:' + pct + '%"></i></span>' : '')
  + '</button>';
}

/* ---------------- de instapquiz ---------------- */
function instapStart(){
  S.quiz = {pos:0, antw:{}};
}
function instapKlaar(){
  var q = S.quiz, score = {};
  for(var g in GEBIED) if(GEBIED.hasOwnProperty(g)) score[g] = {g:0, n:0};
  var zwak = [];
  for(var i=0;i<INSTAP.length;i++){
    var v = INSTAP[i], j = q.antw[i], goed = (j !== undefined) && !!v.o[j].goed;
    score[v.g].n++; if(goed) score[v.g].g++; else zwak.push(v.bij);
  }
  S.instap = {dag:dagNu(), score:score, zwak:zwak, antw:q.antw};
  S.quiz = null;
  bewaar();
}
/* De kaart bovenaan het dashboard zolang de instapquiz nog niet gedaan is. */
function instapKaart(){
  return '<div class="paneel instapkaart">'
    + '<div class="paneel-lijf">'
      + '<span class="caps">Instapquiz</span>'
      + '<h2>Eerst even kijken waar je staat</h2>'
      + '<p>' + INSTAP.length + ' korte vragen uit de stof die er al in staat. Daarna weet dit dashboard waar je het best kunt beginnen, en ze tellen niet mee voor je punten.</p>'
      + '<div class="btnrow"><button class="btn" data-instap="start">Start de instapquiz' + svgIcoon('pijl', 15) + '</button></div>'
    + '</div></div>';
}
function vInstap(){
  var q = S.quiz;
  var i = q.pos, v = INSTAP[i], gek = q.antw[i], klaar = (gek !== undefined);
  var balk = '<div class="stapbalk" aria-hidden="true">';
  for(var k=0;k<INSTAP.length;k++) balk += '<i class="' + (k <= i ? 'aan' : '') + '"></i>';
  balk += '</div>';
  var h = '<div class="instap"><div class="instap-vraag">'
    + '<p class="kruimel">' + kop('Instapquiz', 'vraag ' + (i+1) + ' van ' + INSTAP.length) + '</p>'
    + balk
    + '<h2 class="vraag">' + v.v + '</h2>';
  for(var j=0;j<v.o.length;j++){
    var o = v.o[j], cls = 'opt';
    if(klaar) cls += o.goed ? ' goed' : (gek === j ? ' fout' : ' dim');
    h += '<button class="' + cls + '" data-iopt="' + j + '"' + (klaar ? ' disabled' : '') + '>'
       + '<span class="l">' + 'ABCD'[j] + '</span><span>' + o.t + '</span></button>';
  }
  if(klaar){
    var goed = !!v.o[gek].goed;
    h += '<div class="feedback' + (goed ? '' : ' mis') + '"><span class="lab">' + (goed ? 'Goed' : 'Niet goed') + '</span>'
       + '<p>' + (goed ? '' : (v.o[gek].w ? v.o[gek].w + ' ' : '')) + v.uitleg + '</p></div>'
       + '<div class="btnrow"><button class="btn" data-instap="' + (i === INSTAP.length - 1 ? 'klaar' : 'volgende') + '">'
       + (i === INSTAP.length - 1 ? 'Bekijk je resultaat' : 'Volgende') + svgIcoon('pijl', 15) + '</button></div>';
  } else {
    h += '<p class="instap-stop"><button class="doelwijzig" data-instap="terug">Later verder</button></p>';
  }
  return h + '</div></div>';
}

/* ---------------- het dashboard ---------------- */
/* Je logt nergens op in: de roepnaam is wat je zelf invult, en die blijft
   op dit apparaat staan. */
function gebruikersNaam(){
  var n = '';
  try{ n = localStorage.getItem('vpaz-naam') || ''; }catch(e){}
  return n ? String(n).trim().slice(0, 32) : '';
}
/* Er wordt geen naam van buitenaf opgehaald: het leerpad kent alleen de naam
   die je zelf invult. */
function naamOphalen(){}
function groet(){
  var naam = gebruikersNaam();
  /* De groet hangt van de klok af. Heb je nog geen naam ingevuld, dan blijft
     het bij het groetwoord alleen. */
  var u = new Date().getHours();
  var woord = (u < 6) ? 'Goeienacht' : (u < 12) ? 'Goeiemorgen' : (u < 18) ? 'Goeiemiddag' : 'Goeieavond';
  return naam ? (woord + ', ' + ontsnap(naam)) : woord;
}
/* De datum van vandaag, voluit, als kruimel boven de groet. */
function vandaagKop(){
  var d = new Date();
  var dagen = ['Zondag','Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag'];
  var maanden = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
  /* Alleen de datum: de reeks dagen op rij wordt nergens meer bijgehouden. */
  return '<span class="kr-datum">' + dagen[d.getDay()] + ' ' + d.getDate() + ' ' + maanden[d.getMonth()] + '</span>';
}
/* Een regel over vandaag, onder de groet. */
function vandaagRegel(){
  var delen = [];
  if(S.dagN > 0) delen.push(S.dagN + ' van de ' + dagdoel() + ' vragen vandaag gedaan');
  else delen.push('Vandaag nog geen vragen gedaan');
  var af = afgerondeOnderdelen();
  if(af > 0) delen.push(af + ' van de ' + PAD.length + ' onderdelen af');
  return delen.join(' &middot; ');
}
function scoreOnd(c){
  /* Hoe goed gaat dit onderdeel: aandeel van de gemaakte vragen dat in een keer goed was,
     min een straf voor open foute vragen. Onderdelen zonder gemaakte vragen tellen niet mee. */
  var n = 0, goed = 0, fout = 0;
  for(var q=0;q<c.vragen.length;q++){
    var k = key(c, q);
    if(S.pogingen[k]){ n++; if(S.pogingen[k] === 1) goed++; }
    if(S.fout[k]) fout++;
  }
  if(!n) return null;
  return {n:n, goed:goed, fout:fout, pct:Math.round(goed / n * 100)};
}
function zwakkeOnderdelen(){
  var uit = [], gezien = {};
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i], sc = scoreOnd(c);
    /* Alleen onderdelen waar nog foute vragen openstaan: zodra je die goed
       hebt, verdwijnt het onderdeel hier vanzelf. */
    if(sc && sc.fout > 0){ uit.push({c:c, pct:sc.pct, fout:sc.fout, bron:'oefening'}); gezien[c.id] = true; }
  }
  uit.sort(function(a, b){ return (b.fout - a.fout) || (a.pct - b.pct); });
  /* Onderdelen die je in de instapquiz miste, zolang je ze nog niet geoefend hebt. */
  if(S.instap && S.instap.zwak){
    for(var z=0;z<S.instap.zwak.length;z++){
      var cz = ondVan(S.instap.zwak[z]);
      if(cz && !gezien[cz.id] && gevuld(cz)){ uit.push({c:cz, pct:null, fout:0, bron:'instap'}); gezien[cz.id] = true; }
    }
  }
  return uit.slice(0, 3);
}
function niveauKaart(){
  if(!S.instap.score){
    return '<div class="paneel niveau"><div class="paneel-kop"><span class="caps">Instapquiz</span></div>'
      + '<div class="paneel-lijf"><p class="zwak-leeg">Vijftien korte vragen laten zien waar je staat, en dan weet dit dashboard waar je het best kunt beginnen. Een minuut of vijf.</p>'
      + '<div class="btnrow" style="margin-top:12px"><button class="btn klein" data-instap="opnieuw">Doe de instapquiz</button></div></div></div>';
  }
  var sc = S.instap.score, h = '<div class="paneel niveau"><div class="paneel-kop"><span class="caps">Jouw instapniveau</span>'
    + '<button class="doelwijzig" data-instap="opnieuw">opnieuw doen</button></div><div class="paneel-lijf niveau-lijf">';
  for(var g in GEBIED){
    if(!GEBIED.hasOwnProperty(g)) continue;
    var r = sc[g] || {g:0, n:0}, pct = r.n ? Math.round(r.g / r.n * 100) : 0;
    h += '<div class="niveau-rij"><div class="niveau-kop"><b>' + GEBIED[g].t + '</b><span>' + r.g + ' van ' + r.n + '</span></div>'
       + '<span class="niveau-track"><i style="width:' + pct + '%"></i></span></div>';
  }
  return h + '</div></div>';
}
function zwakKaart(){
  var z = zwakkeOnderdelen();
  var h = '<div class="paneel zwak"><div class="paneel-kop"><span class="caps">Wat je nog lastig vindt</span></div><div class="paneel-lijf zwak-lijf">';
  if(!z.length){
    h += '<p class="zwak-leeg">' + (!S.instap ? 'Na de instapquiz zie je hier wat je nog lastig vindt.' : gemaakt() ? 'Niets valt op dit moment op. Ga gewoon verder waar je was.' : 'Zodra je vragen maakt, zie je hier wat je nog lastig vindt.') + '</p>';
  }
  for(var i=0;i<z.length;i++){
    var r = z[i];
    var reden = (r.bron === 'instap') ? 'ging mis in de instapquiz'
              : (r.fout ? r.fout + (r.fout === 1 ? ' foute vraag open' : ' foute vragen open') : r.pct + ' procent in &eacute;&eacute;n keer goed');
    /* Nog nooit geopend: eerst de stof lezen. Al mee bezig geweest: de vragen oefenen. */
    var nieuw = !S.pogingen[key(r.c, 0)] && !scoreOnd(r.c);
    h += '<div class="zwak-rij"><div class="zwak-tekst"><b>' + r.c.naam + '</b><span>' + r.c.les.titel + ' &middot; ' + reden + '</span></div>'
       + (nieuw ? '<button class="btn klein" data-nav="' + r.c.id + '">Leer dit</button>'
                : r.fout ? '<button class="btn klein" data-oefen="ondfout" data-ond="' + r.c.id + '">Oefen deze vragen</button>'
                : '<button class="btn klein" data-nav="' + r.c.id + '">Naar dit deel</button>') + '</div>';
  }
  return h + '</div></div>';
}
/* ---------------- ziektebeelden die al besproken zijn ---------------- */
var ZIEKTEBEELDEN = [
  {k:'pneumonie', t:'Pneumonie', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'De blaasjes lopen vol, het gas komt er niet door',
   ana:'De lucht gaat via de neus en de mond, de luchtpijp en de steeds fijnere vertakkingen van de luchtwegen naar de longblaasjes (alveoli). Aan het eind van elke vertakking hangt een trosje blaasjes, zoals op de plaat. Ze hebben een dunne wand, en daar ligt een net van haarvaten tegenaan. Samen vormen ze het alveolocapillaire membraan waar het gas overheen moet.',
   fys:'Zo hoort het: lucht in het blaasje, bloed in het haarvat, en daartussen een wand van een cel dik. Zuurstof diffundeert die wand over het bloed in en bindt aan het hemoglobine, koolzuurgas gaat de andere kant op. Dat gaat alleen snel als de wand dun en droog is en de blaasjes open zijn. Hieronder probeer je het zelf, en zie je ook wat er gebeurt als de blaasjes vollopen.',
   pat:'Een infectie maakt de blaasjes vol met vocht en pus. De wand wordt dik en nat, zodat het gas er niet meer goed over kan: een diffusieprobleem. Je ziet koorts, hoesten, snel ademen en een lage saturatie, terwijl het koolzuurgas meestal nog normaal is (type 1).'},
  {k:'embolie', t:'Longembolie', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'De lucht komt wel, het bloed niet',
   ana:'De longslagader vertakt zich tot de haarvaten rond de blaasjes. Het bloed komt uit de rechterkamer, en een stolsel uit een beenader komt langs die weg als eerste in de long terecht.',
   fys:'Ventilatie en perfusie horen bij elkaar te passen: elk geventileerd blaasje krijgt bloed langs, zodat de zuurstof ook echt wordt opgenomen.',
   pat:'Een stolsel, meestal uit een beenader, loopt vast in een longslagader. De blaasjes erachter worden nog geventileerd, maar er stroomt geen bloed langs: een perfusieprobleem. Je ziet plotselinge benauwdheid, pijn bij het ademen, een snelle pols en een dalende saturatie. Op een gewone r&ouml;ntgenfoto zie je niets.'},
  {k:'longoedeem', t:'Longoedeem', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'Vocht uit de vaten in de blaasjes',
   ana:'De longhaarvaten liggen tegen de blaasjes aan. Ze krijgen hun bloed uit de rechterkamer en voeren het af naar de linkerboezem.',
   fys:'De druk in de longvaten is laag, zodat het vocht in het vat blijft en de blaasjes droog zijn. Het linkerhart pompt het bloed dat uit de long komt meteen door.',
   pat:'Krijgt het linkerhart het bloed niet weg, dan loopt de druk in de longvaten op. Vocht wordt de blaasjes in geduwd en de wand wordt nat, zodat het gas er niet meer over kan. Je ziet benauwdheid die erger wordt bij platliggen, snel ademen, soms roze schuimend sputum en een dalende saturatie.'},
  {k:'atelectase', t:'Atelectase', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'De blaasjes vallen dicht',
   ana:'De longblaasjes zijn dunwandige zakjes die open blijven staan door de onderdruk in de borstholte en door surfactant, een stof die de oppervlaktespanning in de wand verlaagt.',
   fys:'Een blaasje moet open blijven om gas te kunnen uitwisselen. Bij elke diepe zucht gaan dichtgevallen blaasjes weer open, en surfactant houdt ze daarna open.',
   pat:'Valt een deel van de long dicht, dan komt er geen lucht meer bij terwijl het bloed er wel langs blijft stromen. Dat bloed stroomt onverzadigd door naar links, een shunt, en de saturatie daalt zonder dat extra zuurstof veel helpt. Het gebeurt als een luchtweg verstopt raakt door slijm, als de long van buitenaf wordt samengedrukt door vocht of lucht, of als iemand te oppervlakkig ademt, bijvoorbeeld door pijn na een operatie. Je ziet verminderd ademgeruis boven dat gebied en een dalende saturatie. Diep doorzuchten, goed hoesten en snel mobiliseren zijn de manieren om het te voorkomen.'},
  {k:'pneumothorax', t:'Pneumothorax', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'De long klapt samen',
   ana:'De long ligt in de borstholte, omgeven door twee pleurabladen: een tegen de long en een tegen de borstwand. Daartussen zit een spleet met een dun laagje vocht.',
   fys:'In die spleet heerst onderdruk. Daardoor volgt de long de borstwand: zet de borstkas uit, dan zet de long mee uit en stroomt er lucht naar binnen.',
   pat:'Komt er lucht tussen de pleurabladen, dan valt de onderdruk weg en klapt de long in. Werkt het gat als een ventiel, dan bouwt de druk op en duwt de long het hart en de grote vaten weg: een spanningspneumothorax. Je ziet plotselinge pijn en benauwdheid en aan &eacute;&eacute;n kant minder ademgeruis; bij spanning een snel dalende bloeddruk en gestuwde halsvenen.'},
  {k:'copd', t:'COPD', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'Het uitademen zit vast',
   ana:'De luchtwegen vertakken zich van de luchtpijp tot de kleinste bronchioli en eindigen in de blaasjes. De wand van de blaasjes is elastisch.',
   fys:'Inademen is actief, uitademen gaat vanzelf: de elastische long veert terug en duwt de lucht naar buiten. De ademprikkel hangt normaal aan het koolzuurgas.',
   pat:'Blijvende vernauwing van de luchtwegen en schade aan de blaasjes, meestal door roken. De veerkracht is weg en het uitademen zit vast, zodat er lucht achterblijft. Het koolzuurgas is chronisch hoog en de ademprikkel hangt aan het zuurstoftekort. Je ziet chronische benauwdheid, een lange uitademing en vaak een lagere saturatie dan normaal.'},
  {k:'fibrose', t:'Longfibrose', groep:'De long', vorm:'Hypoxemisch', bij:'hyp',
   kort:'De long wordt stug',
   ana:'Het bindweefsel tussen de blaasjes, het interstitium, houdt de long bij elkaar en is normaal dun en rekbaar.',
   fys:'Een soepele long rekt makkelijk uit bij het inademen. Zo vul je met weinig moeite een groot volume, en het gas hoeft maar een dunne wand over.',
   pat:'Verlittekening maakt de long stug. Inademen kost moeite en het volume wordt kleiner: een restrictieve aandoening. De dikkere wand remt bovendien de diffusie. Je ziet snel en oppervlakkig ademen, een droge hoest en benauwdheid bij inspanning.'},
  {k:'infarct', t:'Hartinfarct', groep:'Hart en vaten', vorm:'Ischemisch', bij:'oorzaken',
   kort:'Een kransslagader zit dicht',
   ana:'De kransslagaders ontspringen uit de aorta vlak boven de hartkleppen en lopen over de buitenkant van het hart. Die voorzien de hartspier van bloed.',
   fys:'De hartspier werkt onafgebroken en haalt bijna alle zuurstof uit het bloed dat langskomt. Bij inspanning kan de aanvoer alleen omhoog als de kransslagaders wijder gaan.',
   pat:'Een plaque in de vaatwand scheurt open en er ontstaat een stolsel dat het vat afsluit. De hartspier erachter krijgt geen bloed en sterft af zolang het vat dicht is. Je ziet drukkende pijn op de borst, soms uitstralend, zweten, misselijkheid en angst. De saturatie is meestal normaal: het bloed is vol, het komt alleen niet aan.'},
  {k:'hartfalen', t:'Hartfalen', groep:'Hart en vaten', vorm:'Ischemisch', bij:'oorzaken',
   kort:'De pomp houdt het niet bij',
   ana:'Het hart is een dubbele pomp: de rechterhelft pompt naar de long, de linkerhelft naar het lichaam. De boezems verzamelen het bloed, de kamers pompen het weg.',
   fys:'Wat rechts wordt aangevoerd, moet links weer worden weggepompt. Het hart past zijn slagvolume aan de vraag aan en beide helften houden elkaar in evenwicht.',
   pat:'Het hart pompt te weinig weg voor wat het lichaam nodig heeft. Faalt links, dan stuwt het bloed op in de long en word je benauwd, vooral liggend. Faalt rechts, dan stuwt het in de halsvenen, de lever, de benen en de buik: dikke enkels en een gewicht dat oploopt.'},
  {k:'shock', t:'Shock', groep:'Hart en vaten', vorm:'Ischemisch', bij:'oorzaken',
   kort:'Het weefsel krijgt te weinig doorbloeding',
   ana:'De bloedsomloop bestaat uit een pomp (het hart), een leidingnet (de vaten) en een inhoud (het bloedvolume). Alle organen hangen aan datzelfde systeem.',
   fys:'Doorbloeding vraagt genoeg volume, een goed werkende pomp en vaten met de juiste weerstand. Valt een van de drie terug, dan vangt het lichaam dat eerst op met een snellere pols en nauwere vaten.',
   pat:'Wat de oorzaak ook is, te weinig volume, een zwakke pomp, wijd openstaande vaten of een blokkade: het weefsel krijgt te weinig bloed en schakelt over op verbranding zonder zuurstof. Je ziet een snelle pols en snelle ademhaling v&oacute;&oacute;r de lage bloeddruk, een koude klamme huid, onrust en minder urine.'},
  {k:'sepsis', t:'Sepsis', groep:'Hart en vaten', vorm:'Ischemisch', bij:'oorzaken',
   kort:'Een infectie die de vaten openzet',
   ana:'De kleine slagaders en de haarvaten door het hele lichaam. Hun wand regelt de doorbloeding van elk orgaan en houdt het vocht in het vat.',
   fys:'De vaatwand regelt de weerstand en laat alleen door wat erdoor moet. Het afweersysteem bestrijdt een infectie plaatselijk, zonder de rest van het lichaam te ontregelen.',
   pat:'Een ontregelde reactie op een infectie. Ontstekingsstoffen zetten de vaten door het hele lichaam open en maken de wand lek. De organen komen tekort, terwijl het hart juist hard pompt. Je ziet snel ademen, een snelle pols, koorts of juist een lage temperatuur, verwardheid en minder urine.'},
  {k:'koudebeen', t:'Acute arteri&euml;le occlusie', groep:'Hart en vaten', vorm:'Ischemisch', bij:'oorzaken',
   kort:'Het koude been',
   ana:'De beenslagader loopt vanuit de lies via de knieholte naar het onderbeen en de voet. Die voorziet de spieren, de zenuwen en de huid van bloed.',
   fys:'Slagaders voeren zuurstofrijk bloed aan onder druk. Je voelt dat als een pols in de lies, de knieholte, achter de binnenenkel en op de voetrug. Spierweefsel heeft die aanvoer voortdurend nodig.',
   pat:'Een stolsel of embolie sluit de slagader plotseling af. Het weefsel erachter krijgt geen bloed. Je ziet de zes P\'s: pijn, bleek, geen pols, tintelingen, krachtverlies en een koud been. De saturatie is normaal, het bloed komt alleen niet aan. Spierweefsel houdt het maar enkele uren vol.'},
  {k:'sikkel', t:'Sikkelcelziekte', groep:'Bloed en cel', vorm:'Anemisch', bij:'sikkelcel',
   kort:'Stugge cellen die vastlopen',
   ana:'De rode bloedcel is een soepel schijfje zonder kern, gevuld met hemoglobine. De cel moet zich door haarvaten wringen die smaller zijn dan de cel zelf.',
   fys:'Hemoglobine neemt in de long zuurstof op en geeft die in het weefsel weer af. De cel blijft daarbij soepel en gaat na zo\'n 120 dagen netjes ten onder in de milt.',
   pat:'Een erfelijke afwijking van het hemoglobine. Zodra de zuurstofspanning daalt klontert het samen en wordt de cel stug en sikkelvormig. Zulke cellen blijven steken in kleine vaten en gaan eerder kapot. Je ziet pijnaanvallen, bloedarmoede en geel oogwit door de versnelde afbraak. Uitdroging, kou en zuurstoftekort lokken een crisis uit.'},
  {k:'thorax', t:'Acuut thoraxsyndroom', groep:'Bloed en cel', vorm:'Anemisch', bij:'sikkelcel',
   kort:'De gevreesde complicatie bij sikkelcel',
   ana:'De longvaten: de longslagader vertakt zich tot haarvaten die tegen de blaasjes aan liggen, waar het bloed zijn zuurstof ophaalt.',
   fys:'Het bloed stroomt vrij door de longhaarvaten en de gaswisseling verloopt over de dunne wand. Juist in de long wordt het hemoglobine weer vol geladen.',
   pat:'Bij sikkelcelziekte lopen sikkelcellen vast in de longvaten. De doorbloeding en de gaswisseling van dat deel falen, en het zuurstoftekort dat daardoor ontstaat laat nog meer cellen sikkelen. Je ziet pijn op de borst, koorts, hoesten en een dalende saturatie. Dit kan snel verslechteren.'},
  {k:'covergif', t:'Koolstofmonoxidevergiftiging', groep:'Bloed en cel', vorm:'Anemisch', bij:'anem',
   kort:'Bezet de dragers en remt de cel',
   ana:'Hemoglobine in de rode bloedcel, met per molecuul vier bindingsplaatsen voor zuurstof, en de ademhalingsketen in het mitochondrion waar de zuurstof uiteindelijk wordt gebruikt.',
   fys:'Zuurstof bindt in de long aan het hemoglobine en laat in het weefsel weer los. In de cel neemt de ademhalingsketen hem op en maakt er energie mee.',
   pat:'Koolstofmonoxide bindt veel sterker aan hemoglobine dan zuurstof en bezet de bindingsplaatsen. Het is geen anemie, er zijn genoeg rode cellen, maar het zuurstoftekort werkt hetzelfde: te weinig werkende dragers, dus een anemische hypoxie. Het schuift de dissociatiecurve naar links, zodat de zuurstof die nog gebonden is slechter loslaat, en het remt de verbranding in de cel. Je ziet hoofdpijn, misselijkheid en verwardheid, vaak bij een kachel of geiser in huis. De gewone saturatiemeter geeft een normale waarde; het HbCO moet apart gemeten worden.'}
];
var ZIEKTE_GROEPEN = ['De long', 'Hart en vaten', 'Bloed en cel'];
var ZIEKTE_ICOON = {'De long':'long', 'Hart en vaten':'hart', 'Bloed en cel':'bloedcel'};
var ZIEKTE_SUB = {'De long':'Waar de lucht het bloed niet bereikt', 'Hart en vaten':'Waar het bloed niet aankomt', 'Bloed en cel':'Waar de dragers of de cel haperen'};
/* een vorm van hypoxie krijgt 'e hypoxie' erachter; een ander label (zoals Stolling) blijft zoals het is */
function vormNaam(v){ return /^(Hypoxemisch|Ischemisch|Anemisch|Histotoxisch|Koolstofmonoxide)$/.test(v) ? v + 'e hypoxie' : v; }
/* de ziektebeelden uit de latere lessen (shock, bloeddruk, stolling, zenuwstelsel) staan in ziekte.js */
(function(){
  var x = window.VPAZ_ZIEKTE_EXTRA; if(!x) return;
  var bekend = {}; for(var i=0;i<ZIEKTEBEELDEN.length;i++) bekend[ZIEKTEBEELDEN[i].k] = 1;
  var l = x.lijst || []; for(var j=0;j<l.length;j++) if(!bekend[l[j].k]) ZIEKTEBEELDEN.push(l[j]);
  if(x.sub) for(var sg in x.sub) if(x.sub.hasOwnProperty(sg)) ZIEKTE_SUB[sg] = x.sub[sg];
  if(x.wijzig) for(var w=0;w<ZIEKTEBEELDEN.length;w++){ var wz = x.wijzig[ZIEKTEBEELDEN[w].k]; if(wz) for(var p in wz) if(wz.hasOwnProperty(p)) ZIEKTEBEELDEN[w][p] = wz[p]; }
  var g = x.groepen || []; for(var n=0;n<g.length;n++){ if(ZIEKTE_GROEPEN.indexOf(g[n].naam) < 0){ ZIEKTE_GROEPEN.push(g[n].naam); ZIEKTE_ICOON[g[n].naam] = g[n].icoon; ZIEKTE_SUB[g[n].naam] = g[n].sub; } }
})();
function ziektebeeldenKaart(kaal){
  /* Alle ziektebeelden staan er, ook die waarvan het onderdeel nog gevuld moet worden. */
  var lijst = ZIEKTEBEELDEN.slice();
  var open = kaal || S.ziekteOpen !== false;
  var h = '<div class="paneel ziektes-blok' + (open ? ' open' : '') + (kaal ? ' kaal' : '') + '">'
    + (kaal ? '' : '<button class="paneel-kop begrip-kop" data-ziekteopen="1" aria-expanded="' + open + '">'
      + '<span class="caps">Ziektebeelden</span><span class="begrip-tel">' + lijst.length + ' ziektebeelden' + svgIcoon('pijl', 14) + '</span></button>');
  if(!open) return h + '</div>';
  h += '<div class="paneel-lijf ziekte-lijf"><div class="ziekte-kolommen">';
  for(var g=0;g<ZIEKTE_GROEPEN.length;g++){
    var groep = ZIEKTE_GROEPEN[g], items = lijst.filter(function(z){ return z.groep === groep; });
    if(!items.length) continue;
    /* Het label met de vorm van hypoxie staat in het linkervak, onder de subtekst. Heeft een
       groep ooit meer vormen, dan krijgt elke vorm een eigen kopje boven de tegels. */
    var vormen = [];
    for(var v=0;v<items.length;v++) if(vormen.indexOf(items[v].vorm) < 0) vormen.push(items[v].vorm);
    var een = (vormen.length === 1);
    h += '<div class="ziekte-kolom ' + ZIEKTE_ICOON[groep] + '">'
       + '<div class="ziekte-kolomkop"><span class="ziekte-icoon">' + svgIcoon(ZIEKTE_ICOON[groep], 26) + '</span>'
         + '<span><b>' + groep + '</b><small>' + ZIEKTE_SUB[groep] + '</small>'
         + (een && vormen[0] ? '<span class="ziekte-tag ' + vormen[0].toLowerCase() + '">' + vormNaam(vormen[0]) + '</span>' : '') + '</span></div>'
       + '<div class="ziekte-items' + (een ? '' : ' onderverdeeld') + '">';
    for(var w=0;w<vormen.length;w++){
      var vorm = vormen[w], deel = items.filter(function(z){ return z.vorm === vorm; });
      if(!een && vorm) h += '<div class="ziekte-subkop"><span class="ziekte-tag ' + vorm.toLowerCase() + '">' + vormNaam(vorm) + '</span></div>';
      for(var i=0;i<deel.length;i++){
        var z = deel[i];
        h += '<button class="ziekte-item" data-ziekte="' + z.k + '">'
           + '<span><b>' + z.t + (z.lat ? ', <em class="ziekte-lat">' + z.lat + '</em>' : '') + '</b><small>' + z.kort + '</small></span>' + svgIcoon('pijl', 14) + '</button>';
      }
    }
    h += '</div></div>';
  }
  h += '</div>';
  return h + '</div></div>';
}

/* Een ziektebeeld krijgt een eigen pagina: het label, de naam, anatomie, fysiologie en pathologie, en een sprong
   naar de leesstof. Onderaan blader je door naar het vorige of volgende ziektebeeld. */
function ziekteVan(k){ for(var i=0;i<ZIEKTEBEELDEN.length;i++) if(ZIEKTEBEELDEN[i].k === k) return ZIEKTEBEELDEN[i]; return null; }
function vZiekte(){
  var z = ziekteVan(S.ziekte);
  if(!z){ S.scherm = 'overzicht'; return vOverzicht(); }
  var lijst = ZIEKTEBEELDEN.slice();
  var idx = lijst.indexOf(z), vorige = idx > 0 ? lijst[idx - 1] : null, volgende = idx < lijst.length - 1 ? lijst[idx + 1] : null;
  /* de pagina blijft rustig: geen rijtje andere ziektebeelden en geen bladerknoppen eronder */
  var stil = true;
  var ZX = window.VPAZ_ZIEKTE_EXTRA || {}, zd = (ZX.delen || {})[z.k] || ZIEKTE_DELEN[z.k], driekol = zd ? {delen:zd, keten:(ZX.keten || {})[z.k] || ZIEKTE_KETEN[z.k] || [], plaat:ZIEKTE_PLAAT[z.k], oud:!!ZIEKTE_DELEN[z.k]} : null;
  var h = '<div class="ov inst ziektepagina' + (driekol ? ' zk3-pagina' : '') + '">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<div class="ziekte-titel ' + ZIEKTE_ICOON[z.groep] + '"><span class="ziekte-icoon groot">' + svgIcoon(ZIEKTE_ICOON[z.groep], 30) + '</span><div>'
    + '<p class="ziekte-pad">' + z.groep + (z.vorm ? ' <span class="scheider">&middot;</span> <span class="ziekte-vorm ' + z.vorm.toLowerCase() + '">' + vormNaam(z.vorm) + '</span>' : '') + '</p>'
    + '<h1>' + z.t + (z.lat ? ', <span class="ziekte-lat">' + z.lat + '</span>' : '') + '</h1><p class="ziekte-kort">' + z.kort + '</p></div></div>'
    + (driekol ? drieKolommen(z, driekol) : '')
    + (driekol ? '' : '') + (function(){
        if(driekol) return '';
        /* drie tabbladen naast elkaar: anatomie, fysiologie (met de oefening) en pathologie */
        var tabs = [['ana','Anatomie'],['fys','Fysiologie'],['pat','Pathologie']], nu = S.ziekteTab || 'ana';
        var t = '<div class="paneel afp"><div class="afp-tabs" role="tablist">';
        for(var i=0;i<tabs.length;i++) t += '<button class="afp-tab' + (tabs[i][0] === nu ? ' aan' : '') + '" role="tab" aria-selected="' + (tabs[i][0] === nu) + '" data-ziektetab="' + tabs[i][0] + '"><i>' + (i + 1) + '</i>' + tabs[i][1] + '</button>';
        /* De plaat laat zien wat er misgaat, dus hij hoort bij Fysiologie. */
        var pl = (nu === 'fys' && ZIEKTE_PLAAT[z.k]) ? ZIEKTE_PLAAT[z.k] : null;
        /* een ziektebeeld is leesstof: de tekst staat gewoon open, zonder
           oefening of casus eronder */
        var open = ZIEKTE_LEES_OPEN[nu] === undefined ? true : ZIEKTE_LEES_OPEN[nu];
        /* bij fysiologie zegt de vergelijkingstabel het al: dan geen inleidende alinea */
        var lees = ((nu === 'fys' && ZIEKTE_DELEN[z.k]) ? '' : '<p>' + z[nu] + '</p>')
          + (pl ? ('<figure class="ziekte-plaat">'
              + (pl.svg ? pl.svg : '<img src="' + pl.src + '" alt="' + pl.alt + '">')
              + '<figcaption>' + pl.onder + '</figcaption></figure>') : '')
          + (nu === 'ana' ? delenTabel(z.k, 'b', 'Hoe het gebouwd is') : '')
          + (nu === 'fys' ? vergelijkTabel(z.k, z.t) : '')
          + (nu === 'pat' ? ketenHTML(z.k) : '');
        t += '</div><div class="afp-lijf">'
          /* De leesstof van een ziektebeeld staat altijd open: inklappen levert
             niets op, want er staat verder niets op dit tabblad. */
          + '<div class="leesklap open">'
          + '<div class="leesklap-lijf' + (pl ? ' met-plaat' : '') + '">' + lees + '</div></div>'
          + '</div></div>';
        return t;
      })()
    + (function(){
        if(stil) return '';
        var rest = lijst.filter(function(x){ return x.groep === z.groep && x.k !== z.k; });
        if(!rest.length) return '';
        var r = '<div class="ziekte-rest"><span class="caps">Ook bij ' + z.groep.toLowerCase() + '</span><div class="ziekte-restrij">';
        for(var i=0;i<rest.length;i++) r += '<button class="ziekte-restknop" data-ziekte="' + rest[i].k + '"><b>' + rest[i].t + (rest[i].lat ? ', <em class="ziekte-lat">' + rest[i].lat + '</em>' : '') + '</b><small>' + rest[i].kort + '</small></button>';
        return r + '</div></div>';
      })()
    + (stil ? '' : '<div class="ziekte-blader">'
    + (vorige ? '<button class="terug-link" data-ziekte="' + vorige.k + '">' + svgIcoon('pijl', 14) + ' ' + vorige.t + '</button>' : '<span></span>')
    + (volgende ? '<button class="terug-link verder" data-ziekte="' + volgende.k + '">' + volgende.t + ' ' + svgIcoon('pijl', 14) + '</button>' : '<span></span>')
    + '</div>')
    + '</div>';
  return h;
}

/* Ziektebeelden met een korte tekst: anatomie, fysiologie en pathologie naast
   elkaar op één pagina, zonder tabbladen. Anatomie: de bouw per deel.
   Fysiologie: wat elk deel normaal doet en wat er bij deze ziekte misgaat.
   Pathologie: van oorzaak tot behandeling, stap voor stap. */
function drieKolommen(z, x){
  var kol = function(nr, titel, cls, lijf, extra){ return '<section class="zk3-kol ' + cls + '"><h2 class="zk3-kop"><i>' + nr + '</i>' + titel + (extra || '') + '</h2>' + lijf + '</section>'; };
  var ana = '<p class="zk3-intro">' + z.ana + '</p><dl class="zk3-delen">';
  for(var i=0;i<x.delen.length;i++) ana += '<dt>' + x.delen[i].n + '</dt><dd>' + x.delen[i].b + '</dd>';
  ana += '</dl>';
  /* bij de oudere ziektebeelden verwijst de fysiologietekst naar een oefening; de tabel zegt het al */
  var fys = (x.oud ? '' : '<p class="zk3-intro">' + z.fys + '</p>')
    + '<div class="zk3-fys">';
  for(var j=0;j<x.delen.length;j++) fys += '<div class="zk3-fdeel"><b>' + x.delen[j].n + '</b><p><span class="zk3-lab gezond">Normaal</span>' + x.delen[j].d + '</p>' + (x.delen[j].raak ? '<p><span class="zk3-lab ziek">Bij ziekte</span>' + x.delen[j].raak + '</p>' : '') + '</div>';
  fys += '</div>';
  var pat = '<ol class="zk3-keten">';
  for(var k=0;k<x.keten.length;k++) pat += '<li><span class="keten-nr">' + (k + 1) + '</span><div><b>' + x.keten[k].k + '</b><p>' + x.keten[k].t + '</p></div></li>';
  pat += '</ol>';
  if(!x.keten.length) pat = '<p class="zk3-intro">' + z.pat + '</p>';
  if(z.bij) pat += '<button class="zoekspring zk3-les" data-zoekga="' + z.bij + '" data-zoekstap="0">Lees verder in de lesstof' + svgIcoon('pijl', 12) + '</button>';
  return '<div class="zk3">' + kol(1, 'Anatomie', 'ana', ana) + kol(2, 'Fysiologie', 'fys', fys, x.plaat ? '<button class="zk3-plaatknop" onclick="zk3Plaat(\'' + z.k + '\')">Gezond en ziek bekijken</button>' : '') + kol(3, 'Pathologie', 'pat', pat) + '</div>';
}

/* De plaat (gezond tegenover ziek) opent groot over de pagina. */
function zk3Plaat(k){
  var pl = ZIEKTE_PLAAT[k]; if(!pl) return;
  var d = document.createElement('div'); d.className = 'zz-zoom zk3-zoom';
  d.innerHTML = '<div class="zk3-zoomvak">' + (pl.svg ? pl.svg : '<img src="' + pl.src + '" alt="' + pl.alt + '">') + '<p>' + pl.onder + '</p><span class="zk3-sluit">Klik om te sluiten</span></div>';
  d.onclick = function(){ d.remove(); };
  document.body.appendChild(d);
}
/* ---------------- volgorde-opdracht bij de fysiologie ---------------- */
/* De stappen van de gaswisseling staan door elkaar. Je sleept (of tikt) ze in de goede volgorde.
   Daarna dezelfde stappen bij een pneumonie, waar er een paar anders lopen. */
var VOLGORDE = {};
VOLGORDE.pneumonie = [
  {kop:'Gezonde long: zet de gaswisseling op volgorde', naam:'gezond',
   stappen:[
     'Lucht stroomt via de luchtweg het longblaasje in',
     'Zuurstof gaat door de dunne wand naar het haarvat',
     'Zuurstof bindt aan het hemoglobine in de rode cel',
     'Koolzuurgas gaat de andere kant op, het blaasje in',
     'Het koolzuurgas wordt uitgeademd',
     'Het rode bloed stroomt via de longader naar het hart'],
   uitleg:'Zo hoort het: lucht in, zuurstof over de dunne wand naar het bloed en aan het hemoglobine, koolzuurgas de andere kant op en uitgeademd. Het verzadigde bloed gaat naar het hart.'},
  {kop:'Long met pneumonie: wat gebeurt er nu, in welke volgorde?', naam:'pneumonie',
   stappen:[
     'De ontsteking vult het blaasje met vocht en pus',
     'De wand wordt dik en nat',
     'Zuurstof komt niet meer door de wand, koolzuurgas nog wel',
     'Het bloed stroomt onverzadigd langs het blaasje',
     'In de longader mengt het zich met bloed van gezonde blaasjes',
     'De saturatie zakt, het koolzuurgas blijft normaal: type 1'],
   uitleg:'Het vocht maakt de wand dik en nat. Zuurstof lost slecht op in vocht en blijft steken, koolzuurgas komt nog weg. Het bloed stroomt langs zonder zuurstof op te nemen, mengt zich in de longader, en de saturatie zakt terwijl het koolzuurgas normaal blijft: type 1.'}
];
var VO = null;
function ziReset(){ VO = {ronde:0, orde:null, klaar:false, fout:[], pogingen:0}; }
ziReset();
function voSchud(n, r){
  /* een vaste, maar niet-oplopende volgorde per ronde, zodat het niet toevallig al goed staat */
  var basis = [[3,0,5,2,1,4],[4,1,3,5,0,2]][r % 2], uit = [];
  for(var i=0;i<n;i++) uit.push(basis[i]);
  return uit;
}
var ZIEKTE_INTERACTIEF = {};
ZIEKTE_INTERACTIEF.pneumonie = function(){
  var rondes = VOLGORDE.pneumonie, r = rondes[Math.min(VO.ronde, rondes.length - 1)];
  if(!VO.orde) VO.orde = voSchud(r.stappen.length, VO.ronde);
  var h = '<div class="zi-blok vo-blok">'
    + '<p class="zi-intro">Zet de stappen in de goede volgorde: sleep ze, of tik op de pijltjes. Controleer daarna.</p>'
    + '<div class="zi-fasen"><span class="' + (VO.ronde > 0 ? 'af' : 'nu') + '"><i>' + (VO.ronde > 0 ? '&#10003;' : '1') + '</i><b>Gezonde long</b></span>'
    + '<span class="' + (VO.ronde > 0 ? (VO.klaar ? 'af' : 'nu') : '') + '"><i>' + (VO.ronde > 0 && VO.klaar ? '&#10003;' : '2') + '</i><b>Long met pneumonie</b></span></div>'
    + '<div class="zi-kop"><div class="zi-kopregel"><span class="caps zi-fasenaam">Ronde ' + (VO.ronde + 1) + ' van 2</span><button class="doelwijzig" data-zireset="1">Opnieuw</button></div>'
    + '<p class="zi-opdracht">' + r.kop + '</p></div>'
    + '<ol class="vo-lijst' + (VO.klaar ? ' klaar' : '') + '">';
  for(var i=0;i<VO.orde.length;i++){
    var idx = VO.orde[i], fout = VO.fout.indexOf(i) >= 0;
    h += '<li class="vo-item' + (fout ? ' fout' : '') + (VO.klaar ? ' goed' : '') + '" draggable="' + !VO.klaar + '" data-vopos="' + i + '">'
       + '<span class="vo-nr">' + (i + 1) + '</span><span class="vo-tekst">' + r.stappen[idx] + '</span>'
       + (VO.klaar ? '' : '<span class="vo-knoppen"><button data-voomhoog="' + i + '" aria-label="Omhoog"' + (i === 0 ? ' disabled' : '') + '>' + svgIcoon('pijl', 13) + '</button><button data-voomlaag="' + i + '" aria-label="Omlaag"' + (i === VO.orde.length - 1 ? ' disabled' : '') + '>' + svgIcoon('pijl', 13) + '</button></span>')
       + '</li>';
  }
  h += '</ol>';
  if(VO.klaar){
    h += '<div class="feedback"><span class="lab">Goed</span><p>' + r.uitleg + '</p></div>'
      + (VO.ronde < rondes.length - 1 ? '<div class="btnrow"><button class="btn" data-vovolgende="1">Naar de long met pneumonie' + svgIcoon('pijl', 15) + '</button></div>'
                                       : '<p class="vo-slot">Je hebt allebei de rondes gedaan. Onder Pathologie ga je hiermee verder in de casus.</p>');
  } else {
    h += (VO.fout.length ? '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + VO.fout.length + (VO.fout.length === 1 ? ' stap staat' : ' stappen staan') + ' nog niet op de goede plek. Die zijn gemarkeerd.</p></div>' : '')
      + '<div class="btnrow"><button class="btn" data-vocheck="1">Controleer de volgorde</button></div>';
  }
  return h + '</div>';
};
function voWissel(i, j){
  if(j < 0 || j >= VO.orde.length) return;
  var t = VO.orde[i]; VO.orde[i] = VO.orde[j]; VO.orde[j] = t; VO.fout = [];
}
function voCheck(){
  VO.fout = []; VO.pogingen++;
  for(var i=0;i<VO.orde.length;i++) if(VO.orde[i] !== i) VO.fout.push(i);
  if(!VO.fout.length){ VO.klaar = true; tikDag(); bewaar(); }
}
function voVolgende(){ VO.ronde++; VO.orde = null; VO.klaar = false; VO.fout = []; }
function voTeken(){ var b = document.querySelector('.vo-blok'); if(b){ b.outerHTML = ZIEKTE_INTERACTIEF[S.ziekte](); ziStart(); } else render(); }
function ziStart(){
  /* slepen met de muis of de vinger */
  var lijst = document.querySelector('.vo-lijst'); if(!lijst || VO.klaar) return;
  var van = null;
  lijst.addEventListener('dragstart', function(e){ var li = e.target.closest('.vo-item'); if(!li) return; van = +li.dataset.vopos; li.classList.add('sleep'); e.dataTransfer.effectAllowed = 'move'; try{ e.dataTransfer.setData('text/plain', String(van)); }catch(_){} });
  lijst.addEventListener('dragover', function(e){ e.preventDefault(); var li = e.target.closest('.vo-item'); var alle = lijst.querySelectorAll('.vo-item'); for(var i=0;i<alle.length;i++) alle[i].classList.toggle('over', alle[i] === li); });
  lijst.addEventListener('dragleave', function(e){ var li = e.target.closest('.vo-item'); if(li) li.classList.remove('over'); });
  lijst.addEventListener('drop', function(e){
    e.preventDefault(); var li = e.target.closest('.vo-item'); if(!li || van === null) return;
    var naar = +li.dataset.vopos; if(naar === van) return;
    var item = VO.orde.splice(van, 1)[0]; VO.orde.splice(naar, 0, item); VO.fout = []; van = null; voTeken();
  });
  lijst.addEventListener('dragend', function(){ var alle = lijst.querySelectorAll('.vo-item'); for(var i=0;i<alle.length;i++) alle[i].classList.remove('sleep', 'over'); van = null; });
  /* aanraken: vasthouden en verschuiven */
  var raak = null, raakY = 0;
  lijst.addEventListener('touchstart', function(e){ var li = e.target.closest('.vo-tekst, .vo-nr'); if(!li) return; raak = li.closest('.vo-item'); raakY = e.touches[0].clientY; raak.classList.add('sleep'); }, {passive:true});
  lijst.addEventListener('touchmove', function(e){
    if(!raak) return; e.preventDefault();
    var y = e.touches[0].clientY, pos = +raak.dataset.vopos, hoogte = raak.offsetHeight + 8;
    if(y - raakY > hoogte * 0.6 && pos < VO.orde.length - 1){ voWissel(pos, pos + 1); raakY = y; voTeken(); raak = document.querySelector('[data-vopos="' + (pos + 1) + '"]'); if(raak) raak.classList.add('sleep'); }
    else if(raakY - y > hoogte * 0.6 && pos > 0){ voWissel(pos, pos - 1); raakY = y; voTeken(); raak = document.querySelector('[data-vopos="' + (pos - 1) + '"]'); if(raak) raak.classList.add('sleep'); }
  }, {passive:false});
  lijst.addEventListener('touchend', function(){ if(raak) raak.classList.remove('sleep'); raak = null; }, {passive:true});
}
/* ---------------- plaat bij de anatomie van een ziektebeeld ---------------- */
var ZIEKTE_PLAAT = {
  pneumothorax:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een halve borstkas met de middenlijn links en de long die de hele ruimte vult"><defs><radialGradient id="l-pnxg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-pnxg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-pnxg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-pnxg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-pnxg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><line x1="60" y1="36" x2="60" y2="198" stroke="#5B5467" stroke-width="2" stroke-dasharray="7 6"/><text x="46" y="118" text-anchor="middle" font-size="13" fill="#5B5467" transform="rotate(-90 46 118)">middenlijn</text><path d="M60 44 H180 C 226 44, 252 80, 252 116 C 252 152, 226 190, 180 190 H60 Z" fill="#FFFFFF" stroke="#4A4455" stroke-width="5"/><path d="M70 56 H176 C 214 56, 238 86, 238 116 C 238 146, 214 178, 176 178 H70 Z" fill="url(#l-pnxg)" stroke="#7E95A8" stroke-width="4"/><text x="152" y="122" text-anchor="middle" font-size="14" fill="#5B5467">de long vult de borstkas</text><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="dezelfde borstkas waarin lucht van buiten naar binnen komt en de long zich heeft teruggetrokken naar de middenlijn"><defs><radialGradient id="l-pnx" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-pnx" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-pnx" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-pnx" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-pnx" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><line x1="60" y1="36" x2="60" y2="198" stroke="#5B5467" stroke-width="2" stroke-dasharray="7 6"/><text x="46" y="118" text-anchor="middle" font-size="13" fill="#5B5467" transform="rotate(-90 46 118)">middenlijn</text><path d="M60 44 H180 C 226 44, 252 80, 252 116 C 252 152, 226 190, 180 190 H60 Z" fill="#F7F5F9" stroke="#4A4455" stroke-width="5"/><path d="M70 56 H176 C 214 56, 238 86, 238 116 C 238 146, 214 178, 176 178 H70 Z" fill="none" stroke="#CFC9D6" stroke-width="2" stroke-dasharray="6 5"/><path d="M70 70 H128 C 152 70, 164 92, 164 116 C 164 140, 152 164, 128 164 H70 Z" fill="url(#l-pnx)" stroke="#7E95A8" stroke-width="4"/><text x="206" y="92" text-anchor="middle" font-size="14" fill="#5B5467">lucht</text><line x1="282" y1="128" x2="236" y2="128" stroke="#BE3B2E" stroke-width="2.5" marker-end="url(#r-pnx)"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij pneumothorax</text></svg></div>', onder:'Links vult de long de hele borstkas en ligt hij strak tegen de wand. Rechts is er lucht tussen de wand en de long gekomen: de long trekt zich terug naar de middenlijn en dat deel doet niet meer mee aan de gaswisseling.'},
  copd:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met een wijde luchtweg erboven"><defs><radialGradient id="l-cpdg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-cpdg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-cpdg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-cpdg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-cpdg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-cpdg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-cpdg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-cpdg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een vernauwde luchtweg boven een opgerekt blaasje, waardoor de lucht er niet meer uit komt"><defs><radialGradient id="l-cpd" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-cpd" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-cpd" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#8E5B7A"/><stop offset="100%" stop-color="#8E5B7A"/></linearGradient><marker id="p-cpd" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-cpd" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V62" fill="none" stroke="#7E95A8" stroke-width="8" stroke-linecap="round"/><path d="M150 20 V58" fill="none" stroke="#CFE4EE" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="116" r="58" fill="url(#l-cpd)" stroke="#7E95A8" stroke-width="4"/><path d="M112 128 q16 10 32 0 q16 -10 32 0" fill="none" stroke="#7E95A8" stroke-width="2.5" opacity=".7"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="183" y1="33" x2="201" y2="51"/><line x1="201" y1="33" x2="183" y2="51"/></g><path d="M18 180 H282" fill="none" stroke="url(#b-cpd)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij COPD</text></svg></div>', onder:'Links gaat de lucht er vlot in en uit. Rechts is de luchtweg vernauwd en is het blaasje opgerekt: de lucht komt er niet meer goed uit, dus blijft er oude lucht achter en lukt de gaswisseling maar half.'},
  fibrose:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met een dun wandje tussen lucht en bloed"><defs><radialGradient id="l-fibg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-fibg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-fibg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-fibg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-fibg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-fibg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-fibg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-fibg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een blaasje met een dik, stug wandje tussen de lucht en het bloed"><defs><radialGradient id="l-fib" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-fib" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-fib" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#39569B"/><stop offset="100%" stop-color="#39569B"/></linearGradient><marker id="p-fib" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-fib" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-fib)" stroke="#7E95A8" stroke-width="4"/><rect x="52" y="152" width="196" height="18" rx="9" fill="#EDEAF0" stroke="#9A93A6" stroke-width="3"/><path d="M18 180 H282" fill="none" stroke="url(#b-fib)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="152" x2="159" y2="170"/><line x1="159" y1="152" x2="141" y2="170"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij longfibrose</text></svg></div>', onder:'Links is het wandje tussen lucht en bloed flinterdun. Rechts is het dik en stug geworden: de zuurstof komt er veel trager doorheen, en bij inspanning lukt het helemaal niet meer.'},
  hartfalen:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een hart dat wegpompt wat er binnenkomt"><defs><radialGradient id="l-hflg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-hflg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-hflg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-hflg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-hflg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><rect x="95" y="62" width="110" height="86" rx="26" fill="#F3DCDA" stroke="#BE3B2E" stroke-width="3"/><path d="M113 108 h74" stroke="#BE3B2E" stroke-width="2" opacity=".5"/><line x1="150" y1="156" x2="150" y2="196" stroke="#241F2B" stroke-width="4" marker-end="url(#p-hflg)"/><text x="150" y="42" text-anchor="middle" font-size="14" fill="#5B5467">het hart pompt weg wat binnenkomt</text><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een opgerekt hart dat maar een klein beetje wegpompt, terwijl het bloed ervoor blijft staan"><defs><radialGradient id="l-hfl" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-hfl" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-hfl" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-hfl" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-hfl" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><rect x="83" y="62" width="134" height="96" rx="26" fill="#EADFE6" stroke="#8E7C94" stroke-width="3"/><path d="M101 108 h98" stroke="#8E7C94" stroke-width="2" opacity=".5"/><line x1="150" y1="166" x2="150" y2="186" stroke="#241F2B" stroke-width="4" marker-end="url(#p-hfl)"/><text x="150" y="42" text-anchor="middle" font-size="14" fill="#5B5467">er blijft bloed voor de deur staan</text><line x1="92" y1="70" x2="52" y2="70" stroke="#BE3B2E" stroke-width="2.5" marker-end="url(#r-hfl)"/><line x1="208" y1="70" x2="248" y2="70" stroke="#BE3B2E" stroke-width="2.5" marker-end="url(#r-hfl)"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij hartfalen</text></svg></div>', onder:'Links pompt het hart elke slag weg wat er binnenkomt. Rechts lukt dat niet meer: er gaat minder naar voren en het bloed stuwt terug, naar de longen of naar het lichaam. Daar komt de benauwdheid en het oedeem vandaan.'},
  shock:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een goed gevuld vat met daaronder doorbloed weefsel"><defs><radialGradient id="l-shkg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-shkg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-shkg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-shkg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-shkg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="26" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-shkg)" stroke-width="20" stroke-linecap="round"/><line x1="150" y1="110" x2="150" y2="146" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-shkg)"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#E8DCD9" stroke="#C3A9A3" stroke-width="2.5"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een vat waar nauwelijks bloed doorheen stroomt en weefsel dat grauw wordt"><defs><radialGradient id="l-shk" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-shk" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-shk" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-shk" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-shk" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="26" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-shk)" stroke-width="8" stroke-linecap="round"/><line x1="150" y1="110" x2="150" y2="146" stroke="#BE3B2E" stroke-width="2.5" marker-end="url(#r-shk)"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#DAD7DE" stroke="#A9A3B3" stroke-width="2.5"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="123" x2="159" y2="141"/><line x1="159" y1="123" x2="141" y2="141"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij shock</text></svg></div>', onder:'Links stroomt er genoeg bloed langs het weefsel. Rechts komt er te weinig doorheen, door te weinig volume of een pomp die het niet bijhoudt: het weefsel krijgt zijn zuurstof niet, hoe goed het bloed ook geladen is.'},
  sepsis:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een vat met een gesloten wand en doorbloed weefsel"><defs><radialGradient id="l-sepg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-sepg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-sepg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-sepg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-sepg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="26" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-sepg)" stroke-width="20" stroke-linecap="round"/><line x1="150" y1="110" x2="150" y2="146" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-sepg)"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#E8DCD9" stroke="#C3A9A3" stroke-width="2.5"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een wijd, lekkend vat waaruit vocht naar buiten druppelt, met grauw weefsel eronder"><defs><radialGradient id="l-sep" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-sep" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-sep" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-sep" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-sep" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="30" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-sep)" stroke-width="22" stroke-linecap="round" opacity=".85"/><g fill="#B89CC6" opacity=".9"><circle cx="78" cy="124" r="6"/><circle cx="132" cy="132" r="5"/><circle cx="186" cy="124" r="6"/><circle cx="232" cy="134" r="5"/></g><rect x="46" y="152" width="208" height="46" rx="14" fill="#DAD7DE" stroke="#A9A3B3" stroke-width="2.5"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="167" x2="159" y2="185"/><line x1="159" y1="167" x2="141" y2="185"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij sepsis</text></svg></div>', onder:'Links houdt de vaatwand het vocht binnen en komt de zuurstof bij de cellen. Rechts staan de vaten wijd open en lekt de wand: het bloed stroomt wel, maar de druk zakt en de cel krijgt alsnog te weinig.'},
  koudebeen:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een open slagader met doorbloed weefsel erachter"><defs><radialGradient id="l-kbng" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-kbng" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-kbng" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-kbng" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-kbng" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="26" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-kbng)" stroke-width="20" stroke-linecap="round"/><line x1="150" y1="110" x2="150" y2="146" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-kbng)"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#E8DCD9" stroke="#C3A9A3" stroke-width="2.5"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een slagader die halverwege door een stolsel is afgesloten, met grauw weefsel erachter"><defs><radialGradient id="l-kbn" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-kbn" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-kbn" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="170" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#E7E3EC"/><stop offset="100%" stop-color="#E7E3EC"/></linearGradient><marker id="p-kbn" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-kbn" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#E7E3EC" stroke-width="26" stroke-linecap="round"/><path d="M18 96 H282" fill="none" stroke="url(#b-kbn)" stroke-width="20" stroke-linecap="round"/><ellipse cx="166" cy="96" rx="22" ry="13" fill="#241F2B" opacity=".85"/><line x1="150" y1="110" x2="150" y2="146" stroke="#BE3B2E" stroke-width="2.5" marker-end="url(#r-kbn)"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#DAD7DE" stroke="#A9A3B3" stroke-width="2.5"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="123" x2="159" y2="141"/><line x1="159" y1="123" x2="141" y2="141"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij een occlusie</text></svg></div>', onder:'Links stroomt het bloed door tot in het weefsel. Rechts zit de slagader dicht door een stolsel: achter die plek komt geen bloed meer, en het been wordt koud, bleek en pijnlijk.'},
  sikkel:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="ronde, buigzame rode bloedcellen die vlot door het vat schuiven"><defs><radialGradient id="l-sikg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-sikg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-sikg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-sikg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-sikg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#F3EEF0" stroke-width="40" stroke-linecap="round"/><ellipse cx="80" cy="96" rx="17" ry="12" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><ellipse cx="150" cy="96" rx="17" ry="12" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><ellipse cx="220" cy="96" rx="17" ry="12" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#E8DCD9" stroke="#C3A9A3" stroke-width="2.5"/><line x1="150" y1="118" x2="150" y2="148" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-sikg)"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="vervormde, stijve cellen die in het vat vast komen te zitten, met grauw weefsel erachter"><defs><radialGradient id="l-sik" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-sik" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-sik" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-sik" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-sik" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 96 H282" fill="none" stroke="#F3EEF0" stroke-width="40" stroke-linecap="round"/><path d="M150 76 v40" stroke="#D8D2DE" stroke-width="3"/><path d="M78 86 q18 -10 34 6 q-14 -2 -22 8 q-10 10 -12 -4 z" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><path d="M110 86 q18 -10 34 6 q-14 -2 -22 8 q-10 10 -12 -4 z" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><path d="M142 86 q18 -10 34 6 q-14 -2 -22 8 q-10 10 -12 -4 z" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><rect x="46" y="152" width="208" height="46" rx="14" fill="#DAD7DE" stroke="#A9A3B3" stroke-width="2.5"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="123" x2="159" y2="141"/><line x1="159" y1="123" x2="141" y2="141"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij sikkelcelziekte</text></svg></div>', onder:'Links schuiven ronde, buigzame cellen vlot door de kleinste vaten. Rechts zijn ze vervormd en stijf: ze blijven haken en sluiten het vat af, waardoor het weefsel erachter zonder zuurstof komt te zitten.'},
  thorax:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met vlot stromend bloed eronder"><defs><radialGradient id="l-thxg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-thxg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-thxg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-thxg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-thxg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-thxg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-thxg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-thxg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="sikkelcellen die vastlopen in het haarvat onder een blaasje dat begint vol te lopen"><defs><radialGradient id="l-thx" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-thx" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-thx" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#39569B"/><stop offset="100%" stop-color="#39569B"/></linearGradient><marker id="p-thx" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-thx" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-thx)" stroke="#7E95A8" stroke-width="4"/><clipPath id="k-thx"><circle cx="150" cy="106" r="44"/></clipPath><rect x="104" y="124" width="92" height="30" fill="url(#v-thx)" clip-path="url(#k-thx)"/><path d="M18 180 H282" fill="none" stroke="url(#b-thx)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><path d="M100 170 q18 -10 34 6 q-14 -2 -22 8 q-10 10 -12 -4 z" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><path d="M164 170 q18 -10 34 6 q-14 -2 -22 8 q-10 10 -12 -4 z" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="141" x2="159" y2="159"/><line x1="159" y1="141" x2="141" y2="159"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij acuut thoraxsyndroom</text></svg></div>', onder:'Links stroomt het bloed vlot langs het blaasje. Rechts lopen sikkelcellen vast in de longvaten en loopt het blaasje vol: de long raakt ontstoken en de saturatie zakt, terwijl de pati&euml;nt pijn op de borst krijgt.'},
  covergif:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="rode bloedcellen met zuurstof op het hemoglobine"><defs><radialGradient id="l-covg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-covg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-covg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-covg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-covg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 110 H282" fill="none" stroke="#F3EEF0" stroke-width="46" stroke-linecap="round"/><g><ellipse cx="70" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="70" cy="110" r="6" fill="#BE3B2E"/></g><g><ellipse cx="125" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="125" cy="110" r="6" fill="#BE3B2E"/></g><g><ellipse cx="180" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="180" cy="110" r="6" fill="#BE3B2E"/></g><g><ellipse cx="235" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="235" cy="110" r="6" fill="#BE3B2E"/></g><text x="150" y="168" text-anchor="middle" font-size="14" fill="#5B5467">zuurstof zit op het hemoglobine</text><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="dezelfde cellen, maar nu met koolmonoxide op de plek waar de zuurstof hoort"><defs><radialGradient id="l-cov" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-cov" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-cov" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-cov" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-cov" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M18 110 H282" fill="none" stroke="#F3EEF0" stroke-width="46" stroke-linecap="round"/><g><ellipse cx="70" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="70" cy="110" r="6" fill="#241F2B"/></g><g><ellipse cx="125" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="125" cy="110" r="6" fill="#241F2B"/></g><g><ellipse cx="180" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="180" cy="110" r="6" fill="#241F2B"/></g><g><ellipse cx="235" cy="110" rx="21" ry="15" fill="#E4B3AA" stroke="#BE3B2E" stroke-width="2.5"/><circle cx="235" cy="110" r="6" fill="#241F2B"/></g><text x="150" y="168" text-anchor="middle" font-size="14" fill="#5B5467">koolmonoxide zit op de plek van zuurstof</text><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="69" x2="159" y2="87"/><line x1="159" y1="69" x2="141" y2="87"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij CO-vergiftiging</text></svg></div>', onder:'Links zit er zuurstof op het hemoglobine en komt die bij de cellen aan. Rechts heeft koolmonoxide die plek ingenomen: de dragers zijn er wel, maar ze vervoeren geen zuurstof meer, en de saturatiemeter ziet het verschil niet.'},

  longoedeem:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met daaronder het haarvat, waarin het bloed van blauw naar rood kleurt"><defs><radialGradient id="l-oedg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-oedg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-oedg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-oedg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-oedg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-oedg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-oedg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="hetzelfde blaasje half vol vocht met een vochtlaag ertussen, waarbij het bloed blauw blijft"><defs><radialGradient id="l-oedz" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-oedz" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-oedz" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#39569B"/><stop offset="100%" stop-color="#39569B"/></linearGradient><marker id="p-oedz" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-oedz)" stroke="#7E95A8" stroke-width="4"/><clipPath id="k-oedz"><circle cx="150" cy="106" r="44"/></clipPath><rect x="104" y="112" width="92" height="42" fill="url(#v-oedz)" clip-path="url(#k-oedz)"/><path d="M106 112 q11 -7 22 0 q11 7 22 0 q11 -7 22 0 q11 7 22 0" fill="none" stroke="#B89CC6" stroke-width="2.5" clip-path="url(#k-oedz)"/><rect x="52" y="154" width="196" height="16" rx="8" fill="url(#v-oedz)" stroke="#B89CC6" stroke-width="2"/><path d="M18 180 H282" fill="none" stroke="url(#b-oedz)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="153" x2="159" y2="171"/><line x1="159" y1="153" x2="141" y2="171"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij longoedeem</text></svg></div>', onder:'Links neemt het bloed onder het blaasje zuurstof op en kleurt het van blauw naar rood. Rechts ligt er vocht tussen lucht en bloed en staat het blaasje half vol: de zuurstof komt er niet meer door en het bloed blijft blauw.'},
  atelectase:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met daaronder het haarvat, waarin het bloed van blauw naar rood kleurt"><defs><radialGradient id="l-ateg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-ateg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-ateg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-ateg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-ateg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-ateg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-ateg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="hetzelfde blaasje dichtgevallen tot een klein bolletje, terwijl het bloed er nog net zo hard langs stroomt en blauw blijft"><defs><radialGradient id="l-atez" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-atez" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-atez" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#39569B"/><stop offset="100%" stop-color="#39569B"/></linearGradient><marker id="p-atez" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker></defs><path d="M150 16 V84" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V80" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><path d="M150 104 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0" fill="url(#l-atez)" stroke="#7E95A8" stroke-width="4"/><g stroke="#7E95A8" stroke-width="2.5" opacity=".8" stroke-linecap="round"><line x1="138" y1="98" x2="162" y2="98"/><line x1="140" y1="110" x2="160" y2="110"/></g><path d="M18 180 H282" fill="none" stroke="url(#b-atez)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="141" x2="159" y2="159"/><line x1="159" y1="141" x2="141" y2="159"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij atelectase</text></svg></div>', onder:'Links is het blaasje open en wisselt het gas uit. Rechts is het dichtgevallen: er komt geen lucht meer in, terwijl het bloed er nog net zo hard langs stroomt. Dat bloed komt onveranderd blauw aan de andere kant uit, en dat is precies wat een shunt is.'},

  pneumonie:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje, open en droog, met bloed dat van blauw naar rood kleurt"><defs><radialGradient id="l-pnmg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-pnmg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-pnmg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-pnmg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-pnmg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-pnmg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-pnmg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-pnmg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="hetzelfde blaasje vol vocht en pus met een dikke wand, waarbij het bloed blauw blijft"><defs><radialGradient id="l-pnm" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-pnm" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-pnm" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#39569B"/><stop offset="100%" stop-color="#39569B"/></linearGradient><marker id="p-pnm" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-pnm" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-pnm)" stroke="#7E95A8" stroke-width="4"/><clipPath id="k-pnm"><circle cx="150" cy="106" r="44"/></clipPath><g clip-path="url(#k-pnm)"><rect x="104" y="66" width="92" height="88" fill="#F2E6CE"/><g fill="#C9A45F" opacity=".75"><circle cx="128" cy="92" r="5"/><circle cx="162" cy="84" r="4"/><circle cx="146" cy="112" r="5"/><circle cx="174" cy="120" r="4"/><circle cx="120" cy="126" r="4"/></g></g><circle cx="150" cy="106" r="44" fill="none" stroke="#C9A45F" stroke-width="5"/><path d="M18 180 H282" fill="none" stroke="url(#b-pnm)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="141" y1="153" x2="159" y2="171"/><line x1="159" y1="153" x2="141" y2="171"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij pneumonie</text></svg></div>', onder:'Links is het blaasje open en droog en neemt het bloed er zuurstof op. Rechts staat het vol vocht en pus en is de wand dik geworden: er komt geen lucht meer bij het bloed, dus dat blijft onverzadigd.'},
  infarct:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een hart met een open kransslagader die over de spier loopt"><defs><radialGradient id="l-infg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-infg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-infg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-infg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-infg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 196 C 80 150, 60 104, 86 78 C 110 54, 142 66, 150 88 C 158 66, 190 54, 214 78 C 240 104, 220 150, 150 196 Z" fill="#F3DCDA" stroke="#BE3B2E" stroke-width="3"/><path d="M150 92 C 128 110, 120 140, 118 170" fill="none" stroke="#BE3B2E" stroke-width="9" stroke-linecap="round"/><path d="M138 120 C 160 132, 176 146, 184 164" fill="none" stroke="#BE3B2E" stroke-width="7" stroke-linecap="round"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="dezelfde kransslagader met een bloedprop erin, en het stuk hartspier erachter grauw verkleurd"><defs><radialGradient id="l-inf" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-inf" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-inf" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#BE3B2E"/><stop offset="38%" stop-color="#BE3B2E"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-inf" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-inf" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 196 C 80 150, 60 104, 86 78 C 110 54, 142 66, 150 88 C 158 66, 190 54, 214 78 C 240 104, 220 150, 150 196 Z" fill="#F3DCDA" stroke="#BE3B2E" stroke-width="3"/><path d="M150 92 C 128 110, 120 140, 118 170" fill="none" stroke="#BE3B2E" stroke-width="9" stroke-linecap="round"/><path d="M138 120 C 160 132, 176 146, 184 164" fill="none" stroke="#D9D3DF" stroke-width="7" stroke-linecap="round"/><clipPath id="h-inf"><path d="M150 196 C 80 150, 60 104, 86 78 C 110 54, 142 66, 150 88 C 158 66, 190 54, 214 78 C 240 104, 220 150, 150 196 Z"/></clipPath><g clip-path="url(#h-inf)"><path d="M146 138 C 176 142, 196 166, 200 200 L 130 200 Z" fill="#DFDBE4" stroke="#A9A3B3" stroke-width="2.5"/></g><ellipse cx="141" cy="123" rx="11" ry="8" fill="#241F2B" opacity=".85" transform="rotate(28 141 123)"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="178" y1="132" x2="194" y2="148"/><line x1="194" y1="132" x2="178" y2="148"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij een hartinfarct</text></svg></div>', onder:'Links loopt de kransslagader open over de hartspier en krijgt elke vezel zuurstof. Rechts zit er een bloedprop in een zijtak: het stuk spier erachter krijgt niets meer en gaat binnen enkele uren kapot.'},
  embolie:{svg:'<div class="plaat-rij"><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="een gezond longblaasje met bloed dat eronder langs stroomt"><defs><radialGradient id="l-embg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-embg" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-embg" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="282" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#BE3B2E"/><stop offset="100%" stop-color="#BE3B2E"/></linearGradient><marker id="p-embg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-embg" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-embg)" stroke="#7E95A8" stroke-width="4"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-embg)"/><path d="M18 180 H282" fill="none" stroke="url(#b-embg)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="600" fill="#5B5467">Gezond</text></svg><svg viewBox="0 0 300 250" class="vq-plaat" role="img" aria-label="hetzelfde blaasje met lucht erin, maar met een stolsel in het haarvat zodat er achter die plek geen bloed meer langs komt"><defs><radialGradient id="l-emb" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#DCEBF2"/></radialGradient><radialGradient id="v-emb" cx="38%" cy="30%" r="78%"><stop offset="0%" stop-color="#F2ECF5"/><stop offset="100%" stop-color="#DCCDE4"/></radialGradient><linearGradient id="b-emb" gradientUnits="userSpaceOnUse" x1="18" y1="0" x2="186" y2="0"><stop offset="0%" stop-color="#39569B"/><stop offset="38%" stop-color="#39569B"/><stop offset="62%" stop-color="#E7E3EC"/><stop offset="100%" stop-color="#E7E3EC"/></linearGradient><marker id="p-emb" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#241F2B"/></marker><marker id="r-emb" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 1 L9 5 L0 9 z" fill="#BE3B2E"/></marker></defs><path d="M150 16 V56" fill="none" stroke="#7E95A8" stroke-width="16" stroke-linecap="round"/><path d="M150 20 V52" fill="none" stroke="#CFE4EE" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="106" r="46" fill="url(#l-emb)" stroke="#7E95A8" stroke-width="4"/><path d="M18 180 H282" fill="none" stroke="url(#b-emb)" stroke-width="18" stroke-linecap="round"/><path d="M18 180 H282" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".25"/><ellipse cx="176" cy="180" rx="22" ry="13" fill="#241F2B" opacity=".85"/><line x1="150" y1="154" x2="150" y2="170" stroke="#241F2B" stroke-width="2.5" marker-end="url(#p-emb)"/><g stroke="#BE3B2E" stroke-width="3.5" stroke-linecap="round"><line x1="223" y1="171" x2="241" y2="189"/><line x1="241" y1="171" x2="223" y2="189"/></g><text x="150" y="232" text-anchor="middle" font-size="15" font-weight="700" fill="#241F2B">Bij een longembolie</text></svg></div>', onder:'Links stroomt het bloed langs een blaasje vol lucht en wordt het geladen. Rechts zit het vat dicht door een stolsel: het blaasje krijgt nog steeds lucht, maar er komt geen bloed meer langs om die zuurstof op te halen. Die lucht is verspild, en dat heet dode ruimte.'},
};
/* ---------------- de delen van een ziektebeeld ---------------- */
/* Per deel drie dingen: hoe het gebouwd is (anatomie), wat het doet (fysiologie) en wat er bij dit
   ziektebeeld mee misgaat (pathologie). Elk tabblad toont zijn eigen kolom. */
var ZIEKTE_DELEN = {
  pneumonie:[
    {n:'Neus, mond en keel', b:'De ingang van de luchtweg. Achter de neus en de mond komen ze samen in de keel, die overgaat in het strottenhoofd en de luchtpijp.', d:'De lucht wordt hier verwarmd, bevochtigd en gefilterd voordat hij de long in gaat.'},
    {n:'Luchtpijp en bronchi&euml;n', b:'Een buis van zo\'n twaalf centimeter met kraakbeenringen, die achter het borstbeen splitst in een linker en een rechter hoofdbronchus. Die vertakken zich steeds verder de long in.', d:'Verdelen de lucht over beide longen. De wand heeft trilharen en slijm die stof en bacteri&euml;n naar boven werken.', raak:'Er zit meer slijm en pus in de luchtwegen. Daarom hoest hij, en daarom geeft hij sputum op.'},
    {n:'Bronchioli', b:'De kleinste takken, minder dan een millimeter dik, zonder kraakbeen maar met een laagje gladde spier in de wand.', d:'Brengen de lucht tot in de trosjes blaasjes. De spier in de wand kan ze nauwer of wijder maken.', raak:'Bij een bronchopneumonie zit de ontsteking hier en in de blaasjes eromheen, als losse haarden verspreid door de long.'},
    {n:'Longblaasjes (alveoli)', b:'Trosjes zakjes van een kwart millimeter aan het eind van elke bronchiolus. Honderden miljoenen per long, samen een oppervlak zo groot als een tennisbaan. De wand is een cel dik.', d:'Hier vindt de gaswisseling plaats: zuurstof gaat de wand over naar het bloed, koolzuurgas de andere kant op. Surfactant houdt ze open bij het uitademen.', raak:'Hier zit de kern van het probleem. De blaasjes lopen vol met vocht, pus en afweercellen. Lucht komt er niet meer bij en het gas kan de wand niet meer over.'},
    {n:'Interstitium', b:'Het dunne laagje bindweefsel met elastische vezels tussen de wand van het blaasje en de haarvaten.', d:'Houdt de blaasjes en de haarvaten bij elkaar en zorgt dat de long terugveert bij het uitademen. Hoe dunner, hoe korter de weg voor het gas.', raak:'Zwelt op door de ontsteking. De wand wordt dikker en nat, en de afstand voor de diffusie wordt groter.'},
    {n:'Haarvaten', b:'Een dicht net van de allerkleinste bloedvaten, strak om elk blaasje heen, gevoed vanuit de longslagader en afgevoerd naar de longader.', d:'Hier halen de rode cellen hun zuurstof op en raken ze hun koolzuurgas kwijt. Het bloed is er maar een fractie van een seconde.', raak:'Het bloed stroomt nog gewoon langs, maar langs blaasjes die niet meer meedoen. Daarom zakt de saturatie terwijl de doorbloeding goed is.'},
    {n:'Longkwabben', b:'De rechterlong heeft drie kwabben, de linker twee, want daar zit het hart. Elke kwab heeft zijn eigen bronchus en eigen bloedvaten.', d:'Werken los van elkaar: valt een kwab uit, dan nemen de andere het over.', raak:'Bij een lobaire pneumonie is een hele kwab aangedaan, vaak een onderkwab. Daar hoor je dan crepitaties en zie je op de foto een witte vlek.'},
    {n:'Longvlies (pleura)', b:'Twee dunne vliezen: een tegen de long en een tegen de binnenkant van de borstkas, met een spleet met een laagje vocht ertussen.', d:'Door de onderdruk in de spleet volgt de long de borstkas, en door het vocht glijden de vliezen soepel langs elkaar.', raak:'Zit de ontsteking tegen het vlies aan, dan doet ademen pijn. Er kan ook vocht tussen de vliezen komen.'}
  ],
  embolie:[
    {n:'Diepe beenvenen', b:'De grote aders diep in kuit en bovenbeen, met kleppen die de richting bewaken.', d:'Voeren het bloed tegen de zwaartekracht in terug naar het hart; de kuitspieren knijpen ze bij elke stap leeg.', raak:'Hier ontstaat meestal het stolsel (de diepe veneuze trombose) dat later losschiet.'},
    {n:'Rechterkamer', b:'De rechterhelft van het hart, met dunnere wand dan links.', d:'Pompt het zuurstofarme bloed de longslagader in, tegen een lage weerstand.', raak:'Het losgeschoten stolsel passeert hier; bij een grote embolie loopt de kamer vast op de blokkade.'},
    {n:'Longslagader', b:'Vertakt zich vanaf de stam als een boom over beide longen.', d:'Verdeelt al het bloed uit de rechterkamer over de longdelen.', raak:'Het stolsel loopt vast in een tak en sluit die af.'},
    {n:'Haarvaten rond de blaasjes', b:'Het fijne netwerk dat tegen elk longblaasje aan ligt.', d:'Hier haalt het bloed zijn zuurstof op en raakt het zijn koolzuurgas kwijt.', raak:'Achter de blokkade stroomt geen bloed meer: geventileerde blaasjes zonder perfusie, dode ruimte.'},
    {n:'Longvlies (pleura)', b:'Twee gladde vliezen met een vochtlaagje ertussen.', d:'Laat de long soepel meebewegen met de borstkas.', raak:'Sterft een stukje longweefsel tegen het vlies af, dan doet elke ademteug daar pijn.'}
  ],
  longoedeem:[
    {n:'Linkerkamer', b:'De dikwandige kamer die het zuurstofrijke bloed het lichaam in pompt.', d:'Pompt elke slag weg wat er uit de longen binnenkomt.', raak:'Schiet de kamer tekort, dan blijft het bloed voor de deur staan en loopt de druk terug de long in.'},
    {n:'Longaders en haarvaten', b:'De afvoerkant van de longcirculatie, normaal een laagdruksysteem.', d:'Voeren het geladen bloed af naar de linkerboezem; de lage druk houdt het vocht netjes in het vat.', raak:'De druk stijgt en perst vocht uit de vaten het weefsel in.'},
    {n:'Interstitium', b:'Het dunne bindweefsellaagje tussen haarvat en blaasjeswand.', d:'Kort en droog: de ideale weg voor diffusie.', raak:'Het eerste vocht verzamelt zich hier: de wand wordt dik en nat nog voor de blaasjes vollopen.'},
    {n:'Longblaasjes', b:'Dunwandige zakjes met surfactant aan de binnenkant.', d:'Droog en open wisselen ze gas in een fractie van een seconde.', raak:'Lopen vol vocht: je hoort crepitaties, bij ernstig oedeem schuimend roze sputum.'}
  ],
  atelectase:[
    {n:'Longblaasjes', b:'Dunwandige zakjes die open blijven door surfactant en de onderdruk in de borstholte.', d:'Alleen een open blaasje doet mee met de gaswisseling; een diepe zucht opent wat dichtgevallen is.', raak:'Vallen samen: een dichtgevallen deel van de long doet niet meer mee.'},
    {n:'Bronchioli', b:'De fijnste luchtwegtakjes op weg naar de blaasjes.', d:'Voeren bij elke teug verse lucht aan.', raak:'Een slijmprop kan een takje afsluiten; de lucht erachter wordt opgenomen en het gebied valt dicht.'},
    {n:'Middenrif en ademhaling', b:'De belangrijkste ademspier, vlak onder de longbases.', d:'Diepe teugen rekken ook de onderste blaasjes open.', raak:'Pijn na een buikoperatie en plat liggen maken de ademhaling oppervlakkig: precies onderin vallen blaasjes dicht.'},
    {n:'Haarvaten', b:'Het vaatnet rond de blaasjes.', d:'Brengen het bloed langs de lucht.', raak:'Blijven gewoon doorstromen langs dichte blaasjes: dat bloed komt onverzadigd terug, een shunt.'}
  ],
  pneumothorax:[
    {n:'Pleurabladen', b:'Een vlies tegen de long en een tegen de borstwand, met een smalle spleet ertussen.', d:'Het vochtlaagje laat ze langs elkaar glijden; de onderdruk in de spleet koppelt de long aan de borstkas.', raak:'Lucht in de spleet verbreekt de koppeling: de long laat los.'},
    {n:'De long zelf', b:'Elastisch weefsel dat van nature wil samenveren.', d:'Wordt door de onderdruk opengehouden en volgt elke beweging van de borstkas.', raak:'Zonder onderdruk veert hij samen: de klaplong.'},
    {n:'Borstwand', b:'Ribben en spieren waar het buitenste pleurablad tegenaan ligt.', d:'Zet uit bij de inademing en trekt zo de long mee open.', raak:'Een wond of een geknapte bleb op de long laat hier lucht de spleet in lekken.'},
    {n:'Mediastinum en grote vaten', b:'De ruimte tussen beide longen, met het hart en de grote aders.', d:'De aders voeren het bloed onder lage druk terug naar het hart.', raak:'Bij een spanningspneumothorax duwt de druk alles opzij en drukt hij de aders dicht.'}
  ],
  copd:[
    {n:'Bronchioli', b:'De kleinste luchtwegen, met gladde spier en slijmklieren in de wand.', d:'Wijd open laten ze de lucht vrij in en uit stromen.', raak:'Chronisch ontstoken, vernauwd en vol slijm: vooral het uitademen wordt traag.'},
    {n:'Blaasjeswanden', b:'Miljoenen dunne schotten die samen een enorm gaswisselingsoppervlak vormen.', d:'Hoe meer schotten, hoe meer oppervlak voor de diffusie.', raak:'Bij emfyseem breken de schotten af: grote slappe blazen met veel minder oppervlak.'},
    {n:'Elastische vezels', b:'Het veerkrachtige netwerk door de hele long.', d:'Duwen bij het uitademen de lucht er vanzelf uit.', raak:'De veerkracht is verdwenen: uitademen wordt actief werk en de lucht blijft hangen (hyperinflatie).'},
    {n:'Ademcentrum', b:'De regelkamer in de hersenstam, normaal gestuurd door het CO<sub>2</sub>.', d:'Houdt het koolzuurgas van minuut tot minuut strak op peil.', raak:'Went aan het chronisch hoge CO<sub>2</sub>; de ademprikkel leunt dan op de zuurstofmeting van de perifere receptoren.'}
  ],
  fibrose:[
    {n:'Interstitium', b:'Het bindweefsel tussen blaasjes en haarvaten, normaal flinterdun.', d:'Een korte, soepele weg voor het gas.', raak:'Littekenweefsel maakt het dik en stug: de diffusieweg wordt lang.'},
    {n:'Longblaasjes', b:'Elastische zakjes die meerekken met elke teug.', d:'Vullen zich met weinig moeite met verse lucht.', raak:'Zitten gevangen in stug weefsel: het longvolume krimpt (restrictief).'},
    {n:'Haarvaten', b:'Het vaatnet direct tegen de blaasjes aan.', d:'Nemen de zuurstof op zodra die de dunne wand over is.', raak:'De verdikte wand remt de opname, het eerst bij inspanning, wanneer het bloed sneller langskomt.'},
    {n:'Ademspieren', b:'Middenrif en tussenribspieren.', d:'Hoeven een soepele long maar licht aan te trekken.', raak:'Moeten tegen de stugheid in trekken: ademen kost blijvend meer arbeid.'}
  ],
  infarct:[
    {n:'Kransslagaders', b:'Ontspringen uit de aorta net boven de klep en lopen over de buitenkant van het hart.', d:'Voeden de hartspier, vooral tijdens de ontspanningsfase.', raak:'Een plaque scheurt en een stolsel sluit het vat af.'},
    {n:'Hartspier', b:'Dwarsgestreept spierweefsel dat nooit pauzeert.', d:'Haalt in rust al bijna alle zuurstof uit het langskomende bloed; meer vraag betekent meer aanvoer.', raak:'Achter de afsluiting sterft de spier af, van de binnenlaag naar buiten, zolang het vat dicht blijft.'},
    {n:'Geleidingssysteem', b:'De elektrische bedrading die elke slag aanstuurt.', d:'Laat boezems en kamers in een vaste volgorde samentrekken.', raak:'Zuurstofarm geleidingsweefsel wordt prikkelbaar: levensbedreigende ritmestoornissen, vooral in het eerste uur.'},
    {n:'Linkerkamer als pomp', b:'De motor achter de bloeddruk en het hartminuutvolume.', d:'Pompt elke slag zo&#39;n 70 ml het lichaam in.', raak:'Valt een groot stuk spier uit, dan zakt de pompkracht: longoedeem of cardiogene shock.'}
  ],
  hartfalen:[
    {n:'Linkerkamer', b:'De dikwandige systeemkamer.', d:'Pompt het geladen bloed uit de long het lichaam in.', raak:'Faalt links, dan stuwt het bloed terug de long in: benauwdheid, het eerst liggend.'},
    {n:'Rechterkamer', b:'De dunwandige longkamer.', d:'Pompt het lichaamsbloed de long in.', raak:'Faalt rechts, dan stuwt het lichaam vol: halsvenen, lever, enkels.'},
    {n:'Nieren', b:'De vochtregelaars van het lichaam.', d:'Passen de uitscheiding aan de doorbloeding aan.', raak:'Voelen de lage doorbloeding en houden zout en vocht vast: het oedeem groeit verder.'},
    {n:'Sympathicus', b:'Het gaspedaal van de circulatie.', d:'Verhoogt pols en knijpkracht bij inspanning.', raak:'Staat chronisch aan: de snelle pols en vaatvernauwing helpen even, maar putten de pomp verder uit.'}
  ],
  shock:[
    {n:'Het volume', b:'Ongeveer vijf liter bloed in het systeem.', d:'Genoeg vulling om de pomp elke slag te laten laden.', raak:'Bloedverlies of vochtverlies: hypovolemische shock.'},
    {n:'De pomp', b:'Het hart als motor van de doorbloeding.', d:'Houdt met zijn slagvolume en frequentie de stroom op gang.', raak:'Een falende pomp (groot infarct): cardiogene shock. Een geblokkeerde stroombaan: obstructieve shock.'},
    {n:'De vaten', b:'Het leidingnet dat de weerstand en de verdeling regelt.', d:'Knijpen en verwijden precies waar het nodig is.', raak:'Massaal wijd open (sepsis, anafylaxie, dwarslaesie): distributieve shock.'},
    {n:'Het haarvatbed', b:'De eindbestemming: de uitwisseling met de cellen.', d:'Levert zuurstof af en voert afval weg.', raak:'Krijgt te weinig door: de cellen schakelen over op anaeroob en het lactaat stijgt.'}
  ],
  sepsis:[
    {n:'Vaatwand', b:'De gladde binnenbekleding van alle vaten.', d:'Houdt het vocht binnen en regelt plaatselijk de wijdte.', raak:'Ontstekingsstoffen maken hem wijd en lek door het hele lichaam.'},
    {n:'Haarvatbed', b:'De fijnverdeling naar elk orgaan.', d:'Verdeelt de doorbloeding naar behoefte.', raak:'De verdeling ontspoort: sommige bedden staan wagenwijd open terwijl organen ernaast tekortkomen.'},
    {n:'Stollingssysteem', b:'De reparatiedienst van de vaten.', d:'Dicht beschadigingen plaatselijk af.', raak:'Raakt over het hele lichaam geactiveerd: microstolsels die de doorbloeding verder verstoren.'},
    {n:'Het hart', b:'De pomp die het allemaal moet bijhouden.', d:'Verhoogt zijn minuutvolume als de weerstand daalt.', raak:'Pompt zich een slag in de rondte en toch blijft de druk laag: de warme shock.'}
  ],
  koudebeen:[
    {n:'Beenslagader', b:'Loopt van de lies via de knieholte naar onderbeen en voet.', d:'Voert zuurstofrijk bloed onder druk aan; voelbaar als pols in lies, knieholte, enkel en voetrug.', raak:'Een stolsel of embolie sluit haar plotseling af.'},
    {n:'Collateralen', b:'Kleine omwegvaatjes rond de hoofdslagader.', d:'Kunnen bij een langzame vernauwing uitgroeien tot een omleiding.', raak:'Bij een acute afsluiting is er geen tijd om ze te vormen: het weefsel staat ineens droog.'},
    {n:'Zenuwen', b:'De gevoeligste wegen van het been.', d:'Melden gevoel en sturen de spieren aan.', raak:'Voelen het tekort het eerst: tintelingen, doofheid en uitvallende kracht zijn vroege alarmsignalen.'},
    {n:'Spieren', b:'De grote massa van het been.', d:'Verbruiken veel zuurstof, zeker bij bewegen.', raak:'Houden het enkele uren vol; daarna wordt de schade onomkeerbaar.'}
  ],
  sikkel:[
    {n:'Hemoglobine', b:'Het transporteiwit, hier in de afwijkende vorm HbS.', d:'Bindt en lost zuurstof zoals gewoon hemoglobine, zolang er genoeg zuurstof is.', raak:'Bij een lage zuurstofspanning klontert HbS tot stijve strengen.'},
    {n:'Rode bloedcel', b:'Normaal een soepel, biconcaaf schijfje.', d:'Wringt zich moeiteloos door haarvaten smaller dan hijzelf.', raak:'Wordt stug en sikkelvormig en blijft in de kleine vaten steken.'},
    {n:'Kleine vaten', b:'De haarvaten en de vaatjes daaromheen in alle organen.', d:'Laten de cellen in een rij passeren.', raak:'Raken verstopt door vastgelopen sikkelcellen: vaso-occlusie, met heftige pijn.'},
    {n:'De milt', b:'Het filterorgaan dat oude cellen opruimt en afweercellen huisvest.', d:'Ruimt versleten rode cellen na zo&#39;n 120 dagen op.', raak:'Raakt door herhaalde infarcten beschadigd: minder afweer, meer kans op ernstige infecties.'},
    {n:'Het beenmerg', b:'De fabriek van de rode cellen.', d:'Vervangt de dagelijkse slijtage moeiteloos.', raak:'Kan de versnelde afbraak (sikkelcellen leven 10 tot 20 dagen) niet bijbenen: chronische anemie.'}
  ],
  thorax:[
    {n:'Longhaarvaten', b:'Het fijne vaatnet tegen de blaasjes.', d:'Hier wordt het hemoglobine opnieuw volgeladen.', raak:'Sikkelcellen lopen juist hier vast: de laadplaats zelf raakt verstopt.'},
    {n:'Longblaasjes', b:'De gaswisselingszakjes.', d:'Leveren de zuurstof die het sikkelen juist moet stoppen.', raak:'Achter de verstopping ontstaan infarcten en ontsteking: delen vallen uit.'},
    {n:'Hemoglobine (HbS)', b:'De afwijkende drager uit de sikkelcelziekte.', d:'Gedraagt zich normaal zolang de zuurstofspanning hoog is.', raak:'Elke uitgevallen longregio verlaagt de zuurstof verder en laat n&oacute;g meer cellen sikkelen.'}
  ],
  covergif:[
    {n:'Hemoglobine', b:'De vier bindingsplaatsen per molecuul zijn het doelwit.', d:'Vervoert zuurstof van long naar weefsel.', raak:'CO bindt ruim 200 keer sterker en bezet de plaatsen: carboxyhemoglobine.'},
    {n:'Dissociatiecurve', b:'De S-vormige relatie tussen druk en verzadiging.', d:'Regelt het loslaten precies waar het nodig is.', raak:'Schuift door CO naar links: wat nog vervoerd wordt, wordt ook nog eens slecht afgegeven.'},
    {n:'Mitochondrion', b:'De energiecentrale in elke cel.', d:'Gebruikt de zuurstof in de ademhalingsketen.', raak:'CO remt ook die keten: een histotoxische component bovenop het transportprobleem.'},
    {n:'Saturatiemeter', b:'Het klemmetje aan de vinger.', d:'Leest hoeveel hemoglobine bezet is.', raak:'Telt carboxyhemoglobine mee als bezet: de meter toont een normale saturatie bij een pati&euml;nt die stikt.'}
  ]
};
function delenTabel(k, veld, kop, naam){
  var lijst = ZIEKTE_DELEN[k]; if(!lijst) return '';
  var h = '<div class="ana-tabel' + (veld === 'raak' ? ' ziek' : '') + '"><table><thead><tr><th>Deel</th><th>' + kop + '</th></tr></thead><tbody>';
  for(var i=0;i<lijst.length;i++){
    var d = lijst[i];
    if(veld === 'raak' && !d.raak) continue;
    h += '<tr><th scope="row">' + d.n + '</th><td>' + d[veld] + '</td></tr>';
  }
  return h + '</tbody></table></div>';
}
/* Per deel wat er bij dit ziektebeeld mee gebeurt. De gezonde kant staat al
   onder Anatomie, dus die kolom hoeft hier niet nog een keer. */
function vergelijkTabel(k, ziekteNaam){
  var lijst = ZIEKTE_DELEN[k]; if(!lijst) return '';
  var h = '<div class="ana-tabel vergelijk"><table><thead><tr><th>Deel</th><th>Wat er fout gaat</th></tr></thead><tbody>';
  for(var i=0;i<lijst.length;i++){
    var d = lijst[i];
    h += '<tr' + (d.raak ? ' class="raak"' : '') + '><th scope="row">' + d.n + '</th><td>' + (d.raak || '<span class="ana-vrij">niet aangetast</span>') + '</td></tr>';
  }
  return h + '</tbody></table></div>';
}
/* ---------------- wat er fysiologisch gebeurt bij een ziektebeeld ---------------- */
/* Een ketting van stappen: van de oorzaak tot wat je aan het bed meet. */
var ZIEKTE_KETEN = {
  pneumonie:[
    {k:'De blaasjes lopen vol', t:'De ontsteking vult de blaasjes met vocht, pus en afweercellen en laat de wand opzwellen. De weg die het gas moet afleggen wordt langer en nat.'},
    {k:'Zuurstof blijft steken', t:'Zuurstof lost slecht op in vocht en komt over die dikke, natte wand niet meer bij het bloed. Koolzuurgas lost twintig keer beter op en komt nog wel weg. Zuurstof laag, koolzuurgas niet hoog: type 1.'},
    {k:'Bloed stroomt langs zonder gaswisseling', t:'De haarvaten werken nog en het bloed stroomt gewoon door, maar langs blaasjes die niet meedoen. Dat onverzadigde bloed mengt zich in de longader met het rode bloed van de gezonde blaasjes: een shunt. Daardoor zakt de saturatie.'},
    {k:'Het lichaam compenseert', t:'Het zuurstoftekort prikkelt het ademcentrum: de ademfrequentie loopt op, en het hart gaat sneller kloppen om hetzelfde bloed vaker langs de longen te sturen. Snel ademen blaast het koolzuurgas zelfs extra af.'},
    {k:'Zuurstof geven helpt, tot op zekere hoogte', t:'Meer zuurstof in de blaasjes maakt het verschil met het bloed groter en duwt de zuurstof alsnog door de dikke wand. Blaasjes die helemaal vol zitten krijgen geen lucht meer, dus dat bloed bereik je er niet mee. Daarom stijgt de saturatie wel, maar niet altijd tot normaal.'},
    {k:'Als de spieren op raken', t:'Dagenlang snel ademen kost kracht. Raken de ademspieren uitgeput, dan zakt de ademfrequentie, wordt het koolzuurgas niet meer afgeblazen en loopt het op: type 1 gaat over in type 2. De pati&euml;nt wordt suf.'}
  ],
  embolie:[
    {k:'Het stolsel ontstaat in het been', t:'Vaatwandschade, stilstaand bloed of stolbaar bloed (de driehoek van Virchow) laten in een diepe beenvene een trombus groeien.'},
    {k:'Het schiet los en reist mee', t:'Een stuk breekt af, reist met de bloedstroom naar de rechterharthelft en wordt de longslagader in gepompt.'},
    {k:'Het loopt vast in de long', t:'In een vernauwende tak zit het klem. De blaasjes erachter krijgen nog gewoon lucht, maar geen bloed meer langs: dode ruimte.'},
    {k:'Ademteugen gaan verloren', t:'De ventilatie van die blaasjes is verspild. De pati&euml;nt wordt plotseling benauwd, ademt snel en heeft vaak pijn vast aan de ademhaling; de saturatie zakt meestal maar licht.'},
    {k:'Extra zuurstof helpt nauwelijks', t:'Het probleem is geen gebrek aan lucht maar aan bloed: wat niet langs de blaasjes stroomt, kun je ook niet beter laden.'},
    {k:'Een grote embolie wordt obstructief', t:'Zit de stam dicht, dan loopt de rechterkamer vast en krijgt links bijna niets meer aangeleverd: obstructieve shock. Dan telt elke minuut voor trombolyse.'}
  ],
  longoedeem:[
    {k:'Het linkerhart krijgt het bloed niet weg', t:'Door een infarct, een klepprobleem of chronisch falen pompt de linkerkamer minder weg dan er binnenkomt.'},
    {k:'De druk stuwt terug de long in', t:'Wat niet wordt weggepompt, staat in de longaders en haarvaten te wachten: de druk in het laagdruksysteem loopt op.'},
    {k:'Vocht wordt het weefsel in geperst', t:'Eerst in het interstitium, daarna in de blaasjes zelf. De diffusieweg wordt langer en natter.'},
    {k:'De gaswisseling hapert', t:'Zuurstof komt de natte wand niet meer goed over: de saturatie zakt en de pati&euml;nt wordt benauwd, het eerst bij platliggen en in de nacht, want liggend stroomt er extra bloed naar de borstkas.'},
    {k:'Wat je ziet en hoort', t:'Rechtop zitten, snel ademen, crepitaties over beide longen onderin, en in het ergste geval roze schuimend sputum.'},
    {k:'De behandeling volgt de keten', t:'Rechtop zetten, zuurstof, en de voorraad verkleinen: vocht afdrijven en de vaten verwijden zodat het hart het weer bij kan houden. Soms helpt positieve druk (CPAP) om het vocht terug te duwen.'}
  ],
  atelectase:[
    {k:'De ademhaling wordt klein', t:'Pijn, plat liggen, sufheid of een slijmprop: de diepe teug en de zucht verdwijnen uit de ademhaling.'},
    {k:'Blaasjes vallen dicht', t:'Zonder regelmatige rek en met slinkende lucht erachter klappen blaasjes samen, het eerst onderin de long.'},
    {k:'Wel bloed, geen lucht', t:'De haarvaten stromen door langs blaasjes die niet meer meedoen: het bloed passeert zonder zuurstof op te halen.'},
    {k:'De shunt drukt de saturatie', t:'Dat onverzadigde bloed mengt zich in de longader met het goede bloed. Extra zuurstof helpt beperkt: in een dicht blaasje komt geen lucht.'},
    {k:'Herkennen aan het bed', t:'Een zakkende saturatie in de dagen na een operatie, oppervlakkig ademen en onderin minder of geen ademgeruis.'},
    {k:'De behandeling is mechanisch', t:'Pijnstilling zodat doorademen weer kan, rechtop, mobiliseren, doorademoefeningen en zo nodig sputum losmaken: open ademen wat dicht zat.'}
  ],
  pneumothorax:[
    {k:'Lucht lekt de pleuraspleet in', t:'Door een geknapte bleb, een gebroken rib of een wond komt er lucht tussen de twee vliezen.'},
    {k:'De onderdruk valt weg', t:'De koppeling tussen long en borstkas is verbroken: de elastische long veert samen.'},
    {k:'Een longhelft valt uit', t:'Het samengevallen deel wordt niet meer geventileerd, terwijl er wel bloed langs blijft stromen: plotselinge benauwdheid en eenzijdig geen ademgeruis.'},
    {k:'Het ventiel maakt het levensgevaarlijk', t:'Werkt het lek als een ventiel, dan pompt elke teug er lucht bij die niet meer weg kan: de druk in de borstkas stijgt.'},
    {k:'De druk drukt de circulatie dicht', t:'Het mediastinum schuift opzij en de grote aders worden dichtgedrukt: het hart kan zich niet meer vullen. Obstructieve shock, met gestuwde halsvenen.'},
    {k:'Naald erin, druk eraf', t:'De spanningspneumothorax is een noodgeval: naalddecompressie laat de lucht ontsnappen, daarna volgt een thoraxdrain.'}
  ],
  copd:[
    {k:'Jarenlange prikkeling', t:'Meestal rook: de kleine luchtwegen raken blijvend ontstoken en vernauwd, en de blaasjeswanden breken langzaam af.'},
    {k:'De uitademing zit vast', t:'Zonder veerkracht en door de nauwe luchtwegen komt de lucht er niet meer uit: er blijft steeds een rest achter en de borstkas staat in de inademstand.'},
    {k:'Het oppervlak krimpt', t:'Minder schotten is minder gaswisselingsoppervlak: eerst merkbaar bij inspanning, later ook in rust.'},
    {k:'Het CO<sub>2</sub> loopt chronisch op', t:'De verminderde ventilatie laat het koolzuurgas stijgen; de nieren compenseren met bicarbonaat en het ademcentrum went eraan.'},
    {k:'De zuurstofprikkel neemt het over', t:'Daarom is ruim zuurstof geven riskant: valt die laatste prikkel weg, dan wordt de ademhaling oppervlakkiger en stijgt het CO<sub>2</sub> verder. Titreer op 88 tot 92%.'},
    {k:'De exacerbatie', t:'Een infectie of prikkel gooit de wankele balans om: meer slijm, meer benauwdheid, soms uitputting. Dan dreigt type 2 respiratoire insuffici&euml;ntie.'}
  ],
  fibrose:[
    {k:'Littekenvorming begint', t:'Door stofblootstelling, een auto-immuunziekte of zonder duidelijke oorzaak wordt gezond interstitium vervangen door littekenweefsel.'},
    {k:'De long wordt stug en klein', t:'Inademen kost meer kracht en levert minder volume op: de pati&euml;nt ademt snel en oppervlakkig.'},
    {k:'De diffusie vertraagt', t:'De dikke wand remt de zuurstofoverdracht. Koolzuurgas, dat veel makkelijker diffundeert, komt er meestal nog wel uit.'},
    {k:'Desaturatie bij inspanning', t:'In rust lukt het laden nog net; bij inspanning stroomt het bloed te snel langs voor de trage wand en zakt de saturatie zichtbaar.'},
    {k:'Wat je ziet', t:'Een droge prikkelhoest, kortademigheid bij inspanning die langzaam toeneemt, snel oppervlakkig ademen en soms trommelstokvingers.'},
    {k:'Wat er te doen valt', t:'De schade is blijvend: remmen van de verlittekening, zuurstof bij inspanning en revalidatie. Daarom telt vroeg herkennen.'}
  ],
  infarct:[
    {k:'De plaque scheurt', t:'Jarenlange opbouw, en dan een scheur in het kapje: het bloed stolt erbovenop en het vat zit in minuten tot uren dicht.'},
    {k:'De spier schakelt over op nood', t:'Zonder aanvoer gaat de hartspier anaeroob werken: drukkende pijn op de borst, vaak met uitstraling, zweten en misselijkheid.'},
    {k:'Celdood begint', t:'Na twintig tot dertig minuten beginnen spiercellen af te sterven, van binnen naar buiten. Elke minuut vat dicht is spier kwijt.'},
    {k:'Het ritme is het eerste gevaar', t:'Prikkelbaar grensgebied kan kamerfibrilleren geven: daarom bewaking aan de monitor en een AED binnen handbereik.'},
    {k:'De pomp kan meedoen', t:'Bij een groot infarct zakt de pompkracht: stuwing naar de long of een cardiogene shock.'},
    {k:'Tijd is spier', t:'De behandeling is het vat openen: dotteren, zo snel mogelijk. Tot die tijd: pijnstilling, antistolling en bewaken.'}
  ],
  hartfalen:[
    {k:'De pompkracht schiet tekort', t:'Door een oud infarct, hoge bloeddruk of een klepprobleem pompt het hart minder weg dan het lichaam vraagt: het hartminuutvolume zakt onder de ongeveer 5 liter.'},
    {k:'Het lichaam compenseert', t:'Snellere pols, nauwere vaten en vochtretentie via de nieren houden de bloeddruk eerst op peil.'},
    {k:'De compensatie keert zich om', t:'Meer volume en meer weerstand betekenen meer werk voor een pomp die het al niet aankon.'},
    {k:'Links stuwt naar de long', t:'Benauwdheid bij inspanning, dan bij platliggen, dan &#39;s nachts wakker worden met luchtnood: longoedeem in opbouw.'},
    {k:'Rechts stuwt het lichaam in', t:'Gestuwde halsvenen, een zware lever, dikke enkels en gewichtstoename: een kilo erbij is een liter vocht.'},
    {k:'Bewaken is wegen', t:'Dagelijks wegen, vochtbalans en medicatie die de compensatie afremt en vocht afdrijft: zo blijft de balans houdbaar.'}
  ],
  shock:[
    {k:'Het aanbod zakt', t:'Volume, pomp, vaten of stroombaan: een van de vier valt terug en de doorbloeding van het weefsel schiet tekort.'},
    {k:'Centralisatie', t:'De sympathicus knijpt huid, darmen en nieren weg en geeft het restant aan hart en hersenen: koude bleke huid, trage refill, weinig urine.'},
    {k:'De bloeddruk liegt', t:'Door de snelle pols en vaatvernauwing blijft de druk lang normaal. Een nette bloeddruk sluit een dreigende shock niet uit.'},
    {k:'De cellen verzuren', t:'Anaerobe verbranding laat het lactaat stijgen: het vroegste harde bewijs dat weefsel tekortkomt.'},
    {k:'Decompensatie', t:'Is het verlies groter dan de compensatie aankan, dan zakt de druk alsnog en wordt de pati&euml;nt grauw en suf: nu telt elke minuut.'},
    {k:'De vorm bepaalt de behandeling', t:'Vullen bij hypovolemie, de pomp steunen bij cardiogeen, de blokkade opheffen bij obstructief, vullen en vaatvernauwers bij distributief; en altijd zuurstof en de oorzaak aanpakken.'}
  ],
  sepsis:[
    {k:'Een infectie ontspoort', t:'De afweer blijft niet plaatselijk: ontstekingsstoffen overspoelen het hele lichaam.'},
    {k:'De vaten gaan open en lekken', t:'De weerstand valt weg en vocht lekt uit de vaten: het effectieve volume krimpt terwijl er niets verloren lijkt.'},
    {k:'Distributieve shock', t:'Het hart pompt hard, de huid is eerst warm en rood, maar de organen krijgen te weinig: de verraderlijke warme shock.'},
    {k:'Microstolsels en orgaanschade', t:'Gelijktijdige stolling en lekkage beschadigen nieren, longen en hersenen: weinig urine, verwardheid, snel ademen.'},
    {k:'Herkennen voor de klap', t:'Koorts of juist ondertemperatuur, koude rillingen, een snelle pols en ademhaling, verwardheid en een stijgende EWS: denk vroeg aan sepsis.'},
    {k:'Elk uur telt', t:'Kweken afnemen, snel antibiotica, ruim vullen en zo nodig vaatvernauwers: de behandeling is een race tegen de ontsporing.'}
  ],
  koudebeen:[
    {k:'De slagader slaat dicht', t:'Een embolie uit het hart of een trombus op een plaque sluit de aanvoer in een klap af.'},
    {k:'Het been staat droog', t:'Geen aanvoer betekent anaerobe verbranding en pijn, in rust al.'},
    {k:'De zes P&#39;s', t:'Pijn, bleekheid, geen pols, tintelingen (paresthesie), krachtverlies (paralyse) en een koud been: het klassieke beeld, te onthouden als de zes P&#39;s.'},
    {k:'Zenuw eerst, spier daarna', t:'Doofheid en uitval zijn late, dreigende tekenen: de zenuwen leggen het eerder af dan de spieren.'},
    {k:'De klok tikt in uren', t:'Na ongeveer zes uur zonder doorbloeding is spierweefsel verloren. De saturatiemeter blijft intussen gewoon normaal: het bloed is prima, het komt alleen niet aan.'},
    {k:'Spoed naar het vat', t:'Antistolling en zo snel mogelijk het vat openen, met een katheter of operatief. Het been warm toedekken mag, actief verwarmen niet: dat verhoogt de vraag.'}
  ],
  sikkel:[
    {k:'Een trigger verlaagt de zuurstof', t:'Infectie, uitdroging, kou, inspanning of hoogte: de zuurstofspanning in het weefsel daalt.'},
    {k:'HbS klontert', t:'Het afwijkende hemoglobine vormt stijve strengen en trekt de cel in de sikkelvorm.'},
    {k:'Cellen lopen vast', t:'De stugge sikkels blokkeren kleine vaten: de pijnlijke crisis, vaak in handen en voeten, rug, borst of buik.'},
    {k:'De blokkade voedt zichzelf', t:'Achter elke verstopping daalt de zuurstofspanning verder en sikkelen er meer cellen: een vicieuze cirkel.'},
    {k:'Afbraak en anemie', t:'Sikkelcellen gaan vroeg kapot: chronische bloedarmoede, geelzucht door het vrijkomende bilirubine en op den duur orgaan- en miltschade.'},
    {k:'De zorg draait om de cirkel', t:'Triggers voorkomen, en bij een crisis: ruim vocht, warmte, zuurstof bij desaturatie en goede pijnstilling om de cirkel te doorbreken.'}
  ],
  thorax:[
    {k:'Een crisis bereikt de long', t:'Sikkelcellen lopen vast in de longvaten, vaak tijdens of na een gewone pijncrisis of een infectie.'},
    {k:'Longweefsel valt uit', t:'Doorbloeding en gaswisseling van dat deel falen: pijn op de borst, koorts, hoesten en een dalende saturatie.'},
    {k:'De cirkel versnelt', t:'Elke uitgevallen regio verlaagt de zuurstofspanning, en juist lage zuurstof laat meer cellen sikkelen: het beeld kan in uren verslechteren.'},
    {k:'Het gevaarlijkste moment van de ziekte', t:'Het acute thoraxsyndroom is de belangrijkste acute doodsoorzaak bij sikkelcelziekte: lage drempel voor alarm.'},
    {k:'Doorbreken met alles tegelijk', t:'Zuurstof, ruim vocht, pijnstilling, antibiotica en zo nodig een (wissel)transfusie die het HbS verdunt.'}
  ],
  covergif:[
    {k:'CO wordt ongemerkt ingeademd', t:'Kleurloos, geurloos en smaakloos, uit een brandende ruimte, een defecte geiser of kachel, of een draaiende motor binnen.'},
    {k:'De dragers raken bezet', t:'CO verdringt de zuurstof van het hemoglobine: de transportcapaciteit zakt zonder dat er een cel verloren gaat.'},
    {k:'De afgifte hapert ook nog', t:'De curve schuift naar links: de schaarse zuurstof die meereist, wordt in het weefsel nauwelijks losgelaten.'},
    {k:'Vage klachten, vals-normale meter', t:'Hoofdpijn, misselijkheid, duizeligheid en verwardheid, net griep. De saturatiemeter blijft normaal; alleen een CO-meting (CO-oximeter, bloedgas) toont het echte beeld.'},
    {k:'De gevoeligste organen eerst', t:'Hersenen en hart klagen het eerst: verwardheid, pijn op de borst, ritmestoornissen; de kersenrode huid is een laat teken.'},
    {k:'Weg uit de bron, zuurstof erop', t:'De pati&euml;nt uit de ruimte, en direct 100% zuurstof via een non-rebreathermasker: hoge zuurstofdruk verdringt de CO sneller van het hemoglobine.'}
  ]
};
function ketenHTML(k){
  var lijst = ZIEKTE_KETEN[k]; if(!lijst) return '';
  var zk = ziekteVan(k), zn = zk ? zk.t : 'dit ziektebeeld';
  /* alleen met een kleine letter beginnen als het geen afkorting is */
  if(zk && zn.charAt(1) && zn.charAt(1) === zn.charAt(1).toLowerCase()) zn = zn.charAt(0).toLowerCase() + zn.slice(1);
  var h = '<div class="keten"><span class="caps">Wat er gebeurt bij ' + zn + ', stap voor stap</span><ol class="keten-lijst">';
  for(var i=0;i<lijst.length;i++) h += '<li><span class="keten-nr">' + (i + 1) + '</span><div><b>' + lijst[i].k + '</b><p>' + lijst[i].t + '</p></div></li>';
  return h + '</ol></div>';
}
/* ---------------- longgeluiden met de stethoscoop ---------------- */
/* Geen opname maar ter plekke gemaakt geluid: gefilterde ruis die met de ademhaling mee zwelt.
   Gezond: rustig, zacht ademgeruis. Pneumonie: sneller, luider, en aan het eind van de inademing
   fijne crepitaties, alsof je haar tussen je vingers wrijft. */
var LG = {ctx:null, bron:[], timer:null, soort:null};
var LUISTER_AAN = false;
function longGeluidStop(){
  if(LG.timer){ clearTimeout(LG.timer); LG.timer = null; }
  for(var i=0;i<LG.bron.length;i++){ try{ LG.bron[i].stop(); }catch(_){} }
  LG.bron = []; LG.soort = null;
  var kn = document.querySelectorAll('[data-luister]');
  for(var j=0;j<kn.length;j++) kn[j].classList.remove('aan');
}
function ruisBuffer(ctx, sec){
  var n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for(var i=0;i<n;i++) d[i] = Math.random() * 2 - 1;
  return b;
}
/* Wat je door de stethoscoop hoort. Per soort staan de kenmerken die het
   geluid herkenbaar maken: hoe lang de inademing duurt ten opzichte van de
   uitademing, hoe luid elk van de twee is, in welk toonbereik het ademgeruis
   zit, en of er crepitaties of piepen bij horen.
   De sleutel mag een ademfrequentie meekrijgen, zoals 'fijn:28'; dan loopt het
   geluid in het tempo van die patient. */
var LONG_SOORT = {
  /* vesiculair: zacht en laag, inademing duidelijk hoorbaar, uitademing
     nauwelijks. Dat verschil is wat een long gezond laat klinken. */
  gezond:  {af:15, inDeel:0.40, inTop:0.30, uitTop:0.085, uitDeel:0.34,
            band:280, q:1.0, laag:700},
  /* verminderd ademgeruis: zelfde vorm, veel zachter. */
  stil:    {af:20, inDeel:0.40, inTop:0.085, uitTop:0.025, uitDeel:0.34,
            band:280, q:1.0, laag:700},
  /* fijne crepitaties: korte, hoge knapjes in de tweede helft van de
     inademing, veel achter elkaar. Pneumonie, longoedeem, fibrose. */
  fijn:    {af:26, inDeel:0.40, inTop:0.32, uitTop:0.10, uitDeel:0.34,
            band:420, q:1.0, laag:1200,
            krak:{min:16, max:24, f0:620, f1:1400, duur:0.008, van:0.45, tot:1.0, uit:0, luid:1.5}},
  /* grof geknetter: lager, langer en borrelend, al vroeg in de inademing en
     ook in de uitademing hoorbaar. Sputum in de grotere luchtwegen. */
  grof:    {af:24, inDeel:0.40, inTop:0.30, uitTop:0.15, uitDeel:0.45,
            band:360, q:0.9, laag:950,
            krak:{min:6, max:10, f0:180, f1:560, duur:0.022, van:0.05, tot:0.8, uit:3, luid:1.8}},
  /* piepen: een muzikale toon over een verlengde uitademing. Bij COPD en astma
     duurt de uitademing twee tot drie keer zo lang als de inademing. */
  piep:    {af:24, inDeel:0.26, inTop:0.24, uitTop:0.17, uitDeel:0.9,
            band:340, q:1.0, laag:900,
            piep:{f0:470, f1:290, gain:0.15}},
  /* beademd: de machine blaast met een gelijkmatige stroom in, de uitademing
     gaat vanzelf. Strak ritme, en bij sputum grof geknetter erbij. */
  beademd: {af:26, inDeel:0.33, inTop:0.34, uitTop:0.13, uitDeel:0.55, machine:true,
            band:380, q:0.9, laag:1000,
            krak:{min:7, max:10, f0:200, f1:600, duur:0.020, van:0.1, tot:0.85, uit:2, luid:2.4}}
};
function longGeluid(sleutel){
  if(LG.soort === sleutel){ longGeluidStop(); return; }
  longGeluidStop();
  if(!LG.ctx){ var AC = window.AudioContext || window.webkitAudioContext; if(!AC) return; LG.ctx = new AC(); }
  var ctx = LG.ctx; if(ctx.state === 'suspended') ctx.resume();
  LG.soort = sleutel;
  var deel = String(sleutel).split(':'), soort = deel[0], afIn = +deel[1];
  var S0 = LONG_SOORT[soort] || LONG_SOORT.gezond;
  var af = afIn > 0 ? afIn : S0.af;
  var cyclus = 60 / af, inAdem = cyclus * S0.inDeel, uitAdem = cyclus - inAdem;
  var cycli = Math.max(4, Math.min(8, Math.round(13 / cyclus)));
  var t0 = ctx.currentTime + 0.05, duur = cyclus * cycli;
  var uit = ctx.createGain(); uit.gain.value = 0.9; uit.connect(ctx.destination);
  /* het ademgeruis zelf: ruis door een bandfilter, met een envelop per ademteug */
  var ruis = ctx.createBufferSource(); ruis.buffer = ruisBuffer(ctx, duur + 1); ruis.loop = true;
  var band = ctx.createBiquadFilter(); band.type = 'bandpass'; band.frequency.value = S0.band; band.Q.value = S0.q;
  var laag = ctx.createBiquadFilter(); laag.type = 'lowpass'; laag.frequency.value = S0.laag;
  var env = ctx.createGain(); env.gain.value = 0;
  ruis.connect(band); band.connect(laag); laag.connect(env); env.connect(uit);
  var stilte = 0.012;
  for(var c=0;c<cycli;c++){
    var s = t0 + c * cyclus, uEind = s + inAdem + uitAdem * S0.uitDeel;
    env.gain.setValueAtTime(stilte, s);
    if(S0.machine){
      /* de machine blaast met een vaste stroom: snel op, vlak, snel eraf */
      env.gain.linearRampToValueAtTime(S0.inTop, s + 0.08);
      env.gain.setValueAtTime(S0.inTop, s + inAdem - 0.06);
      env.gain.linearRampToValueAtTime(S0.uitTop, s + inAdem + 0.05);
    } else {
      env.gain.linearRampToValueAtTime(S0.inTop, s + inAdem * 0.65);
      env.gain.linearRampToValueAtTime(S0.inTop * 0.45, s + inAdem);
      env.gain.linearRampToValueAtTime(S0.uitTop, s + inAdem + Math.min(0.08, uitAdem * 0.12));
    }
    env.gain.linearRampToValueAtTime(stilte, uEind);
    env.gain.setValueAtTime(stilte, s + cyclus - 0.02);
  }
  ruis.start(t0); ruis.stop(t0 + duur); LG.bron.push(ruis);
  /* crepitaties: losse knapjes, hoog en kort of laag en lang */
  var K = S0.krak;
  if(K){
    for(var k=0;k<cycli;k++){
      var basis = t0 + k * cyclus;
      var n = K.min + Math.floor(Math.random() * (K.max - K.min + 1));
      var plekken = [];
      for(var i=0;i<n;i++) plekken.push(basis + inAdem * (K.van + Math.random() * (K.tot - K.van)));
      for(var u=0;u<K.uit;u++) plekken.push(basis + inAdem + uitAdem * (0.05 + Math.random() * 0.5));
      for(var q=0;q<plekken.length;q++){
        var tt = plekken[q];
        var tik = ctx.createBufferSource(); tik.buffer = ruisBuffer(ctx, K.duur + 0.004);
        var hf = ctx.createBiquadFilter(); hf.type = 'bandpass';
        hf.frequency.value = K.f0 + Math.random() * (K.f1 - K.f0); hf.Q.value = K.duur > 0.012 ? 1.6 : 2.4;
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, tt);
        g.gain.linearRampToValueAtTime(K.luid * (0.75 + Math.random() * 0.5), tt + 0.001);
        g.gain.exponentialRampToValueAtTime(0.002, tt + K.duur);
        tik.connect(hf); hf.connect(g); g.connect(uit);
        tik.start(tt); tik.stop(tt + K.duur + 0.004); LG.bron.push(tik);
      }
    }
  }
  /* piepen: een doorlopende toon over de hele uitademing, zakkend in toonhoogte */
  var P = S0.piep;
  if(P){
    for(var pz=0;pz<cycli;pz++){
      var pb = t0 + pz * cyclus + inAdem * 0.9, pe = t0 + (pz + 1) * cyclus - uitAdem * 0.1;
      var osc = ctx.createOscillator(); osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(P.f0 + Math.random() * 60, pb);
      osc.frequency.exponentialRampToValueAtTime(P.f1, pe);
      var pf = ctx.createBiquadFilter(); pf.type = 'bandpass'; pf.frequency.value = 420; pf.Q.value = 4;
      var pg = ctx.createGain();
      pg.gain.setValueAtTime(0.0001, pb);
      pg.gain.linearRampToValueAtTime(P.gain, pb + (pe - pb) * 0.2);
      pg.gain.linearRampToValueAtTime(P.gain * 0.7, pe - (pe - pb) * 0.2);
      pg.gain.linearRampToValueAtTime(0.0001, pe);
      osc.connect(pf); pf.connect(pg); pg.connect(uit);
      osc.start(pb); osc.stop(pe + 0.05); LG.bron.push(osc);
    }
  }
  var kn = document.querySelector('[data-luister="' + sleutel + '"]'); if(kn) kn.classList.add('aan');
  LG.timer = setTimeout(longGeluidStop, duur * 1000 + 100);
}
/* De drie tekeningen uit de leesstof, zodat een uitleg bij een vraag hetzelfde
   beeld kan laten zien. Ze worden gevuld zodra de leesstof binnen is. */
var VQ_PLAAT = {};
function vqPlatenUit(html){
  if(!html) return;
  var tmp = document.createElement('div');
  tmp.innerHTML = html;
  var tab = tmp.querySelector('.vq-tabel');
  if(tab) VQ_PLAAT.tabel = tab.outerHTML;
  var svgs = tmp.querySelectorAll('.vq-figuur svg');
  var namen = ['gezond', 'shunt', 'dood'];
  for(var i=0;i<svgs.length && i<namen.length;i++){
    var kopie = svgs[i].cloneNode(true);
    /* eigen ids, anders botsen de verlopen met die in de leesstof */
    var h = kopie.outerHTML.replace(/id="([a-z-]+)-([a-z0-9]+)"/g, 'id="$1-u$2"')
      .replace(/url\(#([a-z-]+)-([a-z0-9]+)\)/g, 'url(#$1-u$2)');
    VQ_PLAAT[namen[i]] = h;
  }
}
var ZIEKTE_LEES_OPEN = {};
var CASUS = {};
CASUS.jansen = {
  naam:'Mevrouw Jansen, 58 jaar',
  monnaam:'Jansen, M.',
  luister:[],
  intro:'Vier uur na een buikoperatie. Bij je ronde vallen haar handen je op: koud en bleek, terwijl de kamer warm is. De monitor toont een pols van 118 en een saturatie van 97%. Ze zegt dat het wel gaat, alleen wat dorst. Loop de ABCDE langs en bepaal wat hier speelt.',
  monitor:{hr:118, spo2:97, rr:22, bp:'108/88', temp:'36,2', o2:'kamerlucht'},
  monitorStart:{hr:118, spo2:97, rr:22},
  abcde:[
    ['A','Luchtweg','Praat in hele zinnen, luchtweg vrij.', -1],
    ['B','Ademhaling','Ademfrequentie 22, saturatie 97% bij kamerlucht, beiderzijds normaal ademgeruis.', -1],
    ['C','Circulatie','Pols 118 per minuut, bloeddruk 108/88. Koude, bleke handen; capillaire refill 4 seconden. De wonddrain heeft 600 ml bloederig vocht.', 3],
    ['D','Bewustzijn','Helder en aanspreekbaar, klaagt over dorst.', 3],
    ['E','Omgeving','Temperatuur 36,2. Urinezak: 15 ml in het afgelopen uur.', 4]
  ],
  stappen:[
    {abc:'B, C', v:'Een pols van 118, koude bleke handen en toch een saturatie van 97%. Waar zit het probleem?',
     thema:'Herkennen',
     hint:'De saturatiemeter zegt hoe vol de rode cellen zitten, niet of ze overal aankomen.',
     o:[{t:'In de circulatie: het bloed komt niet overal meer', goed:true},
        {t:'In de ademhaling: 22 per minuut is te snel', w:'De ademhaling is licht versneld als compensatie, maar de longen doen hun werk: de saturatie is goed.'},
        {t:'Nergens: met een saturatie van 97% is ze stabiel', w:'De saturatie zegt niets over de doorbloeding. Koude bleke handen en een pols van 118 wel.'},
        {t:'In de temperatuur: ze is te koud geworden op de uitslaapkamer', w:'Dan waren haar handen koud maar niet bleek, en klopte de pols niet zo snel.'}],
     uitleg:'Dit is het beeld van een circulatieprobleem met een keurige saturatie: het bloed dat er is zit vol zuurstof, maar er is te weinig van of het komt niet overal. De eerste aanwijzingen zitten in de pols en de huid, niet in de meter.'},
    {abc:'B', v:'Je luistert met de stethoscoop naar beide longen. Klinkt deze ademhaling goed?',
     thema:'Luisteren',
     hint:'Luister zelf via de knop bij B, en vergelijk met de gezonde long. Let op bijgeluiden: knisteren of piepen.',
     o:[{t:'Ja: normaal ademgeruis zonder bijgeluiden, de longen zijn het probleem niet', goed:true},
        {t:'Nee: je hoort crepitaties die passen bij vocht in de longblaasjes', w:'Dan hoorde je een fijn knisteren aan het einde van de inademing, en dat is hier niet te horen.'},
        {t:'Nee: de uitademing is verlengd en piept, passend bij vernauwde luchtwegen', w:'Een piepende, verlengde uitademing hoort bij astma of COPD; hier klinkt de uitademing gewoon kort en zacht.'},
        {t:'Dat is zonder een bloedgasanalyse niet te beoordelen', w:'Juist dit beoordeel je met je oren: een bloedgas meet waarden, geen ademgeruis.'}],
     uitleg:'Over beide longen hoor je gewoon vesiculair ademgeruis: de inademing goed hoorbaar, de uitademing kort en zacht, zonder knisteren of piepen. Alleen het tempo ligt iets hoger. Een gezonde long bij dit zieke beeld bevestigt je eerste indruk: het probleem zit niet bij B, maar bij C.'},
    {abc:'C', v:'Waarom zijn haar handen koud en bleek?', thema:'Fysiologie',
     hint:'Het lichaam maakt een keuze: welke organen moeten het eerst bloed krijgen?',
     o:[{t:'De huidvaten zijn dichtgeknepen: het bloed gaat naar hart en hersenen', goed:true},
        {t:'Het bloed is te koud geworden door het infuus', w:'Infuusvloeistof koelt iets af, maar maakt de huid niet bleek en de refill niet traag.'},
        {t:'De bloedcellen vervoeren na een narcose minder zuurstof', w:'De narcose verandert niets aan het hemoglobine.'},
        {t:'Ze heeft het benauwd en daardoor trekt de huid weg', w:'Haar ademhaling is vrijwel normaal en de saturatie is goed.'}],
     uitleg:'Dit heet centralisatie: de sympathicus knijpt de vaten van huid, darmen en nieren dicht en stuurt het overgebleven bloed naar de organen die geen seconde zonder kunnen, het hart en de hersenen. Koude bleke handen zijn dus geen bijzaak, maar het zichtbare bewijs dat het lichaam aan het compenseren is.'},
    {abc:'C, E', doe:true, v:'Wat controleer je nu bij C, naast pols en bloeddruk?', thema:'Handeling',
     hint:'Je zoekt twee dingen: waar het bloed blijft, en wat de doorbloeding van de organen nog waard is.',
     o:[{t:'Capillaire refill, drain en verband, en de urineproductie', goed:true},
        {t:'Alleen de saturatie, want die vat de circulatie samen', w:'De saturatie meet de lading van de rode cellen, niet de doorbloeding.'},
        {t:'De temperatuur van het infuus en de kamer', w:'Dat verklaart koude handen niet weg; je zoekt bloedverlies en perfusie.'},
        {t:'Het ademgeruis over beide longen', w:'Dat hoort bij B en was in orde; het probleem zit bij C.'}],
     uitleg:'De refill vertelt je hoe de kleine vaten doorstromen, drain en verband vertellen je waar het bloed blijft, en de urineproductie is de beste maat voor de doorbloeding van de organen.',
     monitor:{bp:'108/88', temp:'36,2'}},
    {abc:'C', situatie:'Je kijkt het na: capillaire refill 4 seconden, 600 ml bloederig vocht in de drain, het verband kleurt door en in de urinezak zit 15 ml van het afgelopen uur.',
     v:'Haar bloeddruk is 108/88. Waarom stelt dat je niet gerust?', thema:'Bewaken',
     hint:'Wie houdt die druk eigenlijk op peil, en hoe lang houdt die dat vol?',
     o:[{t:'De druk wordt kunstmatig op peil gehouden door pols en vaatvernauwing', goed:true},
        {t:'Een bovendruk boven de 100 is altijd veilig', w:'Bij een jonge of gecompenseerde pati&euml;nt kan de druk tot vlak voor de klap normaal blijven.'},
        {t:'Het verschil tussen boven- en onderdruk is juist een goed teken', w:'Andersom: die kleine polsdruk ontstaat doordat de vaten dichtgeknepen staan en het slagvolume krimpt.'},
        {t:'De manchet meet onbetrouwbaar bij koude armen', w:'De meting klopt; het is het beeld eromheen dat telt.'}],
     uitleg:'De bloeddruk is het product van hartminuutvolume en vaatweerstand. Door de snelle pols en de dichtgeknepen vaten blijft de druk lang normaal, terwijl het volume al flink geslonken is. Een normale bloeddruk sluit een dreigende shock dus niet uit: hij daalt pas als de compensatie het opgeeft, en dan gaat het snel.'},
    {abc:'E', v:'Waarom is die 15 ml urine in een uur zo belangrijk?', thema:'Bewaken',
     hint:'Welke organen worden bij centralisatie als eerste weggeknepen?',
     o:[{t:'De nieren worden vroeg weggeknepen: weinig urine betekent slechte orgaanperfusie', goed:true},
        {t:'Ze heeft gewoon te weinig gedronken na de operatie', w:'Dat kan meespelen, maar past niet bij dit hele beeld van pols, huid en drain.'},
        {t:'De blaaskatheter zit waarschijnlijk verstopt', w:'Dat controleer je, maar je mag een alarmsignaal niet wegverklaren met een verstopping.'},
        {t:'Urine zegt vooral iets over de vochtbalans van morgen', w:'De urineproductie van dit uur zegt juist iets over de doorbloeding van nu.'}],
     uitleg:'Bij centralisatie offert het lichaam de nieren vroeg op. De urineproductie is daarmee een directe maat voor de orgaanperfusie: minder dan ongeveer een halve milliliter per kilo per uur is een alarmsignaal, nog voordat de bloeddruk zakt.'},
    {abc:'C, D', situatie:'Je belt de arts en maakt de vochtbalans op. Als je terugkomt is ze grauw, zweterig en traag met antwoorden. De monitor: pols 132, bloeddruk 76/48, ademfrequentie 28.',
     monitor:{hr:132, spo2:95, rr:28, bp:'76/48'},
     v:'De bloeddruk is ingezakt naar 76/48 en ze wordt suf. Wat is er gebeurd?', thema:'Herkennen',
     hint:'Tot nu toe hield iets de druk op peil. Wat gebeurt er als dat het niet meer volhoudt?',
     o:[{t:'De compensatie is uitgeput: dit is een gedecompenseerde shock', goed:true},
        {t:'Ze is moe van alle controles en zakt weg in slaap', w:'Sufheid bij deze pols en druk is geen slaap maar een slecht doorbloed brein.'},
        {t:'Dit is een allergische reactie op de pijnstilling', w:'Daar horen roodheid, jeuk of een piepende ademhaling bij, niet dit beeld.'},
        {t:'De bloeddrukmeting is een uitschieter, eerst nog eens meten', w:'Herhalen mag, maar grauw, zweterig en suf maken de meting geloofwaardig.'}],
     uitleg:'Zolang pols en vaatvernauwing het verlies konden maskeren, bleef de druk staan. Nu het verlies groter is dan de compensatie aankan, zakt de druk en krijgen ook hart en hersenen te weinig: ze wordt suf. Dit is het gevaarlijke van een bloeding: lang ogenschijnlijk stabiel, dan snel bergafwaarts.'},
    {abc:'A, B, C', doe:true, v:'Wat doe je nu als eerste?', thema:'Handeling',
     hint:'Denk aan wat er nog in de vaten zit en waar dat heen moet, terwijl de hulp onderweg is.',
     o:[{t:'Alarmeren, plat leggen met de benen omhoog en zuurstof geven', goed:true},
        {t:'Rechtop zetten zodat ze beter kan ademen', w:'Rechtop laat het bloed juist uit het hoofd wegzakken; bij een lage druk wil je het andersom.'},
        {t:'Eerst de vochtbalans afmaken voor de arts komt', w:'De administratie kan wachten; deze druk niet.'},
        {t:'Extra pijnstilling geven tegen de stress', w:'Veel pijnstillers verlagen de bloeddruk verder.'}],
     uitleg:'Direct hulp erbij, plat met de benen omhoog zodat het resterende bloed naar hart en hersenen gaat, en zuurstof zodat elk overgebleven rood bloedlichaampje vol zit. Intussen klaarzetten wat de arts nodig heeft: ruim infuus, en bij een nabloeding is de weg terug naar de operatiekamer dichtbij.'}
  ],
  slot:['Een keurige saturatie sluit een circulatieprobleem niet uit: kijk naar pols, huid, refill en urine.',
        'Koude bleke handen zijn centralisatie: het lichaam offert huid, darmen en nieren op voor hart en hersenen.',
        'De bloeddruk blijft door compensatie lang normaal en zakt pas als het bijna te laat is.',
        'Weinig urine is een vroeg alarmsignaal: de nieren voelen de centralisatie het eerst.']
};
CASUS.pneumonie = {
  naam:'Meneer Bakker, 74 jaar',
  luister:[['fijn:28', 'Meneer Bakker, rechtsonder']],
  intro:'Hij komt op de afdeling met sinds drie dagen hoesten, koorts en toenemende kortademigheid. Jij gaat naar hem toe. Kies steeds wat je als volgende doet; wat je vindt komt erbij te staan.',
  monitor:{hr:108, spo2:88, rr:28, bp:'128/76', temp:'39,1', o2:'kamerlucht'},
  /* de bevindingen per letter, en na welke stap ze zichtbaar worden */
  abcde:[
    ['A','Luchtweg','Praat in korte zinnen, hoest, geeft geel sputum op. Geen stridor, geen gorgelen.', 0],
    ['B','Ademhaling','Ademfrequentie 28 per minuut, saturatie 88% bij kamerlucht. Gebruikt zijn hulpademhalingsspieren. Rechtsonder crepitaties.', 4],
    ['C','Circulatie','Pols 108 per minuut, bloeddruk 128/76, huid warm en droog.', 8],
    ['D','Bewustzijn','Helder, weet waar hij is.', 8],
    ['E','Omgeving','Temperatuur 39,1. Verder niets bijzonders.', 8]
  ],
  stappen:[
    {abc:'A', doe:true, v:'Je komt bij meneer Bakker. Wat doe je als eerste?', thema:'Handeling',
     o:[{t:'De saturatie meten en de ademhaling tellen', w:'Dat is B. Eerst A: zonder vrije luchtweg heeft meten geen zin.'},
        {t:'Kijken of hij praat, luisteren naar de luchtweg', goed:true},
        {t:'De pols voelen en de bloeddruk meten bij hem', w:'Dat is C. De volgorde is A, B, C: de luchtweg gaat voor.'},
        {t:'De temperatuur opnemen en de huid goed bekijken', w:'Dat is E. Daar kom je pas als A tot en met D zijn nagelopen.'}],
     uitleg:'Je begint altijd bij A. Praat hij, dan is de luchtweg open. Je luistert naar geluiden zonder stethoscoop: stridor of gorgelen wijst op een bedreigde luchtweg. Hij praat, hoest en geeft sputum op.'},
    {abc:'A', v:'Is de luchtweg vrij, en waar let je hier op?', thema:'Luchtweg',
     o:[{t:'Bedreigd door het praten in korte zinnen', w:'Korte zinnen komen door de kortademigheid, en dat is B. Wie praat, heeft een open luchtweg.'},
        {t:'Vrij, let op sputum dat hij niet kwijtraakt', goed:true},
        {t:'Niet te beoordelen zonder een saturatie', w:'De saturatie hoort bij B. Bij A kijk en luister je: praat hij, hoor je stridor of gorgelen.'},
        {t:'Afgesloten door het slijm in de luchtwegen', w:'Dan zou hij niet kunnen praten en zou je hem horen gorgelen. Slijm dieper in de long is een B-probleem.'}],
     uitleg:'Hij praat, dus er gaat lucht door de luchtweg: A is vrij. Bij A let je op geluiden (stridor, gorgelen) en op sputum dat hij niet kwijtraakt. Is A vrij, dan ga je door naar B.'},
    {abc:'B', doe:true, v:'A is vrij. Wat is je volgende handeling?', thema:'Handeling',
     o:[{t:'De bloeddruk meten en de pols bij hem tellen', w:'Dat is C. Na A komt eerst B, de ademhaling.'},
        {t:'Zuurstof geven, want hij is erg kortademig', w:'Eerst meten wat er aan de hand is. Zuurstof geven gebeurt volgens het protocol, na je beoordeling.'},
        {t:'De arts bellen en zeggen dat hij benauwd is', w:'De arts wil weten wat je gemeten hebt. Eerst B beoordelen, dan melden.'},
        {t:'De ademfrequentie tellen en de saturatie meten', goed:true}],
     uitleg:'Bij B kijk je eerst naar hoe hij ademt: je telt de ademfrequentie een volle minuut, meet de saturatie en kijkt of hij zijn hulpademhalingsspieren gebruikt. Ademfrequentie 28, saturatie 88% bij kamerlucht, hij gebruikt zijn hulpademhalingsspieren.',
     monitor:{spo2:88, rr:28}},
    {abc:'B', doe:true, v:'Ademfrequentie 28, saturatie 88%. Wat doe je nu nog bij B?', thema:'Handeling',
     o:[{t:'Doorgaan naar C, want B is nu compleet', w:'B is pas compleet als je ook naar de longen hebt geluisterd.'},
        {t:'Met de stethoscoop naar beide longen luisteren', goed:true},
        {t:'Een bloedgas prikken om het type te bepalen', w:'Dat doet de arts. Jij beoordeelt eerst met je eigen zintuigen.'},
        {t:'Hem laten hoesten om het slijm los te krijgen', w:'Dat kan later helpen, maar het is geen beoordeling van B.'}],
     uitleg:'Luisteren hoort bij B: je vergelijkt links en rechts, boven en onder. Luister hieronder naar een gezonde long en naar wat je bij meneer Bakker rechtsonder hoort.',
     audio:true},
    {abc:'B', v:'Wat hoor je rechtsonder bij meneer Bakker?', thema:'Auscultatie',
     o:[{t:'Een piepende, verlengde uitademing aan die kant', w:'Dat is wheezing, en dat past bij vernauwde luchtwegen zoals bij COPD of astma.'},
        {t:'Normaal ademgeruis, alleen een stuk luider', w:'Het is luider, maar er komt iets bij: het knetteren. Dat is het verschil.'},
        {t:'Fijn geknetter aan het eind van de inademing', goed:true},
        {t:'Helemaal geen ademgeruis meer aan die kant', w:'Dan zou er lucht of vocht tussen de longvliezen zitten, of de long zou zijn samengeklapt.'}],
     uitleg:'Dat geknetter heet crepitaties: blaasjes die vol vocht zitten en aan het eind van de inademing openploppen. Je hoort het waar de ontsteking zit, hier rechtsonder. B is nu compleet: snel, laag, hulpademhalingsspieren en crepitaties.'},
    {abc:'B', v:'Wat is hier het eerste signaal dat de gaswisseling faalt?', thema:'Herkennen',
     o:[{t:'De hulpademhalingsspieren en de crepitaties', w:'Dat zie en hoor je wel, maar de getallen bewijzen het tekort. Crepitaties zeggen waar het vocht zit.'},
        {t:'De ademfrequentie van 28 en de saturatie van 88', goed:true},
        {t:'De temperatuur van 39,1 en het hoesten', w:'Dat wijst op de infectie, niet op hoe de long het gas nog overzet. Temperatuur hoort bovendien bij E.'},
        {t:'De pols van 108 en de bloeddruk van 128/76', w:'Die passen bij koorts en inspanning en horen bij C. Ze zeggen weinig over de gaswisseling.'}],
     uitleg:'Hij ademt snel om te compenseren en toch is de saturatie te laag: de long krijgt de zuurstof niet meer goed over de wand. De ademfrequentie is het vroegste signaal, de saturatie bevestigt het.'},
    {abc:'B', situatie:'De arts prikt een bloedgas: zuurstof 7,4 kPa, koolzuurgas 4,1 kPa, pH 7,48.',
     v:'Welk type respiratoire insuffici&euml;ntie' + info('respinsuf', true) + ' is dit?', thema:'Type',
     o:[{t:'Type 2: een ventilatieprobleem', w:'Bij type 2 is het koolzuurgas juist verhoogd. Hier is het laag.'},
        {t:'Een overgang van type 1 naar 2', w:'Daarvoor zou het koolzuurgas moeten stijgen, en het is nu laag.'},
        {t:'Type 1: een zuurstofprobleem', goed:true},
        {t:'Alleen hyperventilatie, geen type', w:'Hij ademt snel, maar de zuurstof is echt te laag. Dat is meer dan hyperventilatie.'}],
     uitleg:'Zuurstof laag, koolzuurgas laag: type 1. Het snelle ademen blaast het koolzuurgas zelfs extra af, want dat gas komt door de natte wand nog makkelijk weg. De zuurstof niet.'},
    {abc:'B', v:'Waarom is het koolzuurgas laag terwijl de zuurstof te laag is?', thema:'Gaswisseling',
     o:[{t:'Koolzuurgas lost veel beter op dan zuurstof', goed:true},
        {t:'Koolzuurgas wordt door de koorts verbrand', w:'Koorts verhoogt de verbranding en maakt juist meer koolzuurgas.'},
        {t:'De zuurstof verdringt het koolzuurgas', w:'De twee gassen zitten elkaar bij de diffusie niet in de weg.'},
        {t:'Het vocht in de wand neemt het koolzuurgas op', w:'Het vocht vertraagt de diffusie, het slaat niets op.'}],
     uitleg:'Koolzuurgas lost ongeveer twintig keer beter op dan zuurstof. Over een dikke, natte wand komt het daardoor nog prima weg, terwijl de zuurstof blijft steken. Precies dat verschil maakt een pneumonie een type 1.'},
    {abc:'C-E', doe:true, v:'B is beoordeeld. Wat is je volgende handeling?', thema:'Handeling',
     o:[{t:'Meteen zuurstof aansluiten op de hoogste stand', w:'Zuurstof gaat volgens het protocol, na overleg. En je bent nog niet klaar met je beoordeling.'},
        {t:'Nog een keer helemaal opnieuw bij A beginnen', w:'Je loopt de ABCDE eerst helemaal af. Herhalen doe je daarna, of zodra iets verandert.'},
        {t:'Wachten tot de arts komt en verder niets meten', w:'Zolang je wacht, loop je C, D en E na. Dat is informatie die de arts nodig heeft.'},
        {t:'C, D en E nalopen: pols, bloeddruk, bewustzijn, temp', goed:true}],
     uitleg:'Je maakt de ABCDE af. C: pols 108, bloeddruk 128/76, huid warm en droog. D: helder, weet waar hij is. E: temperatuur 39,1.',
     monitor:{hr:108, bp:'128/76', temp:'39,1'}},
    {abc:'C-E', v:'Wat zeggen C, D en E hier?', thema:'CDE',
     o:[{t:'C is de oorzaak van de kortademigheid', w:'De snelle pols is hier gevolg, niet oorzaak: het hart compenseert het zuurstoftekort en de koorts.'},
        {t:'D is gestoord door het praten in korte zinnen', w:'Korte zinnen zijn B. Bij D kijk je naar het bewustzijn, en hij is helder.'},
        {t:'E laat zien dat hij aan het onderkoelen is', w:'Hij heeft koorts, geen onderkoeling. E bevestigt de infectie.'},
        {t:'C compenseert, D is goed, E past bij infectie', goed:true}],
     uitleg:'De snelle pols bij C is compensatie: het hart pompt harder om het zuurstofarme bloed vaker rond te sturen. D is helder, en dat is een belangrijk ijkpunt voor straks. De koorts bij E past bij de infectie. Het probleem zit bij B.'},
    {abc:'B', situatie:'De arts start volgens het protocol met zuurstof. Na een kwartier is de saturatie 93%.', monitor:{spo2:93, rr:26, hr:102, o2:'zuurstof'},
     v:'Waarom helpt zuurstof hier?', thema:'Behandelen',
     o:[{t:'De wand van de blaasjes wordt er dunner van', w:'Zuurstof verandert niets aan het vocht in de wand. Daar is de behandeling van de infectie voor.'},
        {t:'Het koolzuurgas wordt er sneller mee afgevoerd', w:'Het koolzuurgas was al niet het probleem.'},
        {t:'De blaasjes vol vocht gaan er weer van open', w:'Extra zuurstof maakt een vol blaasje niet leeg. Het helpt bij de blaasjes die nog lucht krijgen.'},
        {t:'Het verschil over de wand wordt groter', goed:true}],
     uitleg:'Meer zuurstof in het blaasje betekent een groter verschil met het bloed, en dat verschil duwt het gas door de dikke, natte wand. Het bloed langs blaasjes die helemaal vol zitten bereik je er niet mee: daarom stijgt de saturatie wel, maar niet altijd tot normaal.'},
    {abc:'B, D', v:'Waar let je bij de volgende controles vooral op?', thema:'Verpleegkundig',
     o:[{t:'B en D: ademfrequentie, saturatie, bewustzijn', goed:true},
        {t:'Alleen de saturatie, de rest zegt weinig', w:'De saturatie alleen mist het moment dat hij uitgeput raakt: dan zakt eerst de ademfrequentie.'},
        {t:'C en E: de bloeddruk en de temperatuur', w:'Die horen erbij, maar zeggen niets over de gaswisseling. Het probleem zit bij B.'},
        {t:'A: of hij nog steeds goed kan blijven praten', w:'A blijft vrij zolang hij praat. Het gevaar zit bij B, en D verraadt het als het misgaat.'}],
     uitleg:'Bij een pneumonie loop je vooral B en D opnieuw langs. De ademfrequentie is het vroegste signaal: die loopt op als het lichaam compenseert en zakt als de spieren op raken. De saturatie zegt of het lukt, en sufheid bij D is het teken dat het koolzuurgas oploopt. Hoe vaak je meet staat in het lokale protocol.'},
    {abc:'B, D', situatie:'De volgende ochtend is meneer Bakker suf en moeilijk wakker te krijgen (D). Zijn ademfrequentie is gezakt naar 12, de saturatie is 91% met zuurstof (B).', monitor:{spo2:91, rr:12, hr:98, bp:'134/80', temp:'38,4', o2:'zuurstof'},
     v:'Wat is er aan de hand?', thema:'Verslechtering',
     o:[{t:'Hij slaapt eindelijk uit omdat de zuurstof aanslaat', w:'Een saturatie van 91% met zuurstof en sufheid passen niet bij rustig slapen. Dit is een alarmsignaal.'},
        {t:'De pneumonie is naar de andere long overgeslagen', w:'Dan zou hij juist sneller gaan ademen, niet trager.'},
        {t:'De ademspieren raken uitgeput en het koolzuurgas loopt op', goed:true},
        {t:'De koorts is gezakt en daardoor ademt hij rustiger', w:'Trager ademen met sufheid is geen rust, het is uitputting.'}],
     uitleg:'Dagenlang 28 keer per minuut ademen kost kracht. Raken de ademspieren op, dan zakt de ademfrequentie (B), wordt het koolzuurgas niet meer afgeblazen en stapelt het zich op: type 1 gaat over in type 2. De sufheid bij D is daar het teken van. De saturatie kan met zuurstof nog redelijk lijken, en juist dat maakt het verraderlijk. Meteen alarmeren volgens het protocol.'}
  ],
  slot:['A: vrij zolang hij praat, let op sputum dat hij niet kwijtraakt.',
        'B: snel ademen met een lage saturatie en crepitaties rechtsonder, want de long krijgt de zuurstof niet over de natte wand. Koolzuurgas komt nog wel weg: type 1. Zuurstof helpt, omdat het verschil over de wand groter wordt.',
        'C, D, E: de snelle pols compenseert, het bewustzijn is je ijkpunt, de koorts past bij de infectie.',
        'Zakt de ademfrequentie (B) en wordt hij suf (D), dan raken de spieren op en loopt het koolzuurgas op: type 2, meteen alarmeren.']
};
CASUS.vqmis = {
  naam:'Mevrouw Smit, 67 jaar',
  luister:[['stil:24', 'Mevrouw Smit, onderin']],
  monnaam:'Smit, A.',
  intro:'Twee dagen na een buikoperatie wordt ze benauwd. Je loopt de ABCDE langs en bepaalt onderweg aan welke kant van de V/Q-schaal het probleem zit. Kies steeds wat je als volgende doet.',
  monitor:{hr:96, spo2:88, rr:24, bp:'126/78', temp:'37,2', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in hele zinnen, geen stridor, geen gorgelen.', -1],
    ['B','Ademhaling','Ademfrequentie 24 per minuut, saturatie 88% bij kamerlucht. Onderin beide longen hoor je nauwelijks ademgeruis; verder geen crepitaties of piepen.', 1],
    ['C','Circulatie','Pols 96 per minuut, bloeddruk 126/78, huid warm en droog.', 2],
    ['D','Bewustzijn','Helder, geeft aan dat de wond pijn doet bij het doorademen.', 2],
    ['E','Omgeving','Temperatuur 37,2. Ligt sinds de operatie plat en is nog niet uit bed geweest.', 2]
  ],
  stappen:[
    {abc:'A', doe:true, v:'Je komt bij mevrouw Smit. Wat doe je als eerste?', hint:'ABCDE loopt op volgorde: pas als A vrij is, zegt wat je bij B meet nog iets.', hintplaat:'tabel', thema:'Handeling',
     o:[{t:'Kijken of ze praat, luisteren naar de luchtweg', goed:true},
        {t:'De saturatie meten en de ademhaling tellen', w:'Dat is B. Eerst A: zonder vrije luchtweg heeft meten geen zin.'},
        {t:'Zuurstof aansluiten, ze is immers benauwd', w:'Eerst beoordelen; zuurstof geef je volgens het protocol, na je beoordeling.'},
        {t:'De pols voelen en de bloeddruk meten', w:'Dat is C, en die komt na A en B.'}],
     uitleg:'Ze praat in hele zinnen, er is geen stridor en geen gorgelen: A is vrij. Je gaat door naar B.'},
    {abc:'B', doe:true, v:'A is vrij. Wat meet en doe je bij B?', hint:'B is meer dan een getal op de saturatiemeter: tellen, meten en luisteren horen er alle drie bij.', hintplaat:'tabel', thema:'Handeling',
     o:[{t:'Tellen, meten en naar beide longen luisteren', goed:true},
        {t:'Alleen de saturatie meten en noteren', w:'De saturatie alleen vertelt je niet waar het probleem zit; de frequentie en het ademgeruis wel.'},
        {t:'Meteen een bloedgas laten prikken', w:'Dat doet de arts, en pas na jouw beoordeling.'},
        {t:'Meteen de arts bellen voor overleg', w:'De arts wil je metingen horen; beoordeel eerst B.'}],
     uitleg:'Ademfrequentie 24, saturatie 88% bij kamerlucht. Bij het luisteren hoor je onderin beide longen nauwelijks ademgeruis; verder niets afwijkends.',
     monitor:{spo2:88, rr:24}},
    {abc:'B', v:'Wat betekent het dat je onderin nauwelijks ademgeruis hoort?', hint:'Ademgeruis ontstaat door lucht die langs de wand stroomt. Doorbloeding hoor je niet.', hintplaat:'tabel', thema:'Herkennen',
     o:[{t:'Daar komt geen lucht meer in de blaasjes', goed:true},
        {t:'Daar stroomt geen bloed meer langs de blaasjes', w:'Doorbloeding hoor je niet met een stethoscoop; dit gaat over lucht.'},
        {t:'Daar zit vocht in de blaasjes en de wand', w:'Dan zou je juist crepitaties horen in plaats van stilte.'},
        {t:'Daar zitten de kleine luchtwegen in kramp', w:'Dan hoor je een piepende uitademing.'}],
     uitleg:'Platliggen, pijn en oppervlakkig ademen laten de onderste blaasjes dichtvallen. Geen lucht, wel bloed: dat is de shuntkant van de V/Q-schaal.'},
    {abc:'B', v:'Welke waarde hoort bij die dichtgevallen blaasjes?', hint:'V/Q is de ventilatie gedeeld door de perfusie. Hier valt er een van de twee weg; welke, en wat doet dat met de breuk?', hintplaat:'tabel', thema:'V/Q',
     o:[{t:'V/Q zakt naar 0', goed:true},
        {t:'V/Q gaat naar oneindig', w:'Dat is dode ruimte: wel lucht, geen bloed. Hier is het andersom.'},
        {t:'V/Q blijft rond 0,8', w:'Dan zou de saturatie niet dalen.'},
        {t:'V/Q geldt hier niet', w:'Juist bij deze patient is de verhouding de kern van het probleem.'}],
     uitleg:'Geen ventilatie, wel perfusie: nul gedeeld door een getal is nul. Bloed zonder lucht.'},
    {abc:'B', situatie:'De arts laat je 2 liter zuurstof via een neusbril geven. Binnen vijf minuten staat de saturatie op 96%.',
     monitor:{spo2:96, rr:22, o2:'zuurstof'},
     v:'Wat zegt die vlotte stijging over de mismatch?', hint:'Bij een echte shunt komt de zuurstof niet bij het bloed; extra zuurstof helpt dan nauwelijks. Hier steeg de saturatie wel.', hintplaat:'tabel', thema:'Redeneren',
     o:[{t:'Er komt nog ergens lucht bij: lage V/Q', goed:true},
        {t:'Nergens komt lucht meer bij: complete shunt', w:'Bij een complete shunt blijft de saturatie laag, hoeveel zuurstof je ook geeft. Hier steeg hij juist vlot.'},
        {t:'Er komt geen bloed meer langs: dode ruimte', w:'Dan zou de saturatie niet het eerste probleem zijn.'},
        {t:'Er is verder niets aan de hand', w:'Een saturatie van 88% bij kamerlucht twee dagen na een operatie is niet normaal.'}],
     uitleg:'Een long is geen aan-uitknop. De blaasjes die echt dicht zitten vormen een shunt, maar daaromheen ligt een rand die alleen te weinig lucht krijgt. Die lage-V/Q-gebieden pikken de extra zuurstof wel op, en daarom stijgt de saturatie vlot. Dat is je onderscheid aan het bed: stijgt hij vlot, dan komt er nog ergens lucht bij het bloed; blijft hij laag, dan is het gebied helemaal dicht.'},
    {abc:'B, D', doe:true, v:'Wat pakt de oorzaak aan in plaats van alleen het getal op de meter?', hint:'Ze ligt sinds de operatie plat en ademt oppervlakkig van de pijn. Wat opent die onderkwabben weer?', hintplaat:'tabel', thema:'Handeling',
     o:[{t:'Pijnstilling, rechtop zetten en doorademen', goed:true},
        {t:'De zuurstof ophogen tot ze 99% haalt', w:'Daarmee maskeer je het probleem; de blaasjes blijven dicht.'},
        {t:'Haar laten rusten en zo min mogelijk belasten', w:'Platliggen en stil liggen houden de atelectase juist in stand.'},
        {t:'Antistolling starten tegen een stolsel', w:'Daar is op dit moment geen aanwijzing voor.'}],
     uitleg:'Dichtgevallen blaasjes gaan pas open als iemand durft door te ademen. Pijnstilling is daarmee een longmaatregel. De zuurstof is ondersteuning, geen behandeling.',
     monitor:{hr:96, bp:'126/78', temp:'37,2'}},
    {abc:'B', situatie:'Later die middag wordt ze opnieuw benauwd. Nu is de ademfrequentie 32 en de saturatie 90% met dezelfde 2 liter zuurstof. Je luistert opnieuw: over beide longen hoor je nu normaal ademgeruis, ook onderin.',
     monitor:{spo2:90, rr:32, hr:118, o2:'zuurstof'},
     v:'Wat valt er aan dit nieuwe beeld op?', hint:'Vergelijk met vanochtend: toen hoorde je onderin niets, nu overal normaal ademgeruis. En kijk naar het been.', hintplaat:'tabel', thema:'Herkennen',
     o:[{t:'De long klinkt schoner, terwijl ze zieker is', goed:true},
        {t:'De atelectase onderin is erger geworden', w:'Dan zou je onderin nog minder horen, niet meer.'},
        {t:'Er is nu vocht in de blaasjes gekomen', w:'Dan zou je crepitaties horen.'},
        {t:'De zuurstofslang is losgeschoten', w:'De saturatie van 90% met zuurstof past daar niet bij; en het ademgeruis is juist verbeterd.'}],
     uitleg:'Het mobiliseren heeft de onderste blaasjes geopend, en toch gaat het slechter. Een schone long bij een verslechterende patient wijst naar de andere kant van de schaal.'},
    {abc:'B', v:'Welke kant van de V/Q-schaal past bij dit nieuwe beeld?', hint:'Schone longen, dus de lucht komt overal. Een stolsel in de longslagader houdt het bloed tegen. Welke kolom hoort daarbij?', hintplaat:'tabel', thema:'V/Q',
     o:[{t:'Dode ruimte: wel lucht, geen bloed', goed:true},
        {t:'Nog steeds een shunt onderin', w:'Bij een shunt hoor of zie je iets in de long; die is nu juist schoon.'},
        {t:'Een normale V/Q, verder niets', w:'Een ademfrequentie van 32 met een saturatie van 90% met zuurstof is niet normaal.'},
        {t:'Hypoventilatie door de pijn', w:'Ze ademt juist heel snel.'}],
     uitleg:'Twee dagen bedrust, een operatie en nu plotselinge benauwdheid bij een schone long: denk aan een longembolie. De lucht komt er wel in, het bloed niet langs.'},
    {abc:'B', situatie:'De arts prikt een bloedgas: zuurstof 8,4 kPa, koolzuurgas 3,5 kPa, pH 7,48.',
     v:'Waarom is het koolzuurgas laag terwijl er een groot gebied dode ruimte is?', hint:'Koolzuurgas verlaat het bloed makkelijk. Zij ademt snel; wat doet dat in het deel van de long dat nog wel doorbloed wordt?', hintplaat:'tabel', thema:'Bloedgas',
     o:[{t:'Ze compenseert: snel ademen blaast het weg', goed:true},
        {t:'Dode ruimte verlaagt het koolzuurgas altijd', w:'Op zichzelf doet dode ruimte het juist stijgen; het snelle ademen maakt hier het verschil.'},
        {t:'Het stolsel neemt het koolzuurgas zelf op', w:'Een stolsel neemt geen gas op.'},
        {t:'De zuurstof verdringt het koolzuurgas', w:'De twee gassen verdringen elkaar niet.'}],
     uitleg:'Een lage PaCO<sub>2</sub> bij een benauwde patient is een waarschuwing en geen geruststelling: het betekent dat ze hard werkt. Houdt ze dat niet vol, dan stijgt hij alsnog.'},
    {abc:'B, C', v:'Wat is bij dit tweede probleem de kern van de behandeling?', hint:'Extra lucht of extra zuurstof bereikt dit bloed niet, want het komt er niet langs. Wat staat er in de weg?', hintplaat:'tabel', thema:'Behandelen',
     o:[{t:'De oorzaak aanpakken met antistolling', goed:true},
        {t:'Meer zuurstof tot de saturatie 99% is', w:'Zuurstof verandert niets aan een vat waar geen bloed doorheen gaat.'},
        {t:'CPAP of PEEP om de blaasjes te openen', w:'De blaasjes zijn nu juist open; die krijgen lucht.'},
        {t:'Haar opnieuw laten mobiliseren', w:'Mobiliseren hielp bij de atelectase, maar lost een stolsel niet op.'}],
     uitleg:'Dit is de kern van het stuk: dezelfde patient, twee verschillende problemen. Bij een shunt open je blaasjes, bij dode ruimte herstel je de doorbloeding.'}
  ],
  slot:['Onderin stilte en een lage saturatie: geen lucht, wel bloed. Dat is shunt, V/Q naar 0.',
        'De saturatie steeg vlot op 2 liter zuurstof: er kwam nog lucht bij het bloed, dus lage V/Q en geen complete shunt. Pijnstilling, rechtop en mobiliseren pakken de oorzaak aan.',
        'Later: een schone long bij een zieker wordende patient, een dik been en een laag koolzuurgas. Dat is dode ruimte, V/Q naar oneindig.',
        'Bij shunt open je blaasjes, bij dode ruimte herstel je de doorbloeding. De reactie op zuurstof helpt je kiezen.']
};
var CA = {pos:0, gek:{}, kijk:0, hint:{}, slotDicht:false};
function casusReset(){ CA = {pos:0, gek:{}, kijk:0, hint:{}, slotDicht:false}; }
/* Een casus openen die je al hebt gedaan: je eigen antwoorden komen terug en
   daarmee ook je uitslag. Pas als je in dat venster op opnieuw klikt, begin je
   met een schone lei. */
function casusHervat(k){
  casusReset();
  var st = (S.casusStand || {})[k], c = CASUS[k];
  if(!c) return false;
  if(st && st.gek){
    CA.gek = st.gek;
    CA.pos = (typeof st.pos === 'number') ? st.pos : c.stappen.length;
    CA.kijk = Math.max(0, Math.min(CA.pos, c.stappen.length - 1));
    return true;
  }
  /* Een casus die je eerder hebt gedaan, maar waarvan de antwoorden niet meer
     bewaard zijn: dan toont het venster de uitslag die wel is opgeslagen. */
  if(typeof (S.casusPct || {})[k] === 'number'){ CA.oud = true; return true; }
  return false;
}
/* De patientmonitor: de waarden zoals ze nu zijn, met de veranderingen van de stappen tot nu toe. */
function monitorVan(m){
  if(!m) return '';
  var w = {hr:'--', spo2:'--', rr:'--', bp:'--', temp:'--'}, k;
  for(k in w) if(m[k] !== undefined && m[k] !== null && m[k] !== '') w[k] = m[k];
  var satAlarm = w.spo2 !== '--' && w.spo2 < 90,
      rrAlarm = w.rr !== '--' && (w.rr > 24 || w.rr < 14),
      hrAlarm = w.hr !== '--' && w.hr > 100;
  var ecg = 'M0 20 H18 L21 14 L24 20 H34 L37 4 L40 34 L43 20 H60 L64 16 L68 20 H80';
  var pleth = 'M0 30 C6 30, 8 8, 14 8 C20 8, 22 24, 28 24 C32 24, 34 30, 40 30 C46 30, 48 8, 54 8 C60 8, 62 24, 68 24 C72 24, 74 30, 80 30';
  var rrgolf = 'M0 26 C10 26, 14 10, 24 10 C34 10, 38 26, 48 26 C58 26, 62 10, 72 10 C78 10, 80 18, 80 26';
  return '<div class="monitor" role="img" aria-label="Pati&euml;ntmonitor">'
    + '<div class="mon-kop"><span>' + (m.naam || '') + '</span><span>' + (m.o2 || '') + '</span></div>'
    + '<div class="mon-cellen">'
    + '<div class="mon-rij hr' + (hrAlarm ? ' alarm' : '') + '"><svg viewBox="0 0 80 40" preserveAspectRatio="none"><path d="' + ecg + '"/><path class="tweede" d="' + ecg + '"/></svg><div class="mon-waarde"><small>HR <em>/min</em>' + info('monhr') + '</small><b>' + w.hr + '</b></div></div>'
    + '<div class="mon-rij spo2' + (satAlarm ? ' alarm' : '') + '"><svg viewBox="0 0 80 40" preserveAspectRatio="none"><path d="' + pleth + '"/><path class="tweede" d="' + pleth + '"/></svg><div class="mon-waarde"><small>SpO<sub>2</sub> <em>%</em>' + info('monspo2') + '</small><b>' + w.spo2 + '</b></div></div>'
    + '<div class="mon-rij rr' + (rrAlarm ? ' alarm' : '') + '"><svg viewBox="0 0 80 40" preserveAspectRatio="none"><path d="' + rrgolf + '"/><path class="tweede" d="' + rrgolf + '"/></svg><div class="mon-waarde"><small>AF <em>/min</em>' + info('monaf') + '</small><b>' + w.rr + '</b></div></div>'
    + '<div class="mon-rij stil"><div class="mon-waarde"><small>NIBD <em>mmHg</em>' + info('monbp') + '</small><b>' + w.bp + '</b></div></div>'
    + '<div class="mon-rij stil"><div class="mon-waarde"><small>Temp <em>&deg;C</em>' + info('montemp') + '</small><b>' + w.temp + '</b></div></div>'
    + '</div></div>';
}
/* De patienten bij shunt en dode ruimte: elk een eigen casus. */
CASUS.koster = {
  naam:'Meneer Koster, 71 jaar',
  monnaam:'Koster, H.',
  luister:[['gezond:26', 'Meneer Koster, beide longen']],
  intro:'Tweede dag na een heupoperatie. De voedingsassistent roept je erbij: hij is onrustig, plukt aan zijn infuus en wil niet eten. Een uur geleden lag hij nog rustig. Loop de ABCDE langs en bepaal wat deze onrust je vertelt.',
  monitor:{hr:112, spo2:90, rr:26, bp:'138/84', temp:'37,2', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in korte zinnen, geen stridor, geen sputum.', -1],
    ['B','Ademhaling','Ademfrequentie 26, saturatie 90% bij kamerlucht. Over beide longen gelijkmatig ademgeruis.', 1],
    ['C','Circulatie','Pols 112 per minuut, bloeddruk 138/84, warme handen.', 2],
    ['D','Bewustzijn','Wakker en aanspreekbaar, maar onrustig en duidelijk angstig.', 2],
    ['E','Omgeving','Temperatuur 37,2. Geen bloedverlies aan het verband.', 2]
  ],
  stappen:[
    {abc:'A, D', v:'Onrustig, angstig, een pols van 112 en 26 keer per minuut ademen. Wat zeggen die vier samen?',
     thema:'Herkennen',
     hint:'Dit zijn er vier tegelijk, en ze kwamen in een uur opzetten. Zoek een oorzaak die ze alle vier verklaart.',
     o:[{t:'De vroege tekenen van zuurstoftekort', goed:true},
        {t:'Een delier, passend bij de opname en zijn leeftijd', w:'Dat kan er zo uitzien, maar een zuurstoftekort sluit je eerst uit.'},
        {t:'Pijn na de operatie, los van de ademhaling', w:'Pijn geeft onrust en een snelle pols, maar verklaart de lage saturatie niet.'},
        {t:'Late tekenen, hij is nu al in direct gevaar', w:'De late tekenen zien er anders uit: traag, suf en blauw.'}],
     uitleg:'Rusteloosheid, angst, een pols boven de honderd en een versnelde ademhaling horen bij elkaar. Ze zijn de vroegste reactie op een tekort aan zuurstof in de weefsels, en ze komen voordat iemand er ziek uitziet.'},
    {abc:'B', doe:true, v:'Wat doe je als eerste bij B?', thema:'Handeling',
     hint:'Je wilt weten hoe hij ademt en wat je hoort, niet alleen welk getal de meter geeft.',
     o:[{t:'Tellen, meten en naar de longen luisteren', goed:true},
        {t:'Alleen de saturatie aflezen en opschrijven', w:'Een getal zonder ademfrequentie en ademgeruis zegt te weinig.'},
        {t:'Hem geruststellen en over een uur terugkomen', w:'Dan laat je de vroege tekenen lopen, en dat is precies de kans die je hebt.'},
        {t:'Een extra dosis pijnstilling geven', w:'Dat kan later, maar eerst beoordeel je de ademhaling.'}],
     uitleg:'Ademfrequentie 26, saturatie 90% bij kamerlucht, over beide longen gelijkmatig ademgeruis. De ademfrequentie is het vroegste getal dat verandert, nog voor de saturatie zakt.'},
    {abc:'D', v:'Waarom is juist onrust zo vroeg te zien bij een zuurstoftekort?', thema:'Herkennen',
     hint:'Welk orgaan merkt een tekort aan zuurstof als eerste, omdat het er het meeste van vraagt?',
     o:[{t:'De hersenen merken een tekort als eerste', goed:true},
        {t:'De huid wordt als eerste blauw', w:'Verkleuring hoort juist bij de late tekenen.'},
        {t:'De spieren verzuren en gaan trillen', w:'Dat speelt pas bij een langer en dieper tekort.'},
        {t:'Het hart slaat als eerste onregelmatig', w:'Het hart gaat sneller kloppen, maar de onrust is er eerder.'}],
     uitleg:'De hersenen verbruiken veel zuurstof en hebben nauwelijks voorraad. Daarom komen onrust, angst en verwardheid eerder dan de klachten die je kunt zien.'},
    {abc:'B, C', v:'Hij haalt 90% en ademt 26 keer per minuut. Hoe lees je dat?', thema:'Bewaken',
     hint:'Hij haalt die 90% niet rustig. Wat kost het hem om daar te komen?',
     o:[{t:'Hij haalt die 90% alleen door snel te ademen', goed:true},
        {t:'Negentig procent is goed genoeg, dus het is stabiel', w:'Niet bij 26 keer per minuut: hij werkt ervoor, en dat houdt hij niet eeuwig vol.'},
        {t:'De saturatiemeter geeft vast een verkeerde waarde', w:'Zijn handen zijn warm en de pols klopt met de monitor.'},
        {t:'Een lage saturatie hoort bij de tweede dag na een operatie', w:'Een saturatie van 90 bij kamerlucht is nooit normaal.'}],
     uitleg:'Lees een saturatie altijd samen met de ademfrequentie. Hij komt aan 90% door bijna twee keer zo snel te ademen als normaal; dat kost kracht en houdt hij niet eindeloos vol. Zakt die frequentie later terug naar normaal terwijl hij suf wordt, dan is dat geen verbetering maar uitputting.'},
    {abc:'B, E', doe:true, v:'Wat doe je nu, nog voor de arts er is?', thema:'Verpleegkundig',
     hint:'Twee dingen tegelijk: geef hem zuurstof, en help hem zijn eigen longen beter te gebruiken.',
     o:[{t:'Zuurstof geven, rechtop zetten, doorademen', goed:true},
        {t:'Plat leggen zodat hij tot rust komt', w:'Plat liggen drukt het middenrif omhoog en maakt de ademhaling juist kleiner.'},
        {t:'Een slaapmiddel vragen tegen de onrust', w:'Dat dempt de ademhaling en maakt het tekort groter.'},
        {t:'Wachten op het bloedgas voor je iets doet', w:'Zuurstof en houding kosten niets en helpen meteen.'}],
     uitleg:'Rechtop zitten geeft het middenrif ruimte, doorademen opent samengevallen blaasjes, en zuurstof overbrugt de tijd tot je weet wat er speelt. Daarna meld je het aan de arts.',
     situatie:'Je geeft 4 liter via een neusbril en zet hem rechtop. De saturatie kruipt naar 93%.',
     monitor:{spo2:93, o2:'4 liter'}},
    {abc:'C, D', situatie:'Je wordt weggeroepen. Een half uur later tref je hem anders aan: hij reageert traag, de lippen zijn blauwig en hij hapt naar adem.',
     monitor:{hr:52, spo2:84, rr:8, bp:'96/58'},
     v:'Een pols van 52, blauwe lippen en happen naar adem. Wat is er veranderd?', thema:'Herkennen',
     hint:'De pols is omgeslagen van snel naar traag. Dat is geen rust.',
     o:[{t:'De late tekenen: dit is levensbedreigend', goed:true},
        {t:'Hij is rustiger geworden en knapt op', w:'Een pols die van 112 naar 52 zakt bij een blauwe patient is uitputting, geen herstel.'},
        {t:'Hij slaapt gewoon na alle onrust van vanmiddag', w:'Slapen gaat niet samen met happen naar adem en blauwe lippen.'},
        {t:'De zuurstof is te hoog gezet en remt zijn ademhaling', w:'Dat speelt bij chronisch koolzuurgas, niet in dit beeld.'}],
     uitleg:'Een trage pols, extreme onrust die omslaat in sufheid, happen naar adem en een blauwe verkleuring zijn de late tekenen. Het lichaam houdt het niet meer vol; hierna volgt een hartstilstand.'},
    {abc:'A, B, C', doe:true, v:'Wat doe je als eerste?', thema:'Handeling',
     hint:'Bij late tekenen bepaal je niet eerst wat het is. Je zorgt dat er hulp en zuurstof is.',
     o:[{t:'Alarmeren en zuurstof maximaal geven', goed:true},
        {t:'Eerst een bloedgas afnemen voor de diagnose', w:'Dat kost minuten die hij niet meer heeft.'},
        {t:'De zuurstof afbouwen vanwege zijn trage ademhaling', w:'Minder zuurstof maakt het tekort direct groter.'},
        {t:'Hem laten liggen en de visite afwachten', w:'Bij late tekenen wacht je nergens meer op.'}],
     uitleg:'Bij late tekenen tel je in seconden: hulp erbij, luchtweg vrij, zuurstof maximaal en blijven bij de patient. Uitzoeken waar het vandaan komt gebeurt terwijl de hulp onderweg is.'}
  ],
  slot:['Onrust, angst, een snelle pols en snel ademen zijn de vroege tekenen van een zuurstoftekort.',
        'De hersenen merken het als eerste, dus gedrag verandert voordat de huid of het getal dat doen.',
        'Een saturatie lees je altijd samen met de inspanning die het kost om hem te halen.',
        'Een trage pols, sufheid, happen naar adem en een blauwe tint zijn de late tekenen: dan is er geen tijd meer.']
};
CASUS.degroot = {
  naam:'Mevrouw De Groot, 74 jaar',
  monnaam:'De Groot, J.',
  luister:[['fijn:26', 'Mevrouw De Groot, rechtsonder']],
  intro:'Ze ligt sinds gisteren opgenomen met een pneumonie in de rechter onderkwab. Vanochtend haalt ze met 5 liter zuurstof via een neusbril nog 88%. Loop de ABCDE langs en bepaal wat er in die onderkwab misgaat.',
  monitor:{hr:104, spo2:88, rr:26, bp:'132/78', temp:'38,9', o2:'5 liter'},
  abcde:[
    ['A','Luchtweg','Praat in korte zinnen, hoest een beetje groen sputum op.', -1],
    ['B','Ademhaling','Ademfrequentie 26, saturatie 88% met 5 liter zuurstof. Rechtsonder hoor je fijn geknetter bij het inademen.', 1],
    ['C','Circulatie','Pols 104 per minuut, bloeddruk 132/78, warme handen.', 2],
    ['D','Bewustzijn','Helder, maar moe en kortaf van het praten.', 2],
    ['E','Omgeving','Temperatuur 38,9. Drinkt slecht sinds gisteren.', 2]
  ],
  stappen:[
    {abc:'B', doe:true, v:'A is vrij en ze hoest zelf op. Wat doe je als eerste bij B?', thema:'Handeling',
     hint:'B is meer dan het getal op de saturatiemeter: je wilt weten hoe ze ademt en wat je hoort.', hintplaat:'tabel',
     o:[{t:'Tellen, meten en naar beide longen luisteren', goed:true},
        {t:'De zuurstof meteen ophogen naar 10 liter', w:'Eerst beoordelen; daarna weet je of meer zuurstof zin heeft.'},
        {t:'Alleen de saturatie aflezen en noteren', w:'De saturatie alleen zegt niet waar het probleem zit.'},
        {t:'Een bloedkweek afnemen voor de arts', w:'Belangrijk bij koorts, maar niet je eerste stap bij B.'}],
     uitleg:'Ademfrequentie 26, saturatie 88% met 5 liter. Rechtsonder hoor je fijn geknetter bij het inademen; links is het schoon.',
     audio:true},
    {abc:'B', v:'Wat betekent dat geknetter rechtsonder?', thema:'Herkennen',
     hint:'Geknetter ontstaat als blaasjes die vol of samengevallen zijn bij het inademen opengaan.', hintplaat:'tabel',
     o:[{t:'De blaasjes daar zitten vol, het bloed stroomt er langs', goed:true},
        {t:'Er stroomt geen bloed meer langs die blaasjes', w:'Doorbloeding hoor je niet met een stethoscoop.'},
        {t:'De kleine luchtwegen zitten in kramp', w:'Dan hoor je een piepende uitademing, geen geknetter.'},
        {t:'De long is daar ter plekke samengeklapt', w:'Bij een klaplong hoor je juist niets meer aan die kant.'}],
     uitleg:'Ontstekingsvocht en pus vullen de blaasjes. Lucht komt er niet meer in, bloed stroomt er nog wel langs: de shuntkant van de schaal.'},
    {abc:'B', situatie:'Je zet de zuurstof op 10 liter via een masker. Na tien minuten staat ze op 90%.',
     monitor:{spo2:90, o2:'10 liter'},
     v:'Wat gebeurt er in haar rechter onderkwab?', thema:'Redeneren',
     hint:'Van 88 naar 90 in tien minuten is nauwelijks winst. Kijk bij welke kolom staat dat extra zuurstof weinig doet.', hintplaat:'tabel',
     o:[{t:'Bloed langs blaasjes die vol zitten: een shunt', goed:true},
        {t:'Blaasjes met lucht maar zonder bloed: dode ruimte', w:'Dan zou het koolzuurgas het eerste probleem zijn, niet de saturatie.'},
        {t:'De zuurstof komt niet door het membraan heen', w:'Het membraan is niet het probleem; er komt simpelweg geen lucht bij.'},
        {t:'Ze ademt te oppervlakkig: hypoventilatie', w:'Bij hypoventilatie stijgt de saturatie juist vlot op extra zuurstof.'}],
     uitleg:'Volgelopen blaasjes krijgen geen verse lucht, hoeveel zuurstof je er ook bij geeft. Dat het van 88 naar 90 kruipt in plaats van naar 96 te springen, is het bewijs.'},
    {abc:'B, E', doe:true, v:'Wat helpt haar saturatie meer dan de zuurstof verder opdraaien?', thema:'Handeling',
     hint:'Zolang er geen lucht bij het bloed komt verandert meer zuurstof er weinig aan. Wat brengt die blaasjes terug in de gaswisseling?', hintplaat:'tabel',
     o:[{t:'De blaasjes openen met houding en doorademen', goed:true},
        {t:'Een hogere ademfrequentie bij haar afdwingen', w:'Sneller ademen zonder diepte opent de blaasjes niet.'},
        {t:'Antistolling starten tegen een stolsel', w:'Daar is bij een pneumonie geen aanwijzing voor.'},
        {t:'De vochtinname beperken en vocht onttrekken', w:'Ze drinkt juist slecht; uitdrogen maakt het sputum taaier.'}],
     uitleg:'Rechtop zitten, diep doorademen, hoesten en zo nodig CPAP brengen lucht terug bij het bloed. Pas dan kan de extra zuurstof zijn werk doen.',
     monitor:{hr:104, bp:'132/78', temp:'38,9'}},
    {abc:'C, E', v:'Wat verwacht je bij haar in het bloedgas, zolang ze het snelle ademen volhoudt?', thema:'Bloedgas',
     hint:'Ze ademt 26 keer per minuut. Wat doet dat met het koolzuurgas in het deel van de long dat nog wel meedoet?', hintplaat:'tabel',
     o:[{t:'Een lage PaCO<sub>2</sub> bij een lage PaO<sub>2</sub>', goed:true},
        {t:'Een hoge PaCO<sub>2</sub> bij een lage PaO<sub>2</sub>', w:'Dat komt pas als ze uitgeput raakt en het snelle ademen niet volhoudt.'},
        {t:'Een normale PaCO<sub>2</sub> en een normale PaO<sub>2</sub>', w:'Met 88% bij 5 liter zuurstof is de PaO<sub>2</sub> zeker niet normaal.'},
        {t:'Een hoog bicarbonaat als eerste afwijking', w:'Het bicarbonaat schuift pas na dagen mee.'}],
     uitleg:'Koolzuurgas verlaat het bloed makkelijk; door snel te ademen blaast ze er juist te veel van af. De zuurstof blijft achter: een type 1, oftewel een zuurstofprobleem.'}
  ],
  slot:['Vol gelopen blaasjes met bloed er nog langs: dat is shunt, V/Q naar 0.',
        'Van 88 naar 90 op veel meer zuurstof bevestigt de shunt: zuurstof bereikt dat bloed niet.',
        'Je wint pas als er weer lucht bij het bloed komt: houding, doorademen, hoesten, zo nodig CPAP.',
        'Zolang ze snel ademt is de PaCO<sub>2</sub> laag. Wordt ze suf en zakt de frequentie, dan kantelt het.']
};

CASUS.yilmaz = {
  naam:'Meneer Yilmaz, 58 jaar',
  monnaam:'Yilmaz, R.',
  luister:[['gezond:30', 'Meneer Yilmaz, beide longen']],
  intro:'Drie dagen na een knieoperatie is hij ineens benauwd. Hij zat net rechtop in de stoel. Loop de ABCDE langs en bepaal aan welke kant van de V/Q-schaal dit zit.',
  monitor:{hr:112, spo2:92, rr:30, bp:'118/72', temp:'37,4', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in korte zinnen, geen stridor, geen sputum.', -1],
    ['B','Ademhaling','Ademfrequentie 30, saturatie 92% bij kamerlucht. Over beide longen normaal ademgeruis, nergens crepitaties of piepen.', 1],
    ['C','Circulatie','Pols 112 per minuut, bloeddruk 118/72. Het rechter onderbeen is dikker en warm.', 2],
    ['D','Bewustzijn','Helder, duidelijk angstig, grijpt naar zijn borst bij het inademen.', 2],
    ['E','Omgeving','Temperatuur 37,4. Was sinds de operatie nauwelijks uit bed.', 2]
  ],
  stappen:[
    {abc:'B', doe:true, v:'Je hebt A beoordeeld en hij praat. Wat doe je bij B?', thema:'Handeling',
     hint:'Juist bij een schone thoraxfoto moet je zelf horen of er iets te horen valt.', hintplaat:'tabel',
     o:[{t:'Tellen, meten en naar beide longen luisteren', goed:true},
        {t:'Hem laten blazen in een piekstroommeter', w:'Dat meet vernauwing, en daar wijst niets op.'},
        {t:'Meteen zuurstof geven en opnieuw meten', w:'Zuurstof mag, maar beoordeel eerst wat er aan de hand is.'},
        {t:'Alleen de saturatie meten en noteren', w:'De frequentie van 30 is hier minstens zo veelzeggend.'}],
     uitleg:'Ademfrequentie 30, saturatie 92% bij kamerlucht. Over beide longen hoor je normaal ademgeruis: geen geknetter, geen piepen, nergens stilte.',
     audio:true},
    {abc:'B', v:'Wat valt er op aan deze combinatie?', thema:'Herkennen',
     hint:'Hij ademt bijna twee keer zo snel als normaal, en toch is er aan de longen zelf niets te horen.', hintplaat:'tabel',
     o:[{t:'De longen klinken schoon terwijl hij hard werkt', goed:true},
        {t:'Er is onderin beide longen een stille zone', w:'Je hoort juist overal normaal ademgeruis.'},
        {t:'Er is vocht in de blaasjes gekomen', w:'Dan zou je fijne crepitaties horen.'},
        {t:'De uitademing is verlengd en piepend', w:'Daar is bij hem niets van te horen.'}],
     uitleg:'Lucht komt overal binnen, en toch haalt hij het niet. Dan zit het probleem niet in de lucht maar in wat eronder langs zou moeten stromen.'},
    {abc:'C', situatie:'Bij C voel je een pols van 112 en zie je dat zijn rechter onderbeen dikker en warm is.',
     monitor:{hr:112, bp:'118/72'},
     v:'Welke kant van de V/Q-schaal past hierbij?', thema:'V/Q',
     hint:'Schone longen, een dik been en een operatie drie dagen geleden. Kijk bij welke kolom hoort dat de lucht wel binnenkomt.', hintplaat:'tabel',
     o:[{t:'Dode ruimte: wel lucht, maar geen bloed', goed:true},
        {t:'Shunt: de blaasjes zitten vol met vocht', w:'Dan zou je crepitaties horen en zou de foto niet schoon zijn.'},
        {t:'Een normale V/Q: hij is vooral angstig', w:'Angst verklaart geen saturatie van 92 bij een dik been.'},
        {t:'Hypoventilatie: hij ademt te weinig', w:'Hij ademt juist 30 keer per minuut.'}],
     uitleg:'Een schone long met plotselinge benauwdheid na een operatie, plus een dik been: denk aan een longembolie. Lucht komt binnen, bloed niet langs.'},
    {abc:'B', v:'Er wordt een bloedgas geprikt. Wat verwacht je, nu hij nog goed compenseert?', thema:'Bloedgas',
     hint:'Hij ademt 30 keer per minuut. Wat doet dat met het koolzuurgas in het deel dat nog wel doorbloed wordt?', hintplaat:'tabel',
     o:[{t:'Een lage PaCO<sub>2</sub>, doordat hij hard ademt', goed:true},
        {t:'Een hoge PaCO<sub>2</sub> door de dode ruimte', w:'Dat komt pas als hij het snelle ademen niet meer volhoudt.'},
        {t:'Een normale PaCO<sub>2</sub> en PaO<sub>2</sub>', w:'Met 92% bij kamerlucht en deze frequentie is dat onwaarschijnlijk.'},
        {t:'Een hoog bicarbonaat als compensatie', w:'Het bicarbonaat reageert pas na dagen.'}],
     uitleg:'Dode ruimte is in de eerste plaats een koolzuurgasprobleem, maar wie hard genoeg ademt blaast juist te veel CO<sub>2</sub> weg. Een lage waarde sluit een embolie dus niet uit.'},
    {abc:'C', doe:true, v:'Wat is bij hem de kern van de behandeling?', thema:'Handeling',
     hint:'Extra lucht of extra zuurstof bereikt dit bloed niet, want het komt er niet langs. Wat staat er in de weg?', hintplaat:'tabel',
     o:[{t:'Het stolsel aanpakken met antistolling', goed:true},
        {t:'De zuurstof zo hoog mogelijk zetten', w:'Zuurstof ondersteunt, maar opent geen afgesloten vat.'},
        {t:'PEEP geven om de blaasjes te openen', w:'Zijn blaasjes zijn juist open; het bloed ontbreekt.'},
        {t:'Vocht geven om de doorbloeding te verbeteren', w:'Vocht duwt het stolsel niet weg en belast de rechterkamer.'}],
     uitleg:'Bij dode ruimte zit het probleem in de doorbloeding. Diagnostiek en antistolling pakken de oorzaak aan; zuurstof is ondersteuning.'}
  ],
  slot:['Schone longen bij een benauwde patient na een operatie: denk aan een longembolie.',
        'Wel lucht, geen bloed: dat is dode ruimte, V/Q naar oneindig.',
        'Zolang hij snel ademt is de PaCO<sub>2</sub> laag; dat sluit een embolie niet uit.',
        'De behandeling zit in het vat, niet in de lucht: antistolling, met zuurstof als ondersteuning.']
};

CASUS.bakkeratel = {
  naam:'Mevrouw Bakker, 81 jaar',
  monnaam:'Bakker, G.',
  luister:[['stil:20', 'Mevrouw Bakker, onderin']],
  intro:'Ze ligt sinds haar buikoperatie plat in bed, ademt oppervlakkig van de pijn en durft niet te hoesten. De saturatie zakt naar 90%. Loop de ABCDE langs en bepaal wat er met haar onderste blaasjes is gebeurd.',
  monitor:{hr:92, spo2:90, rr:20, bp:'138/82', temp:'37,1', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in hele zinnen, geen stridor, durft niet te hoesten.', -1],
    ['B','Ademhaling','Ademfrequentie 20 en oppervlakkig, saturatie 90%. Onderin beide longen hoor je nauwelijks ademgeruis.', 1],
    ['C','Circulatie','Pols 92 per minuut, bloeddruk 138/82, huid warm en droog.', 2],
    ['D','Bewustzijn','Helder, geeft een pijnscore van 7 bij het doorademen.', 2],
    ['E','Omgeving','Temperatuur 37,1. Ligt sinds gisteren plat en is niet uit bed geweest.', 2]
  ],
  stappen:[
    {abc:'B', v:'Onderin beide longen hoor je nauwelijks ademgeruis. Wat is er met die blaasjes gebeurd?', thema:'Herkennen',
     hint:'Plat liggen en oppervlakkig ademen laten blaasjes leeglopen. Het bloed stroomt er nog gewoon langs.', hintplaat:'tabel',
     o:[{t:'Ze zijn dichtgevallen en krijgen geen lucht', goed:true},
        {t:'Ze zijn volgelopen met bloed en vocht', w:'Dan zou je crepitaties horen in plaats van stilte.'},
        {t:'Ze krijgen geen bloed meer langs de wand', w:'De doorbloeding gaat gewoon door; juist daarom daalt de saturatie.'},
        {t:'Ze zijn overrekt door te diepe ademteugen', w:'Ze ademt juist te oppervlakkig, niet te diep.'}],
     uitleg:'Atelectase is een shunt: bloed langs blaasjes zonder lucht. Daarom hoor je stilte en zakt de saturatie, terwijl ze verder rustig oogt.',
     audio:true},
    {abc:'B, D', doe:true, v:'Welke maatregel richt zich op de oorzaak en niet op het getal op de meter?', thema:'Handeling',
     hint:'Ze ademt oppervlakkig omdat het pijn doet. Pak dat aan en de blaasjes gaan vanzelf weer open.', hintplaat:'tabel',
     o:[{t:'Pijnstilling, rechtop zetten en laten doorademen', goed:true},
        {t:'De zuurstof ophogen tot de saturatie 97% is', w:'Daarmee maskeer je het probleem; de blaasjes blijven dicht.'},
        {t:'Haar laten uitrusten en zo min mogelijk belasten', w:'Plat liggen en stil liggen houden de atelectase juist in stand.'},
        {t:'Antistolling geven tegen een stolsel', w:'Daar is op dit moment geen aanwijzing voor.'}],
     uitleg:'Dichtgevallen blaasjes gaan pas weer open als iemand durft door te ademen. Pijnstilling is daarmee een longmaatregel.',
     monitor:{spo2:93, rr:18}},
    {abc:'B', situatie:'Na pijnstilling en rechtop zitten ademt ze dieper en staat de saturatie op 93%.',
     v:'Wat zegt die stijging over wat er onderin gebeurde?', thema:'Redeneren',
     hint:'De saturatie steeg zonder dat je zuurstof gaf. Wat is er dan veranderd aan de kant van de lucht?', hintplaat:'tabel',
     o:[{t:'Er komt weer lucht bij blaasjes die dicht lagen', goed:true},
        {t:'Er stroomt nu meer bloed langs de blaasjes', w:'De doorbloeding was niet het probleem en is niet veranderd.'},
        {t:'Het hemoglobine bindt de zuurstof nu beter', w:'Het hemoglobine werkte al; het kwam alleen geen lucht tegen.'},
        {t:'Haar ademspieren zijn sterker geworden', w:'In een half uur verandert er niets aan haar spierkracht.'}],
     uitleg:'Geen zuurstof erbij en toch een hogere saturatie: het enige dat veranderde is dat er weer lucht bij het bloed komt. Dat is precies de behandeling van een shunt.'}
  ],
  slot:['Plat liggen plus pijn geeft oppervlakkig ademen, en dan vallen de onderste blaasjes dicht.',
        'Stilte onderin bij een dalende saturatie: bloed zonder lucht, dus shunt.',
        'De saturatie stijgt zodra er weer lucht bij komt, zonder dat je zuurstof geeft.',
        'Pijnstilling, rechtop zitten en mobiliseren zijn hier longbehandelingen.']
};

CASUS.visser = {
  naam:'Meneer Visser, 69 jaar',
  monnaam:'Visser, H.',
  luister:[['fijn:32', 'Meneer Visser, beide longen']],
  intro:'Hij is bekend met hartfalen en wordt midden in de nacht benauwd wakker. Hij zit rechtop op de rand van het bed. Loop de ABCDE langs en bepaal wat er in zijn blaasjes gebeurt.',
  monitor:{hr:118, spo2:85, rr:32, bp:'168/96', temp:'36,8', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in losse woorden, geen stridor, wat schuimig sputum.', -1],
    ['B','Ademhaling','Ademfrequentie 32, saturatie 85% bij kamerlucht. Over beide longen fijne crepitaties tot halverwege.', 1],
    ['C','Circulatie','Pols 118 per minuut, bloeddruk 168/96, klamme koude handen, dikke enkels.', 2],
    ['D','Bewustzijn','Onrustig en angstig, wil beslist rechtop blijven zitten.', 2],
    ['E','Omgeving','Temperatuur 36,8. Is de laatste dagen drie kilo aangekomen.', 2]
  ],
  stappen:[
    {abc:'B', v:'Je hoort over beide longen fijne crepitaties tot halverwege. Wat gebeurt er in zijn blaasjes?', thema:'Herkennen',
     hint:'Fijne crepitaties horen bij vocht. Vraag je af wat er dan tussen de lucht en het bloed in staat.', hintplaat:'tabel',
     o:[{t:'Er is vocht de blaasjes in gelopen', goed:true},
        {t:'De haarvaten zijn afgesloten door stolsels', w:'Dan zou je juist niets horen en zou de long schoon klinken.'},
        {t:'Er komt geen bloed meer langs de blaasjes', w:'De doorbloeding is hier niet het probleem; de vulling is het.'},
        {t:'De luchtwegen zijn vernauwd door kramp', w:'Dan hoor je een piepende uitademing, geen fijn geknetter.'}],
     uitleg:'Bij hartfalen loopt de druk in de longvaten op en perst vocht uit de haarvaten de blaasjes in. Dat vocht staat tussen de lucht en het bloed in: longoedeem is een shunt.',
     audio:true},
    {abc:'B', v:'Wat verwacht je als je hem zuurstof geeft via een masker?', thema:'Redeneren',
     hint:'Zuurstof komt alleen in blaasjes waar nog lucht in kan. Kijk wat de tabel zegt over extra zuurstof bij een shunt.', hintplaat:'tabel',
     o:[{t:'De saturatie stijgt maar matig', goed:true},
        {t:'De saturatie schiet meteen naar 98%', w:'Bij een shunt bereikt de zuurstof het bloed juist niet.'},
        {t:'De saturatie verandert helemaal niet', w:'Een deel van de long doet nog mee; iets stijgt hij wel.'},
        {t:'De saturatie daalt door het hoge aanbod', w:'Extra zuurstof verlaagt de saturatie niet.'}],
     uitleg:'In de volgelopen gebieden komt geen lucht; daar helpt een hogere FiO<sub>2</sub> niet. Alleen de nog beluchte delen pikken zuurstof op, en die zitten al bijna vol.'},
    {abc:'B, C', doe:true, situatie:'De arts schrijft CPAP voor, plus een lisdiureticum.',
     monitor:{spo2:88, rr:30, o2:'CPAP'},
     v:'Waarom helpt CPAP vaak sneller dan de zuurstof verder opdraaien?', thema:'Redeneren',
     hint:'Zuurstof bereikt dat bloed niet, want het blaasje doet niet mee. Wat kan druk doen wat een hogere FiO<sub>2</sub> niet kan?', hintplaat:'tabel',
     o:[{t:'De druk duwt het vocht terug en opent blaasjes', goed:true},
        {t:'CPAP geeft een hogere zuurstofconcentratie', w:'Dat kan een masker ook; het verschil zit in de druk.'},
        {t:'CPAP verlaagt de ademfrequentie en het verbruik', w:'Dat is een gevolg, niet de reden dat de saturatie stijgt.'},
        {t:'CPAP voert het koolzuurgas sneller af', w:'Zijn koolzuurgas is niet het probleem; de zuurstof is dat.'}],
     uitleg:'Druk houdt de blaasjes open en duwt het vocht terug de haarvaten in. Zo komt er weer lucht bij het bloed, en pas dan heeft zuurstof zin.'}
  ],
  slot:['Vocht tussen de lucht en het bloed: longoedeem is een shunt, V/Q naar 0.',
        'Daarom helpt extra zuurstof maar matig; de blaasjes doen niet mee.',
        'CPAP duwt het vocht terug en opent blaasjes, zodat er weer lucht bij het bloed komt.',
        'De oorzaak zit in het hart: vocht onttrekken is hier een longmaatregel.']
};

CASUS.dewit = {
  naam:'Meneer De Wit, 72 jaar',
  monnaam:'De Wit, P.',
  luister:[['piep:24', 'Meneer De Wit, beide longen']],
  intro:'Hij is bekend met COPD en komt binnen met een saturatie van 87%. Loop de ABCDE langs en bepaal hoe erg de mismatch in zijn longen is.',
  monitor:{hr:96, spo2:87, rr:24, bp:'142/84', temp:'37,2', o2:'kamerlucht'},
  abcde:[
    ['A','Luchtweg','Praat in korte zinnen, hoest taai slijm op.', -1],
    ['B','Ademhaling','Ademfrequentie 24, saturatie 87% bij kamerlucht. Verlengde, piepende uitademing over beide longen.', 1],
    ['C','Circulatie','Pols 96 per minuut, bloeddruk 142/84, warme handen.', 2],
    ['D','Bewustzijn','Helder en goed aanspreekbaar.', 2],
    ['E','Omgeving','Temperatuur 37,2. Rookte tot vorig jaar, gebruikt thuis geen zuurstof.', 2]
  ],
  stappen:[
    {abc:'B', doe:true, situatie:'Je sluit 1 liter zuurstof aan via een neusbril. Binnen een paar minuten staat hij op 92%.',
     monitor:{spo2:92, o2:'1 liter'},
     v:'Wat zegt die reactie over zijn longen?', thema:'Redeneren',
     hint:'Van 87 naar 92 op een liter is een vlotte stijging. Volgens de tabel helpt zuurstof bij een echte shunt nauwelijks.', hintplaat:'tabel',
     o:[{t:'Er komt nog lucht bij het bloed: lage V/Q', goed:true},
        {t:'Hij heeft een grote shunt in beide longen', w:'Bij een echte shunt was hij nauwelijks gestegen.'},
        {t:'Hij heeft vooral veel dode ruimte', w:'Dan zou de saturatie niet het eerste probleem zijn.'},
        {t:'Zijn longen doen het verder normaal', w:'Met 87% bij kamerlucht en piepen is er wel degelijk iets.'}],
     uitleg:'Bij lage V/Q is er te weinig lucht voor het bloed dat langsstroomt, maar nog wel lucht. Daarom tilt een beetje zuurstof de saturatie al flink op.'},
    {abc:'B', v:'Je hebt twee patienten met een saturatie van 88%. Bij de een stijgt die na wat zuurstof naar 96%, bij de ander blijft hij op 89%. Wat concludeer je?', thema:'Redeneren',
     hint:'Vergelijk beide reacties met wat de tabel zegt over extra zuurstof per kolom.', hintplaat:'tabel',
     o:[{t:'De eerste heeft lage V/Q, de tweede een shunt', goed:true},
        {t:'De eerste heeft een shunt, de tweede lage V/Q', w:'Net andersom: bij een shunt helpt zuurstof juist niet.'},
        {t:'Allebei een groot gebied dode ruimte', w:'Bij dode ruimte is de saturatie niet het eerste probleem.'},
        {t:'Bij de tweede werkt de saturatiemeter niet', w:'Een blijvend lage waarde is hier een bevinding, geen meetfout.'}],
     uitleg:'Dit is de vuistregel aan het bed: stijgt de saturatie vlot op zuurstof, dan komt er nog lucht bij het bloed. Blijft hij laag, dan stroomt er bloed langs blaasjes waar niets in komt.'},
    {abc:'B, E', doe:true, v:'Waarom draai je bij hem de zuurstof niet verder op naar 99%?', thema:'Handeling',
     hint:'Hij haalt met weinig zuurstof al 92%. Bij COPD zit het gevaar aan de andere kant van het bloedgas.', hintplaat:'tabel',
     o:[{t:'Te veel zuurstof laat zijn koolzuurgas oplopen', goed:true},
        {t:'Zuurstof beschadigt bij COPD de blaasjes', w:'Op deze termijn is schade door zuurstof niet het punt.'},
        {t:'Een hogere saturatie is bij hem niet te halen', w:'Haalbaar is het wel; wenselijk niet.'},
        {t:'Hij heeft de zuurstof thuis ook niet nodig', w:'Wat hij thuis gebruikt bepaalt niet wat hij nu nodig heeft.'}],
     uitleg:'Bij een deel van de COPD-patienten verdwijnt de ademprikkel en gaan slecht beluchte vaten juist weer open, waardoor het koolzuurgas oploopt. Daarom houd je hem rond de 88 tot 92 procent.',
     monitor:{spo2:91}},
    {abc:'B, D', v:'Welke patient loopt het eerst gevaar op een stijgende PaCO<sub>2</sub>?', thema:'Bloedgas',
     hint:'Zolang iemand het snelle ademen volhoudt blijft de PaCO<sub>2</sub> op peil. Welke patient houdt dat het kortst vol?', hintplaat:'tabel',
     o:[{t:'De uitgeputte patient met veel dode ruimte', goed:true},
        {t:'De patient met een shunt door een pneumonie', w:'Die heeft vooral een zuurstofprobleem, zolang hij kan doorademen.'},
        {t:'De patient met longoedeem die CPAP krijgt', w:'Die wordt juist ondersteund in zijn ademarbeid.'},
        {t:'De patient met lage V/Q die goed reageert', w:'Die haalt met weinig zuurstof al een goede saturatie.'}],
     uitleg:'Zolang iemand kan compenseren door harder te ademen blijft de PaCO<sub>2</sub> normaal of laag. Raakt de ademspierkracht op, dan stijgt hij: dat is het kantelpunt van type 1 naar type 2.'}
  ],
  slot:['Een vlotte stijging op weinig zuurstof betekent lage V/Q, geen complete shunt.',
        'De reactie op zuurstof is je onderscheid aan het bed: vlot omhoog is lucht erbij, blijven hangen is shunt.',
        'Bij COPD houd je de saturatie bewust rond de 88 tot 92 procent, anders loopt het koolzuurgas op.',
        'Het koolzuurgas stijgt pas als iemand het snelle ademen niet meer volhoudt.']
};

CASUS.icards = {
  naam:'Meneer Hofman, 61 jaar, IC',
  monnaam:'Hofman, T.',
  luister:[['beademd:26', 'Meneer Hofman, beide longen']],
  intro:'Hij ligt beademd op de IC met een ernstige longontsteking in beide longen. Ondanks 80% zuurstof blijft de saturatie 88%. Loop de waarden langs en bepaal waarom meer zuurstof hier niet werkt.',
  monitor:{hr:108, spo2:88, rr:26, bp:'104/62', temp:'38,4', o2:'80 procent'},
  abcde:[
    ['A','Luchtweg','Beademingsbuis in situ, vrij, weinig sputum.', 0],
    ['B','Ademhaling','Beademd met 26 per minuut en 80% zuurstof; saturatie blijft 88%. Over beide longen grof geknetter.', 0],
    ['C','Circulatie','Pols 108, bloeddruk 104/62, op een lage dosis noradrenaline.', 1],
    ['D','Bewustzijn','Gesedeerd, reageert op aanspreken.', 1],
    ['E','Omgeving','Temperatuur 38,4. Ligt sinds opname plat op de rug.', 1]
  ],
  stappen:[
    {abc:'B', v:'Wat betekent het dat hij bij 80% zuurstof toch op 88% blijft?', thema:'Redeneren',
     hint:'Zuurstof komt alleen bij blaasjes waar nog lucht in kan. Kijk wat de tabel zegt over extra zuurstof per kolom.', hintplaat:'tabel',
     o:[{t:'Een groot deel van het bloed ziet geen lucht', goed:true},
        {t:'Het hemoglobine kan de zuurstof niet binden', w:'Het hemoglobine werkt; het komt alleen geen zuurstof tegen.'},
        {t:'Er stroomt te weinig bloed langs de longen', w:'Dan zou het koolzuurgas het eerste probleem zijn.'},
        {t:'De beademingsmachine staat te laag ingesteld', w:'Het percentage zuurstof is al hoog; de instelling is niet het punt.'}],
     uitleg:'Bij een grote shunt mengt bloed dat nergens lucht tegenkwam onveranderd bij het rest. Hoe hoog je het zuurstofpercentage ook zet, dat deel blijft zuurstofarm.'},
    {abc:'B', doe:true, situatie:'De arts laat hem op de buik draaien en zet de PEEP hoger.',
     monitor:{spo2:94, o2:'60 procent'},
     v:'Waarom werkt dat?', thema:'Handeling',
     hint:'Bij 80 procent zuurstof en toch 88 procent komt de zuurstof het bloed niet aan. Wat moet er dan eerst met die dichtgevallen blaasjes gebeuren?', hintplaat:'tabel',
     o:[{t:'Beide openen dichtgevallen blaasjes weer', goed:true},
        {t:'Ze verlagen het verbruik van de patient', w:'Dat scheelt iets, maar verklaart de sprong niet.'},
        {t:'Ze verbeteren de doorbloeding van de longen', w:'De doorbloeding was niet het probleem.'},
        {t:'Ze voeren meer koolzuurgas af uit het bloed', w:'Zijn koolzuurgas is niet waar het hier om draait.'}],
     uitleg:'Buikligging en PEEP zijn shuntbehandelingen: ze halen blaasjes terug in de gaswisseling. Zonder lucht bij het bloed blijft ook 100% zuurstof zonder effect.'},
    {abc:'B, C', v:'De saturatie staat nu op 94% bij 60% zuurstof. Wat is de volgende stap?', thema:'Bewaken',
     hint:'Je wint pas echt als je het zuurstofpercentage omlaag kunt brengen zonder dat de saturatie inzakt.', hintplaat:'tabel',
     o:[{t:'De zuurstof voorzichtig verder afbouwen', goed:true},
        {t:'De PEEP meteen weer terugzetten', w:'Dan vallen dezelfde blaasjes opnieuw dicht.'},
        {t:'Hem meteen weer op de rug draaien', w:'De verbetering komt juist door de buikligging.'},
        {t:'Het zuurstofpercentage naar 100 zetten', w:'Hij heeft nu juist minder nodig, niet meer.'}],
     uitleg:'De winst zit in de blaasjes die weer meedoen. Houd de PEEP, bouw de zuurstof voorzichtig af en kijk of de saturatie meekomt.'}
  ],
  slot:['Een grote shunt laat zich niet wegzuurstoffen: dat bloed ziet nergens lucht.',
        'Buikligging en PEEP openen blaasjes en zijn daarmee de echte shuntbehandeling.',
        'Zakt het zuurstofpercentage terwijl de saturatie goed blijft, dan doen er weer blaasjes mee.']
};

CASUS.dekker = {
  naam:'Meneer Dekker, 46 jaar',
  monnaam:'Dekker, M.',
  luister:[],
  intro:'Hij is uit een brandende woonkamer gehaald en was daar ongeveer tien minuten binnen. Roetsporen rond mond en neus, en hij is verward. Loop de ABCDE langs en bepaal waarom hij ondanks al die zuurstof toch tekortkomt.',
  monitor:{hr:124, spo2:100, rr:32, bp:'94/56', temp:'36,4', o2:'15 liter'},
  abcde:[
    ['A','Luchtweg','Roetsporen rond mond en neus, hese stem, geen stridor.', -1],
    ['B','Ademhaling','Ademfrequentie 32 en diep, saturatie 100% met 15 liter. Over beide longen normaal ademgeruis.', 0],
    ['C','Circulatie','Pols 124 per minuut, bloeddruk 94/56, huid roze en warm.', 1],
    ['D','Bewustzijn','Verward, weet niet waar hij is, bij vlagen suf.', 1],
    ['E','Omgeving','Temperatuur 36,4. Geen brandwonden, de kleding ruikt sterk naar rook.', 1]
  ],
  stappen:[
    {abc:'A', doe:true, v:'Je komt bij meneer Dekker. Roetsporen rond mond en neus, en zijn stem is hees. Wat betekent dat voor A?',
     thema:'Handeling',
     o:[{t:'De luchtweg is vrij, dus A is afgerond', w:'Hij praat nu nog, maar roet en een hese stem zijn een waarschuwing dat er zwelling aankomt.'},
        {t:'Zijn luchtweg kan gaan zwellen: blijf erbij en meld het meteen', goed:true},
        {t:'Hij heeft vooral slijm, dus eerst uitzuigen', w:'Daar wijst niets op, en uitzuigen lost een zwelling niet op.'},
        {t:'Dit hoort bij de schrik en zegt niets over de luchtweg', w:'Een hese stem na rookinhalatie wijst op beschadiging, niet op schrik.'}],
     uitleg:'Roet rond mond en neus en een hese stem na rookinhalatie wijzen op beschadiging van de luchtweg. Hij praat nog in zinnen, dus A is op dit moment vrij, maar zwelling kan binnen een half uur opkomen. Je blijft bij hem en meldt het direct.'},
    {abc:'B', v:'De meter geeft 100% met 15 liter zuurstof. Hoe betrouwbaar is dat getal na een brand?',
     thema:'Bewaken',
     o:[{t:'Betrouwbaar, honderd procent is honderd procent', w:'De meter ziet geen verschil tussen hemoglobine met zuurstof en hemoglobine met koolmonoxide, en leest daardoor te hoog.'},
        {t:'Niet betrouwbaar, want zijn vingers zijn te koud', w:'Zijn huid is juist warm en roze; de doorbloeding van de vinger is hier het probleem niet.'},
        {t:'Niet betrouwbaar: de meter ziet koolmonoxide als zuurstof', goed:true},
        {t:'Betrouwbaar, maar alleen zolang hij 15 liter krijgt', w:'De hoeveelheid zuurstof verandert niets aan wat de meter wel en niet kan zien.'}],
     uitleg:'Een saturatiemeter schijnt licht door de vinger en kan hemoglobine met zuurstof niet onderscheiden van hemoglobine met koolmonoxide. Na een brand kan de meter dus 100% aangeven terwijl een deel van het hemoglobine bezet is. Je hebt een bloedgas met HbCO nodig.'},
    {abc:'B, D', situatie:'De arts prikt een bloedgas: zuurstof 42 kPa, pH 7,18, lactaat 11, HbCO 14 procent.',
     v:'Zijn bloed zit vol zuurstof en toch is zijn lactaat 11. Wat zegt die combinatie?',
     thema:'Redeneren',
     o:[{t:'Zijn spieren hebben hard gewerkt tijdens de ontsnapping', w:'Inspanning geeft een korte stijging, geen lactaat van 11 met een pH van 7,18.'},
        {t:'Er stroomt te weinig bloed naar de weefsels', w:'Zijn huid is warm en roze; de aanvoer hapert hier niet.'},
        {t:'De cellen maken geen energie meer met zuurstof', goed:true},
        {t:'Hij houdt te veel koolzuurgas vast', w:'Hij ademt 32 keer per minuut; het koolzuurgas is juist laag.'}],
     uitleg:'Een hoog lactaat met een lage pH betekent dat de cellen zijn overgeschakeld op verbranden zonder zuurstof. Met een zuurstofspanning van 42 kPa is er geen gebrek aan aanvoer: het gebruik in de cel ligt stil.'},
    {abc:'C', situatie:'Er wordt ook veneus bloed afgenomen. De veneuze saturatie is 88 procent.',
     v:'Normaal komt veneus bloed op ongeveer 70 procent terug. Wat betekent 88 procent hier?',
     thema:'Redeneren',
     o:[{t:'Hij heeft simpelweg te veel zuurstof gekregen', w:'Extra zuurstof vult het bloed, maar de weefsels halen er normaal nog steeds hun deel uit.'},
        {t:'De weefsels hebben er nauwelijks zuurstof uit gehaald', goed:true},
        {t:'Zijn hart pompt te langzaam rond', w:'Dan zou het veneuze bloed juist leger terugkomen, niet voller.'},
        {t:'De rode bloedcellen zijn beschadigd door de hitte', w:'Daar is geen aanwijzing voor, en dat zou de veneuze saturatie niet verhogen.'}],
     uitleg:'Het bloed komt bijna net zo zuurstofrijk terug als het wegging. De zuurstof is dus wel bij de cel aangekomen en daar blijven liggen. Dat is het kenmerk van een probleem in het gebruik.'},
    {abc:'B, C, D', v:'De aanvoer klopt, het transport klopt grotendeels en het lactaat loopt op. Welke vorm van hypoxie staat hier op de voorgrond?',
     thema:'Herkennen',
     o:[{t:'Hypoxemische hypoxie', w:'Zijn zuurstofspanning is 42 kPa; er komt meer dan genoeg zuurstof in het bloed.'},
        {t:'Ischemische hypoxie', w:'Dan zou de huid koud en bleek zijn en zou het veneuze bloed leeg terugkomen.'},
        {t:'Histotoxische hypoxie', goed:true},
        {t:'Anemische hypoxie', w:'Die speelt mee door het koolmonoxide, maar 14 procent HbCO verklaart dit beeld niet alleen.'}],
     uitleg:'Bij een brand komt cyanide vrij uit brandend kunststof. Cyanide blokkeert de laatste stap van de ademhalingsketen in het mitochondrion: de zuurstof ligt klaar en de cel kan er niets mee. Er zit bijna altijd koolmonoxide bij, dus een gebruiksprobleem en een transportprobleem lopen hier door elkaar.'},
    {abc:'B, C', doe:true, v:'De arts verdenkt een cyanidevergiftiging. Wat gebeurt er nu?',
     thema:'Handeling',
     o:[{t:'De zuurstof afbouwen, die wordt toch niet gebruikt', w:'Je blijft juist maximaal zuurstof geven: dat verdrijft het koolmonoxide en houdt de voorraad in het bloed op peil.'},
        {t:'Alleen ruim vocht geven en verder afwachten', w:'Vocht helpt bij de bloeddruk, maar haalt de blokkade in de cel niet weg.'},
        {t:'100 procent zuurstof en het antidotum hydroxocobalamine', goed:true},
        {t:'Een slaapmiddel tegen de onrust', w:'Dat dempt zijn ademhaling en maakt het beeld alleen onduidelijker.'}],
     uitleg:'Hydroxocobalamine bindt het cyanide, zodat de ademhalingsketen weer op gang kan komen. Daarnaast blijft 100 procent zuurstof lopen: dat verdrijft het koolmonoxide van het hemoglobine en vult de voorraad in het bloed.',
     situatie:'Hij krijgt het antidotum en blijft op 100 procent zuurstof.',
     monitor:{hr:112, spo2:100, rr:26, bp:'106/64'}},
    {abc:'B, D', v:'Wat bewaak jij het komende uur, en waaraan zie je of het werkt?',
     thema:'Bewaken',
     o:[{t:'De saturatie, die moet nu gaan stijgen', w:'Die stond al op 100 procent en kan dus niet stijgen; juist hier zegt de saturatie het minst.'},
        {t:'Alleen de bloeddruk, de rest volgt daaruit', w:'De bloeddruk hoort erbij, maar zegt niets over wat de cel met de zuurstof doet.'},
        {t:'De temperatuur, want een brand geeft koorts', w:'Zijn temperatuur is normaal en hoort hier niet bij de eerste bewaking.'},
        {t:'Bewustzijn, ademfrequentie en het lactaat', goed:true}],
     uitleg:'De saturatie staat al op 100 procent en kan niet verder omhoog: hij is hier geen maat voor verbetering. Of de cel weer energie maakt, lees je af aan een lactaat dat daalt, een ademhaling die rustiger wordt en een bewustzijn dat opheldert.'}
  ],
  slot:['Een saturatie van 100 procent sluit een zuurstoftekort niet uit: bij histotoxische hypoxie is de aanvoer juist in orde.',
        'Een stijgend lactaat met een lage pH is het bewijs dat cellen zonder zuurstof verbranden.',
        'Veneus bloed dat bijna vol terugkomt betekent dat het weefsel de zuurstof niet heeft opgenomen.',
        'Een saturatiemeter ziet koolmonoxide als zuurstof en leest na een brand daarom te hoog.',
        'Na een brand lopen koolmonoxide en cyanide vaak samen: een transportprobleem naast een gebruiksprobleem.']
};

/* De uitslag van een afgeronde casus, als venster over de pagina heen. */
function stapRaak(c, i){
  var st = c.stappen[i], ge = CA.gek[i] || [];
  for(var j=0;j<ge.length;j++) if(st.o[ge[j]] && st.o[ge[j]].goed) return true;
  return false;
}
function casusKlaar(k){
  var c = CASUS[k];
  if(!c || !c.stappen) return false;
  if(CA.pos >= c.stappen.length) return true;
  /* Ook af als elke stap zijn goede antwoord heeft gehad, in welke volgorde je
     ze ook hebt gemaakt. Anders bleef de uitslag weg terwijl alles af was. */
  for(var i=0;i<c.stappen.length;i++) if(!stapRaak(c, i)) return false;
  return true;
}
function casusSlotAan(){
  if(S.reeksKlaar && S.scherm === 'casus' && !CA.slotDicht) return true;
  if(CA.oud && !CA.slotDicht && S.scherm === 'casus') return true;
  return casusKlaar(S.ziekte) && !CA.slotDicht
      && ((S.scherm === 'onderdeel' && S.fase === 'vragen') || S.scherm === 'ziekte' || S.scherm === 'casus');
}
function casusUitslagHTML(k){
  var c = CASUS[k]; if(!c) return '';
  var eerste = 0, mis = [], keuzes = 0;
  var pct = 0, oud = (S.casusPct || {})[k];
  /* Zijn je antwoorden er niet meer, dan rekenen we niets opnieuw maar laten we
     zien wat er van die ronde bewaard is. */
  if(CA.oud){
    var tl = (S.casusTel || {})[k] || {};
    keuzes = (typeof tl.kz === 'number') ? tl.kz : c.stappen.length;
    mis = tl.mis || [];
    eerste = (typeof tl.r === 'number') ? tl.r : c.stappen.length;
    pct = (typeof oud === 'number') ? oud : 0;
  } else {
  for(var e=0;e<c.stappen.length;e++){
    var ge = CA.gek[e] || [];
    keuzes += Math.max(1, ge.length);
    if(ge.length === 1) eerste++;
    else if(ge.length > 1) mis.push(c.stappen[e].thema || 'Overig');
  }
  /* De score is hoeveel van je antwoorden goed waren: elke stap heeft er een
     goed, de rest van je klikken waren missers. */
  pct = keuzes ? Math.round(c.stappen.length / keuzes * 100) : 0;
  /* De uitslag blijft staan in het opdrachtenoverzicht. */
  if(!S.casusPct) S.casusPct = {};
  if(!S.casusTel) S.casusTel = {};
  if(!S.casKlaar) S.casKlaar = {};
  if(!S.casKlaar[k]){ S.casKlaar[k] = true; bewaar(); }
  if(typeof oud !== 'number' || pct > oud){
    S.casusPct[k] = pct;
    S.casusTel[k] = {r:eerste, n:c.stappen.length, g:c.stappen.length, kz:keuzes, mis:mis};
    /* Ook de antwoorden zelf blijven staan, zodat je bij het terugkomen je
       eigen uitslag ziet in plaats van een lege casus. */
    if(!S.casusStand) S.casusStand = {};
    S.casusStand[k] = {gek:CA.gek, pos:CA.pos};
    bewaar();
  }
  }
  var beterDanC = (!CA.oud && typeof oud === 'number' && oud > pct) ? oud : 0;
  var kopt = (pct === 100) ? 'Helemaal foutloos!'
    : (pct >= 80) ? 'Goed gedaan!'
    : (pct >= 50) ? 'Netjes afgerond'
    : 'Afgerond';
  var lof = ((CASUS_REEKS[S.casusOnd || 'vq'] || {}).lof)
        || 'Geen enkele misser. Je liep de hele casus in &eacute;&eacute;n keer goed door.';
  var bij = (pct === 100) ? lof
    : (pct >= 80) ? 'Bijna alles meteen raak.'
    : (pct >= 50) ? 'Je hebt de hele casus doorlopen, met hier en daar een omweg.'
    : 'Loop de casus nog een keer door; de tweede keer gaat het een stuk vlotter.';
  var fout = keuzes - c.stappen.length;
  var tel1 = (fout <= 0)
    ? 'Alle ' + c.stappen.length + ' stappen in &eacute;&eacute;n keer goed.'
    : c.stappen.length + ' stappen. Je klikte ' + fout + ' keer een verkeerd antwoord aan voordat alles goed stond.';
  var h = '<p class="kruimel" id="casuitslagkop">' + kop('Casus afgerond', c.naam) + '</p>'
    + '<div class="cu-kop"><div class="ck-ring groot" style="--ck:' + pct + '"><span>' + pct + '<small>%</small></span></div>'
    + '<div class="cu-tekst"><b>' + kopt + '</b><p>' + tel1 + ' ' + bij
    + (beterDanC ? ' Je beste score blijft ' + beterDanC + '%.' : '') + '</p></div></div>'
    + casusFocusHTML(mis);
  /* In een reeks loop je door naar de volgende patient; na de laatste komt de
     uitslag over alle patienten samen. */
  var rij = casusReeksNu(), plek = casusPlek(), laatste = (plek >= rij.length - 1);
  h += '<div class="btnrow"><button class="btn sec" data-casreset="1">Deze casus opnieuw</button>'
    + (laatste ? '' : '<button class="btn sec" data-casdicht="naar">Later verder</button>')
    + (laatste
        ? '<button class="btn" data-casklaar="1">Bekijk je uitslag' + svgIcoon('pijl', 15) + '</button>'
        : '<button class="btn" data-casvolgend="1">Volgende pati&euml;nt' + svgIcoon('pijl', 15) + '</button>')
    + '</div>';
  return h;
}
/* Waar je nog moeite mee hebt bij deze ene casus: de thema's die meer dan een
   poging kostten. */
function casusFocusHTML(mis){
  var tel = {}, namen = [];
  for(var i=0;i<mis.length;i++){
    var nm = mis[i];
    if(!tel[nm]){ tel[nm] = 0; namen.push(nm); }
    tel[nm]++;
  }
  if(!namen.length){
    return '<div class="focusblok"><span class="caps">Waar je nog moeite mee hebt</span>'
      + '<p class="focus-klaar">' + svgIcoon('vink', 16) + ' Niets. Elke stap ging in &eacute;&eacute;n keer goed.</p></div>';
  }
  namen.sort(function(a2, b2){ return tel[b2] - tel[a2]; });
  var h = '<div class="focusblok"><span class="caps">Waar je nog moeite mee hebt</span><div class="focus-lijst">';
  for(var n=0;n<Math.min(namen.length, 3);n++){
    var nm2 = namen[n];
    h += '<div class="focus-rij"><span class="fr-nr">' + tel[nm2] + '</span>'
      + '<div><b>' + nm2 + '</b><p>' + (FOCUS_TIP[nm2] || FOCUS_TIP['Overig']) + '</p></div></div>';
  }
  return h + '</div></div>';
}
/* De uitslag over de hele reeks patienten. */
function reeksUitslagHTML(){
  var rij = casusReeksNu(), sc = casusReeksScore();
  var kopt = (sc.pct === 100) ? 'Helemaal foutloos!'
    : (sc.pct >= 80) ? 'Goed gedaan!'
    : (sc.pct >= 50) ? 'Netjes afgerond'
    : 'Afgerond';
  var h = '<p class="kruimel" id="casuitslagkop">' + kop(sc.totaal === 1 ? 'Casus gedaan' : 'Alle pati&euml;nten gedaan', sc.totaal + (sc.totaal === 1 ? ' casus' : ' casussen')) + '</p>'
    + '<div class="cu-kop"><div class="ck-ring groot" style="--ck:' + sc.pct + '"><span>' + sc.pct + '<small>%</small></span></div>'
    + '<div class="cu-tekst"><b>' + kopt + '</b><p>' + (sc.keuzes - sc.goed <= 0
        ? 'Alle ' + sc.n + ' stappen bij ' + sc.totaal + (sc.totaal === 1 ? ' pati&euml;nt' : ' pati&euml;nten') + ' in &eacute;&eacute;n keer goed.'
        : sc.n + ' stappen bij ' + sc.totaal + (sc.totaal === 1 ? ' pati&euml;nt, ' : ' pati&euml;nten, ') + sc.keuzes + ' antwoorden: '
          + (sc.keuzes - sc.goed) + ' keer zat je ernaast.') + '</p></div></div>'
    + '<div class="reeks-lijst">';
  for(var i=0;i<rij.length;i++){
    var pk = (S.casusPct || {})[rij[i].k];
    h += '<button class="reeks-rij" data-casherkans="' + rij[i].k + '"><span class="rr-naam">' + rij[i].naam + '</span>'
      + '<span class="rr-pct">' + (typeof pk === 'number' ? pk + '%' : '&ndash;') + '</span>'
      + '<span class="rr-ga">opnieuw' + svgIcoon('pijl', 13) + '</span></button>';
  }
  h += '</div>' + reeksFocusHTML();
  h += '<div class="btnrow"><button class="btn sec" data-casreeksopnieuw="1">Alle pati&euml;nten opnieuw</button>'
    + '<button class="btn" data-casdicht="naar">Terug naar oefenen</button></div>';
  return h;
}
/* Waar je op moet letten: de onderwerpen die meer dan een poging kostten. */
var FOCUS_TIP = {
  'Handeling':'Loop de ABCDE strikt op volgorde: eerst beoordelen, dan pas ingrijpen.',
  'Herkennen':'Koppel wat je hoort en ziet aan wat er in het blaasje gebeurt: stilte, geknetter of piepen.',
  'V/Q':'Zet ventilatie en perfusie als breuk naast elkaar en vraag je af welke van de twee wegvalt.',
  'Redeneren':'Gebruik de reactie op zuurstof als onderscheid: vlot omhoog is lage V/Q, blijven hangen is shunt.',
  'Bloedgas':'Denk aan compensatie: snel ademen blaast juist CO<sub>2</sub> weg, tot de ademspieren op raken.',
  'Bewaken':'Kies je bewaking bij het gevaar van die pati&euml;nt, niet bij het getal dat je toevallig hebt.',
  'Behandelen':'Bij shunt open je blaasjes, bij dode ruimte herstel je de doorbloeding.',
  'Verpleegkundig':'Pak de oorzaak aan: houding, pijnstilling en doorademen zijn longmaatregelen.',
  'Auscultatie':'Luister gericht: stilte onderin, geknetter en piepen wijzen elk een andere kant op.',
  'Gaswisseling':'Vraag je af wat er tussen de lucht en het bloed in staat.',
  'Type':'Type 1 is een zuurstofprobleem, type 2 een ventilatieprobleem.',
  'Overig':'Lees de leesstof van dit onderdeel nog een keer door.'
};
function reeksFocusHTML(){
  var rij = casusReeksNu(), tel = {}, namen = [];
  for(var i=0;i<rij.length;i++){
    var t = (S.casusTel || {})[rij[i].k];
    if(!t || !t.mis) continue;
    for(var m=0;m<t.mis.length;m++){
      var nm = t.mis[m];
      if(!tel[nm]){ tel[nm] = 0; namen.push(nm); }
      tel[nm]++;
    }
  }
  if(!namen.length){
    return '<div class="focusblok"><span class="caps">Waar je op moet letten</span>'
      + '<p class="focus-klaar">' + svgIcoon('vink', 16) + ' Elke stap in &eacute;&eacute;n keer goed. Er is niets dat om een herhaling vraagt.</p></div>';
  }
  namen.sort(function(a2, b2){ return tel[b2] - tel[a2]; });
  var h = '<div class="focusblok"><span class="caps">Waar je op moet letten</span><div class="focus-lijst">';
  for(var n=0;n<Math.min(namen.length, 3);n++){
    var nm2 = namen[n];
    h += '<div class="focus-rij"><span class="fr-nr">' + tel[nm2] + '</span>'
      + '<div><b>' + nm2 + '</b><p>' + (FOCUS_TIP[nm2] || FOCUS_TIP['Overig']) + '</p></div></div>';
  }
  return h + '</div></div>';
}
/* Alleen vervangen wat echt verandert. Gooide je het hele casusblok weg, dan
   begonnen de monitorlijnen opnieuw en knipperde de halve pagina. */
function casusVerversen(){
  var oud = document.querySelector('.casus');
  if(!oud){ render(); return; }
  var nieuw = document.createElement('div');
  nieuw.innerHTML = casusHTML(S.ziekte, CA_EXTRA);
  var bron = nieuw.firstElementChild;
  if(!bron){ oud.outerHTML = casusHTML(S.ziekte); return; }
  /* De blokken die er allebei zijn: alleen verversen als ze verschillen. */
  var delen = ['.casus-kop', '.monitor', '.casus-abcde', '.casus-balk', '.casus-stap',
               '.casus-slot', '.casus-klaar', '.casus-verder'];
  var zelfdeOpbouw = true;
  for(var i=0;i<delen.length;i++){
    var a1 = oud.querySelector(delen[i]), b1 = bron.querySelector(delen[i]);
    if(!!a1 !== !!b1){ zelfdeOpbouw = false; break; }
  }
  if(!zelfdeOpbouw){ oud.outerHTML = casusHTML(S.ziekte, CA_EXTRA); return; }
  for(var j=0;j<delen.length;j++){
    var av = oud.querySelector(delen[j]), bv = bron.querySelector(delen[j]);
    if(av && bv && av.outerHTML !== bv.outerHTML) av.outerHTML = bv.outerHTML;
  }
}
/* Het venster verschijnt ook als alleen het casusblok opnieuw getekend wordt. */
function casusSlotBij(){
  var v = document.getElementById('casuitslag'); if(!v) return;
  var aan = casusSlotAan();
  if(aan) document.getElementById('casuitslagin').innerHTML = S.reeksKlaar ? reeksUitslagHTML() : casusUitslagHTML(S.ziekte);
  v.hidden = !aan;
  document.body.classList.toggle('vast', aan);
}
/* De patientmonitor bij een casus: de waarden zoals ze nu zijn, met de
   veranderingen van de stappen tot nu toe. */
function monitorHTML(c){
  if(!c.monitor) return '';
  var m = {hr:'--', spo2:'--', rr:'--', bp:'--', temp:'--', o2:c.monitor.o2, naam:c.monnaam || 'Bakker, M.'}, k;
  /* Wat de intro al noemt, staat vanaf het begin op de monitor. */
  if(c.monitorStart) for(k in c.monitorStart) m[k] = c.monitorStart[k];
  /* De monitor loopt gelijk met de ABCDE: een waarde verschijnt pas zodra je
     de letter hebt beoordeeld waar hij bij hoort. Beoordeel je B, dan komen de
     saturatie en de ademfrequentie erbij; bij C de pols en de bloeddruk; bij E
     de temperatuur. */
  var MON_BIJ = {spo2:'B', rr:'B', hr:'C', bp:'C', temp:'E'};
  for(k in MON_BIJ){
    if(c.monitor[k] === undefined) continue;
    var pr = null;
    for(var a=0;a<(c.abcde || []).length;a++) if(c.abcde[a][0] === MON_BIJ[k]) pr = c.abcde[a][3];
    if(pr !== null && CA.pos > pr) m[k] = c.monitor[k];
  }
  for(var i=0;i<Math.min(CA.pos, c.stappen.length);i++){
    if(c.stappen[i].monitor) for(k in c.stappen[i].monitor) m[k] = c.stappen[i].monitor[k];
  }
  var nu = c.stappen[Math.min(CA.pos, c.stappen.length - 1)];
  if(nu && nu.situatie && nu.monitor && CA.pos < c.stappen.length) for(k in nu.monitor) m[k] = nu.monitor[k];
  return monitorVan(m);
}
var CA_EXTRA = '';
function casusHTML(k, extra){
  var c = CASUS[k]; if(!c) return '';
  /* Zonder opgave hergebruiken we wat er bij deze casus hoort: zo blijft de
     knop onder de vragen staan als alleen het casusblok opnieuw getekend wordt. */
  if(extra === undefined) extra = CA_EXTRA; else CA_EXTRA = extra;
  var h = '<div class="casus"><div class="casus-kop"><span class="caps">Casus</span><button class="doelwijzig" data-casreset="1">Opnieuw</button></div>'
    + '<div class="casus-kaart"><b>' + c.naam + '</b><p>' + c.intro + '</p>' + monitorHTML(c) + '<div class="casus-abcde">';
  /* De stethoscoopknoppen staan overal uit: bij een casus hoor je geen
     longgeluiden meer. Zet LUISTER_AAN op true en ze zijn er weer. */
  var lz = c.luister || [['pneumonie', 'Meneer Bakker, rechtsonder']];
  var luister = '';
  if(LUISTER_AAN && lz.length){
    luister = '<div class="luister"><span>Luister met de stethoscoop:</span><button class="luisterknop" data-luister="gezond">' + svgIcoon('speel', 13) + ' Gezonde long</button>';
    for(var lw=0;lw<lz.length;lw++) luister += '<button class="luisterknop" data-luister="' + lz[lw][0] + '">' + svgIcoon('speel', 13) + ' ' + lz[lw][1] + '</button>';
    luister += '</div>';
  }
  for(var i=0;i<c.abcde.length;i++){
    var bekend = CA.pos > c.abcde[i][3];
    h += '<div class="abcde-rij' + (bekend ? '' : ' nog') + '"><span class="abcde-letter">' + c.abcde[i][0] + '</span><div><small>' + c.abcde[i][1] + '</small>' + (bekend ? c.abcde[i][2] : '<span class="abcde-nog">nog niet beoordeeld</span>');
    if(bekend && c.abcde[i][0] === 'B') h += luister;
    h += '</div></div>';
  }
  h += '</div></div>';
  /* een vraag tegelijk: de vraag die je bekijkt (standaard de huidige), met een balkje om terug te bladeren */
  var laatst = Math.min(CA.pos, c.stappen.length - 1);
  if(CA.kijk === undefined || CA.kijk > laatst) CA.kijk = laatst;
  h += '<div class="casus-balk"><button class="casus-pijl" data-caskijk="' + (CA.kijk - 1) + '"' + (CA.kijk <= 0 ? ' disabled' : '') + ' aria-label="Vorige vraag">' + svgIcoon('pijl', 14) + '</button><div class="casus-bollen">';
  for(var d=0;d<c.stappen.length;d++){
    var kan = d <= laatst, klaar = d < CA.pos;
    h += '<button class="casus-bol' + (d === CA.kijk ? ' nu' : '') + (klaar ? ' af' : '') + '" data-caskijk="' + d + '"' + (kan ? '' : ' disabled') + ' aria-label="Vraag ' + (d + 1) + '">' + (klaar ? '&#10003;' : (d + 1)) + '</button>';
  }
  h += '</div><button class="casus-pijl verder" data-caskijk="' + (CA.kijk + 1) + '"' + (CA.kijk >= laatst ? ' disabled' : '') + ' aria-label="Volgende vraag">' + svgIcoon('pijl', 14) + '</button></div>';
  for(var s=CA.kijk;s<=CA.kijk;s++){
    var st = c.stappen[s], gek = CA.gek[s] || [], goed = false;
    for(var x=0;x<gek.length;x++) if(st.o[gek[x]].goed) goed = true;
    h += '<div class="casus-stap' + (s === CA.pos ? ' nu' : '') + (st.doe ? ' doe' : '') + '"><div>'
      + (st.doe ? '<span class="caps casus-doe">Volgende handeling</span>' : '')
      + (st.situatie ? '<p class="casus-situatie">' + st.situatie + '</p>' : '')
      + '<p class="casus-vraag">' + st.v + '</p><div class="opties">';
    for(var j=0;j<st.o.length;j++){
      var o = st.o[j], cls = 'opt', dit = gek.indexOf(j) >= 0;
      if(goed) cls += o.goed ? ' goed' : (dit ? ' fout' : ' dim'); else if(dit) cls += ' fout';
      h += '<button class="' + cls + '" data-casopt="' + s + '-' + j + '"' + ((goed || dit) ? ' disabled' : '') + '><span class="l">' + 'ABCD'[j] + '</span><span>' + o.t + '</span></button>';
    }
    h += '</div>';
    /* De hintknop staat voorlopig overal uit; zie HINT_AAN. */
    if(HINT_AAN && !goed && st.hint){
      var chp = (st.hintplaat && VQ_PLAAT[st.hintplaat]) ? '<div class="hint-plaat">' + VQ_PLAAT[st.hintplaat] + '</div>' : '';
      h += CA.hint[s]
        ? '<div class="hintblok' + (chp ? ' met-plaat' : '') + '"><span class="caps">' + svgIcoon('loep', 13) + ' Hint</span><p>' + st.hint + '</p>' + chp + '</div>'
        : '<p class="hintrij"><button class="hintknop" data-cashint="' + s + '">' + svgIcoon('loep', 14) + ' <span>Hint</span></button></p>';
    }
    if(goed){
      var waarom = '';
      for(var w=0;w<st.o.length;w++) if(!st.o[w].goed && st.o[w].w) waarom += '<div class="waarom-rij"><span class="l">' + 'ABCD'[w] + '</span><p>' + st.o[w].w + '</p></div>';
      h += '<div class="feedback"><span class="lab">Goed</span><p>' + st.uitleg + '</p>' + (st.audio ? luister : '') + (waarom ? '<div class="waarom"><span class="caps">Waarom de andere niet kloppen</span>' + waarom + '</div>' : '') + '</div>'
        + (s < c.stappen.length - 1
            ? '<div class="btnrow"><button class="btn" data-caskijk="' + (s + 1) + '">Volgende ' + svgIcoon('pijl', 15) + '</button></div>'
            /* De laatste stap: altijd een weg terug naar de uitslag, ook als je
               het venster hebt weggeklikt. */
            : (casusKlaar(S.ziekte)
                ? '<div class="btnrow"><button class="btn" data-casuit="1">Bekijk je uitslag' + svgIcoon('pijl', 15) + '</button></div>'
                : ''));
    } else if(gek.length){
      var laatst = st.o[gek[gek.length - 1]];
      h += '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + (laatst.w || 'Dat is het niet. Lees de situatie nog eens.') + '</p></div>';
    }
    h += '</div></div>';
  }
  return h + (extra || '') + '</div>';
}

/* ---------------- de begrippenlijst op het dashboard ---------------- */
/* De groepen van de begrippenlijst, en bij welke groep elk begrip hoort. */
var BEGRIP_GROEPEN = ['De cel', 'Vocht en druk', 'De long en de gaswisseling', 'Bloed en hemoglobine', 'Hart en vaten', 'Vormen van hypoxie', 'Overig'];
var BEGRIP_GROEP = {
  atp:'De cel', anaeroob:'De cel', actief:'De cel',
  osmose:'Vocht en druk', isotoon:'Vocht en druk', extracel:'Vocht en druk', cod:'Vocht en druk', hydro:'Vocht en druk', oedeem:'Vocht en druk',
  ademteug:'De long en de gaswisseling', surfactant:'De long en de gaswisseling', exsudaat:'De long en de gaswisseling', respinsuf:'De long en de gaswisseling', respacidose:'De long en de gaswisseling', bicarbonaat:'De long en de gaswisseling', vq:'De long en de gaswisseling', hypoxemie:'De long en de gaswisseling', west:'De long en de gaswisseling', curve:'De long en de gaswisseling', peep:'De long en de gaswisseling', saturatie:'De long en de gaswisseling', po2:'De long en de gaswisseling',
  hemoglobine:'Bloed en hemoglobine', hemolyse:'Bloed en hemoglobine', mcv:'Bloed en hemoglobine', anemie:'Bloed en hemoglobine', bilirubine:'Bloed en hemoglobine', co:'Bloed en hemoglobine', hbco:'Bloed en hemoglobine', vasoocclusie:'Bloed en hemoglobine',
  ischemie2:'Hart en vaten', trombus:'Hart en vaten', hartfalen:'Hart en vaten', shock:'Hart en vaten',
  preload:'Hart en vaten', edv:'Hart en vaten', wandspanning:'Hart en vaten', venterug:'Hart en vaten',
  laplace:'Hart en vaten', afterload:'Hart en vaten', vaatweerstand:'Hart en vaten', slagvolume:'Hart en vaten',
  stenose:'Hart en vaten', insufficientie:'Hart en vaten', harttonen:'Hart en vaten', papillair:'Hart en vaten',
  /* De vormen van hypoxie staan niet in de begrippenlijst: die worden in de
     leesstof zelf behandeld. */
  anatomie:'Overig', fysiologie:'Overig', pathologie:'Overig'
};
/* de begrippen uit de latere lessen (bloeddruk, hartfalen, shock, stolling, zenuwstelsel) staan in begrip.js */
(function(){
  var x = window.VPAZ_BEGRIP_EXTRA; if(!x) return;
  var l = x.lijst || {};
  for(var k in l) if(l.hasOwnProperty(k) && !GLOS[k]){ GLOS[k] = {t:l[k].t, d:l[k].d}; if(l[k].g) BEGRIP_GROEP[k] = l[k].g; }
  var gs = x.groepen || [];
  for(var i=0;i<gs.length;i++) if(BEGRIP_GROEPEN.indexOf(gs[i]) < 0) BEGRIP_GROEPEN.splice(Math.max(0, BEGRIP_GROEPEN.indexOf('Overig')), 0, gs[i]);
})();
var begripFilter = '';
function begrippenLijst(){
  var uit = [];
  for(var k in GLOS) if(GLOS.hasOwnProperty(k)) uit.push({k:k, t:kaalTekst(GLOS[k].t), d:kaalTekst(GLOS[k].d)});
  uit.sort(function(a, b){ return plat(a.t) < plat(b.t) ? -1 : 1; });
  return uit;
}
/* Wat je in de begrippenlijst bewaart, komt op je dashboard te staan: de naam,
   het begin van de uitleg, en een klik brengt je naar het begrip zelf. */
function bewaardeBegrippen(){
  var uit = [], alle = begrippenLijst();
  for(var i=0;i<alle.length;i++) if((S.bewaardBegrip || {})[alle[i].k]) uit.push(alle[i]);
  return uit;
}
function begripRijen(){
  var lijst = bewaardeBegrippen();
  if(!lijst.length) return '';
  var h = '<div class="pin-groep"><div class="pin-groepkop">'
    + '<button class="pin-kop" data-railnaar="begrippen"><b>Begrippen</b><small>'
    + lijst.length + (lijst.length === 1 ? ' begrip' : ' begrippen')
    + '</small></button></div><div class="bb-lijf">';
  for(var j=0;j<lijst.length;j++){
    var b = lijst[j];
    h += '<div class="bb-rij">'
      + '<button class="bb-ga" data-begripga="' + b.k + '">'
      + '<b>' + ontsnap(b.t) + '</b><small>' + ontsnap(b.d) + '</small>'
      + '<span class="bb-meer">Verder lezen' + svgIcoon('pijl', 12) + '</span></button>'
      + '<button class="bb-af" data-tipbewaar="' + b.k + '" data-tipdash="1"'
      + ' aria-pressed="true" aria-label="Losmaken van je dashboard" title="Losmaken van je dashboard">'
      + svgIcoon('punaise', 14) + '</button></div>';
  }
  return h + '</div></div>';
}
function begrippenKaart(kaal){
  var alle = begrippenLijst(), f = plat(begripFilter).trim();
  var lijst = f ? alle.filter(function(b){ return plat(b.t + ' ' + b.d).indexOf(f) >= 0; }) : alle;
  var uit = kaal || !!S.begripOpen;
  var h = '<div class="paneel begrippen' + (uit ? ' open' : '') + (kaal ? ' kaal' : '') + '">'
    + (kaal ? '' : '<button class="paneel-kop begrip-kop" data-begripopen="1" aria-expanded="' + !!S.begripOpen + '">'
      + '<span class="caps">Begrippenlijst</span><span class="begrip-tel">' + alle.length + ' begrippen' + svgIcoon('pijl', 14) + '</span></button>');
  if(uit){
    h += '<div class="paneel-lijf begrip-lijf">'
      + '<div class="begrip-balk"><div class="zoekvak begripzoek">' + svgIcoon('loep', 15) + '<input class="begripin" type="search" placeholder="Zoek een begrip" value="' + ontsnap(begripFilter) + '" autocomplete="off" spellcheck="false"></div>'
      + (function(){ var due = kaartenTeHerhalen().length, nw = kaartenNieuw().length;
          var tekst = due ? due + (due === 1 ? ' kaart te herhalen' : ' kaarten te herhalen') : nw ? nw + ' nieuwe kaarten' : 'alles bij';
          return '<button class="btn' + (due ? '' : ' sec') + ' klein" data-flash="start"' + ((due || nw) ? '' : ' disabled') + '>' + svgIcoon('kaarten', 15) + ' Flashcards <span class="tel">' + tekst + '</span></button>'; })() + '</div>';
    /* Een gewone lijst op alfabet: de naam, en de uitleg klapt open als je erop klikt. */
    /* Twee losse kolommen (links de eerste helft, rechts de tweede), zodat een open uitleg
       alleen zijn eigen kolom langer maakt. */
    var open = S.begrip;
    function rij(b){
      var bew = !!(S.bewaardBegrip && S.bewaardBegrip[b.k]);
      var bwKnop = '<button class="begrip-bwknop' + (bew ? ' aan' : '') + '" data-tipbewaar="' + b.k + '" data-tiplijst="1"'
        + ' aria-label="' + (bew ? 'Verwijder dit begrip uit je bewaarde begrippen' : 'Bewaar dit begrip') + '"'
        + ' title="' + (bew ? 'Bewaard' : 'Bewaar dit begrip') + '">'
        + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6.5 3.5 H17.5 V20.5 L12 15.8 L6.5 20.5 Z" fill="' + (bew ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>';
      var aan = (open === b.k), r = '<div class="begrip-rij' + (aan ? ' aan' : '') + '"><div class="begrip-kopp">'
        + '<button class="begrip-naam" data-begrip="' + b.k + '" aria-expanded="' + aan + '"><span class="begrip-tekst">' + licht(b.t, begripFilter) + '</span>' + svgIcoon('pijl', 14) + '</button>'
        + bwKnop + '</div>';
      if(aan){
        var lb = leesstofBij(b.t);
        r += '<div class="begrip-uitleg"><p>' + licht(b.d, begripFilter) + '</p>'
           + (lb ? '<button class="zoekspring" data-zoekga="' + lb.id + '" data-zoekstap="' + lb.stap + '">Lees erover bij ' + ontsnap(lb.bij) + svgIcoon('pijl', 12) + '</button>' : '')
           + '</div>';
      }
      return r + '</div>';
    }
    /* in groepen: per groep een kopje en de begrippen op alfabet; de groepen worden over de
       twee kolommen verdeeld zodat die ongeveer even lang zijn */
    var groepen = [], gi;
    for(gi=0;gi<BEGRIP_GROEPEN.length;gi++){
      var naam = BEGRIP_GROEPEN[gi], items = lijst.filter(function(b){ return (BEGRIP_GROEP[b.k] || 'Overig') === naam; });
      if(items.length) groepen.push({naam:naam, items:items});
    }
    /* op de telefoon: eerst de groepen als tegels, een tik toont alleen die groep */
    if(!f){
      var GI = {'De cel':'cel', 'Vocht en druk':'drup', 'De long en de gaswisseling':'long', 'Bloed en hemoglobine':'bloedcel', 'Hart en vaten':'hart',
                'Shock':'meter', 'Bloedstolling':'vat', 'Het zenuwstelsel':'brein', 'Vormen van hypoxie':'zones', 'Overig':'boek'};
      var geleerd = function(items){ var n = 0; for(var q=0;q<items.length;q++){ var c = S.kaart && S.kaart[items[q].k]; if(c && c.n > 0) n++; } return n; };
      var gekozen = null; for(var gq=0;gq<groepen.length;gq++) if(groepen[gq].naam === S.begripGroep) gekozen = groepen[gq];
      if(!gekozen){
        h += '<div class="bg-tegels">';
        for(var tq=0;tq<groepen.length;tq++){
          var tg = groepen[tq], gl = geleerd(tg.items), pc = Math.round(100 * gl / tg.items.length);
          h += '<button class="bg-tegel bg-c" data-begripgroep="' + ontsnap(tg.naam) + '"><span class="bg-top"><span class="bg-n">' + tg.items.length + '</span>'
             + '<span class="bg-ic">' + svgIcoon(GI[tg.naam] || 'boek', 20) + '</span></span>'
             + '<b>' + tg.naam + '</b><small>' + pc + '% geleerd</small></button>';
        }
        return h + '</div></div></div>';
      }
      var gg = geleerd(gekozen.items);
      h += '<div class="bg-kop"><button class="bg-terug" data-begripgroep="">' + svgIcoon('pijl', 14) + ' Alle groepen</button>'
         + '<b>' + gekozen.naam + '</b><small>' + gg + ' van ' + gekozen.items.length + ' geleerd</small>'
         + '<span class="bg-balk"><i style="width:' + Math.round(100 * gg / gekozen.items.length) + '%"></i></span>'
         + '<button class="btn bg-oefen" data-begripoefen="1">' + svgIcoon('kaarten', 15) + ' Oefen deze ' + gekozen.items.length + ' met flashcards</button></div>';
      if(window.matchMedia && window.matchMedia('(max-width:760px)').matches) groepen = [gekozen];
      else { var helft = Math.ceil(gekozen.items.length / 2); groepen = [{naam:gekozen.naam, items:gekozen.items.slice(0, helft)}, {naam:gekozen.naam, items:gekozen.items.slice(helft)}]; }
    }
    /* de groepen een voor een in de kortste kolom zetten, zodat beide ongeveer even lang worden */
    var links = [], rechts = [], hl = 0, hr = 0;
    for(gi=0;gi<groepen.length;gi++){
      var hoog = groepen[gi].items.length + 1.5;
      if(hl <= hr){ links.push(groepen[gi]); hl += hoog; } else { rechts.push(groepen[gi]); hr += hoog; }
    }
    function kolom(gs){
      var k = '';
      for(var g=0;g<gs.length;g++){
        k += '<div class="begrip-groep"><span class="caps begrip-groepkop">' + gs[g].naam + '</span>';
        for(var i=0;i<gs[g].items.length;i++) k += rij(gs[g].items[i]);
        k += '</div>';
      }
      return k;
    }
    h += '<div class="begrip-lijst"><div class="begrip-kolom">' + kolom(links) + '</div><div class="begrip-kolom">' + kolom(rechts) + '</div></div>';
    if(!lijst.length) h += '<p class="zwak-leeg">Niets gevonden voor <b>' + ontsnap(begripFilter) + '</b>.</p>';
    h += '</div>';
  }
  return h + '</div>';
}
/* de tegels en de groepspagina van de begrippenlijst op de telefoon */
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-begripgroep],[data-begripoefen]') : null; if(!t) return;
  e.preventDefault();
  if(t.dataset.begripoefen !== undefined){
    var g = S.begripGroep, l = begrippenLijst().filter(function(b){ return (BEGRIP_GROEP[b.k] || 'Overig') === g; });
    if(l.length) startFlash(l);
  } else { S.begripGroep = t.dataset.begripgroep || ''; S.begrip = null; }
  render(); window.scrollTo(0, 0);
});
/* ---------------- flashcards ---------------- */
/* Alleen de begrippen worden kaarten: de leesstof oefen je met de vragen. */
function alleKaarten(){ return begrippenLijst(); }

/* ---------------- flashcards van de begrippenlijst ---------------- */
/* Spaced repetition zoals Anki: elke kaart heeft een interval (dagen), een gemak-factor en een
   dag waarop hij terugkomt. Vier knoppen: Opnieuw, Moeilijk, Goed, Makkelijk. Hoe vaker je een
   kaart mist, hoe kleiner het interval en hoe sneller hij terugkomt. */
var FLASH_NIEUW_PER_DAG = 20;
function kaartVan(k){ return S.kaart[k] || {iv:0, gemak:2.5, due:0, n:0, mis:0}; }
function volgendInterval(k, keus){
  var c = kaartVan(k), iv = c.iv, g = c.gemak;
  if(keus === 'opnieuw')  return 0;
  if(keus === 'moeilijk') return Math.max(1, Math.round(iv * 1.2));
  if(keus === 'goed')     return iv === 0 ? 1 : (iv === 1 ? 3 : Math.round(iv * g));
  /* makkelijk */         return iv === 0 ? 4 : Math.round(iv * g * 1.3);
}
function intervalTekst(d){
  if(d === 0) return 'zo meteen';
  if(d === 1) return 'morgen';
  if(d < 30) return d + ' dagen';
  return Math.round(d / 30) + (d < 60 ? ' maand' : ' maanden');
}
function beoordeelKaart(k, keus){
  var c = kaartVan(k), d = dagNu(), iv = volgendInterval(k, keus);
  if(keus === 'opnieuw'){ c.gemak = Math.max(1.3, c.gemak - 0.2); c.mis++; }
  else if(keus === 'moeilijk'){ c.gemak = Math.max(1.3, c.gemak - 0.15); }
  else if(keus === 'makkelijk'){ c.gemak = c.gemak + 0.15; }
  c.iv = iv; c.due = d + iv; c.n++;
  S.kaart[k] = c;
}
function kaartenTeHerhalen(){
  var d = dagNu();
  return alleKaarten().filter(function(b){ var c = S.kaart[b.k]; return c && c.n > 0 && c.due <= d; });
}
function kaartenNieuw(){
  return alleKaarten().filter(function(b){ var c = S.kaart[b.k]; return !c || c.n === 0; });
}
function startFlash(lijst){
  var kaarten;
  if(lijst){ kaarten = lijst.slice(); husselKort(kaarten); }
  else {
    /* Eerst wat terug moet komen (de meest gemiste voorop), dan nieuwe begrippen. */
    var due = kaartenTeHerhalen();
    due.sort(function(a, b){ return kaartVan(b.k).mis - kaartVan(a.k).mis; });
    var nieuw = kaartenNieuw(); husselKort(nieuw);
    kaarten = due.concat(nieuw.slice(0, FLASH_NIEUW_PER_DAG));
  }
  S.flash = {lijst:kaarten, pos:0, om:false, goed:0, opnieuw:0, klaar:0, totaal:kaarten.length};
  S.scherm = 'flash';
}
/* Een kaart met 'Opnieuw' komt een paar kaarten verderop weer terug in dezelfde sessie. */
function flashOpnieuw(F, b){
  var plek = Math.min(F.lijst.length, F.pos + 1 + 3);
  F.lijst.splice(plek, 0, b);
}
function vFlash(){
  var F = S.flash; if(!F) return '';
  if(F.pos >= F.lijst.length){
    var due = kaartenTeHerhalen().length, nw = kaartenNieuw().length;
    return '<div class="ov flash">'
      + '<p class="kruimel">' + kop('Flashcards', 'klaar') + '</p>'
      + '<h1>' + F.klaar + (F.klaar === 1 ? ' kaart gedaan' : ' kaarten gedaan') + '</h1>'
      + '<p class="onderkop">' + (F.opnieuw ? F.opnieuw + (F.opnieuw === 1 ? ' keer' : ' keer') + ' op Opnieuw gedrukt; die kaarten komen morgen als eerste terug. ' : 'Niets gemist. ')
          + (due ? 'Er ' + (due === 1 ? 'staat nog ' + due + ' kaart' : 'staan nog ' + due + ' kaarten') + ' klaar om te herhalen.'
                 : nw ? 'Er zijn nog ' + nw + ' nieuwe kaarten die je nog niet gezien hebt.'
                 : 'Alles is bij. Kom morgen terug, dan staan de volgende klaar.') + '</p>'
      + '<div class="btnrow">'
        + ((due || nw) ? '<button class="btn" data-flash="start">Nog een ronde</button>' : '')
        + '<button class="btn sec" data-nav="overzicht">Terug naar het dashboard</button>'
      + '</div></div>';
  }
  var b = F.lijst[F.pos], lb = b.id ? {id:b.id, stap:b.stap, bij:b.bron} : leesstofBij(b.t), c = kaartVan(b.k);
  var keuzes = [['opnieuw','Opnieuw'],['moeilijk','Moeilijk'],['goed','Goed'],['makkelijk','Makkelijk']];
  var knoppen = '';
  for(var i=0;i<keuzes.length;i++){
    var kz = keuzes[i];
    knoppen += '<button class="flashkeus ' + kz[0] + '" data-flash="' + kz[0] + '"><b>' + kz[1] + '</b><small>' + intervalTekst(volgendInterval(b.k, kz[0])) + '</small></button>';
  }
  return '<div class="ov flash">'
    + '<button class="flashkaart' + (F.om ? ' om' : '') + '" data-flash="draai" aria-label="Kaart omdraaien">'
      + '<span class="flash-binnen">'
        + '<span class="flash-voor"><span class="caps">' + ontsnap(b.bron || 'Begrip') + '</span><b>' + ontsnap(b.t) + '</b><small>Tik om de uitleg te zien</small></span>'
        + '<span class="flash-achter"><span class="caps">Uitleg</span><p>' + ontsnap(b.d) + '</p></span>'
      + '</span>'
    + '</button>'
    /* Het blok onder de kaart heeft altijd dezelfde hoogte, zodat de kaart niet verspringt als hij omdraait. */
    + '<div class="flash-onder">'
    + '<div class="btnrow flash-knoppen"><button class="btn" data-flash="draai">Omdraaien</button></div>'
    + (F.om
        ? '<div class="flash-keuzes">' + knoppen + '</div>'
          + (lb ? '<p class="flash-lees"><button class="zoekspring" data-zoekga="' + lb.id + '" data-zoekstap="' + lb.stap + '">Lees erover bij ' + ontsnap(lb.bij) + svgIcoon('pijl', 12) + '</button></p>' : '')
        : '')
    + '<p class="flash-stop"><button class="doelwijzig" data-nav="overzicht">Stoppen</button></p>'
    + '</div>'
  + '</div>';
}
/* ---------------- het dashboard als losse widgets ---------------- */
/* Elk blok op het dashboard is een widget met een eigen naam. De volgorde en
   wat je verbergt bewaren we, zodat je dashboard blijft zoals jij het zet. */
var DASH_VAST = [
  {id:'pins',    naam:'Vastgezet',               bouw:function(){ return pinKaart(); }},
  {id:'zwak',    naam:'Wat je nog lastig vindt', bouw:function(){ return (S.instap || zwakkeOnderdelen().length) ? ('<div class="dash-grid een">' + zwakKaart() + '</div>') : ''; }},
  {id:'ziektes', naam:'Ziektebeelden',           bouw:function(){ return ziektebeeldenKaart(); }}
];
/* Pagina's die niet standaard op je dashboard staan, maar er met een punaise
   bij komen. */
var DASH_PAGINA = {
  begrippen:{naam:'Begrippenlijst', bouw:function(){ return begrippenKaart(); }}
};
function dashWidgets(){
  var u = DASH_VAST.slice(0);
  for(var k in DASH_PAGINA){
    if(!DASH_PAGINA.hasOwnProperty(k) || !isGepind('pagina', k)) continue;
    u.push({id:'pagina:' + k, naam:DASH_PAGINA[k].naam, bouw:DASH_PAGINA[k].bouw});
  }
  return u;
}
function dashOrde(){
  var W = dashWidgets(), orde = [], had = {}, gewenst = S.dashOrde || [];
  for(var i=0;i<gewenst.length;i++){
    for(var j=0;j<W.length;j++){
      if(W[j].id === gewenst[i] && !had[gewenst[i]]){ orde.push(W[j]); had[gewenst[i]] = true; }
    }
  }
  for(var k=0;k<W.length;k++) if(!had[W[k].id]) orde.push(W[k]);
  /* Vastgezet hoort altijd bovenaan: dat is je eigen snelkoppelingenrij. */
  for(var p=0;p<orde.length;p++){
    if(orde[p].id === 'pins'){ orde.unshift(orde.splice(p, 1)[0]); break; }
  }
  return orde;
}
function dashIds(){ var o = dashOrde(), u = []; for(var i=0;i<o.length;i++) u.push(o[i].id); return u; }
function dashVerborgen(id){ return !!(S.dashUit && S.dashUit[id]); }
/* De buurman die je echt ziet: blokken die je van je dashboard hebt gehaald
   staan nog wel in de volgorde, maar je slaat ze over bij het schuiven. */
function dashBuur(id, richting){
  var ids = dashIds(), i = ids.indexOf(id);
  if(i < 0) return -1;
  for(var j=i+richting; j>=0 && j<ids.length; j+=richting) if(!dashVerborgen(ids[j])) return j;
  return -1;
}
function dashSchuif(id, naar){
  var ids = dashIds(), van = ids.indexOf(id);
  if(van < 0) return;
  if(naar < 0) naar = 0;
  if(naar > ids.length - 1) naar = ids.length - 1;
  ids.splice(van, 1); ids.splice(naar, 0, id);
  S.dashOrde = ids; bewaar();
}
function dashLijf(){
  /* Geen knop en geen aparte bewerkmodus meer: elk blok heeft een greepje dat
     verschijnt zodra je er met de muis overheen gaat. Daarmee sleep je het blok,
     schuif je het met de pijltjes, of haal je het van je dashboard af. */
  var orde = dashOrde(), h = '', weg = [];
  for(var i=0;i<orde.length;i++){
    var w = orde[i];
    if(WIDGETS_AAN && dashVerborgen(w.id)){ weg.push(w); continue; }
    var inhoud = w.bouw();
    if(!inhoud) continue;
    /* Vastgezet ligt vast bovenaan: dat blok krijgt geen greepje en geen
       pijltjes, want er valt niets te verschuiven. */
    var vast = (w.id === 'pins');
    var balk = WIDGETS_AAN && !vast;
    h += '<div class="widget los' + (vast ? ' vastgezet' : '') + '" data-wid="' + w.id + '">'
      + (!balk ? '' : '<div class="wbalkje">'
        + '<span class="wgrijp" draggable="true" role="button" tabindex="0"'
          + ' aria-label="' + w.naam + ' verslepen" title="' + w.naam + ' verslepen">'
          + svgIcoon('greep', 15) + '</span>'
        + '<button class="wknopje" data-wop="' + w.id + '" aria-label="Naar boven" title="Naar boven">'
          + svgIcoon('omhoog', 13) + '</button>'
        + '<button class="wknopje" data-wneer="' + w.id + '" aria-label="Naar beneden" title="Naar beneden">'
          + svgIcoon('omlaag', 13) + '</button>'
        + '<button class="wknopje" data-wzien="' + w.id + '" aria-label="Van mijn dashboard halen" title="Van mijn dashboard halen">'
          + svgIcoon('kruis', 13) + '</button>'
      + '</div>') + inhoud + '</div>';
  }
  if(weg.length){
    h += '<div class="dash-weg"><span class="caps">Niet op je dashboard</span><span class="dash-weg-rij">';
    for(var j=0;j<weg.length;j++)
      h += '<button class="wegchip" data-wzien="' + weg[j].id + '">' + svgIcoon('plusje', 13)
         + '<span>' + weg[j].naam + '</span></button>';
    h += '</span></div>';
  }
  return h;
}
function vDashboard(){
  var v = verderStap();
  /* Nog niets gedaan, maar wel een instapquiz met gemiste onderwerpen: daar begin je. */
  if(v && v.begin){
    var z = zwakkeOnderdelen();
    if(z.length) v = {c:z[0].c, wat:'de leesstof', begin:true, uitQuiz:true};
  }
  if(!S.quiz) return vDashboardNieuw(v);
  return '<div class="ov dash">'
    + '<div class="ov-hero">'
      + '<button class="tandwiel" data-instellingen="1" aria-label="Instellingen">' + svgIcoon('tand', 20) + '</button>'
      + '<div>'
        + '<p class="kruimel">' + vandaagKop() + '</p>'
        + '<h1>' + groet() + '</h1>'
        + (S.instap ? '<div class="ov-meter dash-zoek">' + zoekVak('', 'Zoeken') + '</div>' : '')
        + '<p class="onderkop">Welkom bij de VPAZ E-Learning. Je leert de meest voorkomende aandoeningen van de ademhaling en de bloedsomloop uitleggen vanuit de anatomie, de fysiologie en de pathologie. Het leerpad volgt de weg van de zuurstof naar de long, het bloed en het hart, en je start waar je zelf wilt.</p>'
        + ((S.quiz || !S.instap) ? '' : '<div class="btnrow">'
          + ((v && !v.begin) ? '<button class="btn" data-nav="' + v.c.id + '">'
                  + (v.bezig ? 'Ga verder bij ' + v.c.naam + ', ' + v.wat : 'Start')
                  + svgIcoon('pijl', 15) + '</button>' : '')
          + (gemaakt() ? (S.resetVraag
              ? '<button class="btn sec" data-reset="ja">Ja, alles wissen</button>'
                + '<button class="btn sec" data-reset="nee">Nee, laat maar</button>'
              : '<button class="btn sec" data-reset="1">Opnieuw beginnen</button>') : '')
        + '</div>'
        + (S.resetVraag ? '<p class="verder-waar reset-waarschuw">Je antwoorden en punten gaan weg. Je flashcards, je reeks en je instaptoets blijven staan.</p>' : '')
        + ((v && !v.begin) ? '<p class="verder-waar">' + v.c.les.titel + ' &middot; onderdeel ' + v.c.inLes + ' van ' + v.c.les.onderdelen.length
                 + (v.uitQuiz ? ' &middot; ging mis in de instapquiz' : '') + '</p>' : ''))
      + '</div>'
    + '</div>'
    + (S.quiz ? vInstap() : ((!S.instap && instapBestaat()) ? instapKaart() : '') + dashLijf())
  + '</div>';
}
function vOverzicht(){ return vDashboard(); }

/* =======================================================================
   DE VOORPAGINA
   =======================================================================
   Een banner om verder te gaan, de lessen van het vak als kaarten, en
   rechts je voortgang in vier tegels en een grafiek van je week. */
var ND_KLEUR = [
  ['#4C2E52', '#8A5A96'], ['#2F4F7A', '#5D86B8'], ['#8C3A4E', '#C96A80'],
  ['#9A3B2E', '#D07A5A'], ['#2F6340', '#5E9B6C'], ['#5B2F6B', '#A06BB4'],
  ['#2E5A63', '#5C98A3']
];
var ND_ICOON = ['long', 'long', 'hart', 'bloedcel', 'cel', 'hart', 'brein'];
var ND_DAG = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];

function ndLeesAf(c){
  var n = (c.lees || []).length, a = 0;
  for(var s=0;s<n;s++) if((S.leesAf[c.id] || {})[leesKey(c, s)]) a++;
  return a;
}
/* Een onderdeel zonder vragen is af als de leesstof gelezen is. */
function ndOndAf(c){ return gevuld(c) ? klaar(c) : leesHelemaal(c); }
function ndOndBezig(c){
  if(ndOndAf(c)) return false;
  for(var i=0;i<c.vragen.length;i++) if(S.pogingen[key(c, i)]) return true;
  /* Ook een half gemaakte stap of een bezochte pagina telt als bezig. */
  var la = S.leesAf[c.id]; if(la) for(var kk in la) if(la[kk]) return true;
  if(S.plek && S.plek[c.id] && (S.plek[c.id].stap || S.plek[c.id].deel)) return true;
  return ndLeesAf(c) > 0;
}
function ndLesStand(L){
  var t = 0, a = 0, af = 0;
  for(var i=0;i<L.onderdelen.length;i++){
    var c = L.onderdelen[i];
    t += c.vragen.length + (c.lees || []).length;
    for(var v=0;v<c.vragen.length;v++) if(S.pogingen[key(c, v)]) a++;
    a += ndLeesAf(c);
    if(ndOndAf(c)) af++;
  }
  return {pct: t ? Math.round(a / t * 100) : 0, af: af};
}
function ndVolgende(L){
  var lz = S.plek && S.plek['les:' + L.titel];
  for(var j=0;j<L.onderdelen.length;j++) if(L.onderdelen[j].id === lz && !ndOndAf(L.onderdelen[j])) return L.onderdelen[j];
  for(var i=0;i<L.onderdelen.length;i++) if(!ndOndAf(L.onderdelen[i])) return L.onderdelen[i];
  return L.onderdelen[0];
}
function ndRing(waarde, max, midden, eenheid){
  var r = 25, omtrek = 2 * Math.PI * r, deel = max ? Math.min(1, waarde / max) : 0;
  return '<div class="nd-ring"><svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true">'
    + '<circle cx="30" cy="30" r="' + r + '" class="nd-ring-bak"/>'
    + '<circle cx="30" cy="30" r="' + r + '" class="nd-ring-vol" stroke-dasharray="' + (omtrek * deel).toFixed(1) + ' ' + omtrek.toFixed(1) + '" transform="rotate(-90 30 30)"/>'
    + '</svg><span class="nd-ring-tal"><b>' + midden + '</b>' + (eenheid ? '<small>' + eenheid + '</small>' : '') + '</span></div>';
}
function ndTegel(ring, regel1, regel2){
  return '<div class="nd-tegel">' + ring + '<p>' + regel1 + '<br>' + regel2 + '</p></div>';
}
function ndThumb(i, titel, icoon, label, banner){
  var k = ND_KLEUR[i % ND_KLEUR.length];
  if(banner) return '<div class="nd-thumb nd-thumb-foto" style="background-image:url(' + banner + ')" role="img" aria-label="' + titel + '">' + (label ? '<span class="nd-thumb-label">' + label + '</span>' : '') + '<b class="nd-thumb-midden">' + titel + '</b></div>';
  return '<div class="nd-thumb" style="background:linear-gradient(135deg,' + k[0] + ',' + k[1] + ')">'
    + '<span class="nd-thumb-ico">' + svgIcoon(icoon, 74) + '</span>'
    + (label ? '<span class="nd-thumb-label">' + label + '</span>' : '')
    + '<b>' + titel + '</b></div>';
}
function ndLesKaart(L, i){
  if(lesLeeg(L)) return ndLesKaartSlot(L, i);
  var st = ndLesStand(L), nV = vragenInLes(L), n = L.onderdelen.length, volg = ndVolgende(L);
  var label = i === 0 ? 'Introductie' : 'Les ' + (L.lesnr || i);
  return '<article class="nd-kaart">'
    + ndThumb(i, L.banner ? (L.bannertitel || L.titel) : L.titel, L.icoon || ND_ICOON[i % ND_ICOON.length], label, L.banner)
    + '<div class="nd-kaart-lijf">'
      + '<div class="nd-kaart-meta"><span class="nd-tag">' + n + ' ' + ondWoord(n) + '</span>'
        + '<span class="nd-meta-r">' + (nV ? nV + (nV === 1 ? ' vraag' : ' vragen') : 'leesstof') + '</span></div>'
      + '<p class="nd-kaart-tekst">' + L.sub + '</p>'
      + '<div class="nd-balk"><i style="width:' + st.pct + '%"></i></div>'
      + '<div class="nd-kaart-voet"><span>' + (st.pct >= 100 ? 'Afgerond' : (st.pct ? st.pct + '% af' : 'Nog niet begonnen')) + '</span>'
        + '<button class="nd-speel" data-nav="' + volg.id + '" aria-label="' + (st.pct ? 'Ga verder met ' : 'Begin aan ') + L.titel + '" title="' + volg.naam + '">'
        + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg></button></div>'
    + '</div></article>';
}
var BEGRIP_BANNER = 'img/banners/begrip.webp';
var OPDR_BANNER = 'img/banners/opdr.webp';
var ZIEKTE_BANNER = 'img/banners/ziekte.webp';
function ndLesKaartSlot(L, i){
  var label = i === 0 ? 'Introductie' : 'Les ' + (L.lesnr || i);
  return '<article class="nd-kaart nd-slot" aria-disabled="true">'
    + ndThumb(i, L.banner ? (L.bannertitel || L.titel) : L.titel, L.icoon || ND_ICOON[i % ND_ICOON.length], label, L.banner)
    + '<span class="nd-slot-ico" aria-hidden="true">' + SLOT_SVG + '</span>'
    + '<div class="nd-kaart-lijf">'
      + '<div class="nd-kaart-meta"><span class="nd-tag nd-tag-slot">' + SLOT_SVG + 'Nog niet beschikbaar</span></div>'
      + '<p class="nd-kaart-tekst">' + L.sub + '</p>'
      + '<div class="nd-kaart-voet"><span>Volgt nog</span></div>'
    + '</div></article>';
}
function ndExtraKaart(i, titel, icoon, label, tekst, aantal, attr, banner){
  return '<article class="nd-kaart">'
    + ndThumb(i, titel, icoon, label, banner)
    + '<div class="nd-kaart-lijf">'
      + '<p class="nd-kaart-tekst">' + tekst + '</p>'
      + '<div class="nd-kaart-voet"><b class="nd-aantal">' + aantal + '</b>'
        + '<button class="btn klein nd-knop" ' + attr + '>Openen</button></div>'
    + '</div></article>';
}
function ndSectie(titel, inhoud, schuif){
  var pijl = function(r){
    return '<button class="nd-pijl" aria-label="' + (r < 0 ? 'Vorige' : 'Volgende') + '" '
      + 'onclick="var x=this.closest(\'.nd-sectie\').querySelector(\'.nd-rij\');x.scrollBy({left:' + r + '*x.clientWidth,behavior:\'smooth\'})">'
      + '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
      + (r < 0 ? '<path d="M14.5 6 8.5 12l6 6"/>' : '<path d="M9.5 6l6 6-6 6"/>') + '</svg></button>';
  };
  return '<section class="nd-sectie"><div class="nd-sectie-kop"><h2>' + titel + '</h2>'
    + (schuif === true ? '<span class="nd-pijlen">' + pijl(-1) + pijl(1) + '</span>' : '') + '</div>'
    + '<div class="nd-rij' + (schuif === true ? ' schuif' : schuif ? ' ' + schuif : '') + '">' + inhoud + '</div></section>';
}
/* Hoeveel vragen je per dag maakte, de laatste zeven dagen. */
function ndWeek(){
  var d = dagNu(), uit = [], log = S.dagLog || {};
  for(var i=6;i>=0;i--){
    var dag = d - i, n = log[dag] || 0;
    if(dag === S.dagVan) n = Math.max(n, S.dagN || 0);
    var wd = new Date(dag * 86400000).getUTCDay();
    uit.push({n:n, label:i === 0 ? 'vandaag' : ND_DAG[wd]});
  }
  return uit;
}
function ndGrafiek(){
  var w = ndWeek(), W = 340, H = 190, L = 30, R = 20, T = 30, B = 26;
  var max = 0; for(var i=0;i<w.length;i++) max = Math.max(max, w[i].n);
  var stap = max <= 10 ? 2 : max <= 25 ? 5 : max <= 50 ? 10 : 20;
  var top = Math.max(stap * 2, Math.ceil(max / stap) * stap);
  var bx = function(i){ return L + i * (W - L - R) / (w.length - 1); };
  var by = function(n){ return T + (H - T - B) * (1 - n / top); };
  var h = '<svg class="nd-grafiek" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Vragen per dag, de laatste zeven dagen">';
  for(var g=0; g<=top; g+=stap){
    h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + by(g) + '" y2="' + by(g) + '" class="nd-raster"/>'
       + '<text x="' + (L - 8) + '" y="' + (by(g) + 3.5) + '" class="nd-as" text-anchor="end">' + g + '</text>';
  }
  /* Een vloeiende lijn door de punten. */
  var p = w.map(function(x, i){ return [bx(i), by(x.n)]; }), d = 'M' + p[0][0] + ' ' + p[0][1];
  for(var k=0;k<p.length-1;k++){
    var p0 = p[k-1] || p[k], p1 = p[k], p2 = p[k+1], p3 = p[k+2] || p2;
    var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    var c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    c1y = Math.min(c1y, by(0)); c2y = Math.min(c2y, by(0));
    d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
  }
  h += '<path d="' + d + ' L' + p[p.length-1][0] + ' ' + by(0) + ' L' + p[0][0] + ' ' + by(0) + 'Z" class="nd-vlak"/>';
  h += '<path d="' + d + '" class="nd-lijn"/>';
  for(var j=0;j<p.length;j++){
    var tekst = String(w[j].n), bw = 10 + tekst.length * 7;
    h += '<circle cx="' + p[j][0] + '" cy="' + p[j][1] + '" r="4.2" class="nd-punt"/>'
       + '<rect x="' + (p[j][0] - bw / 2) + '" y="' + (p[j][1] - 25) + '" width="' + bw + '" height="17" rx="5" class="nd-label-bak"/>'
       + '<text x="' + p[j][0] + '" y="' + (p[j][1] - 12.5) + '" class="nd-label" text-anchor="middle">' + tekst + '</text>'
       + '<text x="' + p[j][0] + '" y="' + (H - 6) + '" class="nd-as' + (j === p.length - 1 ? ' nu' : '') + '" text-anchor="middle">' + w[j].label + '</text>';
  }
  return h + '</svg>';
}
function ndPromo(){
  var z = zwakkeOnderdelen();
  var titel, tekst, knop;
  if(z.length){
    titel = 'Oefen wat je lastig vindt';
    tekst = z[0].c.naam + (z.length > 1 ? ' en nog ' + (z.length - 1) + ' ' + ondWoord(z.length - 1) : '') + ' ' + (z.length > 1 ? 'verdienen' : 'verdient') + ' nog wat aandacht.';
    knop = '<button class="btn klein nd-knop" data-nav="' + z[0].c.id + '">Leer dit</button>';
  } else {
    titel = 'Doe mee met het klassement';
    tekst = 'Elke vraag levert punten op. Kijk hoe je ervoor staat ten opzichte van je medestudenten.';
    knop = '<button class="btn klein nd-knop" data-railnaar="klassement">Naar het klassement</button>';
  }
  return '<div class="nd-promo"><div><h3>' + titel + '</h3><p>' + tekst + '</p>' + knop + '</div>'
    + '<span class="nd-promo-ico">' + svgIcoon(z.length ? 'vlam' : 'beker', 64) + '</span></div>';
}
function ndBanner(v){
  var bezig = v && !v.begin && v.bezig;
  var kop = 'Welkom bij VPAZ';
  var tekst = 'Leer de meest voorkomende aandoeningen van ademhaling, circulatie en zenuwstelsel uitleggen: wat er misgaat, waarom, en wat je eraan doet.';
  var start = v ? '<button class="nd-banner-knop" data-nav="' + v.c.id + '"' + (bezig ? ' title="Ga verder bij ' + v.c.naam + '"' : '') + '>' + (bezig ? 'Ga verder' : 'Begin met leren')
      + '<span>' + svgIcoon('pijl', 14) + '</span></button>' : '';
  var reset = gemaakt() ? (S.resetVraag
      ? '<button class="nd-banner-sec" data-reset="ja">Ja, alles wissen</button><button class="nd-banner-sec" data-reset="nee">Nee, laat maar</button>'
      : '<button class="nd-banner-sec" data-reset="1">Opnieuw beginnen</button>') : '';
  return '<div class="nd-banner"><div class="nd-banner-tekst">'
      + '<h2>' + kop + '</h2><p>' + tekst + '</p>'
      + '<div class="nd-banner-knoppen">' + start + '</div>'
      + (S.resetVraag ? '<p class="nd-banner-let">Je antwoorden en punten gaan weg. Je flashcards, je reeks en je instaptoets blijven staan.</p>' : '')
    + '</div>'
  + '</div>';
}

/* ---------------- vraag van vandaag ----------------
   Elke dag een andere meerkeuzevraag uit het leerpad, voor iedereen dezelfde.
   Je antwoord van vandaag blijft staan; morgen staat er een nieuwe vraag. */
function dvLijst(){
  var u = [];
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i];
    for(var v=0;v<c.vragen.length;v++){
      var q = c.vragen[v];
      if(q && q.o && q.o.length && !q.sleep && !q.plaat) u.push({c:c, q:q});
    }
  }
  return u;
}
function dvVandaag(){
  var l = dvLijst();
  if(!l.length) return null;
  var d = dagNu();
  /* Een vaste sprong door de lijst, zodat opeenvolgende dagen uit verschillende onderdelen komen. */
  return l[(d * 37) % l.length];
}
var DV_OPEN = true, DV_DICHT = false;
function dvKlap(){
  if(S.dagVraag && S.dagVraag.dag === dagNu()) DV_OPEN = !DV_OPEN; else DV_DICHT = !DV_DICHT;
  render();
}
function dvKop(x, open){
  return '<div class="nd-dv-kop"><h2>Vraag van vandaag</h2><span class="nd-dv-thema">' + x.c.naam + '</span>'
    + '<button class="nd-dv-klap' + (open ? ' open' : '') + '" onclick="dvKlap()" title="' + (open ? 'Inklappen' : 'Uitklappen') + '" aria-label="' + (open ? 'Inklappen' : 'Uitklappen') + '">'
    + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button></div>';
}
function dvKies(i){
  S.dagVraag = {dag:dagNu(), keuze:i}; DV_OPEN = true;
  bewaar(); render();
}
function dvKaart(){
  var x = dvVandaag();
  if(!x) return '';
  var q = x.q, d = dagNu();
  var keuze = (S.dagVraag && S.dagVraag.dag === d) ? S.dagVraag.keuze : -1;
  var klaar = keuze >= 0, goedIdx = -1;
  for(var g=0;g<q.o.length;g++) if(q.o[g].goed) goedIdx = g;
  if(klaar && !DV_OPEN) return '<section class="nd-dv"><div class="nd-dv-kaart nd-dv-dicht-k">' + dvKop(x, false) + '</div></section>';
  if(false){
    var okk = keuze === goedIdx;
    return '<section class="nd-dv"><div class="nd-dv-kaart nd-dv-klein">'
      + dvKop(x, false)
      + '<div class="nd-dv-status ' + (okk ? 'goed' : 'fout') + '"><span class="nd-dv-vink">' + (okk ? '&#10003;' : '&#10005;') + '</span>'
      + '<span>' + (okk ? 'Goed beantwoord' : 'Net niet') + '</span></div>'
      + '<p class="nd-dv-kvraag">' + q.v + '</p>'
      + '<p class="nd-dv-kantw"><b>Antwoord:</b> ' + q.o[goedIdx].t + '</p>'
      + '<details class="nd-dv-meer"><summary>Uitleg</summary><div>'
      + (!okk && q.o[keuze] && q.o[keuze].w ? q.o[keuze].w + ' ' : '') + (q.uitleg || '') + '</div></details>'
      + '<div class="nd-dv-kvoet"><span>Morgen een nieuwe vraag</span>'
      + '<button class="nd-dv-link" data-nav="' + x.c.id + '">Meer over ' + x.c.naam + ' &rarr;</button></div>'
      + '</div></section>';
  }
  if(!klaar && DV_DICHT) return '<section class="nd-dv"><div class="nd-dv-kaart nd-dv-dicht-k">' + dvKop(x, false) + '</div></section>';
  var h = '<section class="nd-dv"><div class="nd-dv-kaart">'
    + dvKop(x, true)
    + '<p class="nd-dv-vraag">' + q.v + '</p><div class="nd-dv-opties">';
  var letters = 'ABCDEF';
  for(var i=0;i<q.o.length;i++){
    var cls = 'nd-dv-optie';
    if(klaar){
      if(i === goedIdx) cls += ' goed';
      else if(i === keuze) cls += ' fout';
      else cls += ' uit';
    }
    h += '<button class="' + cls + '"' + (klaar ? ' disabled' : ' onclick="dvKies(' + i + ')"') + '>'
       + q.o[i].t + '</button>';
  }
  h += '</div>';
  if(klaar){
    var goed = keuze === goedIdx;
    h += '<div class="nd-dv-uitleg ' + (goed ? 'goed' : 'fout') + '"><b>' + (goed ? 'Goed!' : 'Net niet.') + '</b> '
       + (!goed && q.o[keuze] && q.o[keuze].w ? q.o[keuze].w + ' ' : '')
       + (q.uitleg || '') + '</div>'
       + '<div class="nd-dv-voet"><span>Morgen staat er een nieuwe vraag klaar.</span>'
       + '<button class="btn klein nd-knop" data-nav="' + x.c.id + '">Meer over ' + x.c.naam + '</button></div>';
  }
  return h + '</div></section>';
}
function vDashboardNieuw(v){
  var lessen = '', nAf = 0, nBezig = 0, nV = totaalVragen(), nG = gemaakt();
  for(var i=0;i<LESSEN.length;i++) lessen += ndLesKaart(LESSEN[i], i);
  for(var j=0;j<PAD.length;j++){ if(ndOndAf(PAD[j])) nAf++; else if(ndOndBezig(PAD[j])) nBezig++; }
  var nCas = 0; for(var c in CASUS) if(CASUS.hasOwnProperty(c)) nCas++;
  var nBeg = 0; for(var g in GLOS) if(GLOS.hasOwnProperty(g)) nBeg++;
  var extra = ndExtraKaart(5, 'Oefentoetsen', 'opdracht', 'Oefenen', 'Toets jezelf per les, per onderwerp of met de eindtoets. Je ziet pas na het inleveren wat goed en fout was.', (window.vpazToetsen ? window.vpazToetsen().length : 0) + ' oefentoetsen', 'data-railnaar="opdrachten"', OPDR_BANNER)
    + ndExtraKaart(2, 'Ziektebeelden', 'hart', 'Naslag', 'Per aandoening de anatomie, de fysiologie en de pathologie op een rij.', ZIEKTEBEELDEN.length + ' ziektebeelden', 'data-railnaar="ziektes"', ZIEKTE_BANNER)
    + ndExtraKaart(1, 'Begrippen', 'lijst', 'Naslag', 'Alle begrippen uit de leesstof, met uitleg. Bewaar wat je lastig vindt.', nBeg + ' begrippen', 'data-railnaar="begrippen"', BEGRIP_BANNER);
  var str = streakNu(), doel = S.streakDoel || 7;
  var pins = pinKaart();
  return '<div class="nd">'
    + '<div class="nd-hoofd">'
      + '<div class="nd-top"><div><p class="kruimel">' + vandaagKop() + '</p><h1>' + groet() + '</h1></div></div>'
      + ndBanner(v)
      + ((!S.instap && instapBestaat()) ? instapKaart() : '')
      + ndSectie('Lessen in dit vak', lessen, false)
      + ndSectie('Meer oefenen en opzoeken', extra, false)
      + (pins ? '<section class="nd-sectie">' + pins + '</section>' : '')
    + '</div>'
    + '<aside class="nd-zij">'
      + '<div class="nd-zoek">' + zoekVak('', 'Zoek een onderdeel of begrip') + '</div>'
      + dvKaart()
      + '<div class="nd-tegels">'
        + ndTegel(ndRing(nAf, PAD.length, nAf, '/' + PAD.length), 'Onderdelen', 'afgerond')
        + ndTegel(ndRing(nBezig, PAD.length, nBezig, '/' + PAD.length), 'Onderdelen', 'bezig')
        + ndTegel(ndRing(nG, nV, nG, 'vragen'), 'Vragen', 'gemaakt')
        + ndTegel(ndRing(str, doel, str, str === 1 ? 'dag' : 'dagen'), 'Dagen op', 'een rij')
      + '</div>'
      + '<div class="nd-stat"><div class="nd-stat-kop"><h2>Jouw statistieken</h2><span class="nd-pil">Deze week</span></div>'
        + '<p class="nd-stat-sub"><b>Vragen per dag</b> &middot; ' + (S.dagN || 0) + ' van je dagdoel van ' + dagdoel() + ' vandaag</p>'
        + ndGrafiek() + '</div>'
      + ndPromo()
    + '</aside>'
  + '</div>';
}


/* ---------------- begrippen en ziektebeelden, elk als eigen pagina ---------------- */
function vBegrippenPagina(){
  return '<div class="ov inst">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<div class="paginakop"><h1>Begrippenlijst</h1>' + pinKnop('pagina', 'begrippen') + '</div>'
    + '<p class="ziekte-kort">De begrippen uit de leesstof, op groep. Klik een begrip aan voor de uitleg.</p>'
    + begrippenKaart(true)
  + '</div>';
}
function vZiektesPagina(){
  return '<div class="ov inst">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Ziektebeelden</h1>'
    + '<p class="ziekte-kort">Alle ziektebeelden uit het leerpad, per groep. Klik er een aan voor de anatomie, de fysiologie en de pathologie.</p>'
    + ziektebeeldenKaart(true)
  + '</div>';
}
/* ---------------- alle leesstof op een rij, als eigen pagina ---------------- */
/* Op de leesstofpagina kun je filteren: alles, wat uit de instaptoets kwam,
   of wat je nog niet hebt afgerond. */
var leesFilter = 'alles';
function instapZwakSet(){
  var uit = {};
  if(S.instap && S.instap.zwak){
    for(var i=0;i<S.instap.zwak.length;i++){
      var c = ondVan(S.instap.zwak[i]);
      if(c) uit[c.id] = true;
    }
  }
  return uit;
}
/* Helemaal gelezen: elke stap van dit onderdeel afgevinkt. */
function leesHelemaal(c){
  var n = (c.lees || []).length;
  if(!n) return false;
  for(var i=0;i<n;i++) if(!(S.leesAf[c.id] || {})[leesKey(c, i)]) return false;
  return true;
}
function leesPast(c, zwak){
  if(leesFilter === 'instap') return !!zwak[c.id];
  /* Op deze pagina gaat het om lezen: wat je uit hebt valt weg, niet wat je
     nog niet allemaal goed hebt beantwoord. */
  if(leesFilter === 'open') return !leesHelemaal(c);
  return true;
}
function leesFilterHTML(aantal){
  var heeft = instapBestaat() && !!(S.instap && S.instap.zwak && S.instap.zwak.length);
  var r = [['alles','Alles']];
  if(heeft) r.push(['instap','Uit je instaptoets']);
  r.push(['open','Nog niet gelezen']);
  var h = '';
  for(var i=0;i<r.length;i++){
    h += '<button class="keusknop' + (leesFilter === r[i][0] ? ' aan' : '') + '" data-leesfilter="' + r[i][0] + '">' + r[i][1] + '</button>';
  }
  /* De knop zegt zelf al waar hij op filtert; alleen bij de instaptoets is
     een regel uitleg nog nuttig. */
  var toel = leesFilter === 'instap'
      ? 'De onderwerpen waarop je in de instaptoets vragen miste.' : '';
  return '<div class="lees-filter"><div class="keusrij">' + h + '</div>'
    + (toel ? '<p class="doeltoel">' + toel + ' ' + aantal + (aantal === 1 ? ' onderdeel' : ' onderdelen') + '.</p>' : '')
    + '</div>';
}
/* ---- alle videos bij elkaar, geordend op les ---- */
function videoBron(c){
  var h = '', i;
  for(i = 0; i < (c.lees || []).length; i++) h += (c.lees[i] || {}).html || '';
  var poster = h.match(/poster="([^"]+)"/);
  var duur = String(c.sub || '').match(/(\d+)\s*minut/);
  return {poster: poster ? poster[1] : '', duur: duur ? duur[1] + ' min' : '', film: h.indexOf('<video') > -1};
}
function isVideo(c){
  return c.soort === 'video' || videoBron(c).film;
}
function vVideosPagina(){
  var h = '<div class="ov inst leespagina videopagina">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Videos</h1>'
    + '<div class="lees-top"><p class="ziekte-kort">Alle videos uit het leerpad bij elkaar, geordend op les. '
    + 'Klik er een aan om hem te bekijken met de kijkwijzer ernaast.</p></div>';
  var totaal = 0, blokken = '', l, o;
  for(l = 0; l < LESSEN.length; l++){
    var L = LESSEN[l], kaarten = '', n = 0;
    for(o = 0; o < L.onderdelen.length; o++){
      var c = L.onderdelen[o];
      if(!isVideo(c)) continue;
      var inf = videoBron(c), af = 0, nStap = (c.lees || []).length, ls;
      for(ls = 0; ls < nStap; ls++) if((S.leesAf[c.id] || {})[leesKey(c, ls)]) af++;
      var bekeken = nStap && af >= nStap;
      n++; totaal++;
      kaarten += '<button class="videokaart' + (bekeken ? ' af' : '') + '" data-lees="' + c.id + '" data-alleenlees="1">'
        + '<span class="videobeeld">'
        + (inf.poster ? '<img src="' + inf.poster + '" alt="" loading="lazy">' : '<span class="videoleeg"></span>')
        + '<span class="videospeel">' + svgIcoon('speel', 20) + '</span>'
        + (inf.duur ? '<em class="videoduur">' + inf.duur + '</em>' : '')
        + '</span>'
        + '<span class="videotekst"><b>' + c.naam + '</b>'
        + (c.sub ? '<small>' + c.sub + '</small>' : '')
        + '<i class="videostand">' + (bekeken ? 'bekeken' : 'nog te bekijken') + '</i></span>'
        + '</button>';
    }
    if(!n) continue;
    blokken += '<section class="lees-blok videogroep">'
      + '<div class="lees-kop"><span class="caps">' + lesIcoon(L, 27) + L.titel + '</span>'
      + '<span class="lees-aantal">' + n + (n === 1 ? ' video' : ' videos') + '</span></div>'
      + '<div class="videorij">' + kaarten + '</div></section>';
  }
  h += totaal ? blokken
     : '<p class="lees-niets">Er staan nog geen videos in het leerpad.</p>';
  return h + '</div>';
}
function vLeesstofPagina(){
  var h = '<div class="ov inst leespagina">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Leesstof</h1>'
    + '<div class="lees-top">'
      + '<p class="ziekte-kort">Alle stof op een rij. Klik een onderdeel aan om het te lezen.</p>'
    + '</div>';
  var zwak = instapZwakSet(), totaal = 0, blokken = '';
  for(var l=0;l<LESSEN.length;l++){
    var L = LESSEN[l], rijen = '', n = 0;
    for(var o=0;o<L.onderdelen.length;o++){
      var c = L.onderdelen[o], lees = !!(c.lees && c.lees.length);
      /* Een onderdeel zonder leesstof hoort hier niet thuis: het staat wel bij
         de opdrachten, want daar hangt zijn oefening aan. */
      if(!lees) continue;
      if(!leesPast(c, zwak)) continue;
      n++;
      /* Het leerpad als route: elk onderdeel is een halte aan een lijn, met een
         stip die vult zodra je het gelezen hebt. */
      var nStap = lees ? c.lees.length : 0, afStap = 0;
      for(var ls=0;ls<nStap;ls++) if((S.leesAf[c.id] || {})[leesKey(c, ls)]) afStap++;
      var leesStand = !lees ? 'nog te vullen'
                : !afStap ? 'nog te lezen'
                : (afStap >= nStap ? 'gelezen' : afStap + ' van ' + nStap);
      var stopKl = !lees ? ' leeg' : (afStap >= nStap ? ' af' : (afStap ? ' bezig' : ''));
      rijen += '<div class="pd-stop' + stopKl + '"><span class="pd-stip"></span>'
        + '<div class="pd-vak">' + (lees ? pinKnop('lees', c.id) : '')
        + '<button class="pd-knop" data-lees="' + c.id + '" data-alleenlees="1"'
        + (lees ? '' : ' disabled') + '>'
        + '<b>' + c.naam + '</b>'
        + (c.sub ? '<small>' + c.sub + '</small>' : '')
        + '<span class="pd-stand">' + leesStand + '</span></button></div></div>';
    }
    if(!n){
      /* Een les zonder onderdelen houdt zijn kop, zodat zichtbaar blijft
         dat het hoofdstuk bestaat en nog gevuld wordt. */
      if(!L.onderdelen.length && leesFilter === 'alles'){
        blokken += '<section class="lees-blok" id="lesblok-' + L.nr + '">'
           + '<div class="lees-kop"><span class="caps">' + lesIcoon(L, 27) + L.titel + '</span>'
           + '<span class="lees-aantal binnenkort">' + svgIcoon('slot', 13) + '<span>komt binnenkort</span></span></div></section>';
      }
      continue;
    }
    totaal += n;
    blokken += '<section class="lees-blok" id="lesblok-' + L.nr + '">'
       + '<div class="lees-kop' + (L.eigenblok ? ' eigen' : '') + '">'
       + (L.eigenblok
           ? '<span class="caps">' + lesIcoon(L, 30) + '<span>' + L.titel
             + '<span class="eigen-sub">' + L.sub + '</span></span></span>'
           : '<span class="caps">' + lesIcoon(L, 27) + L.titel + '</span>')
       + '<span class="lees-aantal">' + pinKnop('leslees', L.nr)
       + n + (n === 1 ? ' onderdeel' : ' onderdelen') + '</span></div>'
       + '<div class="pd-stops">' + rijen + '</div></section>';
  }
  h += leesFilterHTML(totaal);
  if(totaal) h += blokken;
  else if(INH.status !== 'aan') h += '<p class="lees-niets">De stof wordt opgehaald. Blijft dit staan, ververs de pagina dan een keer.</p>';
  else h += '<p class="lees-niets">Hier staat niets onder dit filter. ' + (leesFilter === 'open'
         ? 'Je hebt alles afgerond.' : 'In de instaptoets ging op dit gebied niets mis.') + '</p>';
  return h + '</div>';
}
/* ---------------- de V/Q-schuif: fysiologie om mee te spelen ----------------
   Een longblaasje met een haarvat ernaast. Jij draait aan de lucht en aan het
   bloed en ziet meteen wat er met de gassen en met de saturatie gebeurt. Alle
   getallen zijn benaderingen om het gedrag te laten zien, geen rekenmodel. */
var VQ = {v:85, q:100, o2:false};
/* Mini-simulatie in de leesstof: de druk in de pleuraholte (0 = volle onderdruk,
   100 = gelijk aan de buitenlucht). */
var PS = {p:0};
function psStand(){
  var p = PS.p, t = Math.pow(p / 100, 1.3);
  function mx(a, b){ return Math.round((a + (b - a) * t) * 10) / 10; }
  var ox = 150;
  var A = [198,54, 88,54, 44,98, 44,130, 44,162, 88,206, 198,206];
  var B = [196,92, 142,94, 118,110, 118,130, 118,150, 142,166, 196,168];
  var c = [];
  for(var i=0;i<A.length;i+=2) c.push((ox + mx(A[i], B[i])) + ' ' + mx(A[i+1], B[i+1]));
  var status = (p < 20)
      ? ['De onderdruk is stevig: de long ligt strak tegen de borstwand.', 'var(--goed)']
      : (p < 70)
      ? ['De zuigkracht neemt af: de long begint los te komen van de wand.', 'var(--muted)']
      : ['Vrijwel geen onderdruk meer: de long veert naar zijn kleine vorm. Dit is een pneumothorax, bijvoorbeeld door een wond of een kapot longblaasje.', '#BE3B2E'];
  return {
    longPad: 'M ' + c[0] + ' C ' + c[1] + ', ' + c[2] + ', ' + c[3] + ' C ' + c[4] + ', ' + c[5] + ', ' + c[6] + ' Z',
    luchtOp: (t * 0.95).toFixed(2),
    cm: (function(){ var v = -5 + p * 0.05; if(Math.abs(v) < 0.05) v = 0; return v.toFixed(1); })(),
    status: status,
    longX: ox + mx(130, 165),
    luchtOpTekst: (t > 0.45 ? '1' : '0')
  };
}
function pleuraSim(){
  var ox = 150, st = psStand();
  var wandpad = 'M ' + (ox+200) + ' 36 C ' + (ox+70) + ' 36, ' + (ox+20) + ' 90, ' + (ox+20) + ' 130 C ' + (ox+20) + ' 170, ' + (ox+70) + ' 224, ' + (ox+200) + ' 224';
  return '<div class="pleurasim-blok">'
    + '<div class="pleurasim">'
    + '<div class="ps-links">'
    + '<p>De borstwand trekt naar buiten en de long trekt naar binnen, maar het vochtlaagje laat ze '
    + 'niet los, als twee natte glasplaatjes. Daardoor ontstaat in het spleetje onderdruk: de '
    + 'zuignap die de long tegen de borstwand houdt. Voel het zelf met de schuif.</p>'
        + '<div class="vq-schuif"><label for="ps-schuif"><b>Druk in de pleuraholte</b><span id="ps-waarde">' + st.cm + ' cmH<sub>2</sub>O</span></label>'
    + '<input type="range" id="ps-schuif" min="0" max="100" step="1" value="' + PS.p + '" data-psschuif="1">'
    + '<small>Links: de normale onderdruk. Sleep naar rechts om lucht binnen te laten, tot de druk gelijk is aan de buitenlucht.</small></div>'
    + '<p class="ps-status" id="ps-status" style="color:' + st.status[1] + '">' + st.status[0] + '</p>'
    + '</div>'
    + '<div class="ps-rechts"><figure class="vq-figuur" style="--plaat-ratio:1.05"><div class="plaat-rij">'
    + '<svg viewBox="135 8 250 232" class="vq-plaat" role="img" aria-label="simulatie: hoe minder onderdruk in de pleuraholte, hoe verder de long samenveert">'
    + '<path id="ps-lucht" d="M ' + (ox+198) + ' 48 C ' + (ox+82) + ' 48, ' + (ox+34) + ' 94, ' + (ox+34) + ' 130 C ' + (ox+34) + ' 166, ' + (ox+82) + ' 212, ' + (ox+198) + ' 212 Z" fill="#EFEFEF" opacity="' + st.luchtOp + '"/>'
    + '<path d="' + wandpad + '" fill="none" stroke="#C9BFD2" stroke-width="13" stroke-linecap="round"/>'
    + '<path d="' + wandpad + '" fill="none" stroke="#EDE7F1" stroke-width="7" stroke-linecap="round"/>'
    + '<path id="ps-long" d="' + st.longPad + '" fill="#DCEBF2" stroke="#7E95A8" stroke-width="4"/>'
    + '<text x="' + (ox+100) + '" y="26" font-size="13" text-anchor="middle" fill="#5B5467">borstwand</text>'
    + '<text id="ps-luchttekst" x="' + (ox+70) + '" y="134" font-size="13" fill="#5B5467" opacity="' + st.luchtOpTekst + '">lucht</text>'
    + '<text id="ps-longtekst" x="' + st.longX + '" y="134" font-size="13" text-anchor="middle" fill="#5B5467">long</text>'
    + '</svg></div></figure></div></div></div>';
}
/* Tijdens het slepen werken we alleen de tekening bij; de pagina zelf blijft
   staan, anders verliest de muis het schuifje. */
function psWerkBij(){
  var lng = document.getElementById('ps-long');
  if(!lng) return;
  var st = psStand();
  lng.setAttribute('d', st.longPad);
  var lu = document.getElementById('ps-lucht'); if(lu) lu.setAttribute('opacity', st.luchtOp);
  var lt = document.getElementById('ps-luchttekst'); if(lt) lt.setAttribute('opacity', st.luchtOpTekst);
  var lo = document.getElementById('ps-longtekst'); if(lo) lo.setAttribute('x', st.longX);
  var w = document.getElementById('ps-waarde'); if(w) w.innerHTML = st.cm + ' cmH<sub>2</sub>O';
  var s = document.getElementById('ps-status');
  if(s){ s.textContent = st.status[0]; s.style.color = st.status[1]; }
}
/* ---------- het zuur-base-evenwicht als mini-simulatie ---------- */
var ZB = {v:50};
function zbStand(){
  var vent = 0.5 + ZB.v / 100;                  /* 0.5 = te weinig, 1 = normaal, 1.5 = te veel */
  var co2 = 5.3 / vent;                          /* kPa */
  var ph = 6.1 + Math.log(24 / (0.03 * co2 * 7.5)) / Math.LN10;
  var status = ph < 7.35
    ? ['Respiratoire acidose: er wordt te weinig geademd, CO₂ stapelt zich op en het bloed verzuurt.', 'var(--letop)']
    : ph > 7.45
      ? ['Respiratoire alkalose: er wordt te veel geademd, CO₂ raakt op en het bloed wordt basisch.', 'var(--amber)']
      : ['In balans: de long blaast precies genoeg CO₂ af. De pH blijft tussen 7,35 en 7,45.', 'var(--groen)'];
  return {co2: co2, ph: ph, status: status, x: zbX(ph),
    phT: ph.toFixed(2).replace('.', ','),
    co2T: co2.toFixed(1).replace('.', ',') + ' kPa'};
}
function zbX(ph){
  var p = Math.max(7.0, Math.min(7.8, ph));
  return 50 + (p - 7.0) / 0.8 * 360;
}
function zuurBaseSim(){
  var st = zbStand();
  return '<div class="pleurasim-blok"><div class="pleurasim zb-sim">'
    + '<div class="ps-links">'
    + '<p>CO<sub>2</sub> is niet alleen afval: opgelost in bloed vormt het koolzuur en bepaalt het mee de pH. '
    + 'De long regelt de pH van minuut tot minuut door meer of minder CO<sub>2</sub> af te blazen; de nier '
    + 'regelt langzaam bij met bicarbonaat. Probeer het zelf:</p>'
    + '<div class="vq-schuif"><label for="zb-schuif"><b>Hoeveel wordt er geademd?</b><span id="zb-waarde">CO<sub>2</sub> ' + st.co2T + '</span></label>'
    + '<input type="range" id="zb-schuif" min="0" max="100" step="1" value="' + ZB.v + '" data-zbschuif="1">'
    + '<small>Midden: normale ademhaling. Sleep naar links voor te weinig ademen, naar rechts voor te veel.</small></div>'
    + '<p class="ps-status" id="zb-status" style="color:' + st.status[1] + '">' + st.status[0] + '</p>'
    + '</div>'
    + '<div class="ps-rechts"><figure class="vq-figuur" style="--plaat-ratio:1.9"><div class="plaat-rij">'
    + '<svg viewBox="20 10 420 220" preserveAspectRatio="xMidYMin meet" class="vq-plaat" role="img" aria-label="een pH-meter: te weinig ademen schuift de wijzer naar zuur, te veel ademen naar basisch">'
    + '<text x="230" y="40" font-size="13" text-anchor="middle" fill="#5B5467">de pH van het bloed</text>'
    + '<rect x="50" y="120" width="157.5" height="26" fill="#F2D7DC"/>'
    + '<rect x="207.5" y="120" width="45" height="26" fill="#E3EEE4"/>'
    + '<rect x="252.5" y="120" width="157.5" height="26" fill="#F5ECD9"/>'
    + '<rect x="50" y="120" width="360" height="26" fill="none" stroke="#D2CCD8" stroke-width="1.5" rx="4"/>'
    + '<text x="128" y="166" font-size="11.5" text-anchor="middle" fill="#9E4256">zuur</text>'
    + '<text x="230" y="166" font-size="11.5" text-anchor="middle" fill="#396843">normaal</text>'
    + '<text x="332" y="166" font-size="11.5" text-anchor="middle" fill="#A8791C">basisch</text>'
    + '<text x="207.5" y="112" font-size="10.5" text-anchor="middle" fill="#8C8A85">7,35</text>'
    + '<text x="252.5" y="112" font-size="10.5" text-anchor="middle" fill="#8C8A85">7,45</text>'
    + '<g id="zb-wijzer" transform="translate(' + st.x.toFixed(1) + ' 0)">'
    + '<path d="M0 121 L-7 104 L7 104 Z" fill="#4C2E52"/>'
    + '<text x="0" y="92" font-size="16" font-weight="700" text-anchor="middle" fill="#4C2E52">' + st.phT + '</text></g>'
    + '<text id="zb-co2tekst" x="230" y="204" font-size="12.5" text-anchor="middle" fill="#5B5467">CO<tspan font-size="9" dy="3">2</tspan><tspan dy="-3"> in het bloed: ' + st.co2T + '</tspan></text>'
    + '</svg></div></figure></div></div></div>';
}
function zbWerkBij(){
  var w = document.getElementById('zb-wijzer');
  if(!w) return;
  var st = zbStand();
  w.setAttribute('transform', 'translate(' + st.x.toFixed(1) + ' 0)');
  w.querySelector('text').textContent = st.phT;
  var c = document.getElementById('zb-co2tekst');
  if(c){ var ts = c.querySelectorAll('tspan'); if(ts.length > 1) ts[1].textContent = ' in het bloed: ' + st.co2T; }
  var v = document.getElementById('zb-waarde'); if(v) v.innerHTML = 'CO<sub>2</sub> ' + st.co2T;
  var s = document.getElementById('zb-status');
  if(s){ s.textContent = st.status[0]; s.style.color = st.status[1]; }
}
/* ---------- de dissociatiecurve als mini-simulatie ----------
   Voor elke factor een schuif. Twee vaste punten op de curve laten zien waar
   het om gaat: wat het bloed in de longen oplaadt, en wat het in het weefsel
   weer afgeeft. Dat verschil is de afgifte, en die verandert mee. */
var DS_NORM = {temp:37, ph:7.4, co2:5.3, dpg:1};
var DS = {temp:37, ph:7.4, co2:5.3, dpg:1};
var DS_P50 = 3.6;
function dsP50(){
  /* Bohr: een lagere pH en meer warmte duwen de P50 omhoog, dus de curve naar
     rechts. De getallen zijn vereenvoudigd maar lopen de goede kant op. */
  var p = DS_P50;
  p *= Math.pow(10, -0.48 * (DS.ph - DS_NORM.ph));
  p *= Math.pow(10, 0.031 * (DS.temp - DS_NORM.temp));
  p *= Math.pow(10, 0.030 * (DS.co2 - DS_NORM.co2));
  p *= 1 + 0.30 * (DS.dpg - 1);
  return Math.max(1.2, Math.min(8.5, p));
}
function dsSat(kpa, p50){
  var n = 2.7;
  var m = Math.pow(Math.max(kpa, 0.01), n);
  return 100 * m / (m + Math.pow(p50 || DS_P50, n));
}
function dsX(kpa){ return 56 + (kpa / 13.3) * (416 - 56); }
function dsY(sat){ return 325 - (sat / 100) * (325 - 26); }
function dsPad(p50){
  var pad = '';
  for(var k = 0; k <= 13.3; k += 0.2)
    pad += (pad ? ' L ' : 'M ') + dsX(k).toFixed(1) + ' ' + dsY(dsSat(k, p50)).toFixed(1);
  return pad;
}
function dsKomma(x, n){ return x.toFixed(n).replace('.', ','); }
function dsNiets(){
  return DS.temp === DS_NORM.temp && DS.ph === DS_NORM.ph
      && DS.co2 === DS_NORM.co2 && DS.dpg === DS_NORM.dpg;
}
var DS_SCHUIVEN = [
  {k:'temp', t:'Temperatuur',                   min:34,   max:41,   stap:0.5,  dec:1,
   een:' &deg;C', links:'onderkoeling', rechts:'koorts, inspanning'},
  {k:'ph',   t:'Zuurgraad (pH)',                min:7.2,  max:7.6,  stap:0.02, dec:2,
   een:'', links:'acidose', rechts:'alkalose'},
  {k:'co2',  t:'Koolzuurgas (pCO<sub>2</sub>)', min:3,    max:9,    stap:0.1,  dec:1,
   een:' kPa', links:'hyperventilatie', rechts:'ophoping'},
  {k:'dpg',  t:'2,3-DPG',                      min:0.5,  max:1.5,  stap:0.1,  dec:1,
   een:'&times;', links:'weinig', rechts:'veel'}
];
function dsWaarde(s){
  var op = Math.abs(DS[s.k] - DS_NORM[s.k]) < (s.stap / 2);
  if(s.k === 'dpg'){
    var d = DS.dpg;
    return dsKomma(d, 1) + '&times; ' + (op ? 'normaal' : (d > 1 ? 'veel' : 'weinig'));
  }
  return dsKomma(DS[s.k], s.dec) + s.een + (op ? ' &middot; normaal' : '');
}
/* Welke factor duwt welke kant op? Twee factoren kunnen elkaar opheffen:
   koorts duwt naar rechts, een hoge pH naar links. Staat de curve dan stil,
   dan is dat geen fout maar het netto resultaat, en dat zeggen we erbij. */
function dsKrachten(){
  var r = [], i;
  var los = [
    ['de temperatuur', 0.031 * (DS.temp - DS_NORM.temp)],
    ['de pH', -0.48 * (DS.ph - DS_NORM.ph)],
    ['het koolzuurgas', 0.030 * (DS.co2 - DS_NORM.co2)],
    ['het 2,3-DPG', Math.log(1 + 0.30 * (DS.dpg - 1)) / Math.LN10]
  ];
  for(i=0;i<los.length;i++)
    if(Math.abs(los[i][1]) > 0.004) r.push({naam:los[i][0], kant:(los[i][1] > 0 ? 'rechts' : 'links')});
  return r;
}
function dsHoofd(t){ return t.charAt(0).toUpperCase() + t.slice(1); }
function dsLijst(a){
  if(!a.length) return '';
  if(a.length === 1) return a[0];
  return a.slice(0, -1).join(', ') + ' en ' + a[a.length - 1];
}
function dsKant(kr, kant){
  var r = [], i;
  for(i=0;i<kr.length;i++) if(kr[i].kant === kant) r.push(kr[i].naam);
  return r;
}
function dsStand(){
  var p50 = dsP50(), v = p50 - DS_P50, kr = dsKrachten();
  var re = dsKant(kr, 'rechts'), li = dsKant(kr, 'links');
  var tegen = '';
  if(Math.abs(v) <= 0.15){
    if(re.length && li.length)
      return {kant:'normaal', kleur:'var(--muted)',
        zin: dsHoofd(dsLijst(re)) + ' duw' + (re.length > 1 ? 'en' : 't') + ' de curve naar rechts, '
           + dsLijst(li) + ' naar links. '
           + (kr.length > 2 ? 'Samen heffen ze' : 'Die twee heffen') + ' elkaar op, dus de curve blijft waar hij is.'};
    if(kr.length)
      return {kant:'normaal', kleur:'var(--muted)',
        zin:'De verschuiving is nog zo klein dat de curve vrijwel op zijn plek blijft. Schuif verder en kijk wanneer je het ziet.'};
    return {kant:'normaal', kleur:'var(--muted)',
      zin:'De curve ligt op zijn normale plek. Verschuif een factor en kijk welke kant hij op gaat.'};
  }
  if(v > 0){
    if(li.length) tegen = ' ' + dsHoofd(dsLijst(li)) + ' werk' + (li.length > 1 ? 'en' : 't')
      + ' de andere kant op, maar ' + dsLijst(re) + (re.length > 1 ? ' wegen' : ' weegt') + ' zwaarder.';
    return {kant:'naar rechts', kleur:'var(--accent)',
      zin:'De curve ligt naar rechts: hemoglobine laat de zuurstof makkelijker los, dus het weefsel krijgt er meer van.' + tegen};
  }
  if(re.length) tegen = ' ' + dsHoofd(dsLijst(re)) + ' werk' + (re.length > 1 ? 'en' : 't')
    + ' de andere kant op, maar ' + dsLijst(li) + (li.length > 1 ? ' wegen' : ' weegt') + ' zwaarder.';
  return {kant:'naar links', kleur:'var(--accent)',
    zin:'De curve ligt naar links: hemoglobine houdt de zuurstof steviger vast, dus het weefsel komt er moeilijker bij.' + tegen};
}
/* De tekening zelf. We zetten hem in een keer opnieuw neer: dat scheelt een
   rij losse ids en houdt alles bij elkaar. */
function dsSvgInhoud(){
  var p50 = dsP50(), st = dsStand(), s = '', i;
  /* assen en ijkpunten */
  s += '<line x1="56" y1="26" x2="56" y2="325" stroke="#D2CCD8" stroke-width="1.5"/>'
     + '<line x1="56" y1="325" x2="424" y2="325" stroke="#D2CCD8" stroke-width="1.5"/>'
     + '<line x1="56" y1="' + dsY(90) + '" x2="416" y2="' + dsY(90) + '" stroke="#D2CCD8" stroke-width="1.2" stroke-dasharray="4 5"/>';
  var ticks = [0, 4, 8, 12];
  for(i=0;i<ticks.length;i++)
    s += '<text x="' + dsX(ticks[i]) + '" y="343" font-size="11" text-anchor="middle" fill="#8C8A85">' + ticks[i] + '</text>';
  s += '<text x="236" y="359" font-size="11.5" text-anchor="middle" fill="#5B5467">zuurstofdruk (kPa)</text>'
     + '<text x="52" y="30" font-size="11" text-anchor="end" fill="#8C8A85">100%</text>'
     + '<text x="52" y="' + (dsY(90) + 4) + '" font-size="11" text-anchor="end" fill="#8C8A85">90%</text>'
     + '<text x="52" y="329" font-size="11" text-anchor="end" fill="#8C8A85">0%</text>';
  /* de normale curve, en daarnaast waar hij nu ligt */
  s += '<path d="' + dsPad(DS_P50) + '" fill="none" stroke="#C9C4D2" stroke-width="2.5" stroke-linecap="round"/>'
     + '<path d="' + dsPad(p50) + '" fill="none" stroke="#39569B" stroke-width="3" stroke-linecap="round"/>';
  s += '<text x="416" y="285" font-size="12" font-weight="700" text-anchor="end" fill="#39569B">' + st.kant + '</text>'
     + '<text x="416" y="302" font-size="11" text-anchor="end" fill="#8C8A85">'
     + (dsNiets() ? 'schuif een factor en de curve komt los' : 'de grijze curve is normaal') + '</text>';
  return s;
}
/* ---------- de P50 als mini-simulatie ----------
   Dezelfde opzet als hierboven, maar omgekeerd: je zet het getal en ziet welke
   curve daarbij hoort. De P50 is de zuurstofdruk waarbij de helft bezet is. */
var P5 = {p:3.6};
var P5_NORM = 3.6;
function p5Stand(){
  var v = P5.p - P5_NORM;
  if(v > 0.25) return {kant:'naar rechts', kleur:'var(--accent)',
    zin:'Er is nu veel druk nodig voordat het hemoglobine half vol zit. Dat hoort bij bloed dat de zuurstof makkelijk loslaat, en dus bij een curve naar rechts.'};
  if(v < -0.25) return {kant:'naar links', kleur:'var(--accent)',
    zin:'Al bij weinig druk zit het hemoglobine half vol. Dat hoort bij bloed dat de zuurstof stevig vasthoudt, en dus bij een curve naar links.'};
  return {kant:'normaal', kleur:'var(--muted)',
    zin:'Normaal zit hemoglobine bij 3,6 kPa half vol. Schuif het getal en kijk hoe de curve meeschuift.'};
}
function p5SvgInhoud(){
  var p = P5.p, st = p5Stand(), s = '', i;
  var xp = dsX(p), y50 = dsY(50);
  s += '<line x1="56" y1="26" x2="56" y2="325" stroke="#D2CCD8" stroke-width="1.5"/>'
     + '<line x1="56" y1="325" x2="424" y2="325" stroke="#D2CCD8" stroke-width="1.5"/>'
     + '<line x1="56" y1="' + y50 + '" x2="416" y2="' + y50 + '" stroke="#D2CCD8" stroke-width="1.2" stroke-dasharray="4 5"/>';
  var ticks = [0, 4, 8, 12];
  for(i=0;i<ticks.length;i++)
    s += '<text x="' + dsX(ticks[i]) + '" y="343" font-size="11" text-anchor="middle" fill="#8C8A85">' + ticks[i] + '</text>';
  s += '<text x="236" y="359" font-size="11.5" text-anchor="middle" fill="#5B5467">zuurstofdruk (kPa)</text>'
     + '<text x="52" y="30" font-size="11" text-anchor="end" fill="#8C8A85">100%</text>'
     + '<text x="52" y="' + (y50 + 4) + '" font-size="11" text-anchor="end" fill="#8C8A85">50%</text>'
     + '<text x="52" y="329" font-size="11" text-anchor="end" fill="#8C8A85">0%</text>';
  /* waar de normale curve de helft haalt, als vast ijkpunt */
  s += '<path d="' + dsPad(P5_NORM) + '" fill="none" stroke="#C9C4D2" stroke-width="2.5" stroke-linecap="round"/>'
     + '<line x1="' + dsX(P5_NORM) + '" y1="' + y50 + '" x2="' + dsX(P5_NORM) + '" y2="325" stroke="#C9C4D2" stroke-width="1.2" stroke-dasharray="3 4"/>'
     + '<circle cx="' + dsX(P5_NORM) + '" cy="' + y50 + '" r="5" fill="#C9C4D2"/>';
  /* en waar hij nu de helft haalt */
  s += '<path d="' + dsPad(p) + '" fill="none" stroke="#39569B" stroke-width="3" stroke-linecap="round"/>'
     + '<line x1="' + xp.toFixed(1) + '" y1="' + y50 + '" x2="' + xp.toFixed(1) + '" y2="325" stroke="#4C2E52" stroke-width="1.4" stroke-dasharray="3 4"/>'
     + '<circle cx="' + xp.toFixed(1) + '" cy="' + y50 + '" r="6.5" fill="#4C2E52" stroke="#fff" stroke-width="2.5"/>';
  s += '<text x="416" y="285" font-size="12" font-weight="700" text-anchor="end" fill="#39569B">' + st.kant + '</text>'
     + '<text x="416" y="302" font-size="11" text-anchor="end" fill="#8C8A85">'
     + (Math.abs(p - P5_NORM) < 0.05 ? 'de helft bezet bij 3,6 kPa' : 'de grijze curve is normaal') + '</text>';
  return s;
}
function p5Waarde(){
  var op = Math.abs(P5.p - P5_NORM) < 0.05;
  return dsKomma(P5.p, 1) + ' kPa &middot; ' + Math.round(P5.p * 7.5) + ' mmHg'
       + (op ? ' &middot; normaal' : '');
}
function p50Sim(){
  var st = p5Stand();
  var pct = ((P5_NORM - 2) / (6 - 2)) * 100;
  return '<div class="pleurasim-blok"><div class="pleurasim diss-sim">'
    + '<div class="ps-links">'
    + '<p>De curve kan naar links of naar rechts liggen, maar die ligging kun je niet '
    + 'rechtstreeks meten. Een specifiek punt wel: de druk waarbij precies de helft van de '
    + 'bindingsplaatsen bezet is. Dat is de P50. Bij een gezonde volwassene, met een temperatuur '
    + 'van 37 &deg;C en een pH van 7,40, ligt die op 3,6 kPa (27 mmHg). In de grafiek lees je '
    + 'datzelfde punt af: daar kruist de curve de 50%-lijn.</p>'
    + '<p>En dat ene punt zegt genoeg over de rest. Was er meer druk nodig om half vol te raken, '
    + 'dan ligt de hele curve naar rechts. Was er minder druk nodig, dan ligt hij naar links. '
    + 'Schuif het getal en kijk hoe de curve meeschuift.</p>'
    + '<p>Met zuurstofdruk wordt de PO<sub>2</sub>' + info('po2')
    + ' bedoeld: de druk van de zuurstof die los in '
    + 'het plasma is opgelost. Dat is maar een klein deel van alle zuurstof in het bloed, want '
    + 'het meeste zit gebonden aan hemoglobine. Toch bepaalt juist dat kleine deel de binding: '
    + 'die opgeloste zuurstof duwt zich op het hemoglobine, en hoe hoger de druk, hoe voller het '
    + 'raakt.</p>'
    + '<div class="ds-schuiven"><div class="ds-schuif ds-factor">'
    + '<label for="p5-schuif"><b>P50</b><span id="p5-waarde">' + p5Waarde() + '</span></label>'
    + '<div class="ds-baan">'
    + '<input type="range" id="p5-schuif" min="2" max="6" step="0.1" value="' + P5.p + '" data-p5schuif="1">'
    + '<i class="ds-nul" style="left:calc(9px + ' + pct.toFixed(1) + '% - ' + (pct * 0.18).toFixed(2) + 'px)"></i>'
    + '</div>'
    + '<small><span>houdt vast</span><span>laat los</span></small>'
    + '</div></div>'
    + '<p class="ps-status" id="p5-status" style="color:' + st.kleur + '">' + st.zin + '</p>'
    + '</div>'
    + '<div class="ps-rechts"><figure class="vq-figuur" style="--plaat-ratio:1.15"><div class="plaat-rij">'
    + '<svg id="p5-svg" viewBox="20 2 420 366" class="vq-plaat ds-plaat" role="img" aria-label="de '
    + 'dissociatiecurve met de P50: de zuurstofdruk waarbij de helft van het hemoglobine bezet is, '
    + 'naast de normale curve">'
    + p5SvgInhoud()
    + '</svg></div></figure></div></div>'
    + '<p class="ds-knoprij"><button class="btn sec klein" data-p5reset="1">Reset</button></p>'
    + '</div>';
}
function p5WerkBij(){
  var sv = document.getElementById('p5-svg');
  if(!sv) return;
  sv.innerHTML = p5SvgInhoud();
  var w = document.getElementById('p5-waarde'); if(w) w.innerHTML = p5Waarde();
  var st = p5Stand(), e = document.getElementById('p5-status');
  if(e){ e.textContent = st.zin; e.style.color = st.kleur; }
}
function p5Reset(){ P5.p = P5_NORM; render(); }
function dissSim(){
  var st = dsStand(), i;
  var schuiven = '';
  for(i=0;i<DS_SCHUIVEN.length;i++){
    var sc = DS_SCHUIVEN[i];
    var pct = ((DS_NORM[sc.k] - sc.min) / (sc.max - sc.min)) * 100;
    schuiven += '<div class="ds-schuif ds-factor">'
      + '<label for="ds-' + sc.k + '"><b>' + sc.t + '</b>'
      + '<span id="ds-w-' + sc.k + '">' + dsWaarde(sc) + '</span></label>'
      + '<div class="ds-baan">'
      + '<input type="range" id="ds-' + sc.k + '" min="' + sc.min + '" max="' + sc.max + '" '
      + 'step="' + sc.stap + '" value="' + DS[sc.k] + '" data-dsschuif="' + sc.k + '">'
      + '<i class="ds-nul" style="left:calc(9px + ' + pct.toFixed(1) + '% - ' + (pct * 0.18).toFixed(2) + 'px)"></i>'
      + '</div>'
      + '<small><span>' + sc.links + '</span><span>' + sc.rechts + '</span></small>'
      + '</div>';
  }
  return '<div class="pleurasim-blok"><div class="pleurasim diss-sim">'
    + '<div class="ps-links">'
    + '<p>De verzadiging van hemoglobine volgt geen rechte lijn maar een S-vorm, en die S ligt '
    + 'niet vast. Schuif een van de vier factoren: de hele curve kantelt dan naar links of naar '
    + 'rechts. De grijze curve blijft als normaal staan, zodat je ziet hoe ver hij opschuift. De '
    + 'schuiven staan hier los van elkaar; in een pati&euml;nt sleept een stijgende pCO<sub>2</sub> '
    + 'de pH mee omlaag, dus in het echt bewegen die twee samen.</p>'
    + '<div class="ds-schuiven">' + schuiven + '</div>'
    + '<p class="ps-status" id="ds-status" style="color:' + st.kleur + '">' + st.zin + '</p>'
    + '</div>'
    + '<div class="ps-rechts"><figure class="vq-figuur" style="--plaat-ratio:1.15"><div class="plaat-rij">'
    + '<svg id="ds-svg" viewBox="20 2 420 366" class="vq-plaat ds-plaat" role="img" aria-label="de '
    + 'dissociatiecurve: saturatie tegen zuurstofdruk, met de normale en de verschoven curve, en de '
    + 'afgifte tussen de longen en het weefsel">'
    + dsSvgInhoud()
    + '</svg></div></figure></div></div>'
    + '<p class="ds-knoprij"><button class="btn sec klein" data-dsreset="1">Reset</button></p>'
    + '</div>';
}
/* Tijdens het schuiven tekenen we niet de hele pagina opnieuw: dan laat de
   schuif los onder je vinger. Alleen de tekening en de getallen lopen mee. */
function dsWerkBij(){
  var sv = document.getElementById('ds-svg');
  if(!sv) return;
  sv.innerHTML = dsSvgInhoud();
  var st = dsStand(), i;
  var stt = document.getElementById('ds-status');
  if(stt){ stt.innerHTML = st.zin; stt.style.color = st.kleur; }
  for(i=0;i<DS_SCHUIVEN.length;i++){
    var w = document.getElementById('ds-w-' + DS_SCHUIVEN[i].k);
    if(w) w.innerHTML = dsWaarde(DS_SCHUIVEN[i]);
  }
}
function dsReset(){
  for(var k in DS_NORM) if(Object.prototype.hasOwnProperty.call(DS_NORM, k)) DS[k] = DS_NORM[k];
  render();
}

function vqGetal(x){ return Math.round(x); }
function vqVerhouding(){
  var v = VQ.v / 100, q = VQ.q / 100;
  if(q <= 0.001) return (v <= 0.001) ? 0 : 99;
  return v / q;
}
function vqPio2(){ return VQ.o2 ? 430 : 150; }
function vqPao2(){
  var r = vqVerhouding(), pi = vqPio2();
  if(VQ.q <= 0 && VQ.v <= 0) return 45;
  if(VQ.v <= 0) return 40;                     /* geen lucht: het blijft veneus */
  if(VQ.q <= 0) return pi;                     /* geen bloed: het blijft ingeademde lucht */
  return 40 + (pi - 40) * (r / (r + 0.6));
}
function vqPaco2(){
  var r = vqVerhouding();
  if(VQ.v <= 0) return 46;
  if(VQ.q <= 0) return 0;
  if(r <= 0.85) return 46 - 6 * (r / 0.85);
  return 40 * Math.pow(0.85 / r, 0.9);
}
/* Een vereenvoudigde dissociatiecurve: rond de 26 mmHg zit de knik. */
function vqSat(p){
  var x = Math.pow(Math.max(p, 1), 2.7);
  return 100 * x / (x + Math.pow(26, 2.7));
}
function vqToestand(){
  if(VQ.v <= 0 && VQ.q <= 0) return {k:'stil', t:'Stil gebied', u:'Geen lucht en geen bloed. Hier gebeurt niets.'};
  if(VQ.q <= 0) return {k:'dood', t:'Dode ruimte', u:'Lucht zonder bloed. Deze ademteug is verspild: er is niemand om de zuurstof aan af te geven. Denk aan een longembolie.'};
  if(VQ.v <= 0) return {k:'shunt', t:'Shunt', u:'Bloed zonder lucht. Het bloed stroomt er net zo veneus weer uit als het binnenkwam. Denk aan een dichtgevallen kwab of een volgelopen longblaasje.'};
  var r = vqVerhouding();
  if(r < 0.5) return {k:'laag', t:'Lage V/Q', u:'Te weinig lucht bij te veel bloed. Het bloed krijgt niet genoeg mee, maar er komt nog wel lucht: extra zuurstof helpt hier dus wel.'};
  if(r <= 1.3) return {k:'goed', t:'Mooi gematcht', u:'Lucht en bloed komen in dezelfde hoeveelheid langs. Zo hoort het: het bloed gaat er vrijwel verzadigd uit.'};
  return {k:'hoog', t:'Hoge V/Q', u:'Veel lucht bij weinig bloed. In het blaasje lijkt het bijna op buitenlucht, maar er is nauwelijks bloed om het aan mee te geven.'};
}
var VQ_VOORBEELD = [
  {k:'normaal', t:'Gezond', v:85, q:100, u:'De gewone verhouding, ongeveer 0,85.'},
  {k:'atelectase', t:'Atelectase', v:0, q:100, u:'De kwab is dichtgevallen, het bloed stroomt gewoon door.'},
  {k:'pneumonie', t:'Pneumonie', v:25, q:100, u:'Het blaasje loopt vol; er komt nog wat lucht bij, maar veel te weinig.'},
  {k:'bronchospasme', t:'Bronchospasme', v:40, q:95, u:'De luchtweg knijpt dicht, het bloed blijft komen.'},
  {k:'embolie', t:'Longembolie', v:90, q:5, u:'Het stolsel sluit de toevoer af; de lucht komt nog wel.'},
  {k:'hpv', t:'Na vaatvernauwing', v:25, q:35, u:'De long knijpt de vaten dicht in het slecht geventileerde deel. De verhouding klopt weer beter.'}
];
function vqSchuif(naam, label, waarde, uitleg){
  return '<div class="vq-schuif"><label for="vq-' + naam + '"><b>' + label + '</b><span>' + waarde + '%</span></label>'
    + '<input type="range" id="vq-' + naam + '" min="0" max="100" step="5" value="' + waarde + '" data-vqschuif="' + naam + '">'
    + '<small>' + uitleg + '</small></div>';
}
function vqTekening(){
  var v = VQ.v / 100, q = VQ.q / 100;
  var sat = (VQ.q <= 0) ? null : vqSat(vqPao2());
  var buis = 4 + v * 16;                      /* hoe wijd de luchtweg openstaat */
  var vat = 4 + q * 14;                       /* hoe vol het haarvat stroomt */
  var blaas = 30 + v * 16;                    /* hoe ver het blaasje openstaat */
  var kleur = (sat === null) ? '#B9B2BE' : (sat >= 94 ? '#C0392B' : sat >= 85 ? '#B5565A' : sat >= 75 ? '#8E5A79' : '#5B4B8A');
  var lucht = VQ.o2 ? '#8FC7E8' : '#CFE3F2';
  return '<svg class="vq-svg" viewBox="0 0 320 180" role="img" aria-label="Een longblaasje met de luchtweg erboven en het haarvat eronder">'
    + '<rect x="0" y="0" width="320" height="180" fill="none"/>'
    /* luchtweg */
    + '<path d="M20 ' + (40 - buis/2) + ' H120 V' + (40 + buis/2) + ' H20 Z" fill="' + lucht + '"/>'
    + (v > 0 ? '<circle cx="60" cy="40" r="3.5" fill="' + lucht + '" stroke="#9FC4DC"/>' : '')
    /* blaasje */
    + '<circle cx="168" cy="52" r="' + blaas + '" fill="' + lucht + '" stroke="#9FC4DC" stroke-width="2"/>'
    + '<text x="168" y="50" text-anchor="middle" font-size="11" fill="#6C6577">zuurstof</text>'
    + '<text x="168" y="68" text-anchor="middle" font-size="16" font-weight="600" fill="#44405A">' + vqGetal(vqPao2()) + '</text>'
    /* haarvat */
    + '<rect x="20" y="' + (132 - vat/2) + '" width="280" height="' + vat + '" rx="' + Math.min(9, vat/2) + '" fill="' + kleur + '" opacity="' + (q > 0 ? 1 : 0.15) + '"/>'
    + (q > 0 ? '<circle cx="250" cy="132" r="' + Math.max(3, vat/2 - 1) + '" fill="' + kleur + '"/>' : '')
    /* pijl van blaasje naar vat */
    + ((v > 0 && q > 0) ? '<path d="M168 ' + (52 + blaas) + ' V' + (132 - vat/2 - 4) + '" stroke="#9FC4DC" stroke-width="2" stroke-dasharray="4 4"/>' : '')
    + '<text x="20" y="18" font-size="11" fill="#6C6577">lucht in</text>'
    + '<text x="20" y="162" font-size="11" fill="#6C6577">bloed in</text>'
    + '<text x="300" y="162" font-size="11" fill="#6C6577" text-anchor="end">bloed uit</text>'
    + '</svg>';
}
function vqMeters(){
  var sat = (VQ.q <= 0) ? null : vqSat(vqPao2());
  var r = vqVerhouding();
  var rt = (VQ.q <= 0) ? 'oneindig' : (VQ.v <= 0 ? '0' : (Math.round(r * 100) / 100).toString().replace('.', ','));
  return '<div class="vq-meters">'
    + '<div><span class="caps">V/Q</span><b>' + rt + '</b></div>'
    + '<div><span class="caps">Zuurstof in het blaasje</span><b>' + vqGetal(vqPao2()) + '</b><small>mmHg</small></div>'
    + '<div><span class="caps">Koolzuurgas in het blaasje</span><b>' + vqGetal(vqPaco2()) + '</b><small>mmHg</small></div>'
    + '<div><span class="caps">Bloed dat eruit komt</span><b>' + (sat === null ? 'geen' : vqGetal(sat) + '%') + '</b>' + (sat === null ? '<small>er stroomt niets</small>' : '<small>saturatie</small>') + '</div>'
    + '</div>';
}
function vqZuurstofRegel(){
  var zonder, met, oud = VQ.o2;
  VQ.o2 = false; zonder = (VQ.q <= 0) ? null : vqSat(vqPao2());
  VQ.o2 = true;  met    = (VQ.q <= 0) ? null : vqSat(vqPao2());
  VQ.o2 = oud;
  if(zonder === null) return 'Er stroomt hier geen bloed, dus de zuurstofkraan verandert niets aan de saturatie.';
  var winst = met - zonder;
  if(winst < 1) return 'Zuurstof geven levert hier vrijwel niets op: ' + vqGetal(zonder) + '% wordt ' + vqGetal(met) + '%. Het bloed komt immers nooit langs verse lucht. Dat is het handelsmerk van een shunt.';
  if(winst < 6) return 'Zuurstof geven helpt een beetje: ' + vqGetal(zonder) + '% wordt ' + vqGetal(met) + '%.';
  return 'Zuurstof geven helpt hier goed: ' + vqGetal(zonder) + '% wordt ' + vqGetal(met) + '%. Er komt nog lucht binnen, dus die extra zuurstof bereikt het bloed.';
}
function vVqLab(){
  var t = vqToestand();
  var kn = '';
  for(var i=0;i<VQ_VOORBEELD.length;i++){
    var vb = VQ_VOORBEELD[i], aan = (VQ.v === vb.v && VQ.q === vb.q);
    kn += '<button class="keusknop' + (aan ? ' aan' : '') + '" data-vqvoorbeeld="' + vb.k + '">' + vb.t + '</button>';
  }
  return '<div class="ov inst vqlab">'
    + '<p class="kruimel"><button class="terug-link" data-railnaar="opdrachten">' + svgIcoon('pijl', 14) + ' Opdrachten</button></p>'
    + '<h1>De V/Q-schuif</h1>'
    + '<p class="ziekte-kort">E&eacute;n longblaasje met het haarvat eronder. Draai aan de lucht en aan het bloed en kijk wat er gebeurt. '
      + 'Alles wat je bij shunt, lage V/Q en dode ruimte moet weten, zie je hier bewegen.</p>'
    + '<div class="vq-grid">'
      + '<div class="vq-beeld">' + vqTekening()
        + '<div class="vq-oordeel ' + t.k + '"><span class="caps">' + t.t + '</span><p>' + t.u + '</p></div>'
      + '</div>'
      + '<div class="vq-bedien">'
        + vqSchuif('v', 'Lucht die binnenkomt', VQ.v, 'De ventilatie van dit stukje long.')
        + vqSchuif('q', 'Bloed dat langsstroomt', VQ.q, 'De perfusie van hetzelfde stukje.')
        + '<div class="vq-knop"><button class="keusknop' + (VQ.o2 ? ' aan' : '') + '" data-vqo2="1">'
          + (VQ.o2 ? 'Zuurstofkraan staat open' : 'Zet de zuurstofkraan open') + '</button></div>'
        + '<p class="vq-o2tekst">' + vqZuurstofRegel() + '</p>'
      + '</div>'
    + '</div>'
    + vqMeters()
    + '<div class="vq-voorbeelden"><span class="caps">Probeer een situatie</span><div class="keusrij">' + kn + '</div>'
      + '<p class="doeltoel">' + (function(){
          for(var z=0;z<VQ_VOORBEELD.length;z++) if(VQ_VOORBEELD[z].v === VQ.v && VQ_VOORBEELD[z].q === VQ.q) return VQ_VOORBEELD[z].u;
          return 'Of schuif zelf iets in tussen deze uitersten.';
        })() + '</p></div>'
    + '<div class="vq-les"><span class="caps">Wat je hieraan overhoudt</span><ul>'
      + '<li>Lucht zonder bloed is <b>dode ruimte</b>: verspilde ademteug, geen lage saturatie.</li>'
      + '<li>Bloed zonder lucht is <b>shunt</b>: wel een lage saturatie, en zuurstof geven helpt nauwelijks.</li>'
      + '<li>Daartussen ligt <b>lage V/Q</b>: de saturatie daalt, maar zuurstof geven helpt wel.</li>'
      + '<li>De long verdedigt zichzelf: in een slecht geventileerd deel knijpen de vaten dicht, zodat het bloed naar een beter stuk gaat.</li>'
      + '</ul></div>'
    + '<div class="btnrow vraagrij"><div class="rij-links"><button class="btn sec" data-railnaar="opdrachten">Terug naar oefenen</button></div>'
      + '<div class="rij-rechts"><button class="btn" data-opdga="vraag:hyp-17">Naar de vragen hierover' + svgIcoon('pijl', 15) + '</button></div></div>'
    + '</div>';
}

/* ---------------- alle opdrachten op een rij ---------------- */
/* Een opdracht is alles wat je doet in plaats van een vraag aan te klikken:
   een sleepopdracht, een volgorde-opdracht en een casus. Ze staan verspreid
   over het leerpad en de ziektebeelden; hier staan ze bij elkaar. */
function opdrachtLijst(){
  var uit = [];
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i];
    if(startOpdracht(c)){
      var op = OPDRACHT_BIJ[c.id];
      /* Staat deze casus ook in de rij patienten, dan hoeft hij hier niet
         nog een keer: anders staat dezelfde casus twee keer in het overzicht. */
      var dubbel = false;
      if(op && op.soort === 'casus'){
        var rr = casusRij(c.id);
        for(var dr=0;dr<rr.length;dr++) if(rr[dr].k === op.k) dubbel = true;
      }
      if(dubbel) op = null;
    }
    /* Hangt de sleepopdracht achter een vragenreeks, dan staat hij daar als
       laatste blok; een tweede kaartje in het overzicht is dan dubbelop. */
    if(op && !op.soort && reeksSleep(c, 0, c.vragen.length) && c.vragen.length) op = null;
    if(startOpdracht(c) && op){
      uit.push({groep:c.les.titel, subgroep:c.naam,
        soort:(op && op.soort === 'casus') ? 'Casuistiek' : 'Sleepopdracht',
        label:(op && op.soort === 'casus') ? '1 casus' : 'Sleepopdracht',
        naam:(op && op.naam) || 'De zuurstofdissociatiecurve',
        sub:(op && op.sub) || 'Verdeel de factoren over een verschuiving naar links en naar rechts',
        ga:'sleep:' + c.id, af:!!(S.opdrachtAf || {})[c.id], kan:true,
        pct:(op && op.soort === 'casus' && S.casusPct) ? S.casusPct[op.k] : undefined});
    }
    /* Vragen met een vak en een thema vormen samen een opdracht: een reeks die
       bij elkaar hoort, met de eerste vraag ervan als ingang. */
    var themas = [], bij = {};
    for(var cv=0;cv<c.vragen.length;cv++){
      var vq2 = c.vragen[cv];
      if(!vq2.vak || !vq2.thema) continue;
      var tm = vq2.thema;
      if(!bij[tm]){ bij[tm] = {eerste:cv, n:0, af:0, raak:0, vak:vq2.vak}; themas.push(tm); }
      bij[tm].n++;
      var pg2 = S.pogingen[key(c, cv)] || 0;
      if(pg2) bij[tm].af++;
      if(pg2 === 1) bij[tm].raak++;
    }
    /* Een onderdeel is een halte; de reeksen eronder zijn zijn blokken. Zo
       blijft de route kort en zie je pas bij het openklappen wat erin zit. */
    if(themas.length){
      var totN = 0, totAf = 0, eersteV = -1;
      for(var tt=0;tt<themas.length;tt++){
        var tg = bij[themas[tt]];
        totN += tg.n; totAf += tg.af;
        if(eersteV < 0 || tg.eerste < eersteV) eersteV = tg.eerste;
      }
      var blokkenHier = blokRij(c);
      var alAfOnd = totAf >= totN;
      uit.push({groep:c.les.titel, subgroep:c.naam, soort:bij[themas[0]].vak || 'Casuistiek',
        naam:c.naam,
        label:totN + (totN === 1 ? ' kennisvraag' : ' kennisvragen'),
        blok:{id:c.id},
        gedaan:{af:totAf, van:totN},
        sub:c.sub || c.naam,
        ga:(blokkenHier.length > 1) ? ('bloklijst:' + c.id) : ('vraag:' + c.id + '-' + eersteV),
        af:alAfOnd, kan:true});
    }
    /* Een onderdeel zonder vragen krijgt geen kaartje meer: een grijs vakje dat
       niets doet zegt de student niets. Het verschijnt vanzelf zodra er vragen
       in staan. */
  }
  /* Alle casussen van een onderdeel samen in een kaart: daarachter zit de
     lijst met patienten. */
  for(var cb in CASUS_BIJ){
    if(!CASUS_BIJ.hasOwnProperty(cb)) continue;
    var cond = ondVan(cb);
    /* Een casusreeks mag ook rechtstreeks onder een les hangen, zonder dat er
       al een onderdeel met leesstof onder staat. */
    var cles = (CASUS_REEKS[cb] || {}).les;
    if(!cond && !cles) continue;
    var rij = casusRij(cb), gedaan = 0, ooit = 0;
    if(!rij.length) continue;
    for(var cr=0;cr<rij.length;cr++){
      if((S.casKlaar || {})[rij[cr].k]) gedaan++;
      if(S.casusPct && typeof S.casusPct[rij[cr].k] === 'number') ooit++;
    }
    var alAf = (ooit >= rij.length);
    var scR = {goed:0, keuzes:0};
    for(var cs=0;cs<rij.length;cs++){
      var tl = (S.casusTel || {})[rij[cs].k];
      if(tl){ scR.goed += (typeof tl.g === 'number') ? tl.g : tl.n;
              scR.keuzes += (typeof tl.kz === 'number') ? tl.kz : tl.n; }
    }
    var stapTot = 0;
    for(var cq=0;cq<rij.length;cq++) stapTot += (CASUS[rij[cq].k].stappen || []).length;
    var cmeta = CASUS_REEKS[cb] || {};
    uit.push({groep:cond ? cond.les.titel : cles, subgroep:cond ? cond.naam : '', soort:'Casuistiek',
      label:rij.length + (rij.length === 1 ? ' casus' : ' casussen'),
      naam:cmeta.naam || (cond ? ('De pati&euml;nten bij ' + cond.naam.toLowerCase()) : 'Casu&iuml;stiek'),
      sub:cmeta.sub || '',
      blok:{cas:cb},
      ga:'caslijst:' + cb, af:alAf, kan:true,
      opnieuw:(gedaan || ooit) ? ('cas:' + cb) : undefined,
      deel:alAf ? ('van je antwoorden goed, over ' + rij.length
              + (rij.length === 1 ? ' pati&euml;nt' : ' pati&euml;nten')) : undefined,
      /* Een ring is een score. Hoe ver je bent is iets anders en krijgt daarom
         streepjes: een per patient, gevuld wat je af hebt. */
      pct:alAf ? (scR.keuzes ? Math.round(scR.goed / scR.keuzes * 100) : 0) : undefined,
      voortgang:alAf ? undefined : {af:gedaan, van:rij.length}});
  }
  /* Uitlegopdrachten die bij een onderwerp horen maar geen vragenreeks zijn.
     Zet hier een onderdeel-id bij zodra de uitleg erbij hoort. */
  var UITLEG_BIJ = {};
  for(var ub in UITLEG_BIJ){
    if(!UITLEG_BIJ.hasOwnProperty(ub)) continue;
    var uo = ondVan(ub); if(!uo) continue;
    uit.push({groep:uo.les.titel, subgroep:uo.naam, soort:'Fysiologie', naam:UITLEG_BIJ[ub].naam,
      sub:UITLEG_BIJ[ub].sub, ga:UITLEG_BIJ[ub].ga, af:false, kan:true});
  }
  /* De volgorde-opdracht en de casus van een ziektebeeld staan niet hier maar
     op het ziektebeeld zelf, via het dashboard. Twee kaartjes met dezelfde naam
     zeiden hier toch niets. */
  return uit;
}
/* ---------------- vastgezet op je dashboard ---------------- */
/* Een punaise bewaart alleen wat voor soort het is en welke sleutel erbij
   hoort. De naam en de stand halen we er elke keer vers bij, zodat een
   vastgezette kaart je score van nu laat zien. */
function lesVanTitel(tt){
  for(var i=0;i<LESSEN.length;i++) if(LESSEN[i].titel === tt) return LESSEN[i];
  return null;
}
function pinLijst(){
  var uit = [], opd = null, gedekt = {};
  /* Eerst de vastgezette kopjes, met alles wat eronder hangt. Daarna de losse
     kaarten die niet al in zo'n kopje zitten. */
  for(var r=0;r<2;r++){
    for(var i=0;i<(S.pins || []).length;i++){
      var pn = S.pins[i], groep = (pn.t === 'lesopd' || pn.t === 'leslees');
      if(pn.t === 'pagina') continue;
      if(groep !== (r === 0)) continue;
      if(groep){
        var L = null;
        for(var li=0;li<LESSEN.length;li++) if(String(LESSEN[li].nr) === String(pn.id)) L = LESSEN[li];
        if(!L) continue;
        var items = [];
        if(pn.t === 'lesopd'){
          if(!opd) opd = opdrachtLijst();
          var af = 0;
          for(var oi=0;oi<opd.length;oi++){
            var g = opd[oi];
            if(g.groep !== L.titel || !g.kan) continue;
            if(g.af) af++;
            gedekt['opd|' + g.ga] = true;
            items.push({naam:g.naam, deel:g.subgroep || '',
              ga:'data-opdga="' + g.ga + '"',
              status:(typeof g.pct === 'number') ? (g.pct + '% gehaald')
                   : (g.voortgang && g.voortgang.af) ? (g.voortgang.af + ' van de ' + g.voortgang.van + ' gedaan')
                   : 'nog te doen'});
          }
          if(!items.length) continue;
          uit.push({soort:'groep', t:'lesopd', id:pn.id, naam:L.titel, naar:'opdrachten',
            status:'Opdrachten &middot; ' + af + ' van de ' + items.length + ' afgerond', items:items});
        } else {
          for(var oj=0;oj<L.onderdelen.length;oj++){
            var c0 = L.onderdelen[oj];
            if(!(c0.lees && c0.lees.length)) continue;
            gedekt['lees|' + c0.id] = true;
            items.push({naam:c0.naam, deel:'', ga:'data-lees="' + c0.id + '" data-alleenlees="1"',
              status:c0.sub || 'leesstof'});
          }
          if(!items.length) continue;
          uit.push({soort:'groep', t:'leslees', id:pn.id, naam:L.titel, naar:'leesstof',
            status:'Leesstof &middot; ' + items.length + (items.length === 1 ? ' onderdeel' : ' onderdelen'),
            items:items});
        }
        continue;
      }
      if(pn.t === 'pagina') continue;
      if(pn.t === 'leeskop'){
        /* onderdeel-stap-nummer: het hoeveelste kopje op die bladzijde. */
        var dl = String(pn.id).split('-');
        var ck = ondVan(dl[0]), sk = +dl[1], nk = +dl[2];
        if(!ck || !ck.lees || !ck.lees[sk]) continue;
        var kt = kopTekst(ck, sk, nk);
        if(!kt) continue;
        uit.push({soort:'los', t:'leeskop', id:pn.id, naam:kt,
          ga:'data-lees="' + ck.id + '" data-alleenlees="1" data-leesstap="' + sk + '" data-leeskop="' + nk + '"',
          status:ck.naam + ' &middot; ' + kaalTekst(ck.lees[sk].kop || '')});
      } else if(pn.t === 'leesstap'){
        /* Een vastgezet kopje: het onderdeel staat voor het streepje, het
           nummer van de leesstap erachter. */
        var snij = String(pn.id).lastIndexOf('-');
        var cs = ondVan(String(pn.id).slice(0, snij));
        var si = +String(pn.id).slice(snij + 1);
        if(!cs || !cs.lees || !cs.lees[si]) continue;
        uit.push({soort:'los', t:'leesstap', id:pn.id, naam:cs.lees[si].kop,
          ga:'data-lees="' + cs.id + '" data-alleenlees="1" data-leesstap="' + si + '"',
          status:cs.naam + ' &middot; ' + ((S.leesAf[cs.id] || {})[leesKey(cs, si)] ? 'gelezen' : 'nog te lezen')});
      } else if(pn.t === 'lees'){
        if(gedekt['lees|' + pn.id]) continue;
        var c = ondVan(pn.id); if(!c) continue;
        uit.push({soort:'los', t:'lees', id:pn.id, naam:c.naam,
          ga:'data-lees="' + pn.id + '" data-alleenlees="1"',
          status:'Leesstof &middot; ' + (c.les ? c.les.titel : 'leesstof')});
      } else {
        if(gedekt['opd|' + pn.id]) continue;
        if(!opd) opd = opdrachtLijst();
        var g2 = null;
        for(var j=0;j<opd.length;j++) if(opd[j].ga === pn.id) g2 = opd[j];
        if(!g2) continue;
        var st = (typeof g2.pct === 'number') ? (g2.pct + '% gehaald')
               : (g2.voortgang && g2.voortgang.af) ? (g2.voortgang.af + ' van de ' + g2.voortgang.van + ' gedaan')
               : 'nog te doen';
        uit.push({soort:'los', t:'opd', id:pn.id, naam:g2.naam,
          ga:'data-opdga="' + pn.id + '"', status:'Opdracht &middot; ' + st});
      }
    }
  }
  return uit;
}
function isGepind(t, id){
  var sl = String(id);
  for(var i=0;i<(S.pins || []).length;i++) if(S.pins[i].t === t && String(S.pins[i].id) === sl) return true;
  return false;
}
function pinKnop(t, id){
  var aan = isGepind(t, id);
  return '<button class="pin-knop' + (aan ? ' aan' : '') + '" data-pin="' + t + '|' + id + '"'
    + ' aria-pressed="' + (aan ? 'true' : 'false') + '"'
    + ' aria-label="' + (aan ? 'Losmaken van je dashboard' : 'Vastzetten op je dashboard') + '"'
    + ' title="' + (aan ? 'Losmaken van je dashboard' : 'Vastzetten op je dashboard') + '">'
    + svgIcoon('punaise', 14) + '</button>';
}
function pinAfKnop(t, id){
  return '<button class="pin-af" data-pin="' + t + '|' + id + '" aria-label="Losmaken"'
    + ' title="Losmaken van je dashboard">' + svgIcoon('punaise', 14) + '</button>';
}
/* Het blok op het dashboard met wat je hebt vastgezet. Een vastgezet kopje
   neemt alles wat eronder hangt mee. */
function pinKaart(){
  var lijst = pinLijst(), begrip = begripRijen();
  if(!lijst.length && !begrip) return '';
  var h = '<div class="paneel pins"><div class="paneel-kop">'
    + '<span class="caps">Bewaard</span></div>'
    + '<div class="paneel-lijf pin-lijf">';
  var losLees = '', losOpd = '';
  for(var i=0;i<lijst.length;i++){
    var q = lijst[i];
    if(q.soort === 'groep'){
      h += '<div class="pin-groep"><div class="pin-groepkop">'
        + '<button class="pin-kop" data-naarles="' + q.naar + '|' + q.id + '">'
        + '<b>' + q.naam + '</b><small>' + q.status + '</small></button>'
        + pinAfKnop(q.t, q.id) + '</div><div class="pin-items">';
      for(var k=0;k<q.items.length;k++){
        var it = q.items[k];
        h += '<button class="pin-ga" ' + it.ga + '><b>' + it.naam + '</b><small>'
          + (it.deel ? it.deel + ' &middot; ' : '') + it.status + '</small></button>';
      }
      h += '</div></div>';
    } else {
      var rij = '<div class="pin-rij"><button class="pin-ga" ' + q.ga + '>'
        + '<b>' + q.naam + '</b><small>' + q.status + '</small></button>'
        + pinAfKnop(q.t, q.id) + '</div>';
      if(q.t === 'lees' || q.t === 'leesstap' || q.t === 'leeskop') losLees += rij; else losOpd += rij;
    }
  }
  /* Net als de begrippen krijgen de losse kaartjes een kopje, zodat je ziet
     waar ze vandaan komen. */
  function losGroep(naam, tel, waarheen, rijen){
    if(!rijen) return '';
    return '<div class="pin-groep"><div class="pin-groepkop">'
      + '<button class="pin-kop" data-railnaar="' + waarheen + '"><b>' + naam + '</b>'
      + '<small>' + tel + '</small></button></div>'
      + '<div class="pin-los">' + rijen + '</div></div>';
  }
  var nOpd = telLos(losOpd), nLees = telLos(losLees);
  h += losGroep('Opdrachten', nOpd + (nOpd === 1 ? ' opdracht' : ' opdrachten'), 'opdrachten', losOpd);
  h += losGroep('Leesstof', nLees + (nLees === 1 ? ' kopje' : ' kopjes'), 'leesstof', losLees);
  h += begrip;
  return h + '</div></div>';
}
function telLos(rijen){ return (String(rijen).match(/class="pin-rij"/g) || []).length; }
function vOpdrachtenPagina(){
  var lijst = opdrachtLijst();
  /* Binnen een les staan eerst de vragenreeksen en daarna alle casuistiek
     bij elkaar, zodat de patienten van een onderwerp een blok vormen. */
  var vast = [];
  for(var sv=0;sv<lijst.length;sv++) vast.push([sv, lijst[sv]]);
  function rang(o){
    if(o.soort === 'Casuistiek' || o.soort === 'Casus') return 2;
    if(o.soort === 'Sleepopdracht') return 1;
    return 0;
  }
  vast.sort(function(x, y){
    if(x[1].groep !== y[1].groep) return 0;
    return (rang(x[1]) - rang(y[1])) || (x[0] - y[0]);
  });
  lijst = vast.map(function(r){ return r[1]; });
  var open = 0;
  for(var q=0;q<lijst.length;q++) if(lijst[q].kan && !lijst[q].af) open++;
  var h = '<div class="ov inst leespagina">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Opdrachten</h1>'
    + '<div class="lees-top"><p class="ziekte-kort">Oefen hier per onderwerp met vragenreeksen en casussen.</p></div>';
  var groepen = [];
  for(var g=0;g<lijst.length;g++) if(groepen.indexOf(lijst[g].groep) < 0) groepen.push(lijst[g].groep);
  if(!lijst.length) return h + '<p class="lees-niets">Er staan nog geen opdrachten in het leerpad.</p></div>';
  for(var k=0;k<groepen.length;k++){
    /* Binnen een les kan meer dan een onderdeel zitten (V/Q-mismatch hoort
       bijvoorbeeld onder hypoxemische hypoxie). Dan krijgt elk onderdeel een
       tussenkopje onder de hoofdtitel van de les. */
    var inGroep = [], subs = [];
    for(var m=0;m<lijst.length;m++){
      var og = lijst[m];
      if(og.groep !== groepen[k]) continue;
      inGroep.push(og);
      var sgn = og.subgroep || '';
      if(subs.indexOf(sgn) < 0) subs.push(sgn);
    }
    var n = inGroep.length, deelHtml = '', toonSub = (subs.length > 1);
    /* Dezelfde route als bij de leesstof: een lijn met haltes. Een reeks die
       in blokken is verdeeld klapt open in plaats van door te springen. */
    {
      var rijen = '';
      var volgorde = [];
      for(var sb=0;sb<subs.length;sb++)
        for(var m2=0;m2<inGroep.length;m2++)
          if((inGroep[m2].subgroep || '') === subs[sb]) volgorde.push(inGroep[m2]);
      /* De casuistiek sluit een les af, ook als zijn onderdeel eerder in de
         rij staat: eerst de stof en de opdrachten, dan de patienten. */
      var gewoon = [], patienten = [];
      for(var vo=0;vo<volgorde.length;vo++){
        if(volgorde[vo].blok && volgorde[vo].blok.cas) patienten.push(volgorde[vo]);
        else gewoon.push(volgorde[vo]);
      }
      volgorde = gewoon.concat(patienten);
      for(var m3=0;m3<volgorde.length;m3++){
        var o = volgorde[m3];
        var bOnd = (o.blok && o.blok.id) ? ondVan(o.blok.id) : null;
        var blokken = (o.blok && o.blok.cas) ? casBlokken(o.blok.cas)
                    : bOnd ? blokRij(bOnd) : null;
        if(blokken && blokken.length < 2) blokken = null;
        /* waar je staat */
        var stand, kl = '', afB = 0;
        if(blokken) for(var bb=0;bb<blokken.length;bb++)
          if(blokken[bb].af >= blokken[bb].aantal) afB++;
        var alleBlokken = blokken && afB >= blokken.length;
        if(!o.kan){ stand = 'nog te vullen'; kl = ' leeg'; }
        /* Zolang er nog een blok open staat telt de voortgang in blokken, ook
           als de vragen zelf al af zijn: de sleepoefening hoort er ook bij. */
        else if(blokken && !alleBlokken){
          stand = afB ? afB + ' van ' + blokken.length + ' blokken' : blokken.length + ' blokken';
          kl = afB ? ' bezig' : '';
        }
        else if(typeof o.pct === 'number'){ stand = o.pct + '% goed'; kl = ' af'; }
        else if(o.af){ stand = 'afgerond'; kl = ' af'; }
        else if(o.voortgang && o.voortgang.af > 0){
          stand = o.voortgang.af + ' van ' + o.voortgang.van; kl = ' bezig';
        }
        else if(o.gedaan && o.gedaan.af > 0){
          stand = o.gedaan.af + ' van ' + o.gedaan.van; kl = ' bezig';
        }
        else stand = 'nog te doen';
        var open = !!(S.opdOpen || {})[o.ga];
        rijen += '<div class="pd-stop' + kl + '"><span class="pd-stip"></span>'
          + '<div class="pd-vak">' + (o.kan ? pinKnop('opd', o.ga) : '')
          + '<button class="pd-knop' + (blokken ? ' pd-klap' + (open ? ' open' : '') : '') + '" '
          + (blokken ? 'data-opdklap="' + o.ga + '"' : 'data-opdga="' + o.ga + '"')
          + (o.kan ? '' : ' disabled') + '>'
          + '<b>' + o.naam + '</b>'
          + (o.sub ? '<small>' + o.sub + '</small>' : '')
          + '<span class="pd-stand">' + stand + '</span>'
          + (blokken ? '<span class="pd-plus">' + svgIcoon('plusje', 15) + '</span>' : '')
          + '</button>'
          /* Geen rond opnieuw-knopje meer op een halte: opnieuw beginnen doe
             je vanuit de opdracht zelf. */
          + '</div>';
        if(blokken && open){
          rijen += '<div class="pd-blokken">';
          for(var bk=0;bk<blokken.length;bk++){
            var bl = blokken[bk];
            var bKlaar = !bl.over && bl.af >= bl.aantal;
            var bPct = bl.best ? bl.best.pct : (bl.sleep && typeof bl.pct === 'number' ? bl.pct : null);
            var bStand = bl.over ? 'nog niet nagekeken'
                       : (bKlaar && bPct !== null) ? (svgIcoon('vink', 13) + bPct + '% goed')
                       : bKlaar ? (svgIcoon('vink', 13) + 'afgerond')
                       : bPct !== null ? (bPct + '% goed')
                       : (bl.af ? bl.af + ' van ' + bl.aantal : 'nog te doen');
            rijen += '<button class="pd-blokknop' + (bKlaar ? ' af' : (bl.over ? ' over' : '')) + '" data-opdga="'
              + (bl.cas ? ('vqcasus:' + bl.k)
                 : bl.sleep ? ('sleep:' + o.blok.id)
                 : ('blok:' + o.blok.id + '-' + bl.van + '-' + bl.tot)) + '">'
              + '<b>' + (bl.naam || ('Blok ' + bl.nr)) + '</b><small>'
              + (bl.cas ? (bl.stappen + (bl.stappen === 1 ? ' stap' : ' stappen'))
                 : bl.sleep ? 'Sleepoefening'
                 : (bl.aantal + (bl.aantal === 1 ? ' kennisvraag' : ' kennisvragen')))
              + '</small>'
              + '<span class="pd-stand">' + bStand + '</span></button>';
          }
          rijen += '</div>';
        }
        rijen += '</div>';
      }
      if(rijen) deelHtml += '<div class="pd-stops">' + rijen + '</div>';
    }
    var Lk = lesVanTitel(groepen[k]);
    h += '<section class="lees-blok"' + (Lk ? ' id="lesblok-' + Lk.nr + '"' : '') + '>'
       + '<div class="lees-kop"><span class="caps">' + groepen[k] + '</span>'
       + '<span class="lees-aantal">' + (Lk ? pinKnop('lesopd', Lk.nr) : '')
       + n + (n === 1 ? ' opdracht' : ' opdrachten') + '</span></div>'
       + deelHtml + '</section>';
  }
  /* Lessen die hun opdrachten nog moeten krijgen houden alvast hun kop,
     zodat zichtbaar is dat het hoofdstuk bestaat. */
  for(var lk=0;lk<LESSEN.length;lk++){
    var Le = LESSEN[lk];
    if(!Le.opdrachtKop || groepen.indexOf(Le.titel) >= 0) continue;
    h += '<section class="lees-blok" id="lesblok-' + Le.nr + '">'
       + '<div class="lees-kop"><span class="caps">' + Le.titel + '</span>'
       + '<span class="lees-aantal binnenkort">' + svgIcoon('slot', 13) + '<span>komt binnenkort</span></span></div></section>';
  }
  return h + '</div>';
}
/* ---------------- de casussen bij een onderdeel ---------------- */
function casusReeksNu(){ return casusRij(S.casusOnd || 'vq'); }
function casusPlek(){
  var rij = casusReeksNu();
  for(var i=0;i<rij.length;i++) if(rij[i].k === S.ziekte) return i;
  return Math.max(0, Math.min(S.casIdx || 0, rij.length - 1));
}
/* De score over de hele reeks: alle stappen van alle patienten bij elkaar. */
function casusReeksScore(){
  var rij = casusReeksNu(), goed = 0, keuzes = 0, n = 0, af = 0;
  for(var i=0;i<rij.length;i++){
    var t = (S.casusTel || {})[rij[i].k];
    if(!t) continue;
    goed += (typeof t.g === 'number') ? t.g : t.n;
    keuzes += (typeof t.kz === 'number') ? t.kz : t.n;
    n += t.n; af++;
  }
  return {goed:goed, keuzes:keuzes, n:n, af:af, totaal:rij.length,
          pct:keuzes ? Math.round(goed / keuzes * 100) : 0};
}
function casusRij(ondId){
  var rij = (CASUS_BIJ && CASUS_BIJ[ondId]) || [], uit = [];
  for(var i=0;i<rij.length;i++) if(CASUS[rij[i].k]) uit.push(rij[i]);
  return uit;
}
function vCasusLijst(){
  var rij = casusRij(S.casusOnd || '');
  if(!rij.length) return '<div class="ov inst"><p class="lees-niets">Hier staan nog geen casussen.</p></div>';
  var h = '<div class="ov inst leespagina">'
    + '<p class="kruimel"><button class="terug-link" data-railnaar="opdrachten">' + svgIcoon('pijl', 14) + ' Opdrachten</button></p>'
    + '<h1>' + ((CASUS_REEKS[S.casusOnd] || {}).naam || 'Casussen') + '</h1>'
    + '<div class="lees-top"><p class="ziekte-kort">' + ((CASUS_REEKS[S.casusOnd] || {}).intro
      || 'Elke casus loopt de ABCDE langs bij een pati&euml;nt.') + '</p></div>'
    + '<div class="lees-vakken">';
  for(var i=0;i<rij.length;i++){
    var k = rij[i].k, c = CASUS[k];
    var pct = (S.casusPct && typeof S.casusPct[k] === 'number') ? S.casusPct[k] : null;
    h += '<button class="lees-rij opd-rij" data-opdga="vqcasus:' + k + '">'
      + '<span class="lees-tekst"><span class="lees-vak">' + (c.stappen.length) + ' stappen</span>'
      + '<b>' + rij[i].naam + '</b><small>' + rij[i].sub + '</small>'
      + (pct === null
          ? '<span class="opd-st">nog te doen</span>'
          : '<span class="opd-score"><span class="os-ring' + (pct >= 100 ? ' honderd' : '') + '" style="--p:' + pct + '"><b>' + pct + '<i>%</i></b></span>'
            + '<span class="os-tekst">in &eacute;&eacute;n keer goed</span></span>')
      + '</span>' + svgIcoon('pijl', 14) + '</button>';
  }
  return h + '</div></div>';
}

/* ---------------- een lange vragenreeks in blokken ---------------- */
/* Honderd vragen achter elkaar is geen oefenen meer. Een reeks die langer is
   dan dit krijgt daarom een tussenpagina met blokken van deze grootte. */
var BLOK_MAX = 10;
function blokkenVan(c, eerste, n){
  var uit = [], i = 0, nr = 0;
  /* Liever twee blokken van zes en vijf dan een van tien met een losse vraag
     erachter: we verdelen het aantal zo gelijk mogelijk. */
  var aantal = Math.max(1, Math.ceil(n / BLOK_MAX));
  var grootte = Math.ceil(n / aantal);
  while(i < n){
    var van = eerste + i, tot = Math.min(eerste + n, van + grootte);
    nr++;
    var af = 0;
    for(var q=van;q<tot;q++) if(S.pogingen[key(c, q)]) af++;
    uit.push({nr:nr, van:van, tot:tot, aantal:tot - van, af:af,
      eerst:i + 1, laatst:i + (tot - van),
      best:reeksBestBij(c, van, tot)});
    i += (tot - van);
  }
  return uit;
}
/* Hoort de sleepopdracht van dit onderdeel achter deze reeks? Dan staat hij
   als laatste blok achter de vragen, en niet als los kaartje in het overzicht.
   Een casus blijft wel apart staan: die heeft zijn eigen pagina. */
function reeksSleep(c, eerste, n){
  var op = c && OPDRACHT_BIJ[c.id];
  if(!op || op.soort) return false;
  return (eerste + n) >= c.vragen.length;
}
/* De blokken van een reeks, met de sleepopdracht als laatste blok erachter. */
/* De reeksen van een onderdeel: elke groep vragen met hetzelfde thema. */
function reeksenVan(c){
  var uit = [], bij = {};
  if(!c || !c.vragen) return uit;
  for(var v=0;v<c.vragen.length;v++){
    var q = c.vragen[v];
    if(!q || !q.vak || !q.thema) continue;
    if(!bij[q.thema]){ bij[q.thema] = {naam:q.thema, eerste:v, n:0, vak:q.vak}; uit.push(bij[q.thema]); }
    bij[q.thema].n++;
  }
  return uit;
}
/* Alle blokken van een onderdeel op een rij: per reeks een blok, en een lange
   reeks valt daarbinnen nog eens uiteen. De sleepoefening sluit de rij af. */
function blokRij(c){
  var uit = [], rs = reeksenVan(c);
  /* Alle vragen van het onderdeel achter elkaar, in blokken van tien. De
     grenzen van de reeksen tellen daarbij niet mee: anders krijg je blokken
     van zes en vijf naast elkaar. */
  if(rs.length){
    var eerste = rs[0].eerste, laatste = rs[0].eerste + rs[0].n;
    for(var i=1;i<rs.length;i++){
      if(rs[i].eerste < eerste) eerste = rs[i].eerste;
      if(rs[i].eerste + rs[i].n > laatste) laatste = rs[i].eerste + rs[i].n;
    }
    uit = blokkenVan(c, eerste, laatste - eerste);
  }
  if(reeksSleep(c, 0, (c.vragen || []).length)){
    /* Wie de kaartjes niet heeft nagekeken is nog niet klaar: dat blok blijft
       oranje staan in plaats van af te vinken. */
    var opGedaan = !!(S.opdrachtGedaan || {})[c.id]
                || typeof (S.opdrachtPct || {})[c.id] === 'number';
    var opOver = !opGedaan && !!(S.over || {})['opd:' + c.id];
    uit.push({nr:uit.length + 1, sleep:true, aantal:1,
      af:opGedaan ? 1 : 0, over:opOver,
      pct:(S.opdrachtPct || {})[c.id]});
  }
  return uit;
}
/* De patienten van een casusreeks als blokken: Patient 1, Patient 2, ... De
   naam van de patient blijft weg, want die verklapt vaak het beeld al. */
function casBlokken(ond){
  var rij = casusRij(ond), uit = [];
  for(var i=0;i<rij.length;i++){
    var k = rij[i].k, pct = (S.casusPct || {})[k];
    var cs = CASUS[k] || {};
    uit.push({nr:i + 1, cas:true, k:k, aantal:1,
      naam:'Pati&euml;nt ' + (i + 1),
      stappen:(cs.stappen || []).length,
      af:(((S.casKlaar || {})[k]) || typeof pct === 'number') ? 1 : 0,
      pct:(typeof pct === 'number') ? pct : undefined});
  }
  return uit;
}
function vBlokLijst(){
  var b = S.blok || {}, c = ondVan(b.id || '');
  if(!c) return '<div class="ov inst"><p class="lees-niets">Dit onderdeel staat er niet meer in.</p></div>';
  var blokken = blokRij(c);
  if(!blokken.length) return '<div class="ov inst"><p class="lees-niets">Hier staan nog geen vragen.</p></div>';
  var sleepEr = blokken[blokken.length - 1].sleep;
  var nVragen = 0;
  for(var nv=0;nv<blokken.length;nv++) if(!blokken[nv].sleep) nVragen += blokken[nv].aantal;
  var h = '<div class="ov inst leespagina">'
    + '<p class="kruimel"><button class="terug-link" data-railnaar="opdrachten">' + svgIcoon('pijl', 14) + ' Opdrachten</button></p>'
    + '<h1>' + c.naam + '</h1>'
    + '<div class="lees-top"><p class="ziekte-kort">'
    + (c.sub ? c.sub + '. ' : '')
    + 'Dit onderdeel heeft ' + nVragen + ' vragen'
    + (sleepEr ? ' en een sleepoefening, samen verdeeld over ' : ', verdeeld over ')
    + blokken.length + ' blokken. Je hoeft ze niet in &eacute;&eacute;n keer te doen.</p></div>'
    + '<div class="lees-vakken">';
  for(var i=0;i<blokken.length;i++){
    var bl = blokken[i], voet;
    if(bl.best){
      voet = '<span class="opd-score"><span class="os-ring' + (bl.best.pct >= 100 ? ' honderd' : '')
        + '" style="--p:' + bl.best.pct + '"><b>' + bl.best.pct + '<i>%</i></b></span>'
        + '<span class="os-tekst">in &eacute;&eacute;n keer goed</span></span>';
    } else if(bl.sleep && bl.over){
      voet = '<span class="opd-score"><span class="os-ring speel half">' + svgIcoon('speel', 15)
        + '</span><span class="os-tekst">nog niet nagekeken</span></span>';
    } else if(bl.sleep && bl.af && typeof bl.pct === 'number'){
      voet = '<span class="opd-score"><span class="os-ring' + (bl.pct >= 100 ? ' honderd' : '')
        + '" style="--p:' + bl.pct + '"><b>' + bl.pct + '<i>%</i></b></span>'
        + '<span class="os-tekst">' + (bl.pct >= 100 ? 'alles goed' : 'je beste ronde') + '</span></span>';
    } else if(bl.sleep && bl.af){
      voet = '<span class="opd-score"><span class="os-ring speel klaar">'
        + svgIcoon('vink', 15) + '</span>'
        + '<span class="os-tekst">afgerond</span></span>';
    } else if(bl.af){
      voet = '<span class="opd-score"><span class="os-ring partjes" style="--d:' + bl.af
        + ';--n:' + bl.aantal + '"><b>' + bl.af + '<i>/' + bl.aantal + '</i></b></span>'
        + '<span class="os-tekst">vragen gedaan</span></span>';
    } else {
      voet = '<span class="opd-score"><span class="os-ring speel">' + svgIcoon('speel', 15)
        + '</span><span class="os-tekst">nog te doen</span></span>';
    }
    h += '<div class="opd-vak">'
      + '<button class="lees-rij opd-rij" data-opdga="'
      + (bl.sleep ? ('sleep:' + c.id) : ('blok:' + c.id + '-' + bl.van + '-' + bl.tot)) + '">'
      + '<span class="lees-tekst"><b><span class="opd-soort">'
      + (bl.sleep ? 'Sleepoefening' : (bl.aantal + (bl.aantal === 1 ? ' kennisvraag' : ' kennisvragen')))
      + '</span>' + (bl.naam || ('Blok ' + bl.nr)) + '</b>'
      + voet + '</span></button></div>';
  }
  return h + '</div></div>';
}

/* ---------------- een losse casus, als eigen pagina ---------------- */
function casusTitelVan(k){
  for(var cb in CASUS_BIJ){
    if(!CASUS_BIJ.hasOwnProperty(cb)) continue;
    for(var i=0;i<CASUS_BIJ[cb].length;i++) if(CASUS_BIJ[cb][i].k === k) return CASUS_BIJ[cb][i];
  }
  return null;
}
/* Bij welke reeks hoort deze casus? Nodig als je rechtstreeks vanuit het
   overzicht een patient opent: anders staat de teller nog op de vorige reeks. */
function casusReeksVan(k){
  for(var cb in CASUS_BIJ){
    if(!CASUS_BIJ.hasOwnProperty(cb)) continue;
    for(var i=0;i<CASUS_BIJ[cb].length;i++) if(CASUS_BIJ[cb][i].k === k) return cb;
  }
  return null;
}
function vCasusPagina(){
  var c = CASUS[S.ziekte];
  if(!c) return '<div class="ov inst"><p class="lees-niets">Deze casus staat er nog niet in.</p></div>';
  var t = casusTitelVan(S.ziekte) || {naam:c.naam, sub:''};
  var terug = '<div class="btnrow vraagrij casus-verder"><div class="rij-links"></div><div class="rij-rechts">'
    + '<button class="btn sec" data-railnaar="opdrachten">Terug naar oefenen' + svgIcoon('pijl', 15) + '</button>'
    + '</div></div>';
  var rij = casusReeksNu(), plek = casusPlek();
  var bolletjes = '';
  if(rij.length > 1){
    bolletjes = '<div class="reeks-strip"><span class="caps">Pati&euml;nt ' + (plek + 1) + ' van ' + rij.length + '</span><div class="rs-bollen">';
    for(var rb=0;rb<rij.length;rb++){
      var gedaanR = (S.casusPct && typeof S.casusPct[rij[rb].k] === 'number');
      bolletjes += '<span class="rs-bol' + (rb === plek ? ' nu' : '') + (gedaanR ? ' af' : '') + '" title="' + rij[rb].naam + '"></span>';
    }
    bolletjes += '</div></div>';
  }
  return '<p class="kruimel"><button class="terug-link" data-railnaar="opdrachten">' + svgIcoon('pijl', 14) + ' Opdrachten</button></p>'
    + '<h1 class="paginakop">' + t.naam + '</h1>'
    + (t.sub ? '<p class="onderkop">' + t.sub + '</p>' : '')
    + bolletjes
    + '<div class="streep"></div>'
    + casusHTML(S.ziekte, terug);
}

/* ---------------- instellingen, als eigen pagina ---------------- */
function vInstellingen(){
  var naam = gebruikersNaam();
  var h = '<div class="ov inst">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Instellingen</h1>'
    + '<div class="inst-grid">'
    /* roepnaam */
    + '<div class="paneel"><div class="paneel-kop"><span class="caps">Roepnaam</span></div><div class="paneel-lijf">'
      + '<p class="inst-toel">Zo spreekt het dashboard je aan. Je naam blijft op dit apparaat staan en gaat verder nergens heen.</p>'
      + '<div class="naamrij"><input type="text" id="roepnaam" maxlength="32" placeholder="Je roepnaam" autocomplete="given-name" value="' + ontsnap(naam) + '">'
      + '<button class="btn" data-naamopslaan="1">Opslaan</button></div>'
      + '<p class="inst-melding" id="naammelding" hidden>Opgeslagen.</p>'
    + '</div></div>';
  /* Leerdoel en dagdoel staan er niet meer: er is geen dagelijkse ronde meer. */
  h += ''
    /* opnieuw beginnen met de instapquiz: alleen zichtbaar als de instapquiz aanstaat */
    + (!INSTAP_AAN ? '' : '<div class="paneel"><div class="paneel-kop"><span class="caps">Opnieuw beginnen</span></div><div class="paneel-lijf">'
      + (S.instap
          ? '<p class="inst-toel">Je maakte de instapquiz op ' + ontsnap(S.instap.dag) + ' met ' + S.instap.score + ' van de ' + INSTAP.length + ' goed. Wil je kijken of je nu verder bent, dan maak je hem opnieuw. Je dashboard wordt daarna op de nieuwe uitslag afgestemd.</p>'
          : '<p class="inst-toel">Je hebt de instapquiz nog niet gemaakt. Hiermee ga je terug naar het begin en start je hem alsnog.</p>')
      + '<div class="btnrow">' + (S.instapVraag
          ? '<span class="inst-waarschuw">Weet je het zeker? Je uitslag van de vorige keer vervalt.</span><button class="btn" data-instapnieuw="ja">Ja, opnieuw beginnen</button><button class="btn sec" data-instapnieuw="nee">Nee, laat maar</button>'
          : '<button class="btn sec" data-instapnieuw="vraag">' + svgIcoon('herstart', 15) + ' Terug naar het begin</button>') + '</div>'
      + '<p class="doeltoel">Je punten, je reeks en je flashcards blijven staan. Alleen de uitslag van de instapquiz wordt opnieuw bepaald.</p>'
    + '</div></div>')
    /* alles wissen */
    + '<div class="paneel"><div class="paneel-kop"><span class="caps">Alles wissen</span></div><div class="paneel-lijf">'
      + '<p class="inst-toel">Hiermee begin je helemaal opnieuw, alsof je het leerpad voor het eerst opent. '
      + 'Je antwoorden, je punten, je flashcards,' + (INSTAP_AAN ? ' je instaptoets,' : '') + ' je roepnaam en je instellingen gaan allemaal weg.</p>'
      + '<div class="btnrow">' + (S.wisVraag
          ? '<span class="inst-waarschuw">Weet je het zeker? Dit kun je niet terugdraaien.</span>'
            + '<button class="btn" data-wisalles="ja">Ja, alles wissen</button>'
            + '<button class="btn sec" data-wisalles="nee">Nee, laat maar</button>'
          : '<button class="btn sec" data-wisalles="vraag">' + svgIcoon('herstart', 15) + ' Alles wissen</button>') + '</div>'
      + '<p class="doeltoel">Dit geldt alleen voor dit apparaat.</p>'
    + '</div></div>'
    + '</div>'
    + '<div class="btnrow"><button class="btn sec" data-nav="overzicht">Terug naar het dashboard</button></div>'
  + '</div>';
  return h;
}
function vOverzichtOud(){
  var h = '<div class="ov">'
    + '<div class="ov-hero">'
      + '<div>'
        + '<p class="kruimel">' + kop('E-Learning') + '</p>'
        + '<h1>VPAZ</h1>'
        + '<p class="onderkop">Anatomie, fysiologie en ziekteleer, van de bouw van een cel tot wat je aan een pati&euml;nt ziet.</p>'
        + '<div class="btnrow">'
          + (function(){ var v = verderStap(); return (v && !v.begin)
              ? '<button class="btn" data-nav="' + v.c.id + '">'
                  + (v.bezig ? 'Ga verder bij ' + v.c.naam + ', ' + v.wat : 'Start')
                  + svgIcoon('pijl', 15) + '</button>'
              : ''; })()
          + (gemaakt() ? '<button class="btn sec" data-reset="1">Opnieuw beginnen</button>' : '')
        + '</div>'
        + (function(){ var v = verderStap(); return (v && !v.begin)
              ? '<p class="verder-waar">' + v.c.les.titel + ' &middot; onderdeel ' + v.c.inLes + ' van ' + v.c.les.onderdelen.length + '</p>'
              : ''; })()
      + '</div>'
      + '<div class="ov-meter">'
        + zoekVak('')
      + '</div>'
    + '</div>'
    ;

  for(var l=0;l<LESSEN.length;l++){
    var L = LESSEN[l], st = lesStatus(L), open = lesIsOpen(L);
    var pct = vragenInLes(L) ? Math.round(gemaaktInLes(L)/vragenInLes(L)*100) : 0;
    var tel = (st === 'leeg') ? 'nog te vullen'
            : (st === 'af') ? 'afgerond'
            : afInLes(L) + ' van ' + L.onderdelen.length + ' ' + ondWoord(L.onderdelen.length) + ' af';
    h += '<div class="ov-deel' + (open ? '' : ' dicht') + '" id="les' + L.nr + '">'
       + '<button class="ov-deel-kop" data-lesklap="' + L.nr + '" aria-expanded="' + open + '">'
         + '<div class="ov-deel-tekst">'
           + '<h2>' + lesIcoon(L, 30) + L.titel + '</h2><p>' + L.sub + '</p>'
         + '</div>'
         + '<div class="ov-deel-tel">'
           + '<span class="ov-deel-track"><i style="width:' + pct + '%"></i></span>'
           + tel
           + '<span class="ov-klap">' + svgIcoon('pijl', 16) + '</span>'
         + '</div>'
       + '</button>';
    if(open){
      h += '<div class="ov-onder">' + leesKnoppen(L) + '</div><div class="ov-grid">';
      for(var o=0;o<L.onderdelen.length;o++) h += kaart(L.onderdelen[o]);
      h += '</div>';
    }
    h += '</div>';
  }
  for(var b=0;b<BINNENKORT.length;b++) h += binnenkortRij(BINNENKORT[b]);
  return h + '</div>';
}

/* =======================================================================
   EEN ONDERDEEL
   ======================================================================= */
/* De leesstof van deze les als een rij kopjes onder de titel, zodat je er
   rechtstreeks heen kunt zonder eerst een onderdeel te openen. */
function leesKnoppen(L){
  var h = '', n = 0;
  for(var i=0;i<L.onderdelen.length;i++){
    var c = L.onderdelen[i];
    if(!c.lees || !c.lees.length) continue;
    h += '<button data-lees="' + c.id + '">' + svgIcoon('boek', 15)
       + (c.leestitel || c.naam) + '</button>';
    n++;
  }
  return n ? '<div class="ov-lezen">' + h + '</div>' : '';
}

function bronBlok(L){
  if(!L.bron || !L.bron.length) return '';
  var h = '<div class="bronnen"><span class="caps">Waar de stof vandaan komt</span><ul>';
  for(var b=0;b<L.bron.length;b++) h += '<li>' + L.bron[b] + '</li>';
  return h + '</ul></div>';
}
function kruimelVan(c){
  return '<p class="kruimel">'
    + kop(c.les.titel + ' &middot; onderdeel ' + c.inLes + ' van ' + c.les.onderdelen.length,
          (c.aanleiding || c.sub) + (c.tip ? info(c.tip) : '')) + '</p>';
}

/* Een leesstap in stukken van ongeveer een schermvol tekst. Een blok (alinea, kader, plaat)
   wordt nooit doorgeknipt; blokken worden bij elkaar gelegd tot het budget vol is. */
var _knip = document.createElement('div'), LEES_BUDGET = 520;
/* Hoeveel tekst er op een scherm past. Breed scherm: meer, maar nooit zoveel
   dat je moet scrollen om de knop te vinden. */
/* ---- kleiner venster dan het ontwerp: de hele pagina schaalt mee in plaats
   van dat de kolommen worden platgedrukt. De maten hieronder rekenen daarom
   alles terug naar opmaak-pixels; bij volledig scherm is de factor 1. ---- */
var ZOOM_BASIS = 1200, ZOOM_MIN = 0.62;
function zoomNu(){
  var z = parseFloat(document.documentElement.style.zoom);
  return (z && z > 0) ? z : 1;
}
function beeldZoom(){
  var b = (window.visualViewport && window.visualViewport.width) || window.innerWidth || ZOOM_BASIS;
  var z = b < ZOOM_BASIS ? Math.max(ZOOM_MIN, Math.round(b / ZOOM_BASIS * 1000) / 1000) : 1;
  if(Math.abs(z - zoomNu()) < 0.002) return false;
  document.documentElement.style.zoom = (z === 1 ? '' : String(z));
  return true;
}
function vensterH(){ return (window.innerHeight || 800) / zoomNu(); }
function vensterB(){ return (window.innerWidth || 1000) / zoomNu(); }
function meetH(el){ return el ? el.getBoundingClientRect().height / zoomNu() : 0; }
function meetTop(el){ return el ? el.getBoundingClientRect().top / zoomNu() : 0; }
function rolY(){ return (window.scrollY || 0) / zoomNu(); }
function rolX(){ return (window.scrollX || 0) / zoomNu(); }
function leesBudget(){
  /* De ruimte die er werkelijk is, niet een vast getal: anders staat er op een
     hoog, smal venster een halve dia tekst met een gat eronder, terwijl de
     tabel al op de volgende dia staat. */
  var hoog = Math.max(300, vensterH() - 330);
  var breed = vensterB();
  /* Hoeveel tekens er ongeveer op een regel passen, en hoe hoog een regel is
     inclusief de witruimte tussen alinea's. */
  var perRegel = (breed <= 820) ? 30 : (breed < 1150) ? 42 : 57;
  return Math.round(hoog / 26 * perRegel);
}
function leesStukken(html){
  _knip.innerHTML = html;
  var stukken = [], nu = '', tel = 0;
  var kinderen = Array.prototype.slice.call(_knip.children);
  if(!kinderen.length) return [html];
  for(var i=0;i<kinderen.length;i++){
    var el = kinderen[i];
    /* Een figuur of een rij kaarten telt als een flinke lap tekst, want hij
       neemt net zoveel hoogte in. */
    var tabel = el.classList.contains('ana-tabel') || el.tagName === 'TABLE';
    var zwaar = el.classList.contains('plaatblok') || el.classList.contains('vq-figuur')
             || el.classList.contains('vq-kaarten') || tabel
             || el.tagName === 'FIGURE';
    /* Op een smal scherm staat een tabel niet meer naast elkaar maar per rij
       onder elkaar, met een labeltje per cel. Hij wordt daar dus veel hoger
       dan een vaste schatting, en telt navenant zwaarder. */
    var lengte = (tabel && smal())
      ? ((el.textContent || '').length * 1.5 + el.querySelectorAll('tbody td').length * 14)
      : (zwaar ? 640 : (el.textContent || '').length);
    if(nu && tel + lengte > leesBudget()){ stukken.push(nu); nu = ''; tel = 0; }
    nu += el.outerHTML; tel += lengte;
  }
  if(nu) stukken.push(nu);
  return stukken;
}
/* Waarom er nog niets staat, in &eacute;&eacute;n alinea. */
function legeTekst(c){
  if(INH.status === 'uit' || INH.status === 'wacht' || INH.status === 'bezig'){
    return '<p class="onderkop">De stof van dit onderdeel wordt opgehaald uit het gedeelde leerpad. Dit duurt een paar tellen.</p>';
  }
  if(INH.status === 'alleen'){
    return '<p class="onderkop">Dit bestand draait los en kan niet bij de gedeelde stof. De vragen staan in het leerpad zoals het online staat.</p>';
  }
  return '<p class="onderkop">De opzet staat vast; de stof en de vragen komen erin zodra de stof van dit college binnen is. '
       + 'Hieronder zie je waar het over gaat.</p>';
}
function navRij(c){
  var vrg = vorigeId(), vlg = volgendeId();
  if(!vrg && !vlg) return '';
  return '<div class="btnrow">'
    + (vrg ? '<button class="btn sec" data-nav="' + vrg + '">Vorig onderdeel</button>' : '')
    + (vlg ? '<button class="btn sec" data-nav="' + vlg + '">Volgend onderdeel</button>' : '')
    + '</div>';
}
function vMidden(c){
  /* Een sleepopdracht bij een onderdeel zonder vragen krijgt zijn eigen
     pagina, in plaats van de lege-opzet-tekst. */
  if(S.fase === 'vragen' && !gevuld(c) && opdrachtOpen(c) && !(OPDRACHT_BIJ[c.id] || {}).soort){
    curveGebruik(c.id);
    CURVE.verder = '<button class="btn' + (CURVE.klaar ? '' : ' sec') + '" data-opdrachtklaar="' + c.id + '">Terug naar oefenen' + svgIcoon('pijl', 15) + '</button>';
    return kruimelVan(c) + '<h1>' + c.naam + '</h1>'
      + '<div id="curvesleep" class="curvesleep slot"></div>';
  }
  /* Nog geen vragen: laat op een pagina zien wat er komt. Staat er wel al
     leesstof, dan kun je die gewoon lezen. */
  if(!gevuld(c) && !(S.fase === 'lees' && c.lees && c.lees.length)){
    var h = kruimelVan(c) + '<h1>' + c.naam + '</h1>'
      + legeTekst(c)
      + '<div class="paneel"><div class="paneel-kop"><span class="caps">Wat hier komt</span></div>'
      + '<div class="paneel-lijf"><ul class="planlijst">';
    for(var i=0;i<c.plan.length;i++) h += '<li>' + c.plan[i] + '</li>';
    h += '</ul></div></div>' + bronBlok(c.les);
    if(c.lees && c.lees.length){
      h += '<div class="btnrow"><button class="btn" data-fase="lees">Naar de leesstof' + svgIcoon('pijl', 15) + '</button></div>';
    }
    return h + navRij(c);
  }

  /* Leesstof, stap voor stap. */
  if(S.fase === 'lees' && c.lees && c.lees.length){
    var n = c.lees.length, i2 = Math.max(0, Math.min(S.stap, n - 1)), st = c.lees[i2];
    var balk = '<div class="stapbalk" aria-hidden="true">';
    for(var k=0;k<n;k++){
      var lvN = lvAantal(c, k), lz = S.leesAf[c.id] || {}, lk = leesKey(c, k);
      if(lvN){
        lvHerreken(c, k); lz = S.leesAf[c.id] || {};
        balk += '<span class="stapgroep' + (k === i2 ? ' nu' : '') + '"><i class="' + (lz[lk + '|stof'] ? 'aan' : '') + '"></i>';
        for(var lv=1; lv<=lvN; lv++) balk += '<i data-v="' + lv + '" class="' + (lz[lk + '|v' + lv] ? 'aan' : '') + '"></i>';
        balk += '</span>';
      } else balk += '<i class="' + (lz[lk] ? 'aan' : '') + '"></i>';
    }
    balk += '</div>';
    var laatste = (i2 === n - 1);
    var stukken = leesSlides(c, i2);
    var d = Math.max(0, Math.min(S.deel || 0, stukken.length - 1)), laatsteDeel = (d === stukken.length - 1);
    if(!S.plek) S.plek = {};
    var plOud = S.plek[c.id];
    if(!plOud || plOud.stap !== i2 || plOud.deel !== d || S.plek._laatst !== c.id){
      S.plek[c.id] = {stap:i2, deel:d}; S.plek._laatst = c.id;
      if(c.les) S.plek['les:' + c.les.titel] = c.id;
      setTimeout(bewaar, 0);
    }
    /* Gelezen vink je zelf aan: er zomaar heen springen telt niet. */
    var stapGelezen = !!(S.leesAf[c.id] || {})[leesKey(c, i2) + (lvAantal(c, i2) ? '|stof' : '')];
    var vorige = (d > 0) ? ' data-stap="' + i2 + '" data-deel="' + (d-1) + '"'
               : (i2 > 0) ? ' data-stap="' + (i2-1) + '" data-deel="-1"' : '';
    var deelbalk = '<div class="deelbalk" aria-hidden="true">';
    for(var q=0;q<stukken.length;q++) deelbalk += '<i class="' + (q <= d ? 'aan' : '') + '"></i>';
    deelbalk += '</div>';
    var index = '';
    if(n > 1){
      index = '<div class="leesindex">';
      for(var ix=0;ix<n;ix++){
        /* Elk kopje krijgt zijn eigen punaise, zodat je gericht een stuk
           leesstof op je dashboard kunt zetten in plaats van het hele
           onderdeel. */
        /* Een vraagdia ('Vraag 3') wordt een rondje met alleen het nummer. */
        var vrM = /^Vraag (\d+)$/.exec(c.lees[ix].kop || '');
        var stKl = (ix === i2 ? ' nu' : '') + ((S.leesAf[c.id] || {})[leesKey(c, ix)] ? ' af' : '');
        index += vrM
          ? '<button class="leesindex-knop rond' + (ix === i2 ? ' nu' : '') + ((S.leesAf[c.id] || {})[leesKey(c, ix)] ? ' af' : '') + '" data-stap="' + ix + '" data-deel="0" title="Vraag ' + vrM[1] + '" aria-label="Vraag ' + vrM[1] + '"></button>'
          : '<button class="leesindex-knop' + stKl + '" data-stap="' + ix + '" data-deel="0">'
            + '<span>' + (ix+1) + '</span>' + c.lees[ix].kop + '</button>';
      }
      index += '</div>';
    }
    /* Begint deze dia met een eigen kopje? Dan is dat de titel van de pagina:
       het kopje gaat naar boven en de kruimel vertelt in welk stuk je zit. */
    var leesTitel = c.leestitel || c.naam;
    var stukHtml = stukken[d], eigenKop = '';
    /* Lijst met onderdelen: laat zien wat af is en waar je mee bezig bent. */
    stukHtml = stukHtml.replace(/<button class="ond-balk" onclick="gaNaar\('([a-z0-9_]+)'\)"><span class="ond-nr">(\d+)<\/span>([\s\S]*?)<\/button>/g, function(heel, oid, nr, rest){
      var oc = ondVan(oid); if(!oc) return heel;
      if(ondLeeg(oc)) return '<button class="ond-balk slot" onclick="gaNaar(\'' + oid + '\')"><span class="ond-nr" aria-label="Nog niet beschikbaar">' + SLOT_SVG + '</span>' + rest.replace('<span class="ond-doel">', '<span class="ond-stand">Volgt nog</span><span class="ond-doel">') + '</button>';
      var af = ndOndAf(oc), bezig = !af && ndOndBezig(oc);
      if(!af && !bezig) return heel;
      var nrHtml = af ? '<span class="ond-nr" aria-label="Afgerond"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' : '<span class="ond-nr">' + nr + '</span>';
      var stand;
      if(af) stand = '<span class="ond-stand">Afgerond</span>';
      else {
        var tot = (oc.lees || []).length + oc.vragen.length, gd = ndLeesAf(oc);
        for(var qv=0; qv<oc.vragen.length; qv++) if(S.pogingen[key(oc, qv)]) gd++;
        var pct = tot ? Math.max(8, Math.min(95, Math.round(gd / tot * 100))) : 10;
        stand = '<span class="ond-stand"><span class="ond-mini" aria-hidden="true"><i style="width:' + pct + '%"></i></span>Bezig</span>';
      }
      return '<button class="ond-balk ' + (af ? 'af' : 'bezig') + '" onclick="gaNaar(\'' + oid + '\')">' + nrHtml + rest.replace('<span class="ond-doel">', stand + '<span class="ond-doel">') + '</button>';
    });
    var _tmp = document.createElement('div');
    _tmp.innerHTML = stukHtml;
    /* Alleen een kopje waar de dia mee begint; een platitel halverwege de
       dia blijft gewoon boven zijn plaat staan. */
    for(var ck = 0; ck < Math.min(1, _tmp.children.length); ck++){
      var _el = _tmp.children[ck];
      /* Alleen een kopje dat los op de dia staat, niet een kopje binnen een
         kaart of een tabel. */
      if(/^H[2-4]$/.test(_el.tagName)){
        eigenKop = (_el.textContent || '').trim();
        _el.parentNode.removeChild(_el);
        stukHtml = _tmp.innerHTML;
        break;
      }
    }
    if(stukHtml.indexOf('<div class="disssim"></div>') > -1){
      stukHtml = stukHtml.replace('<div class="disssim"></div>', dissSim());
    }
    if(stukHtml.indexOf('<div class="p50sim"></div>') > -1){
      stukHtml = stukHtml.replace('<div class="p50sim"></div>', p50Sim());
    }
    if(stukHtml.indexOf('<div class="zbsim"></div>') > -1){
      stukHtml = stukHtml.replace('<div class="zbsim"></div>', zuurBaseSim());
    }
    if(stukHtml.indexOf('<div class="pleurasim"></div>') > -1){
      stukHtml = stukHtml.replace('<div class="pleurasim"></div>', pleuraSim());
    }
    if(stukHtml.indexOf('<div class="bdsim"></div>') > -1){
      stukHtml = stukHtml.replace('<div class="bdsim"></div>', bdSim());
    }
    var paginaTitel = eigenKop || leesTitel;
    /* In de kruimel komt alleen wat er nog niet staat: niet de naam van de les
       en niet de titel die er zo meteen groot boven staat. */
    var kruimelRest = '';
    var kandidaten = [c.naam];
    for(var kk = 0; kk < kandidaten.length; kk++){
      var kand = String(kandidaten[kk] || '').toLowerCase();
      if(kand && kand !== paginaTitel.toLowerCase() && kand !== leesTitel.toLowerCase()
         && kand !== String(c.les.titel).toLowerCase()){
        kruimelRest = zachtKlein(kandidaten[kk]);
        break;
      }
    }
    /* Een balk per stap heeft alleen zin bij meer dan een stap; anders is het
       dezelfde streep als die van de dia's eronder. */
    if(n === 1) balk = '';
    var stapMerk = (n > 1)
      ? 'Stap ' + (i2+1) + ' van ' + n
        + (stukken.length > 1 ? ' <small>&middot; ' + (d+1) + '/' + stukken.length + '</small>' : '')
      : (stukken.length > 1 ? (d+1) + ' van ' + stukken.length : '');
    /* Bestaat de leesstof uit een stuk, dan is de titel erboven al de kop:
       een tweede regel eronder leest als een dubbele titel. */
    var stapNaam = (n === 1) ? ''
                 : (st.kop.toLowerCase() === paginaTitel.toLowerCase()
                 || st.kop.toLowerCase() === leesTitel.toLowerCase()) ? '' : st.kop;
    /* Een vraagdia krijgt geen stapkop: de vraag zelf is de kop. */
    var isVraagDia = /^Vraag \d+$/.test(st.kop || '');
    var deelVraag = !isVraagDia && /class="lv-kaart/.test(stukHtml);
    if(deelVraag){
      var vBasis = leesKey(c, i2), vZet = S.leesAf[c.id] || {};
      setTimeout(function(){
        var ks = document.querySelectorAll('.leesvlak .lv-kaart[data-lvnr]');
        for(var z=0; z<ks.length; z++){
          var e2 = vZet[vBasis + '|v' + ks[z].getAttribute('data-lvnr')];
          if(ks[z].classList.contains('lv-sleep')){ if(e2) slKlaar(ks[z], true); continue; }
          var kn2 = ks[z].querySelectorAll('.opt');
          /* Een bewaard antwoord hoort bij precies deze vraag. Is de vraag
             intussen veranderd, dan vervalt het oude antwoord. */
          var hk = vBasis + '|v' + ks[z].getAttribute('data-lvnr');
          if(typeof e2 === 'number' && (!kn2[e2 - 1] || kn2[e2 - 1].getAttribute('data-goed') !== '1' || (vZet[hk + '|h'] && vZet[hk + '|h'] !== lvVraagHash(ks[z])))){
            delete vZet[hk]; delete vZet[hk + '|h']; delete vZet[hk + '|f']; lvHerreken(c, i2); bewaar(); e2 = null;
            var bv = document.querySelector('.stapbalk .stapgroep.nu i[data-v="' + ks[z].getAttribute('data-lvnr') + '"]'); if(bv) bv.classList.remove('aan');
          }
          if(typeof e2 === 'number' && kn2[e2 - 1]) lvNat(kn2[e2 - 1], true);
        }
      }, 0);
    }
    if(isVraagDia){
      var eerder = (S.leesAf[c.id] || {})[leesKey(c, i2)];
      if(typeof eerder === 'number') setTimeout(function(){
        var kn = document.querySelectorAll('.leesvlak .lv-kaart .opt');
        if(kn[eerder - 1]) lvNat(kn[eerder - 1], true);
      }, 0);
    }
    var stapRegel = (!isVraagDia && !deelVraag && (stapMerk || stapNaam))
      ? '<p class="stapkop">' + (stapMerk ? '<span class="caps">' + stapMerk + '</span>' : '') + stapNaam + '</p>'
      : '';
    /* Vanuit elk onderdeel kun je terug naar de leerdoelen van de les. */
    var doelOnd = null;
    for(var dz=0; dz<c.les.onderdelen.length; dz++) if(c.les.onderdelen[dz].naam === 'Leerdoelen') doelOnd = c.les.onderdelen[dz];
    var naarDoel = (doelOnd && doelOnd.id !== c.id)
      ? '<button type="button" class="naar-doelen" onclick="gaNaar(\'' + doelOnd.id + '\')"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Leerdoelen</button>' : '';
    return '<p class="kruimel">' + kop(c.les.titel + ' &middot; leesstof', kruimelRest) + '</p>'
      + '<h1>' + paginaTitel + '</h1>'
      + (c.leesonderkop ? '<p class="onderkop">' + c.leesonderkop + '</p>' : '')
      + index
      + balk
      + stapRegel
      + ((isVraagDia || deelVraag) ? '' : deelbalk)
      + '<div class="leesvlak">' + stukHtml + '</div>'
      + (st.bron ? '<p class="leesbron">' + st.bron + '</p>' : '')
      + '<div class="btnrow vraagrij leesrij"><div class="rij-links">'
        + (vorige ? '<button class="btn sec"' + vorige + '>Vorige</button>' : '')
        + (S.alleenLees ? '<button class="btn sec" data-railnaar="leesstof">Alle leesstof</button>' : '')
        + '</div><div class="rij-rechts">'
        + ((isVraagDia || deelVraag) ? ''
          : stapGelezen
            ? '<button class="btn sec leesaf-aan" data-leesaf="1" aria-pressed="true">&#10003; Gelezen</button>'
            : '<button class="btn sec" data-leesaf="1" aria-pressed="false">Markeer als gelezen</button>')
        + (!laatsteDeel
            ? '<button class="btn" data-stap="' + i2 + '" data-deel="' + (d+1) + '">Volgende' + svgIcoon('pijl', 15) + '</button>'
            : laatste
              ? (S.alleenLees
                  ? ((function(){ var vl = leesBuur(c, 1);
                      return vl ? '<button class="btn" data-lees="' + vl + '" data-alleenlees="1">Volgend onderdeel' + svgIcoon('pijl', 15) + '</button>'
                                : '<button class="btn" data-railnaar="leesstof">Terug naar de leesstof</button>'; })())
                  : gevuld(c)
                    ? '<button class="btn" data-fase="vragen">Naar de vragen</button>'
                    : ((function(){ var nx = PAD[PAD.indexOf(c) + 1];
                        return (nx && nx.les === c.les)
                          ? '<button class="btn" onclick="gaNaar(\'' + nx.id + '\')">Volgend onderdeel' + svgIcoon('pijl', 15) + '</button>'
                          : '<button class="btn" data-nav="overzicht">Terug naar het dashboard</button>'; })()))
              : '<button class="btn" data-stap="' + (i2+1) + '" data-deel="0">Volgende' + svgIcoon('pijl', 15) + '</button>')
        + '</div></div>';
  }

  /* De casus of het kennisdeel zelf. */
  var cellen = '', mt = c.metingen || [];
  for(var m=0;m<mt.length;m++) cellen += meetcel(mt[m]);
  var rest = (3 - (mt.length % 3)) % 3;
  while(rest-- > 0) cellen += '<div></div>';
  /* Tijdens de vragen blijft alleen de kop staan. De uitleg heb je bij de
     leesstof gehad, en naast een vraag leidt hij alleen maar af. Een casus met
     meetwaarden blijft wel staan, want die heb je nodig om te antwoorden. */
  if(S.fase === 'vragen' && !mt.length){
    return kruimelVan(c) + '<h1>' + c.naam + '</h1>';
  }
  return kruimelVan(c)
    + '<h1>' + c.naam + '</h1>'
    + '<p class="onderkop">' + c.sub + '</p>'
    + '<div class="paneel klapbaar">'
      + '<div class="paneel-kop"><span class="caps">' + (c.paneelkop || (mt.length ? 'Monitor en lab' : 'Waar het over gaat')) + '</span>'
        + '<button class="paneel-klap" data-paneel="1" aria-label="Tekst tonen of verbergen">' + svgIcoon('pijl', 14) + '</button></div>'
      + (mt.length ? '<div class="meetgrid">' + cellen + '</div>' : '')
      + '<div class="paneel-lijf"' + (mt.length ? ' style="border-top:1px solid var(--line)"' : '')
        + '><p class="verhaal">' + (c.verhaal || '') + '</p></div>'
    + '</div>';
}

/* ---------- sleepvragen in een reeks: zet de stappen op volgorde ---------- */
var SLEEPV = {};
function sleepStand(c, vi){
  var k = key(c, vi), v = c.vragen[vi];
  if(!v || !v.sleep || S.pogingen[k]) return null;
  if(!SLEEPV[k]){
    /* een vaste maar niet-oplopende startvolgorde, afgeleid van de vraagtekst */
    var n = v.sleep.length, orde = [], z = 2166136261, t = v.v;
    for(var i=0;i<t.length;i++) z = Math.imul(z ^ t.charCodeAt(i), 16777619) >>> 0;
    for(var j=0;j<n;j++) orde.push(j);
    for(var i2=n-1;i2>0;i2--){ z = (Math.imul(z, 1664525) + 1013904223) >>> 0; var p = z % (i2 + 1); var h = orde[i2]; orde[i2] = orde[p]; orde[p] = h; }
    /* te netjes geschud is geen opdracht: minstens drie stappen moeten
       van hun plek, anders schuift alles een plek door */
    var mis = 0;
    for(var q=0;q<n;q++) if(orde[q] !== q) mis++;
    if(mis < Math.min(n, 3)) orde.push(orde.shift());
    /* Elk kaartje houdt het nummer van zijn startplek, zodat je de nummers
       ziet meeschuiven als je de volgorde verandert. */
    var lab = {};
    for(var q2=0;q2<n;q2++) lab[orde[q2]] = q2 + 1;
    SLEEPV[k] = {orde:orde, fout:[], checks:0, lab:lab};
  }
  return SLEEPV[k];
}
function sleepHTML(c, vi){
  var k = key(c, vi), v = c.vragen[vi], af = !!S.pogingen[k];
  var st = af ? null : sleepStand(c, vi);
  var n = v.sleep.length;
  var h = '<div class="sv-blok" data-svvraag="' + vi + '">';
  if(!af) h += '<p class="sv-intro">Sleep de stappen in de goede volgorde, of gebruik de pijltjes. Controleer daarna.</p>';
  h += '<ol class="vo-lijst sv-lijst' + (af ? ' klaar' : '') + '">';
  for(var i=0;i<n;i++){
    var idx = af ? i : st.orde[i];
    var fout = !af && st.fout.indexOf(i) >= 0;
    h += '<li class="vo-item sv-item' + (fout ? ' fout' : '') + (af ? ' goed' : '') + '" draggable="' + !af + '" data-svpos="' + i + '">'
      + '<span class="vo-nr">' + (af ? (i + 1) : ((st.lab && st.lab[idx]) || (i + 1))) + '</span><span class="vo-tekst">' + v.sleep[idx] + '</span>'
      + (af ? '' : '<span class="vo-knoppen"><button data-svup="' + i + '" aria-label="Omhoog"' + (i === 0 ? ' disabled' : '') + '>' + svgIcoon('pijl', 13) + '</button>'
        + '<button data-svneer="' + i + '" aria-label="Omlaag"' + (i === n - 1 ? ' disabled' : '') + '>' + svgIcoon('pijl', 13) + '</button></span>')
      + '</li>';
  }
  h += '</ol>';
  if(!af){
    if(st.fout.length) h += '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + st.fout.length
      + (st.fout.length === 1 ? ' stap staat' : ' stappen staan') + ' nog niet op de goede plek. Die zijn gemarkeerd.</p></div>';
    h += '<div class="btnrow"><button class="btn" data-svcheck="' + vi + '">Controleer de volgorde</button></div>';
  } else {
    h += '<div class="feedback"><span class="lab">Goed' + (PUNTEN_AAN ? ' &nbsp;&middot;&nbsp; ' + (S.punten[k] || 0) + ' punten' : '') + '</span><p>' + v.uitleg + '</p></div>';
  }
  return h + '</div>';
}
function sleepWissel(vi, i, d){
  var st = sleepStand(S.ond, vi); if(!st) return;
  var j = i + d; if(j < 0 || j >= st.orde.length) return;
  var t = st.orde[i]; st.orde[i] = st.orde[j]; st.orde[j] = t; st.fout = [];
}
function sleepCheck(vi){
  var c = S.ond, k = key(c, vi), st = sleepStand(c, vi); if(!st) return;
  st.checks++; st.fout = [];
  for(var i=0;i<st.orde.length;i++) if(st.orde[i] !== i) st.fout.push(i);
  if(st.fout.length){ if(st.checks === 1) markeerFout(k); return; }
  var poging = st.checks, pts = beloon(poging);
  if(S.hint[k]) pts = Math.min(pts, 5);
  if(poging === 1) markeerGoed(k);
  S.pogingen[k] = poging; S.punten[k] = pts; S.score += pts;
  var gk = S.gekozen[k] = [];
  for(var g=0;g<poging;g++) gk.push(0);
  boekXp(pts); planIn(k, poging);
  delete SLEEPV[k];
}
function beantwoordMet(vraag, gek){
  if(vraag.sleep) return gek.length > 0;
  for(var x=0;x<gek.length;x++) if(vraag.o[gek[x]].goed) return true;
  return false;
}
/* Een rij stippen onder de vraag: waar je bent, wat je al gehad hebt, en
   waar je met een klik naartoe kunt. Vooruit springen kan niet, want dan
   zou je vragen kunnen overslaan. */
/* De kleur zegt hoe het ging, de ring zegt waar je nu bent. Die twee door
   elkaar halen maakte het onleesbaar. */
function stipKlasse(pogingen){
  return pogingen === 1 ? 'goed' : pogingen > 1 ? 'mis' : '';
}
/* Een reeks is een stuk uit de vragen van een onderdeel dat je als geheel doet,
   bijvoorbeeld een thema dat je vanaf de opdrachtenpagina opent. Binnen een
   reeks telt de nummering vanaf 1. */
/* Twee titels zijn 'hetzelfde' als er alleen kleine woordjes verschillen. */
function zelfdeTitel(a, b){
  function kaal(t){
    return String(t || '').toLowerCase()
      .replace(/<[^>]+>/g, ' ')
      .replace(/\b(de|het|een|en|of|vs|versus|bij|van|in)\b/g, ' ')
      .replace(/[^a-z0-9]+/g, '');
  }
  return kaal(a) === kaal(b);
}
function reeksNu(c){
  var r = S.reeks;
  if(!r || !c || r.id !== c.id) return null;
  if(r.van < 0 || r.tot > c.vragen.length || r.tot <= r.van) return null;
  return r;
}
/* De reeks waar je nu middenin zit: begonnen en nog niet af. Daar loop je niet
   zomaar uit weg, net zomin als uit een herkansing. */
function leesBezigNu(){
  /* De les is geopend maar je zit nog in de leesstof: ook dan eerst vragen
     of je echt weg wilt. Lezen vanaf de leesstofpagina telt niet mee. */
  if(S.scherm !== 'onderdeel' || S.fase !== 'lees' || S.alleenLees) return null;
  var c = S.ond; if(!c || !c.lees || !c.lees.length) return null;
  return {soort:'leesnu', id:c.id};
}
function casusBezigNu(){
  /* Midden in een casus: minstens een stap gedaan, nog niet alles. */
  if(S.scherm !== 'casus') return null;
  var c = CASUS[S.ziekte];
  if(!c || !c.stappen) return null;
  if(!CA || CA.pos >= c.stappen.length) return null;
  return {soort:'casusnu', k:S.ziekte};
}
function reeksBezigNu(){
  if(S.scherm !== 'onderdeel' || S.fase !== 'vragen') return null;
  var c = S.ond; if(!c || !c.vragen) return null;
  var r = reeksNu(c); if(!r) return null;
  var af = 0, n = 0;
  for(var i=r.van;i<r.tot;i++){ n++; if(S.pogingen[key(c, i)]) af++; }
  /* Ook met nul antwoorden geldt: opdracht open is opdracht bezig. Alleen
     een reeks die helemaal af is, mag je zonder vraag verlaten. */
  if(af >= n) return null;
  return {soort:'reeks', id:c.id, van:r.van, tot:r.tot};
}
/* Een losse sleepopdracht waar al kaartjes in liggen maar die nog niet is
   nagekeken: ook dat is bezig werk dat je niet per ongeluk weggooit. */
function opdrachtBezigNu(){
  if(S.scherm !== 'onderdeel' || S.fase !== 'vragen') return null;
  var c = S.ond; if(!c || !opdrachtOpen(c)) return null;
  var op = OPDRACHT_BIJ[c.id]; if(!op || op.soort) return null;
  if(CURVE.klaar) return null;
  /* Net als bij een vragenreeks: open is bezig, ook zonder geplaatste
     kaartjes. Zo krijg je altijd dezelfde bevestiging bij het wegklikken. */
  return {soort:'sleepopd', id:c.id};
}
function reeksVoor(c, vi){
  /* De reeks waar deze vraag in valt, op grond van het thema. Het vak telt hier
     niet mee: een reeks mag anatomie en fysiologie door elkaar hebben, en de
     kaart op de opdrachtenpagina rekent ook per thema. */
  if(!c || !c.vragen[vi]) return null;
  var v = c.vragen[vi];
  if(!v.vak || !v.thema) return null;
  var van = vi, tot = vi;
  while(van > 0 && c.vragen[van-1].thema === v.thema) van--;
  while(tot < c.vragen.length - 1 && c.vragen[tot+1].thema === v.thema) tot++;
  return {id:c.id, van:van, tot:tot + 1, naam:v.thema};
}
var STRIP_AAN = false;
function vraagStrip(c){
  if(!STRIP_AAN) return '';
  var rks = reeksNu(c);
  var van = rks ? rks.van : 0, tot = rks ? rks.tot : c.vragen.length;
  /* Een strip met maar een stip wijst nergens heen: dan geen strip. */
  var stips = (tot - van) + ((!rks && startOpdracht(c) && opdrachtPlek(c) >= van && opdrachtPlek(c) <= tot) ? 1 : 0);
  if(stips < 2) return '';
  var h = '<div class="vraagstrip"><span class="caps">' + (rks ? 'Vragen in deze reeks' : 'Vragen in dit onderdeel') + '</span><div class="oef-stip">';
  var opdPlek = (!rks && startOpdracht(c)) ? opdrachtPlek(c) : -1;
  function opdStip(){
    var bezig = opdrachtOpen(c);
    var over = (S.over || {})['opd:' + c.id];
    return '<button class="opdrachtstip' + (bezig ? ' nu' : (opdrachtAf(c) ? (over ? ' over' : ' goed') : ' open')) + '" data-opdrachtterug="' + c.id + '"'
       + ' title="De opdracht" aria-label="De opdracht"></button>';
  }
  /* Elke vraag is bereikbaar. Je hoeft vraag 1 niet af te hebben om bij
     vraag 2 te kijken; wat je openlaat blijft als open stip staan. */
  for(var i=van;i<tot;i++){
    if(i === opdPlek) h += opdStip();
    var sk = key(c, i), pg = S.pogingen[sk] || 0;
    var cls = stipKlasse(pg) || ((S.over || {})[sk] ? 'over' : 'open');
    if(i === S.vIdx && !opdrachtOpen(c)) cls += ' nu';
    h += '<button class="' + cls + '" data-vraag="' + i + '"'
       + ' title="Vraag ' + (i - van + 1 + (opdPlek >= 0 && i >= opdPlek ? 1 : 0)) + '" aria-label="Vraag ' + (i - van + 1) + '"></button>';
  }
  if(opdPlek >= c.vragen.length && opdPlek >= 0) h += opdStip();
  return h + '</div>'
    + '<div class="strip-uitleg">'
      + '<span><i class="goed"></i>in &eacute;&eacute;n keer goed</span>'
      + '<span><i class="mis"></i>meer dan &eacute;&eacute;n poging</span>'
      + '<span><i class="over"></i>overgeslagen</span>'
      + '<span><i class="open"></i>nog te doen</span>'
    + '</div></div>';
}

/* Een duwtje zonder het antwoord weg te geven. Staat er bij de vraag een hint
   geschreven, dan krijg je die. Anders valt er een fout antwoord af. */
/* Een hint is een zinnetje dat bij de vraag zelf geschreven is. De app bedenkt
   er geen: wat je uit de antwoorden zou afleiden verklapt het antwoord, en een
   algemene zin helpt niemand. Staat er geen hint, dan is er ook geen hintknop. */
function hintVan(c, vi){
  var vraag = c.vragen[vi];
  return vraag.hint ? ontsnap(vraag.hint) : '';
}
/* De hintknop staat voorlopig overal uit. De hints die al bij vragen staan
   blijven bewaard; zet HINT_AAN op true en ze zijn er weer. */
var HINT_AAN = false;
function heeftHint(c, vi){ return HINT_AAN && !!(c.vragen[vi] && c.vragen[vi].hint); }
/* Een vraag kan een casus boven zich hebben: het verhaal van een patient waar
   de vraag over gaat. Meerdere vragen achter elkaar mogen dezelfde casus
   dragen; het blok blijft dan gewoon staan. */
function casusTekst(vraag){
  if(!vraag) return null;
  var c = vraag.casus;
  if(!c) return null;
  /* Zonder eigen kopje staat er alleen het verhaal; het woord casus hangt er
     niet standaard boven, want lang niet elk verhaal is pathologie. */
  if(typeof c === 'string') return {kop:'', tekst:c};
  return {kop:c.kop || '', tekst:c.tekst || ''};
}
function casusBlok(vraag){
  var mon = (vraag && vraag.mon) ? monitorVan(vraag.mon) : '';
  var c = casusTekst(vraag);
  if(!c || !c.tekst) return mon;
  return mon + '<div class="vcasus">' + (c.kop ? '<span class="caps">' + c.kop + '</span>' : '') + '<p>' + c.tekst + '</p></div>';
}
function heeftCasus(c){
  for(var i=0;i<c.vragen.length;i++) if(casusTekst(c.vragen[i])) return i;
  return -1;
}
function vraagLijf(c, vi, gek, knop, geenPlaat){
  var vraag = c.vragen[vi];
  if(vraag.sleep){
    var hsv = key(c, vi), afsv = !!S.pogingen[hsv];
    var hv = sleepHTML(c, vi);
    if(!afsv){
      if(heeftHint(c, vi)) hv += S.hint[hsv]
        ? '<div class="hintblok"><span class="caps">' + svgIcoon('loep', 13) + ' Hint</span><p>' + hintVan(c, vi) + '</p></div>'
        : '<p class="hintrij"><button class="hintknop" data-hint="1">' + svgIcoon('loep', 14) + ' <span>Hint</span></button></p>';
    } else {
      hv += knop;
    }
    return hv;
  }
  var beantwoord = false, poging = 0;
  for(var x=0;x<gek.length;x++) if(vraag.o[gek[x]].goed){ beantwoord = true; poging = x + 1; }
  var h = '<div class="optgrid">';
  for(var j=0;j<vraag.o.length;j++){
    var o = vraag.o[j], cls = 'opt', gekozenDit = gek.indexOf(j) >= 0;
    if(beantwoord){ cls += o.goed ? ' goed' : (gekozenDit ? ' fout' : ' dim'); }
    else if(gekozenDit){ cls += ' fout'; }
    h += '<button class="' + cls + '" data-opt="' + j + '"' + ((beantwoord||gekozenDit) ? ' disabled' : '') + '>'
       + '<span class="l">' + 'ABCD'[j] + '</span><span>' + o.t + '</span></button>';
  }
  h += '</div>';
  /* De hint staat onder de antwoorden, zolang je het nog niet goed hebt. */
  if(!beantwoord){
    var hk = key(c, vi);
    var hulp = (vraag.hintplaat && VQ_PLAAT[vraag.hintplaat])
      ? '<div class="hint-plaat">' + VQ_PLAAT[vraag.hintplaat] + '</div>' : '';
    if(heeftHint(c, vi)) h += S.hint[hk]
      ? '<div class="hintblok' + (hulp ? ' met-plaat' : '') + '"><span class="caps">' + svgIcoon('loep', 13) + ' Hint</span><p>' + hintVan(c, vi) + '</p>' + hulp + '</div>'
      : '<p class="hintrij"><button class="hintknop" data-hint="1">' + svgIcoon('loep', 14) + ' <span>Hint</span></button></p>';
  }
  if(beantwoord){
    var waarom = '';
    for(var w=0;w<vraag.o.length;w++){
      if(!vraag.o[w].goed && vraag.o[w].w){
        waarom += '<div class="waarom-rij"><span class="l">' + 'ABCD'[w] + '</span><p>' + vraag.o[w].w + '</p></div>';
      }
    }
    if(waarom) waarom = '<div class="waarom"><span class="caps">Waarom de andere niet kloppen</span>' + waarom + '</div>';
    var plaatje = (vraag.plaat && !geenPlaat) ? '<div class="uitleg-plaat">' + (VQ_PLAAT[vraag.plaat] || '')
       + (vraag.plaatbij ? '<p class="uitleg-bij">' + vraag.plaatbij + '</p>' : '') + '</div>' : '';
    h += '<div class="feedback"><span class="lab">Goed' + (PUNTEN_AAN ? ' &nbsp;&middot;&nbsp; ' + beloon(poging) + ' punten' : '') + '</span><p>'
       + vraag.uitleg + '</p>' + plaatje + waarom + '</div>' + knop;
  } else if(gek.length){
    var laatst = vraag.o[gek[gek.length-1]];
    var extra = (gek.length === 1)
      ? (PUNTEN_AAN ? 'Een tweede poging levert nog 5 punten op.' : 'Je hebt nog een poging.')
      : (PUNTEN_AAN ? 'Deze vraag levert geen punten meer op, maar zoek het goede antwoord er wel even bij.' : 'Zoek het goede antwoord er wel even bij.');
    var tekst = ((laatst && laatst.w) ? laatst.w
      : 'Dat is het niet. Lees de vraag nog eens rustig door en let op wat er precies gevraagd wordt.') + ' ' + extra;
    h += '<div class="feedback mis"><span class="lab">Nog niet</span><p>' + tekst + '</p></div>';
  }
  return h;
}

function vLeesRechts(c){
  var n = c.lees.length, i = Math.max(0, Math.min(S.stap, n - 1));
  if(S.alleenLees){
    var hl = '<p class="kruimel">' + kop('Leesstof') + '</p>'
           + '<h2 class="vraag">Op deze pagina</h2><div class="stappen leesnav">';
    for(var j=0;j<n;j++){
      hl += '<button class="stap-rij" data-leesnaar="' + j + '">'
          + '<span class="stap-nr">' + (j+1) + '</span><span>' + c.lees[j].kop + '</span></button>';
    }
    return hl + '</div>'
      + '<p class="punt-slot">Je leest dit onderdeel alleen door. De vragen maak je bij Begin.</p>';
  }
  var h = '<p class="kruimel">' + kop('Leesstof') + '</p>'
        + '<h2 class="vraag">In ' + n + ' stappen</h2><div class="stappen">';
  for(var k=0;k<n;k++){
    h += '<button class="stap-rij' + (k < i ? ' af' : '') + '" data-stap="' + k + '" aria-current="' + (k===i) + '">'
       + '<span class="stap-nr">' + (k < i ? '&#10003;' : (k+1)) + '</span><span>' + c.lees[k].kop + '</span></button>';
  }
  return h + '</div>'
    + (S.alleenLees
        ? '<p class="punt-slot">Je leest dit onderdeel alleen door. De vragen maak je via het dashboard.</p>'
        : gevuld(c)
          ? '<p class="punt-slot">Na de laatste stap ga je door naar de ' + c.vragen.length + ' vragen van dit onderdeel.</p>'
          : '<p class="punt-slot">De vragen bij dit onderdeel komen er nog aan.</p>');
}

/* De uitslag van een afgerond onderdeel, als venster over de pagina heen. */
function uitslagHTML(c, rk){
  /* rk is een afgeronde reeks binnen het onderdeel; zonder rk gaat het over
     het hele onderdeel. */
  var van = rk ? rk.van : 0, tot = rk ? rk.tot : c.vragen.length;
  var vlg = volgendeId(), vrg = vorigeId();
  /* Bij een reeks hou je het kort: opnieuw maken, of terug naar opdrachten. */
  var knoppen = rk
    ? '<div class="btnrow uitrij">'
      + '<button class="btn sec icoonknop" data-reeksopnieuw="' + c.id + '-' + van + '-' + tot + '"'
      + ' aria-label="Deze vragen opnieuw maken" title="Deze vragen opnieuw maken">' + svgIcoon('herstart', 17) + '</button>'
      + '<button class="btn" data-reeksuit="1">Terug naar oefenen</button></div>'
    : '<div class="btnrow">'
      + '<button class="btn sec" data-vraag="' + van + '">Vragen teruglezen</button>'
      + '<button class="btn sec" data-opnieuwvragen="' + c.id + '">Alle vragen opnieuw maken</button>'
      + ((c.lees && c.lees.length && !S.alleenOpd) ? '<button class="btn sec" data-fase="lees">Leesstof teruglezen</button>' : '')
      + (vrg ? '<button class="btn sec" data-nav="' + vrg + '">Vorig onderdeel</button>' : '')
      + (vlg ? '<button class="btn" data-nav="' + vlg + '">Volgende onderdeel</button>'
             : '<button class="btn" data-nav="overzicht">Terug naar het overzicht</button>')
      + '</div>';
  var totaal = tot - van, max = totaal * 10, punten = 0;
  var eerste = 0, moeizaam = [], keuzes = 0;
  for(var q=van;q<tot;q++){
    var sl = key(c, q), pg = S.pogingen[sl] || 0;
    punten += (S.punten[sl] || 0);
    keuzes += Math.max(1, (S.gekozen[sl] || []).length, pg);
    if(pg === 1) eerste++;
    else if(pg > 1) moeizaam.push({i:q, pg:pg});
  }
  /* De score is hoeveel van je antwoorden goed waren. */
  var pct = keuzes ? Math.round(totaal / keuzes * 100) : 0;
  var best = reeksBestBij(c, van, tot);
  var beterDan = (best && best.pct > pct) ? best.pct : 0;
  var oordeel = (pct > 90) ? 'Gefeliciteerd, je hebt dit ' + (rk ? 'onderwerp' : 'onderdeel') + ' gehaald.'
    : (pct >= 80) ? 'Goed gedaan. Het meeste zat er in &eacute;&eacute;n keer in.'
    : (pct >= 50) ? 'Maak de vragen nog een keer. Je bent er bijna.'
    : 'Doe dit onderdeel nog een keer.';

  var beter;
  if(!moeizaam.length){
    beter = '<p class="beter-klaar">' + svgIcoon('vink', 17)
          + (totaal === 1 ? 'De vraag in &eacute;&eacute;n keer goed. Er is niets dat om een herkansing vraagt.'
              : 'Alle ' + totaal + ' vragen in &eacute;&eacute;n keer goed. Er is niets dat om een herkansing vraagt.') + '</p>';
  } else {
    beter = '<div class="beterlijst">';
    for(var b=0;b<moeizaam.length;b++){
      var m = moeizaam[b], vr = c.vragen[m.i];
      beter += '<button class="beterrij" data-vraag="' + m.i + '">'
             + '<span class="nr">' + (m.i + 1) + '</span>'
             + '<span class="tk"><span class="tt">'
               + (m.pg === 2 ? 'tweede poging' : m.pg + ' pogingen') + '</span>'
             + '<span class="tv">' + vr.v + '</span></span></button>';
    }
    beter += '</div>';
  }

  return '<p class="kruimel" id="uitslagkop">' + kop(rk ? rk.naam + ' afgerond' : 'Onderdeel afgerond', totaal + ' vragen gemaakt') + '</p>'
    + '<div class="bigscore">' + pct + '<small>%</small></div>'
    + '<p class="onderkop" style="margin:0 0 4px">' + totaal + ' van je ' + keuzes + ' antwoorden goed' + (PUNTEN_AAN ? ', samen ' + punten + ' van de ' + max + ' punten' : '')
      + (beterDan ? ' &middot; je beste score blijft ' + beterDan + '%' : '') + '</p>'
    + '<p class="oordeel">' + oordeel + '</p>'
    + '<div class="uitslag">'
      + '<div><span class="n">' + eerste + '</span><span class="l">in &eacute;&eacute;n keer goed</span></div>'
      + '<div><span class="n">' + moeizaam.length + '</span><span class="l">meer dan &eacute;&eacute;n poging</span></div>'
      + (PUNTEN_AAN ? '<div><span class="n">' + punten + '</span><span class="l">van de ' + max + ' punten</span></div>' : '')
    + '</div>'
    + '<div class="beterblok"><span class="caps">' + (moeizaam.length ? 'Wat beter had gekund' : 'Niets om terug te kijken') + '</span>'
      + (moeizaam.length ? '<p class="beter-intro">Klik op een vraag om hem terug te lezen.</p>' : '')
      + beter
    + '</div>'
    + knoppen;
}


function vRechts(c){
  var vlg = volgendeId(), vrg = vorigeId();
  if(gevuld(c) && S.fase === 'lees' && c.lees && c.lees.length) return vLeesRechts(c);
  var navknoppen = '<div class="btnrow">'
    + (vrg ? '<button class="btn sec" data-nav="' + vrg + '">Vorig onderdeel</button>' : '')
    + (vlg ? '<button class="btn" data-nav="' + vlg + '">Volgende onderdeel</button>' : '')
    + '</div>';

  /* Begint dit onderdeel met een opdracht, dan staat die vooraan, ook als de
     vragen er nog niet zijn. */
  if(S.fase === 'vragen' && !reeksNu(c) && opdrachtOpen(c)){
    /* Kom je hier gewoon aan het eind van de vorige vraag, dan hoort de
       opdracht in de telling. Spring je er los naartoe, terwijl de vragen
       ervoor nog openstaan, dan is het alleen de opdracht: anders lijkt het
       alsof je al bijna aan het eind bent. */
    var volgt = gevuld(c) && eersteOpen(c) >= opdrachtPlek(c);
    var terugNaar = Math.min(eersteOpen(c), c.vragen.length - 1);
    return (volgt ? '<p class="kruimel">' + kop('Vraag ' + (opdrachtPlek(c) + 1) + ' van ' + (c.vragen.length + 1)) + '</p>' : '')
      + (function(){
          var opd = OPDRACHT_BIJ[c.id] || {};
          var verder = '<button class="btn' + (CURVE.klaar ? '' : ' sec') + '" data-opdrachtklaar="' + c.id + '">'
            + (!gevuld(c) ? 'Terug naar het dashboard'
                : volgt ? 'Naar de volgende vraag'
                : 'Terug naar oefenen') + svgIcoon('pijl', 15) + '</button>';
          if(opd.soort === 'casus' && CASUS[opd.k]){
            /* de casus hangt aan dezelfde knoppen als die bij een ziektebeeld */
            S.ziekte = opd.k;
            return casusHTML(opd.k, '<div class="btnrow vraagrij casus-verder"><div class="rij-links"></div><div class="rij-rechts">' + verder + '</div></div>');
          }
          curveGebruik(c.id);
          CURVE.verder = verder;
          return '<div id="curvesleep" class="curvesleep slot"></div>';
        })()
      + (gevuld(c) ? vraagStrip(c) : '');
  }
  /* Zonder vragen staat alles al op de pagina zelf; hier dan niets. */
  if(!gevuld(c)) return '';

  var vi = Math.min(S.vIdx, c.vragen.length - 1);
  var vraag = c.vragen[vi], k = key(c, vi), gek = S.gekozen[k] || [];
  var af = beantwoordMet(vraag, gek);
  /* Vooruit mag altijd, ook met een onbeantwoorde vraag achter je. Aan het
     eind rond je gewoon af; wie iets heeft overgeslagen zoekt dat zelf terug
     via de bolletjes. Binnen een reeks geldt dat voor die reeks. */
  var rk = reeksNu(c);
  var rvan = rk ? rk.van : 0, rtot = rk ? rk.tot : c.vragen.length;
  var laatste = vi === rtot - 1;
  var vooruit;
  if(!laatste) vooruit = '<button class="btn' + (af ? '' : ' sec') + '" data-next="1">Volgende vraag</button>';
  else vooruit = '<button class="btn" data-next="1">' + (rk ? 'Rond deze reeks af' : 'Rond dit onderdeel af') + '</button>';
  /* Links wat terug gaat, rechts wat vooruit gaat. */
  var terug = (S.alleenOpd ? '<button class="btn sec" data-railnaar="opdrachten">Terug naar oefenen</button>'
                           : '<button class="btn sec" data-nav="overzicht">Terug naar het dashboard</button>')
    + (vi > rvan ? '<button class="btn sec" data-vraag="' + (vi-1) + '">Vorige vraag</button>' : '')
    + ((vi === 0 && !rk && c.lees && c.lees.length && !S.alleenOpd) ? '<button class="btn sec" data-fase="lees">Leesstof teruglezen</button>' : '');
  var knoppen = '<div class="btnrow vraagrij">'
    + '<div class="rij-links">' + terug + '</div>'
    + '<div class="rij-rechts">' + vooruit + '</div>'
    + '</div>';
  var extra = rk ? 0 : startOpdracht(c);
  /* Heet de reeks bijna hetzelfde als het onderdeel, dan hoeft hij er niet
     nog een keer boven: anders staat er twee keer bijna dezelfde titel. */
  var rkNaam = rk ? rk.naam : '';
  if(rk && zelfdeTitel(rk.naam, c.naam)) rkNaam = '';
  /* Een smal rijtje bolletjes: wat je af hebt krijgt een vinkje, waar je nu
     bent een ring, en je kunt er met een klik naartoe. */
  var bollen = '<div class="vbollen">';
  /* Met maar een vraag valt er niets te bladeren: dan geen bolletje. */
  if(rtot - rvan < 2) bollen = '';
  else for(var vb=rvan; vb<rtot; vb++){
    var pgb = S.pogingen[key(c, vb)] || 0;
    bollen += '<button class="casus-bol vbol' + (pgb ? ' af' : '') + (vb === vi ? ' nu' : '') + '"'
      + ' data-vraag="' + vb + '" aria-label="Vraag ' + (vb - rvan + 1) + '"'
      + ' title="Vraag ' + (vb - rvan + 1) + (pgb ? ': gemaakt' : '') + '">'
      + (pgb ? '&#10003;' : (vb - rvan + 1)) + '</button>';
  }
  if(bollen) bollen += '</div>';
  return '<div class="vraagkop"><p class="kruimel">' + (rk
      ? (rkNaam ? kop(rkNaam, 'vraag ' + (vi - rvan + 1) + ' van ' + (rtot - rvan))
                : kop('Vraag ' + (vi - rvan + 1) + ' van ' + (rtot - rvan)))
      : kop('Vraag ' + (vi + 1 + opdrachtVoor(c, vi)) + ' van ' + (c.vragen.length + extra))) + '</p>'
    + bollen + '</div>'
    + (function(){
        /* Hoort er een tekening bij, dan staat die links in een kaart - net
           als het verhaal bij een casus - en de vraag ernaast. */
        var plaat = (vraag.plaat && VQ_PLAAT[vraag.plaat]) ? VQ_PLAAT[vraag.plaat] : '';
        var kern = '<h2 class="vraag">' + vraag.v + '</h2>' + vraagLijf(c, vi, gek, '', !!plaat) + knoppen;
        if(!plaat) return casusBlok(vraag) + kern;
        return '<div class="vsplit"><div class="plaatkaart">' + plaat
          + '</div><div class="vsplit-vraag">' + kern + '</div></div>';
      })()
    + vraagStrip(c);
}

/* =======================================================================
   OEFENSESSIE
   ======================================================================= */
function vOefen(){
  var O = S.oefen;
  if(!O) return '';
  if(O.pos >= O.lijst.length){
    return '<p class="kruimel">' + kop('Oefensessie', 'afgerond') + '</p>'
      + '<h1>Ronde klaar</h1>'
      + '<p class="onderkop">' + ((O.soort === 'fout' || O.soort === 'ondfout')
          ? 'Een foute vraag gaat uit de lijst zodra je hem in &eacute;&eacute;n keer goed hebt.'
          : 'Wat je fout had kun je meteen nog eens oefenen; dat komt eerder terug dan wat je in &eacute;&eacute;n keer goed had.') + '</p>'
      + '<div class="btnrow">'
        + '<button class="btn" data-oefen="1">Nog een ronde</button>'
        + (foutLijst().length ? '<button class="btn sec" data-oefen="fout">Foute vragen <span class="tel">' + foutLijst().length + '</span></button>' : '')
        + '<button class="btn sec" data-nav="overzicht">Terug naar het overzicht</button>'
      + '</div>';
  }
  var q = O.lijst[O.pos], c = q.c;
  var cellen = '', mt = c.metingen || [];
  for(var m=0;m<mt.length;m++) cellen += meetcel(mt[m]);
  var rest = (3 - (mt.length % 3)) % 3;
  while(rest-- > 0) cellen += '<div></div>';
  return '<p class="kruimel">' + kop('Oefensessie', c.les.titel + ', onderdeel ' + c.inLes) + '</p>'
    + '<h1>' + c.naam + '</h1>'
    + '<p class="onderkop">' + c.sub + '</p>'

    + (c.verhaal
        ? '<div class="paneel klapbaar">'
          + '<div class="paneel-kop"><span class="caps">' + (c.paneelkop || (mt.length ? 'Monitor en lab' : 'Waar het over gaat')) + '</span>'
            + '<button class="paneel-klap" data-paneel="1" aria-label="Tekst tonen of verbergen">' + svgIcoon('pijl', 14) + '</button></div>'
          + (mt.length ? '<div class="meetgrid">' + cellen + '</div>' : '')
          + '<div class="paneel-lijf"' + (mt.length ? ' style="border-top:1px solid var(--line)"' : '')
            + '><p class="verhaal">' + c.verhaal + '</p></div></div>'
        : '');
}
function vOefenRechts(){
  var O = S.oefen;
  if(!O || O.pos >= O.lijst.length) return '';
  var q = O.lijst[O.pos], c = q.c, vraag = c.vragen[q.v];
  var laatste = (O.pos === O.lijst.length - 1);
  var afv = !!O.gekozen[q.k] && O.gekozen[q.k].some(function(x){ return c.vragen[q.v].o[x] && c.vragen[q.v].o[x].goed; });
  var knoppen = '<div class="btnrow vraagrij">'
    + '<div class="rij-links"><button class="btn sec" data-nav="overzicht">Sessie stoppen</button></div>'
    + '<div class="rij-rechts"><button class="btn' + (afv ? '' : ' sec') + '" data-oefennext="1">'
      + (laatste ? 'Afronden' : 'Volgende vraag') + '</button></div>'
    + '</div>';
  var knop = '';
  return '<p class="kruimel">' + kop('Vraag ' + (O.pos+1) + ' van ' + O.lijst.length) + '</p>'
    + '<h2 class="vraag">' + vraag.v + '</h2>'
    + vraagLijf(c, q.v, O.gekozen[q.k] || [], knop)
    + knoppen;
}
/* De oefensessie heeft geen zijkaart meer: de reeks dagen op rij en het
   dagdoel staan nergens anders meer, en stoppen kan onder de vraag. */
function oefenZij(){
  return '';
}

/* =======================================================================
   ZIJBALK EN BOVENBALK
   ======================================================================= */
function klapIcoon(){
  return '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" '
    + 'stroke-linecap="round" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>';
}
/* =======================================================================
   SLEEPOPDRACHT: WELKE KANT SCHUIFT DE CURVE OP
   =======================================================================
   Tien factoren, twee kanten. Je sleept een kaartje naar links of naar rechts,
   of je tikt het aan en tikt daarna de kant aan. Nakijken zegt wat er goed
   staat en wat terug moet. */
var CURVE_ITEMS = [
  {k:'co2hoog', t:'Meer koolzuurgas', s:'hoge pCO<sub>2</sub>', kant:'rechts', w:'Koolzuurgas maakt het bloed zuurder en duwt de zuurstof van het hemoglobine af. Dat is het Bohr-effect.'},
  {k:'phlaag',  t:'Een lagere pH',    s:'acidose',  kant:'rechts', w:'Waterstofionen veranderen de vorm van het hemoglobine, waardoor het de zuurstof eerder loslaat.'},
  {k:'temphoog',t:'Een hogere temperatuur', s:'koorts, inspanning', kant:'rechts', w:'Warmte maakt de binding zwakker, dus het weefsel krijgt meer zuurstof aangeboden.'},
  {k:'bpghoog', t:'Meer 2,3-BPG',     s:'uit de rode cel', kant:'rechts', w:'Deze stof gaat tussen de hemoglobineketens zitten en houdt ze in de losse stand.'},
  {k:'co2laag', t:'Minder koolzuurgas', s:'lage pCO<sub>2</sub>', kant:'links', w:'Zonder dat zuur blijft het hemoglobine in de stevige stand staan.'},
  {k:'phhoog',  t:'Een hogere pH',    s:'alkalose', kant:'links', w:'Bij hyperventilatie stijgt de pH, en dan houdt het hemoglobine de zuurstof juist vast.'},
  {k:'templaag',t:'Een lagere temperatuur', s:'onderkoeling', kant:'links', w:'Kou maakt de binding steviger, dus het weefsel komt er moeilijker bij.'},
  {k:'bpglaag', t:'Minder 2,3-BPG',   s:'bij opgeslagen bloed', kant:'links', w:'Zonder deze stof blijft het hemoglobine in de stevige stand.'},
  {k:'cokool',  t:'Koolstofmonoxide', s:'CO', kant:'links', w:'CO bezet de dragers en zorgt er bovendien voor dat de rest zijn zuurstof vasthoudt.'},
  {k:'foetaal', t:'Foetaal hemoglobine', s:'HbF', kant:'links', w:'Het hemoglobine van een ongeboren kind bindt steviger, zodat het zuurstof kan overnemen van de moeder.'}
];
/* Dezelfde sleepvorm, maar dan voor de driehoek van Virchow: tien
   risicofactoren, drie hoeken. */
var VIRCHOW_ITEMS = [
  {k:'operatie', t:'Een grote operatie', s:'chirurgie', kant:'wand', w:'Bij een operatie raakt de binnenbekleding van vaten beschadigd: op die ruwe plek hecht het bloed zich en start de stolling.'},
  {k:'infuus', t:'Een infuus', s:'chemische prikkeling', kant:'wand', w:'De naald en de middelen die erdoorheen lopen prikkelen en beschadigen de vaatwand van binnenuit.'},
  {k:'sclerose', t:'Arteriosclerose', s:'plaque in de wand', kant:'wand', w:'Een plaque maakt de wand ruw, en scheurt het kapje, dan ziet het bloed een beschadigde wand.'},
  {k:'gips', t:'Een gips om het been', s:'immobilisatie', kant:'stase', w:'Onder gips staat de spierpomp stil, dus het bloed blijft in het been hangen: stase.'},
  {k:'vliegreis', t:'Een lange vliegreis', s:'uren stilzitten', kant:'stase', w:'Uren stilzitten legt de spierpomp van de kuiten stil: het bloed blijft staan.'},
  {k:'bedleger', t:'Bedlegerigheid', s:'dagen plat liggen', kant:'stase', w:'Wie ligt gebruikt zijn beenspieren niet, en zonder spierpomp stroomt het bloed traag.'},
  {k:'spatader', t:'Spataderen', s:'uitgerekte venen', kant:'stase', w:'In uitgerekte aderen met lekkende kleppen zakt het bloed uit en blijft het staan.'},
  {k:'uitdroging', t:'Uitdroging', s:'te weinig vocht', kant:'samen', w:'Met te weinig vocht wordt het bloed dik en stroperig: de samenstelling verandert.'},
  {k:'kanker', t:'Kanker', s:'maligniteit', kant:'samen', w:'Sommige tumoren maken stoffen die het bloed stolbaarder maken: de samenstelling verandert.'},
  {k:'trombofilie', t:'Een aangeboren stollingsneiging', s:'trombofilie', kant:'samen', w:'Het stolsysteem zelf staat scherper afgesteld: het bloed is van zichzelf stolbaarder.'}
];
/* Dezelfde sleepvorm, nu voor de indeling op celgrootte: negen oorzaken,
   drie maten. */
var MCV_ITEMS = [
  {k:'colon', t:'Een bloedend coloncarcinoom', s:'chronisch occult bloedverlies', kant:'micro', w:'Maandenlang druppel voor druppel verlies put de ijzervoorraad uit, en zonder ijzer blijven de cellen klein.'},
  {k:'voeding', t:'Te weinig ijzer in de voeding', s:'ijzergebrek', kant:'micro', w:'Zonder ijzer kan het hemoglobine niet goed opgebouwd worden: kleine cellen.'},
  {k:'maagresectie', t:'Een maagresectie', s:'malabsorptie van ijzer', kant:'micro', w:'Na een maagoperatie wordt ijzer slechter opgenomen in de darm, met een ijzergebrek tot gevolg.'},
  {k:'trauma', t:'Fors bloedverlies bij een trauma', s:'acuut bloedverlies', kant:'normo', w:'De cellen die verloren gaan waren normaal gevormd; alle bouwstoffen waren aanwezig.'},
  {k:'nier', t:'Chronische nierinsuffici&euml;ntie', s:'te weinig EPO', kant:'normo', w:'Het beenmerg kan prima cellen maken, maar krijgt het signaal niet. Wat er gemaakt wordt, is gewoon van normale grootte.'},
  {k:'leukemie', t:'Leukemie die het beenmerg verdringt', s:'beenmerginfiltratie', kant:'normo', w:'Er worden te weinig cellen gemaakt, maar de cellen die er komen hebben een normale maat.'},
  {k:'b12', t:'Een tekort aan vitamine B12', s:'bijvoorbeeld zonder dierlijke producten', kant:'macro', w:'Zonder B12 hapert de DNA-synthese: de cel groeit door terwijl de deling achterblijft.'},
  {k:'folium', t:'Foliumzuurtekort bij een zwangerschap', s:'snelle weefselgroei', kant:'macro', w:'Bij snelle groei is de behoefte hoog. Zonder foliumzuur stokt de celdeling en worden de cellen groot.'},
  {k:'alcohol', t:'Langdurig alcoholmisbruik', s:'tekort aan foliumzuur', kant:'macro', w:'Alcohol verstoort de opname en het gebruik van foliumzuur, met grote cellen als gevolg.'}
];
/* De tien situaties bij de vier vormen van hypoxie: elke situatie hoort bij
   een plek in de keten van long naar cel. */
var VORM_ITEMS = [
  {k:'pneumonie', t:'Een pneumonie met een volgelopen onderkwab', s:'saturatie 86 procent', kant:'hypoxemisch', w:'De long krijgt het bloed niet goed geladen, dus het tekort ontstaat al voordat het bloed vertrekt.'},
  {k:'astma', t:'Een ernstige astma-aanval', s:'de lucht komt er nauwelijks in', kant:'hypoxemisch', w:'Er komt te weinig lucht bij de longblaasjes, en daardoor raakt het bloed niet vol.'},
  {k:'hoogte', t:'Bergbeklimmen op grote hoogte', s:'dunne lucht, lage zuurstofdruk', kant:'hypoxemisch', w:'De ingeademde lucht bevat al te weinig zuurstof, dus het bloed laadt onvoldoende.'},
  {k:'stilstand', t:'Een hartstilstand', s:'de pomp staat stil', kant:'ischemisch', w:'Het bloed is goed geladen, maar het komt nergens meer: het probleem zit in de circulatie.'},
  {k:'slagader', t:'Een afgesloten slagader in het been', s:'koud, bleek en pijnlijk onderbeen', kant:'ischemisch', w:'Alleen dat been komt tekort, en juist dat verraadt een probleem in de doorstroming.'},
  {k:'shock', t:'Een shock met een lage bloeddruk', s:'het bloed bereikt het weefsel niet', kant:'ischemisch', w:'Het bloed is gevuld, maar de druk is te laag om het bij het weefsel te krijgen.'},
  {k:'maagbloeding', t:'Een maagbloeding met een Hb van 4', s:'veel dragers verloren', kant:'anemisch', w:'De dragers die er nog zijn zitten gewoon vol, maar er zijn er te weinig over.'},
  {k:'ijzer', t:'Jarenlang ijzergebrek', s:'te weinig hemoglobine aangemaakt', kant:'anemisch', w:'Zonder ijzer maakt het beenmerg te weinig hemoglobine, en dus te weinig bruikbare dragers.'},
  {k:'cyanide', t:'Een cyanidevergiftiging', s:'de verbranding in de cel ligt stil', kant:'histotoxisch', w:'De zuurstof komt netjes aan, maar de cel kan er niets mee.'}
];
/* Waar hapert de gaswisseling: bij het in- en uitademen, bij de oversteek over
   het vlies, of bij de doorbloeding langs het blaasje. */
var VDP_ITEMS = [
  {k:'dwarslaesie', t:'Een hoge dwarslaesie waardoor het diafragma niet meer aanspant', s:'', kant:'ventilatie', w:'Zonder diafragma komt er geen verse lucht meer in het blaasje; het vlies en de doorbloeding mankeren niets.'},
  {k:'slijmprop', t:'Een slijmprop die een bronchus afsluit', s:'', kant:'ventilatie', w:'De lucht komt niet verder dan de prop, dus het blaasje erachter wordt niet meer geventileerd.'},
  {k:'pneumothorax', t:'Een pneumothorax waardoor de long samenvalt', s:'', kant:'ventilatie', w:'Een samengevallen long laat zich niet meer vullen: er gaat geen lucht meer in en uit.'},
  {k:'fibrose', t:'Longfibrose, waarbij het vlies tussen lucht en bloed dikker en stugger wordt', s:'', kant:'diffusie', w:'Hoe dikker het vlies, hoe trager de oversteek. De lucht komt aan en het bloed stroomt, alleen de overgang hapert.'},
  {k:'oedeem', t:'Longoedeem, waarbij er vocht staat tussen het blaasje en het haarvat', s:'', kant:'diffusie', w:'Het vocht legt een extra laag tussen lucht en bloed, en juist dat maakt de oversteek traag.'},
  {k:'embolie', t:'Een longembolie die een tak van de longslagader afsluit', s:'', kant:'perfusie', w:'De lucht komt gewoon aan, maar er stroomt geen bloed meer langs om hem op te halen.'},
  {k:'stilstand', t:'Een hartstilstand, waardoor er geen bloed meer langs de blaasjes komt', s:'', kant:'perfusie', w:'Zonder pomp staat de doorbloeding stil; het mooiste blaasje is dan nutteloos.'},
  {k:'shocktop', t:'Shock met een lage bloeddruk, waardoor de longtoppen nauwelijks doorbloed raken', s:'', kant:'perfusie', w:'Die toppen worden nog wel geventileerd, alleen stroomt er te weinig bloed langs.'}
];
/* De tekenen van zuurstoftekort, vroeg of laat. */
var SYMP_ITEMS = [
  {k:'onrust', t:'Onrustig en friemelig', s:'', kant:'vroeg', w:'Onrust komt vroeg: de hersenen merken het tekort als eerste, terwijl het lichaam nog compenseert.'},
  {k:'angst', t:'Angstig en gejaagd', s:'', kant:'vroeg', w:'Angst hoort bij de vroege fase, als het lichaam in de hoogste versnelling staat.'},
  {k:'tachycardie', t:'Een snelle pols', s:'', kant:'vroeg', w:'Een snelle pols is compensatie: het hart pompt harder om het tekort op te vangen.'},
  {k:'tachypneu', t:'Een snelle ademhaling', s:'', kant:'vroeg', w:'Sneller ademen haalt meer zuurstof binnen, en is dus een teken van compensatie.'},
  {k:'bleek', t:'Bleke, klamme huid', s:'', kant:'vroeg', w:'Het bloed wordt naar hart en hersenen gestuurd. Die centralisatie hoort bij de compensatie.'},
  {k:'brady', t:'Een trage pols', s:'', kant:'laat', w:'Een dalende pols is geen opknappen maar uitputting: de compensatie houdt het niet meer vol.'},
  {k:'verward', t:'Extreme onrust en verwardheid', s:'', kant:'laat', w:'Lichte onrust is vroeg. Verwardheid en extreme onrust horen bij de late fase.'},
  {k:'dyspneu', t:'Zichtbare, zware benauwdheid', s:'', kant:'laat', w:'Zware, zichtbare benauwdheid komt pas als het ademen alle moeite kost.'},
  {k:'cyanose', t:'Blauwe lippen, tong en nagels', s:'', kant:'laat', w:'Cyanose verschijnt pas als er al veel onverzadigd hemoglobine is: een laat teken.'},
  {k:'suf', t:'Sufheid en een dalend bewustzijn', s:'', kant:'laat', w:'Een dalend bewustzijn betekent dat de hersenen het tekort niet meer opvangen, en dat is laat.'}
];
/* Welke sleepopdracht bij welk onderdeel hoort: de kaartjes, de vakken en de
   teksten eromheen. */
/* Na een brand spelen er drie oorzaken door elkaar. Deze kaartjes zijn geen
   namen maar bevindingen: je legt elk teken bij de oorzaak die het verraadt. */
var BRAND_ITEMS = [
  {k:'hees', t:'Een hese stem', s:'kort na de brand', kant:'luchtweg', w:'Een hese stem komt van beschadiging en beginnende zwelling in de luchtweg zelf.'},
  {k:'stridor', t:'Stridor bij het inademen', s:'hoorbaar zonder stethoscoop', kant:'luchtweg', w:'Een hoorbare inademing betekent een vernauwing hoog in de luchtweg: daar zit de zwelling.'},
  {k:'roetkeel', t:'Roet en zwelling in de keel', s:'bij inspectie', kant:'luchtweg', w:'Wat je in de keel ziet zegt iets over de luchtweg, niet over het bloed of de cel.'},
  {k:'gezin', t:'Een gezin met hoofdpijn', s:'buiten knappen ze op', kant:'co', w:'Meer mensen in hetzelfde huis tegelijk ziek en buiten weer beter: dat is het patroon van koolmonoxide.'},
  {k:'hbco', t:'Een HbCO van 18 procent', s:'uit het bloedgas', kant:'co', w:'Het HbCO meet precies hoeveel hemoglobine door koolmonoxide bezet is.'},
  {k:'meter100', t:'Een meter die 100 procent blijft geven', s:'bij een zieke pati&euml;nt', kant:'co', w:'De saturatiemeter ziet koolmonoxide aan voor zuurstof en leest daardoor te hoog.'},
  {k:'lactaat11', t:'Een lactaat van 11', s:'bij een zuurstofspanning van 42 kPa', kant:'cyanide', w:'Volop zuurstof in het bloed en toch verbranding zonder zuurstof: dan ligt het gebruik in de cel stil.'},
  {k:'veneus88', t:'Veneus bloed op 88 procent', s:'normaal is ongeveer 70', kant:'cyanide', w:'Het weefsel heeft er niets uit gehaald: de zuurstof kwam langs en bleef liggen.'},
  {k:'bewustnee', t:'Een bewustzijn dat niet opklaart', s:'ondanks maximale zuurstof', kant:'cyanide', w:'Meer zuurstof lost niets op zolang de cel hem niet kan gebruiken.'}
];
var KLEP_ITEMS = [
  {k:'tri', t:'Tricuspidalisklep', s:'de naam', kant:'rb-rk', w:'Tri staat voor drie slippen, en die klep zit rechts: tussen de rechterboezem en de rechterkamer.'},
  {k:'tri2', t:'Drie slippen aan peesdraden', s:'de bouw', kant:'rb-rk', w:'Slippen aan peesdraden horen bij een boezem-kamerklep. Drie slippen is de rechterkant.'},
  {k:'mitr', t:'Mitralisklep', s:'de naam', kant:'lb-lk', w:'De mitralisklep zit links, tussen de linkerboezem en de linkerkamer, en heeft maar twee slippen.'},
  {k:'mitr2', t:'Twee slippen aan peesdraden', s:'de bouw', kant:'lb-lk', w:'Twee slippen is de mitralisklep, en die hangt tussen de linkerboezem en de linkerkamer.'},
  {k:'pulm', t:'Pulmonalisklep', s:'de naam', kant:'rk-long', w:'Pulmonalis verwijst naar de long: deze klep staat bij de uitgang van de rechterkamer.'},
  {k:'pulm2', t:'Drie zakjes, zonder peesdraden', s:'de bouw', kant:'rk-long', w:'Zakjes zonder peesdraden horen bij een uitgangsklep. Deze gaat naar de longslagader.'},
  {k:'aorta', t:'Aortaklep', s:'de naam', kant:'lk-aorta', w:'De aortaklep staat bij de uitgang van de linkerkamer, vlak voor de aorta.'},
  {k:'aorta2', t:'Drie zakjes, vlak onder de kransslagaders', s:'de bouw', kant:'lk-aorta', w:'De kransslagaders ontspringen vlak boven de aortaklep, dus dit is de uitgang van de linkerkamer.'}
];
var SLEEP_SETS = {
  hyp:{items:VDP_ITEMS,
    kop:'Waar hapert de gaswisseling?',
    intro:'Leg elke situatie bij de stap die mankeert. Sleep het kaartje, of tik het aan en tik daarna de stap aan.',
    vakken:[{k:'ventilatie', t:'Ventilatie', s:'verse lucht in en uit het blaasje'},
            {k:'diffusie', t:'Diffusie', s:'de oversteek over het vlies'},
            {k:'perfusie', t:'Perfusie', s:'bloed langs het blaasje'}],
    afzin:'Alle acht goed. Bij hypoxemische hypoxie hapert altijd een van deze drie stappen.'},
  kleppen:{items:KLEP_ITEMS,
    kop:'Waar ligt welke klep?',
    intro:'Leg elk kaartje bij de twee ruimtes waartussen die klep ligt. Sleep het kaartje, of tik het aan en tik daarna het vak aan.',
    vakken:[{k:'rb-rk', t:'Rechterboezem naar rechterkamer', s:'boezem-kamerklep'},
            {k:'lb-lk', t:'Linkerboezem naar linkerkamer', s:'boezem-kamerklep'},
            {k:'rk-long', t:'Rechterkamer naar de longslagader', s:'uitgangsklep'},
            {k:'lk-aorta', t:'Linkerkamer naar de aorta', s:'uitgangsklep'}],
    afzin:'Alle acht goed. Je herkent de kleppen nu aan hun naam en aan hun bouw.'},
  symp:{items:SYMP_ITEMS,
    kop:'',
    intro:'Leg elk teken bij de fase waar het bij hoort. Sleep het kaartje, of tik het aan en tik daarna de fase aan.',
    vakken:[{k:'vroeg', t:'Vroeg', s:'compensatie: het lichaam werkt harder'},
            {k:'laat', t:'Laat', s:'uitputting: de compensatie houdt het niet'}],
    afzin:'Alle tien goed. Vroeg is compensatie, laat is uitputting, en de omslag van snel naar traag is het alarm.'},
  hypoxie:{items:VORM_ITEMS,
    kop:'Welke vorm van hypoxie is dit?',
    intro:'Leg elke situatie bij de vorm van hypoxie die erbij hoort. Sleep het kaartje, of tik het aan en tik daarna de vorm aan.',
    vakken:[{k:'hypoxemisch', t:'Hypoxemisch', s:'de long laadt het bloed niet'},
            {k:'ischemisch', t:'Ischemisch', s:'het bloed komt niet aan'},
            {k:'anemisch', t:'Anemisch', s:'te weinig dragers'},
            {k:'histotoxisch', t:'Histotoxisch', s:'de cel kan het niet gebruiken'}],
    afzin:'Alle negen goed. Je loopt zo de hele keten langs: de long, de circulatie, de dragers en ten slotte de cel.'},
  curve:{items:CURVE_ITEMS,
    kop:'Welke kant schuift de curve op?',
    intro:'Leg elke factor bij de kant waar de curve naartoe schuift. Sleep het kaartje, of tik het aan en tik daarna de kant aan.',
    vakken:[{k:'links', t:'Naar links', s:'steviger vast'}, {k:'rechts', t:'Naar rechts', s:'makkelijker los'}],
    afzin:'Alle tien goed. Alles wat omhoog gaat bij inspanning schuift de curve naar rechts.'},
  oorzaken:{items:VIRCHOW_ITEMS,
    kop:'Welke hoek van de driehoek?',
    intro:'Leg elke risicofactor bij de hoek van de driehoek van Virchow waar hij bij hoort. Sleep het kaartje, of tik het aan en tik daarna de hoek aan.',
    vakken:[{k:'wand', t:'Vaatwandschade', s:'de wand raakt beschadigd'}, {k:'stase', t:'Stase', s:'het bloed staat stil'}, {k:'samen', t:'Veranderde samenstelling', s:'het bloed zelf verandert'}],
    afzin:'Alle tien goed. Hoe meer hoeken bij een pati&euml;nt meedoen, hoe groter de kans op een trombose.'},
  anemoorz:{items:MCV_ITEMS,
    kop:'Welke celgrootte hoort erbij?',
    intro:'Leg elke oorzaak bij de celgrootte die het lab zou meten. Sleep het kaartje, of tik het aan en tik daarna de maat aan.',
    vakken:[{k:'micro', t:'Microcytair', s:'kleiner dan 80 fl'}, {k:'normo', t:'Normocytair', s:'80 tot 100 fl'}, {k:'macro', t:'Macrocytair', s:'groter dan 100 fl'}],
    afzin:'Alle negen goed. Te weinig ijzer geeft kleine cellen, te weinig B12 of foliumzuur juist grote, en verlies of uitval laat de maat gewoon normaal.'},
  histoxoorz:{items:BRAND_ITEMS,
    kop:'Welke oorzaak past bij dit teken?',
    intro:'Leg elk teken bij de oorzaak die het verraadt. Sleep het kaartje, of tik het aan en tik daarna de oorzaak aan.',
    vakken:[{k:'luchtweg', t:'Zwelling van de luchtweg', s:'de lucht komt er niet meer langs'},
            {k:'co', t:'Koolmonoxide', s:'de dragers zijn bezet'},
            {k:'cyanide', t:'Cyanide', s:'de cel kan de zuurstof niet gebruiken'}],
    afzin:'Alle negen goed. Na een brand spelen ze vaak alle drie tegelijk, en je houdt ze alleen uit elkaar aan wat je meet en ziet.'}
};
var CURVE = {plaats:{}, gekozen:null, klaar:false, geschud:null, setId:'curve'};
function sleepSet(){ return SLEEP_SETS[CURVE.setId] || SLEEP_SETS.curve; }
function curveGebruik(id){
  var nid = SLEEP_SETS[id] ? id : 'curve';
  if(CURVE.setId !== nid){ CURVE.setId = nid; curveHerstel(); }
}
function curveSchud(){
  var kop = sleepSet().items.slice();
  for(var i=kop.length-1;i>0;i--){ var j = Math.floor(Math.random()*(i+1)), t = kop[i]; kop[i] = kop[j]; kop[j] = t; }
  CURVE.geschud = kop;
}
function curveReset(){ CURVE.plaats = {}; CURVE.gekozen = null; CURVE.klaar = false; CURVE.gescoord = false; curveSchud(); }
function curveItem(k){
  var its0 = sleepSet().items;
  for(var i=0;i<its0.length;i++) if(its0[i].k === k) return its0[i];
  return null;
}
function curveKaart(it, kant){
  var goed = CURVE.klaar && kant && kant === it.kant;
  var mis  = CURVE.klaar && kant && kant !== it.kant;
  return '<div class="cv-kaart' + (CURVE.gekozen === it.k ? ' gekozen' : '')
    + (goed ? ' goed' : '') + (mis ? ' mis' : '') + '" draggable="true" data-curvekies="' + it.k + '">'
    + '<b>' + it.t + '</b>' + (it.s ? '<small>' + it.s + '</small>' : '')
    + (mis ? ('<div class="cv-balk"><span class="cv-pijl">' + svgIcoon('pijl', 13) + '</span>'
        + '<span><span class="cv-vaknaam">' + vakNaam(it.kant) + '</span> &middot; ' + it.w
        + '</span></div>') : '') + '</div>';
}
/* De naam van het vak waar een kaartje hoort, voor de uitleg bij een misser. */
function vakNaam(kant){
  var vks = sleepSet().vakken;
  for(var i=0;i<vks.length;i++) if(vks[i].k === kant) return vks[i].t;
  return kant;
}
function curveVak(kant, titel, onder){
  var h = '<div class="cv-vak" data-curvezet="' + kant + '"><div class="cv-vakkop"><b>' + titel + '</b><small>' + onder + '</small></div>'
        + '<div class="cv-vakin">';
  var n = 0, itsV = sleepSet().items;
  for(var i=0;i<itsV.length;i++){
    var it = itsV[i];
    if(CURVE.plaats[it.k] === kant){ h += curveKaart(it, kant); n++; }
  }
  if(!n) h += '<p class="cv-leeg">Sleep of tik een kaartje hierheen</p>';
  return h + '</div></div>';
}
function curveHTML(){
  if(!CURVE.geschud) curveSchud();
  var voorraad = '', open = 0;
  for(var i=0;i<CURVE.geschud.length;i++){
    var it = CURVE.geschud[i];
    if(!CURVE.plaats[it.k]){ voorraad += curveKaart(it, null); open++; }
  }
  var set = sleepSet(), its = set.items;
  var goed = 0, totaal = 0;
  for(var q=0;q<its.length;q++){
    var k = its[q].k;
    if(CURVE.plaats[k]){ totaal++; if(CURVE.plaats[k] === its[q].kant) goed++; }
  }
  var h = '<div class="cv-blok' + (set.vakken.length === 3 ? ' drie' : '') + '">'
    + '<div class="cv-kop">' + (set.kop ? '<h3>' + set.kop + '</h3>' : '')
    + '<p>' + set.intro + '</p></div>'
    + '<div class="cv-voorraad' + (open ? '' : ' leeg') + '" data-curvezet="voorraad">'
    + (open ? voorraad : '<p class="cv-leeg">Alles is verdeeld. Kijk het na.</p>')
    + '</div>'
    + '<div class="cv-vakken' + (set.vakken.length === 3 ? ' drie' : '') + '">';
  for(var vv=0;vv<set.vakken.length;vv++)
    h += curveVak(set.vakken[vv].k, set.vakken[vv].t, set.vakken[vv].s);
  h += '</div>';
  var links = '';
  if(CURVE.klaar){
    h += '<p class="cv-uitslag' + (goed === its.length ? ' af' : '') + '">'
      + (goed === its.length
          ? set.afzin
          : goed + ' van de ' + its.length + ' staat goed. Bij de rode kaartjes staat waarom ze ergens anders horen.')
      + '</p>';
    links = '<button class="btn sec" data-curvereset="1">De rode opnieuw</button>'
          + '<button class="btn sec" data-curvereset="leeg">Helemaal opnieuw</button>';
  } else {
    links = '<button class="btn" data-curvecheck="1"' + (open ? ' disabled' : '') + '>Nakijken</button>'
      + (totaal ? '<button class="btn sec" data-curvereset="1">Leegmaken</button>' : '');
  }
  /* Links wat bij de opdracht hoort, rechts de doorknop: dezelfde plek als bij
     een vraag. */
  h += '<div class="btnrow vraagrij cv-knoppen">'
     + '<div class="rij-links">' + links + '</div>'
     + '<div class="rij-rechts">' + (CURVE.verder || '') + '</div>'
     + '</div>'
     + (CURVE.klaar ? '' : '<p class="opdracht-slot">Verdeel de kaartjes en kijk ze na. Je mag ook alvast verder; de opdracht blijft dan oranje staan en je kunt hem later afmaken.</p>');
  return h + '</div>';
}
function curveTeken(){
  var el = document.getElementById('curvesleep');
  if(el) el.innerHTML = curveHTML();
}
/* Slepen met de muis. De klikjes lopen via de gewone klikafhandeling. */
function curveStart(){
  var el = document.getElementById('curvesleep');
  if(!el) return;
  curveTeken();
  var van = null;
  el.addEventListener('dragstart', function(e){
    var kaart = e.target.closest ? e.target.closest('.cv-kaart') : null;
    if(!kaart || CURVE.klaar) return;
    van = kaart.dataset.curvekies;
    kaart.classList.add('sleep');
    e.dataTransfer.effectAllowed = 'move';
    try{ e.dataTransfer.setData('text/plain', van); }catch(_){}
  });
  el.addEventListener('dragover', function(e){
    var vak = e.target.closest ? e.target.closest('[data-curvezet]') : null;
    if(!vak) return;
    e.preventDefault();
    var alle = el.querySelectorAll('[data-curvezet]');
    for(var i=0;i<alle.length;i++) alle[i].classList.toggle('over', alle[i] === vak);
  });
  el.addEventListener('drop', function(e){
    var vak = e.target.closest ? e.target.closest('[data-curvezet]') : null;
    if(!vak || !van) return;
    e.preventDefault();
    curveZet(van, vak.dataset.curvezet);
    van = null;
  });
  el.addEventListener('dragend', function(){
    var alle = el.querySelectorAll('[data-curvezet]');
    for(var i=0;i<alle.length;i++) alle[i].classList.remove('over');
    var ks = el.querySelectorAll('.cv-kaart');
    for(var j=0;j<ks.length;j++) ks[j].classList.remove('sleep');
    van = null;
  });
}
function curveZet(k, kant){
  if(CURVE.klaar) return;
  if(kant === 'voorraad') delete CURVE.plaats[k];
  else CURVE.plaats[k] = kant;
  CURVE.gekozen = null;
  curveBewaar();
  curveTeken();
}
/* Waar de kaartjes lagen blijft bewaard, zodat je bij terugkomen je eigen
   antwoorden terugziet in plaats van een lege opdracht. */
function curveBewaar(){
  S.opdrachtStand = S.opdrachtStand || {};
  var kop = {};
  for(var k in CURVE.plaats) if(CURVE.plaats.hasOwnProperty(k)) kop[k] = CURVE.plaats[k];
  S.opdrachtStand[CURVE.setId] = {plaats:kop, klaar:!!CURVE.klaar, gescoord:!!CURVE.gescoord};
  bewaar();
}
/* Terug bij een opdracht die je al deed: je eigen verdeling staat er weer,
   nagekeken en wel. Is er niets bewaard, dan begin je gewoon opnieuw. */
/* De verdeling zoals hij nu ligt telt mee als ronde; je beste blijft staan. */
function curveTel(){
  var its = sleepSet().items, goed = 0;
  for(var i=0;i<its.length;i++) if(CURVE.plaats[its[i].k] === its[i].kant) goed++;
  var pct = its.length ? Math.round(goed / its.length * 100) : 0;
  S.opdrachtPct = S.opdrachtPct || {};
  var oud = S.opdrachtPct[CURVE.setId];
  if(typeof oud !== 'number' || pct > oud) S.opdrachtPct[CURVE.setId] = pct;
  S.opdrachtGedaan = S.opdrachtGedaan || {};
  S.opdrachtGedaan[CURVE.setId] = true;
  S.over = S.over || {}; delete S.over['opd:' + CURVE.setId];
}
function curveHerstel(){
  var st = (S.opdrachtStand || {})[CURVE.setId];
  if(!st || !st.plaats){ curveReset(); return; }
  CURVE.plaats = {};
  for(var k in st.plaats) if(st.plaats.hasOwnProperty(k)) CURVE.plaats[k] = st.plaats[k];
  CURVE.klaar = !!st.klaar;
  CURVE.gescoord = !!st.gescoord;
  CURVE.gekozen = null;
  curveSchud();
  /* Lag de opdracht nagekeken klaar, dan telt die verdeling alsnog mee: zo
     blijft de hoogste score staan, ook na een wijziging in de telling. */
  if(CURVE.klaar) curveTel();
}
function curveHervat(id){ curveGebruik(id); curveHerstel(); }

/* =======================================================================
   INHOUD UIT DE OPSLAG
   =======================================================================
   De stof staat niet in de pagina maar in een kleine opslag ernaast. Wie
   bewerkrechten heeft kan hem via Beheer vullen; iedereen leest hem. Blijft de
   opslag leeg of onbereikbaar, dan werkt het leerpad gewoon met wat er in de
   pagina staat. */
var INH = {db:null, wie:null, mag:false, status:'uit', docs:{}};

/* Een losse kopie van het leerpad (bijvoorbeeld op een eigen server) draagt de
   stof mee in het bestand zelf. Staat die er, dan is er niets op te halen. */
function inhUitBestand(){
  var v = window.VPAZ_INHOUD, k;
  if(!v) return false;
  for(k in v) if(Object.prototype.hasOwnProperty.call(v, k)) INH.docs[k] = v[k];
  INH.status = 'aan';
  inhToepassen();
  _slides = {};
  render();
  return true;
}

function inhVerbind(){
  if(INH.status !== 'uit' && INH.status !== 'wacht') return;
  INH.status = 'bezig';
  if(window.VPAZ_INHOUD && inhUitBestand()) return;
  /* De online omgeving meldt zich soms later dan de pagina; even blijven kijken. */
  if(!window.claude || typeof claude.use !== 'function'){
    INH.pogingen = (INH.pogingen || 0) + 1;
    INH.status = 'wacht';
    if(INH.pogingen > 20){ INH.status = 'alleen'; return; }
    if(!INH.timer){
      INH.timer = setTimeout(function(){ INH.timer = null; if(INH.status === 'wacht') inhVerbind(); }, 700);
    }
    return;
  }
  Promise.all([claude.use('db'), claude.use('user')]).then(function(r){
    INH.db = r[0]; INH.wie = r[1];
    if(!INH.db){ INH.status = 'alleen'; return; }
    if(INH.wie && INH.wie.canEdit) INH.wie.canEdit().then(function(k){ INH.mag = !!k; render(); });
    return INH.db.collection('inhoud').get().then(function(snap){
      for(var i=0;i<snap.docs.length;i++){
        var d = snap.docs[i], v = d.data();
        if(v) INH.docs[d.id] = v;
      }
    }).catch(function(){ /* de hele collectie in een keer lukte niet */ })
      .then(function(){ return inhAanvullen(); })
      .then(function(){
        INH.status = 'aan';
        inhToepassen();
        _slides = {};
        render();
        inhVolgen();
      });
  }).catch(function(){ INH.status = 'alleen'; });
}
/* Ophalen wat in de verzameling ontbrak. Een enkele keer komt niet alles mee
   als de stof in een keer wordt opgehaald; dan halen we die documenten
   alsnog los op, zodat er nooit stilletjes lege leesstof overblijft. */
function inhAanvullen(){
  if(!INH.db) return Promise.resolve();
  var mis = [], i;
  for(i=0;i<PAD.length;i++) if(!INH.docs[PAD[i].id]) mis.push(PAD[i].id);
  if(!INH.docs._begrippen) mis.push('_begrippen');
  if(!INH.docs._ziektebeelden) mis.push('_ziektebeelden');
  if(!mis.length) return Promise.resolve();
  var col = INH.db.collection('inhoud');
  return Promise.all(mis.map(function(id){
    try{
      return col.doc(id).get().then(function(d){
        var v = (d && typeof d.data === 'function') ? d.data() : null;
        if(v) INH.docs[id] = v;
      }).catch(function(){});
    }catch(e){ return Promise.resolve(); }
  }));
}
/* Blijven luisteren: wordt de stof elders aangepast, dan ververst de pagina
   zichzelf, zonder dat iemand hem opnieuw hoeft te laden. */
function inhVolgen(){
  if(!INH.db || INH.volgt) return;
  try{
    var col = INH.db.collection('inhoud');
    if(typeof col.onSnapshot !== 'function') return;
    INH.volgt = true;
    col.onSnapshot(function(snap){
      if(!snap || !snap.docs) return;
      var anders = false;
      for(var i=0;i<snap.docs.length;i++){
        var d = snap.docs[i], v = d.data();
        if(!v) continue;
        var oud = INH.docs[d.id];
        if(!oud || JSON.stringify(oud) !== JSON.stringify(v)){
          INH.docs[d.id] = v;
          anders = true;
        }
      }
      if(anders){
        inhToepassen();
        _slides = {};
        render();
      }
    });
  }catch(e){ INH.volgt = false; }
}
/* De opgeslagen stof over de pagina heen leggen en alles opnieuw opbouwen. */
function inhToepassen(){
  _kenm = {};
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i], d = INH.docs[c.id];
    if(!d) continue;
    if(Object.prototype.toString.call(d.lees) === '[object Array]'){
      c.lees = d.lees;
      for(var lb=0;lb<c.lees.length;lb++){
        if(c.lees[lb] && typeof c.lees[lb].html === 'string') c.lees[lb].html = platenInvullen(c.lees[lb].html);
      }
    }
    if(Object.prototype.toString.call(d.vragen) === '[object Array]') c.vragen = d.vragen;
    if(typeof d.leestitel === 'string' && d.leestitel) c.leestitel = d.leestitel;
    if(typeof d.leesonderkop === 'string') c.leesonderkop = d.leesonderkop;
  }
  var zb = INH.docs._ziektebeelden;
  if(zb && Object.prototype.toString.call(zb.lijst) === '[object Array]' && zb.lijst.length){
    ZIEKTEBEELDEN.length = 0;
    for(var z=0;z<zb.lijst.length;z++) ZIEKTEBEELDEN.push(zb.lijst[z]);
  }
  var bg = INH.docs._begrippen;
  if(bg && bg.lijst && typeof bg.lijst === 'object'){
    for(var k in bg.lijst) if(bg.lijst.hasOwnProperty(k)) GLOS[k] = bg.lijst[k];
    if(bg.groep) for(var g in bg.groep) if(bg.groep.hasOwnProperty(g)) BEGRIP_GROEP[g] = bg.groep[g];
    /* Korte uitleg bij een woord in een vraag, zonder dat het antwoord eruit valt af te leiden. */
    if(bg.tips) for(var tp in bg.tips) if(bg.tips.hasOwnProperty(tp)) TIPS[tp] = bg.tips[tp];
  }
  var vqc = ondVan('vq');
  if(vqc && vqc.lees && vqc.lees.length) vqPlatenUit(vqc.lees[0].html);
  sleutelsOmzetten();
  husselOpties();
  instapBouw();
  schoonHalveBlokken();
  _zoeklijst = null;
}
/* Voortgang telt pas als een heel blok gemaakt is. Alles wat uit een eerdere
   keer is blijven staan en nog niet af is, gaat er bij het laden uit: zo begin
   je zo'n blok weer bij vraag een. */
function schoonHalveBlokken(){
  var weg = 0;
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i];
    if(!c.vragen || !c.vragen.length) continue;
    var themas = [], bij = {};
    for(var v=0;v<c.vragen.length;v++){
      var q = c.vragen[v];
      if(!q || !q.vak || !q.thema) continue;
      if(!bij[q.thema]){ bij[q.thema] = {eerste:v, n:0}; themas.push(q.thema); }
      bij[q.thema].n++;
    }
    for(var t=0;t<themas.length;t++){
      var tg = bij[themas[t]], bl = blokkenVan(c, tg.eerste, tg.n);
      for(var b=0;b<bl.length;b++){
        if(bl[b].sleep) continue;
        var af = 0;
        for(var q2=bl[b].van;q2<bl[b].tot;q2++) if(S.pogingen[key(c, q2)]) af++;
        if(af === 0 || af >= bl[b].aantal) continue;
        for(var q3=bl[b].van;q3<bl[b].tot;q3++){
          var sk = key(c, q3);
          delete S.pogingen[sk]; delete S.punten[sk]; delete S.gekozen[sk]; delete S.hint[sk];
          if(typeof SLEEPV === 'object' && SLEEPV) delete SLEEPV[sk];
        }
        weg++;
      }
    }
  }
  if(weg) bewaar();
}
/* Bewaren doet alleen wie mag; de server houdt de rest tegen. */
function inhBewaar(sleutel, waarde, klaar){
  if(!INH.db){ if(klaar) klaar(false, 'geen opslag'); return; }
  INH.db.collection('inhoud').doc(sleutel).set(waarde).then(function(){
    INH.docs[sleutel] = waarde;
    inhToepassen();
    if(klaar) klaar(true);
  }, function(e){ if(klaar) klaar(false, (e && e.code) || 'mislukt'); });
}

/* =======================================================================
   KLASSEMENT
   ======================================================================= */
/* Het klassement werkt alleen in de online versie van het leerpad: daar deelt
   de pagina een kleine opslag met iedereen die hem opent. Je schrijft alleen je
   eigen regel, iedereen leest ze allemaal. In een los bestand op je eigen
   computer is er niets om mee te delen, en dan blijft het scherm leeg. */
var KL = {status:'uit', db:null, wie:null, uid:null, rijen:null, namen:{}, stop:null, laatst:'', bezig:false, plan:null};

/* ---------------------------------------------------------------------
   DE WEBSITE-VERSIE
   Buiten Claude draait het leerpad als gewone website. Vul hieronder de
   twee gegevens van je eigen Supabase-project in, dan meldt een student
   zich aan met de schoolmail en komt hij meteen in het klassement.
   Laat je ze leeg, dan gebruikt het leerpad de gedeelde opslag van Claude.
   De handleiding staat in INSTALLATIE.md.
   --------------------------------------------------------------------- */
var VPAZ_WEB = {
  url: '',      /* bijvoorbeeld https://abcdefgh.supabase.co */
  sleutel: ''   /* de publieke anon key van datzelfde project */
};
function webModus(){ return !!(VPAZ_WEB.url && VPAZ_WEB.sleutel); }
function webLaad(klaar){
  if(window.supabase && window.supabase.createClient){ klaar(); return; }
  var sc = document.createElement('script');
  sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';
  sc.onload = function(){ klaar(); };
  sc.onerror = function(){ KL.status = 'geenopslag'; klTeken(); };
  document.head.appendChild(sc);
}
function webVerbind(){
  webLaad(function(){
    if(!window.supabase || !window.supabase.createClient){ KL.status = 'geenopslag'; klTeken(); return; }
    try{ KL.sb = window.supabase.createClient(VPAZ_WEB.url, VPAZ_WEB.sleutel); }
    catch(e){ KL.status = 'geenopslag'; klTeken(); return; }
    KL.bron = 'web';
    KL.namenKlaar = true;
    try{ KL.sb.auth.onAuthStateChange(function(){ webWie(); }); }catch(e2){}
    webWie();
  });
}
function webWie(){
  KL.sb.auth.getUser().then(function(r){
    var u = (r && r.data) ? r.data.user : null;
    if(!u){ KL.status = 'aanmelden'; KL.uid = null; klTeken(); return; }
    KL.uid = u.id;
    var m = u.user_metadata || {};
    var n = (m.name || m.full_name || m.preferred_username || u.email || '').split('@')[0];
    KL.mijnNaam = n.slice(0, 32);
    KL.status = 'aan';
    webHaal();
    klSchrijf();
  }, function(){ KL.status = 'geenopslag'; klTeken(); });
}
function webHaal(){
  if(!KL.sb) return;
  KL.gehaald = Date.now();
  KL.sb.from('klassement').select('id,naam,punten,onderdelen,kaarten,streak')
    .order('punten', {ascending:false}).limit(150)
    .then(function(r){
      if(!r || r.error){ if(KL.rijen === null) KL.rijen = []; klTeken(); return; }
      var uit = [], d = r.data || [];
      for(var i=0;i<d.length;i++){
        uit.push({id:d[i].id, naam:(d[i].naam || '').slice(0, 32), punten:+d[i].punten || 0,
                  onderdelen:+d[i].onderdelen || 0, kaarten:+d[i].kaarten || 0, streak:+d[i].streak || 0});
      }
      KL.rijen = uit; klTeken();
    });
}
/* De lijst wordt bijgewerkt als je hem opent, hooguit eens in de twintig tellen. */
function webVerversMisschien(){
  if(KL.bron !== 'web' || KL.status !== 'aan') return;
  if(KL.gehaald && Date.now() - KL.gehaald < 20000) return;
  webHaal();
}
function webAanmelden(){
  if(!KL.sb) return;
  KL.sb.auth.signInWithOAuth({provider:'azure',
    options:{scopes:'email offline_access', redirectTo:location.href.split('#')[0]}});
}
function webAfmelden(){
  if(!KL.sb) return;
  KL.sb.auth.signOut().then(function(){
    KL.status = 'aanmelden'; KL.uid = null; KL.rijen = null; KL.laatst = ''; klTeken();
  });
}

/* Waarom er niets staat. Elke oorzaak heeft een eigen zin, zodat duidelijk is
   waar het misgaat in plaats van alleen dat er niets is. */
function klUitleg(){
  if(KL.status === 'losbestand')
    return 'Dit is het losse bestand, dat op je eigen computer staat. Open het leerpad via de gedeelde versie, dan staat het klassement er wel.';
  if(KL.status === 'geenopslag')
    return 'De gedeelde lijst is hier niet beschikbaar. Dat kan liggen aan de versie die je open hebt staan; ververs de pagina.';
  if(KL.status === 'geennaam')
    return 'Je bent niet aangemeld, dus er is niemand om de score aan te koppelen. Meld je aan en open het leerpad opnieuw.';
  if(KL.status === 'traag')
    return 'De lijst komt niet binnen.';
  return '';
}
function klTeken(){
  if(S.scherm === 'klassement' || S.scherm === 'overzicht') render();
}
/* Je kiest zelf of je met je naam in het klassement staat, anoniem meedoet of
   er helemaal buiten blijft. */
function klKeus(){
  var k = '';
  try{ k = localStorage.getItem('vpaz-klassement') || ''; }catch(e){}
  return (k === 'anoniem' || k === 'uit') ? k : 'naam';
}
function klKeusZet(k){
  try{ localStorage.setItem('vpaz-klassement', k); }catch(e){}
  KL.laatst = '';
  if(k === 'uit'){ klWisRegel(); KL.rijen = (KL.rijen || []).filter(function(r){ return r.id !== KL.uid; }); }
  else klSchrijf();
  klTeken();
}
function klWisRegel(){
  if(!KL.uid) return;
  if(KL.db){ try{ KL.db.collection('klassement').doc(KL.uid)['delete'](); }catch(e){} }
  if(KL.sb){ try{ KL.sb.from('klassement')['delete']().eq('id', KL.uid).then(function(){}, function(){}); }catch(e2){} }
}
function klKeusHTML(){
  var k = klKeus(), r = [['naam','Met mijn naam'],['anoniem','Anoniem'],['uit','Niet meedoen']], h = '';
  for(var i=0;i<r.length;i++){
    h += '<button class="keusknop' + (k === r[i][0] ? ' aan' : '') + '" data-klkeus="' + r[i][0] + '">' + r[i][1] + '</button>';
  }
  return '<div class="kl-keus"><span class="caps">Je plek in de lijst</span><div class="keusrij">' + h + '</div>'
    + '<p class="doeltoel">' + (k === 'uit'
        ? 'Je staat niet in het klassement en er wordt niets van je bewaard. Je ziet de lijst wel.'
        : k === 'anoniem'
          ? 'Je score telt mee, maar anderen zien je naam niet; je staat er als Anoniem in.'
          : 'Je staat met je naam in de lijst. Dat is de naam uit Instellingen, of die van je account.') + '</p></div>';
}
function klMijnScore(){
  var punten = 0, af = 0;
  for(var i=0;i<PAD.length;i++){ punten += puntenVan(PAD[i]); if(klaar(PAD[i])) af++; }
  var kaarten = 0;
  for(var k in S.kaart) if(S.kaart.hasOwnProperty(k) && S.kaart[k].n > 0) kaarten++;
  var uit = {punten:punten, streak:streakNu(), onderdelen:af, kaarten:kaarten};
  if(klKeus() === 'anoniem'){ uit.naam = 'Anoniem'; return uit; }
  /* Koos je zelf een roepnaam, dan sta je daar ook in het klassement onder. */
  var eigen = '';
  try{ if(localStorage.getItem('vpaz-naam-eigen') === '1') eigen = (localStorage.getItem('vpaz-naam') || '').trim().slice(0, 32); }catch(e){}
  if(eigen) uit.naam = eigen;
  return uit;
}
function klVerbind(){
  if(KL.status !== 'uit' && KL.status !== 'wacht') return;
  KL.status = 'bezig';
  /* Is het leerpad als website ingericht, dan loopt alles daarlangs. */
  if(webModus()){ webVerbind(); return; }
  /* De online omgeving meldt zich soms een tel later dan de pagina zelf, dus we
     kijken een paar keer voordat we concluderen dat er niets te delen valt. */
  if(!window.claude || typeof claude.use !== 'function'){
    KL.pogingen = (KL.pogingen || 0) + 1;
    KL.status = 'wacht';
    if(KL.pogingen > 20){ KL.status = 'losbestand'; klTeken(); return; }
    if(!KL.wachtTimer){
      KL.wachtTimer = setTimeout(function(){
        KL.wachtTimer = null;
        if(KL.status === 'wacht'){ klVerbind(); klTeken(); }
      }, 700);
    }
    return;
  }
  /* Blijft het antwoord uit, dan laten we het erbij zitten in plaats van eindeloos te wachten. */
  setTimeout(function(){ if(KL.status === 'bezig'){ KL.status = 'traag'; klTeken(); } }, 12000);
  Promise.all([claude.use('db'), claude.use('user')]).then(function(r){
    KL.db = r[0]; KL.wie = r[1];
    if(!KL.db || !KL.wie){ KL.status = 'geenopslag'; klTeken(); return; }
    return KL.wie.id().then(function(id){
      KL.uid = id;
      if(!id){ KL.status = 'geennaam'; klTeken(); return; }
      KL.status = 'aan';
      klLuister();
      klSchrijf();
    });
  }).catch(function(){ KL.status = 'geenopslag'; klTeken(); });
}
function klLuister(){
  if(KL.stop || !KL.db) return;
  KL.stop = KL.db.collection('klassement').orderBy('punten', 'desc').limit(150).onSnapshot(function(snap){
    var uit = [], ids = [];
    for(var i=0;i<snap.docs.length;i++){
      var d = snap.docs[i], v = d.data() || {};
      uit.push({id:d.id, punten:+v.punten || 0, streak:+v.streak || 0,
                onderdelen:+v.onderdelen || 0, kaarten:+v.kaarten || 0,
                naam:(typeof v.naam === 'string' ? v.naam.slice(0, 32) : '')});
      ids.push(d.id);
    }
    KL.rijen = uit;
    /* De scores staan er meteen; de namen schuiven erin zodra ze binnen zijn. */
    klTeken();
    if(KL.wie && ids.length){
      KL.wie.profiles(ids).then(function(ps){ KL.namen = ps; KL.namenKlaar = true; klTeken(); });
    }
  }, function(){ KL.status = 'geenopslag'; KL.stop = null; klTeken(); });
}
function klSchrijf(){
  if(KL.status !== 'aan' || !KL.uid || KL.bezig) return;
  if(klKeus() === 'uit') return;
  var mijn = klMijnScore(), sl = JSON.stringify(mijn);
  if(sl === KL.laatst) return;
  KL.bezig = true;
  if(KL.bron === 'web'){
    KL.sb.from('klassement').upsert({id:KL.uid, naam:(mijn.naam || KL.mijnNaam || ''),
      punten:mijn.punten, onderdelen:mijn.onderdelen, kaarten:mijn.kaarten, streak:mijn.streak})
      .then(function(r){
        KL.bezig = false;
        if(!r || r.error){ KL.status = 'kijker'; klTeken(); return; }
        KL.laatst = sl; webHaal();
      }, function(){ KL.bezig = false; });
    return;
  }
  KL.db.collection('klassement').doc(KL.uid).set(mijn).then(function(){
    KL.laatst = sl; KL.bezig = false;
  }, function(){ KL.bezig = false; KL.status = 'kijker'; });
}
/* Na een vraag of een kaart verandert de score; een korte pauze voorkomt dat
   elke klik een schrijfactie wordt. */
function klPlan(){
  if(KL.status !== 'aan') return;
  if(KL.plan) clearTimeout(KL.plan);
  KL.plan = setTimeout(function(){ KL.plan = null; klSchrijf(); }, 2500);
}
function klRegel(r, plek){
  var ik = (r.id === KL.uid), naam = klNaamVan(r.id, r.naam);
  return '<div class="kl-rij' + (ik ? ' ik' : '') + '">'
    + '<span class="kl-plek' + (plek <= 3 ? ' eerste' : '') + '">' + plek + '</span>'
    + '<span class="kl-naam">' + klNaamHTML(naam) + (ik ? ' <small>jij</small>' : '') + '</span>'
    + '<span class="kl-getal"><b>' + r.punten + '</b><small>punten</small></span>'
    + '<span class="kl-getal"><b>' + r.onderdelen + '</b><small>onderdelen</small></span>'
    + '<span class="kl-getal"><b>' + r.kaarten + '</b><small>kaarten</small></span>'
    + '<span class="kl-getal"><b>' + r.streak + '</b><small>dagen op rij</small></span>'
    + '</div>';
}
/* Het podium op het dashboard: de eerste drie, en waar jij staat. */
function klNaamVan(id, eigen){
  if(eigen) return eigen;
  var p = KL.namen[id];
  if(p && p.name) return p.name;
  if(id === KL.uid) return 'Jij';
  /* Nog niets gehoord: dan blijft de plek even open in plaats van 'Iemand' te roepen. */
  return KL.namenKlaar ? 'Iemand' : '';
}
function klNaamHTML(naam){
  return naam ? ontsnap(naam) : '<i class="naam-wacht" aria-label="naam wordt opgehaald"></i>';
}
/* Zolang er nog niemand in de lijst staat, laten we het klassement toch zien:
   de plekken staan er, de namen schuiven erin zodra er mensen zijn. */
function klPodiumHTML(top){
  var volg = [1, 0, 2], h = '<div class="podium">';
  for(var v=0;v<volg.length;v++){
    var n = volg[v];
    if(top && !top[n]) continue;
    h += '<div class="pod pod' + (n + 1) + '"><span class="pod-blok"><b>' + (n + 1) + '</b></span></div>';
  }
  return h + '</div>';
}
function klLegeLijst(aantal){
  var h = '<div class="kl-lijst kl-rest">';
  for(var i=1;i<=aantal;i++){
    h += '<div class="kl-rij leeg">'
      + '<span class="kl-plek' + (i <= 3 ? ' eerste' : '') + '">' + i + '</span>'
      + '<span class="kl-naam"><i class="naam-wacht"></i></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>punten</small></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>onderdelen</small></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>kaarten</small></span>'
      + '<span class="kl-getal"><b>&middot;</b><small>dagen op rij</small></span>'
      + '</div>';
  }
  return h + '</div>';
}
function klassementKaart(){
  klVerbind();
  var h = '<div class="paneel klassement-blok">'
    + '<div class="paneel-kop"><span class="caps">Klassement</span>'
    + '<button class="kl-meer" data-railnaar="klassement">Hele lijst' + svgIcoon('pijl', 14) + '</button></div>'
    + '<div class="paneel-lijf kl-lijf">';
  if(KL.status === 'aanmelden'){
    return h + klPodiumHTML(null) + klLegeLijst(8)
      + '<p class="kl-aanmeld">Meld je aan met je schoolmail, dan kom je in het klassement te staan.<br>'
      + '<button class="btn klein" data-klaanmelden="1">Inloggen met je schoolmail</button></p></div></div>';
  }
  webVerversMisschien();
  var uitleg = klUitleg();
  if(uitleg){
    return h + klPodiumHTML(null) + klLegeLijst(8)
      + '<p class="kl-mijn">' + uitleg + ' <button class="kl-meer" data-klopnieuw="1">Opnieuw proberen'
      + svgIcoon('herstart', 13) + '</button></p></div></div>';
  }
  if(KL.status === 'bezig' || KL.status === 'wacht' || KL.rijen === null){
    return h + klPodiumHTML(null) + klLegeLijst(8) + '</div></div>';
  }
  if(!KL.rijen.length){
    return h + klPodiumHTML(null) + klLegeLijst(8)
      + '<p class="kl-mijn">Nog niemand heeft punten. Maak een paar vragen, dan sta jij hier als eerste.</p></div></div>';
  }
  var top = KL.rijen.slice(0, 3), mijnPlek = 0, mijnPunten = 0;
  for(var i=0;i<KL.rijen.length;i++) if(KL.rijen[i].id === KL.uid){ mijnPlek = i + 1; mijnPunten = KL.rijen[i].punten; }
  /* Het podium laat alleen de plekken zien; wie daar staat lees je in de lijst eronder. */
  h += klPodiumHTML(top);
  /* Daaronder iedereen, vanaf plek een, in dezelfde regels als op de hele pagina. */
  var toon = Math.min(KL.rijen.length, 150);
  h += '<div class="kl-lijst kl-rest' + (toon > 8 ? ' scrol' : '') + '">';
  for(var r2=0;r2<toon;r2++) h += klRegel(KL.rijen[r2], r2 + 1);
  h += '</div>';
  if(KL.rijen.length > toon){
    h += '<p class="kl-mijn"><button class="kl-meer" data-railnaar="klassement">Nog ' + (KL.rijen.length - toon)
       + (KL.rijen.length - toon === 1 ? ' ander' : ' anderen') + ' bekijken' + svgIcoon('pijl', 14) + '</button></p>';
  }
  if(!mijnPlek) h += '<p class="kl-mijn">Jij staat er nog niet bij. Maak een vraag goed en je verschijnt in de lijst.</p>';
  else if(mijnPlek > toon) h += '<p class="kl-mijn">Jij staat ' + mijnPlek + 'e met ' + mijnPunten + ' punten.</p>';
  return h + '</div></div>';
}
function vKlassement(){
  klVerbind();
  var h = '<div class="ov inst klassement">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Klassement</h1>';
  if(KL.status === 'aanmelden'){
    return h + '<p class="ziekte-kort">Meld je aan met je schoolmail, dan kom je in het klassement te staan. '
      + 'Je hoeft geen apart wachtwoord te maken.</p>'
      + '<p class="kl-aanmeld"><button class="btn" data-klaanmelden="1">Inloggen met je schoolmail</button></p>'
      + klLegeLijst(10) + '</div>';
  }
  webVerversMisschien();
  var uitleg2 = klUitleg();
  if(uitleg2){
    return h + '<p class="ziekte-kort">' + uitleg2
      + ' <button class="kl-meer" data-klopnieuw="1">Opnieuw proberen' + svgIcoon('herstart', 13) + '</button></p>'
      + klLegeLijst(10) + '</div>';
  }
  if(KL.status === 'bezig' || KL.status === 'wacht' || KL.rijen === null){
    return h + '<p class="ziekte-kort">Even de lijst ophalen.</p>' + klLegeLijst(10) + '</div>';
  }
  var mijn = klMijnScore(), erin = false;
  for(var q=0;q<KL.rijen.length;q++) if(KL.rijen[q].id === KL.uid) erin = true;
  h += '<p class="ziekte-kort">Iedereen die dit leerpad opent staat hier. Je punten komen uit de vragen, '
     + 'en daarnaast tellen de onderdelen die je af hebt, de kaarten die je hebt gedaan en het aantal dagen op rij.</p>';
  h += klKeusHTML();
  if(KL.bron === 'web'){
    h += '<p class="kl-afmeld"><button class="doelwijzig" data-klafmelden="1">Afmelden</button></p>';
  }
  if(KL.status === 'kijker'){
    h += '<p class="punt-slot">Je kunt de lijst wel lezen, maar je eigen score wordt niet bewaard. Dat lukt alleen als je zelf toegang hebt om mee te doen.</p>';
  }
  if(!KL.rijen.length){
    h += klLegeLijst(10) + '<p class="punt-slot">Nog niemand heeft punten. Maak een paar vragen, dan sta jij hier als eerste.</p>';
  } else {
    h += '<div class="kl-lijst">';
    for(var i=0;i<KL.rijen.length;i++) h += klRegel(KL.rijen[i], i + 1);
    h += '</div>';
  }
  if(!erin && KL.status === 'aan'){
    h += '<p class="punt-slot">Jij staat er nog niet bij: je hebt ' + mijn.punten + ' punten. Zodra je een vraag goed hebt, verschijn je in de lijst.</p>';
  }
  return h + '</div>';
}

/* =======================================================================
   BEHEER
   =======================================================================
   Zichtbaar voor wie bewerkrechten heeft. Je kiest een deel, schrijft de
   leesstof en de vragen, en slaat het op in de opslag. Studenten zien het
   resultaat, niet dit scherm. */
var BH = {deel:null, tab:'lees', werk:null, melding:'', bezig:false};

function bhKloon(x){ try{ return JSON.parse(JSON.stringify(x || [])); }catch(e){ return []; } }
function bhOpen(id){
  var c = ondVan(id); if(!c) return;
  BH.deel = id; BH.tab = 'lees'; BH.melding = '';
  BH.werk = {lees:bhKloon(c.lees), vragen:bhKloon(c.vragen),
             leestitel:c.leestitel || c.naam, leesonderkop:c.leesonderkop || ''};
}
/* Wat er in de velden staat terugzetten in het werkexemplaar. */
function bhLeesVelden(){
  if(!BH.werk) return;
  var t = document.getElementById('bh-leestitel'); if(t) BH.werk.leestitel = t.value;
  var o = document.getElementById('bh-onderkop'); if(o) BH.werk.leesonderkop = o.value;
  for(var i=0;i<BH.werk.lees.length;i++){
    var k = document.getElementById('bh-lk-' + i), h = document.getElementById('bh-lh-' + i);
    if(k) BH.werk.lees[i].kop = k.value;
    if(h) BH.werk.lees[i].html = h.value;
  }
  for(var v=0;v<BH.werk.vragen.length;v++){
    var vr = BH.werk.vragen[v];
    var vv = document.getElementById('bh-vv-' + v), vt = document.getElementById('bh-vt-' + v), vu = document.getElementById('bh-vu-' + v);
    if(vv) vr.v = vv.value;
    if(vt) vr.thema = vt.value;
    if(vu) vr.uitleg = vu.value;
    var vh = document.getElementById('bh-vh-' + v); if(vh) vr.hint = vh.value;
    var vc = document.getElementById('bh-vc-' + v);
    if(vc){ if(vc.value.trim()) vr.casus = vc.value.trim(); else delete vr.casus; }
    for(var o2=0;o2<vr.o.length;o2++){
      var ot = document.getElementById('bh-ot-' + v + '-' + o2), ow = document.getElementById('bh-ow-' + v + '-' + o2);
      var og = document.getElementById('bh-og-' + v + '-' + o2);
      if(ot) vr.o[o2].t = ot.value;
      if(og){ if(og.checked){ vr.o[o2].goed = true; delete vr.o[o2].w; } else { delete vr.o[o2].goed; vr.o[o2].w = ow ? ow.value : ''; } }
    }
  }
}
function bhLeesHTML(){
  var h = '<div class="bh-veld"><label>Titel boven de leesstof</label>'
    + '<input type="text" id="bh-leestitel" value="' + ontsnap(BH.werk.leestitel || '') + '"></div>'
    + '<div class="bh-veld"><label>Onderkop, mag leeg blijven</label>'
    + '<input type="text" id="bh-onderkop" value="' + ontsnap(BH.werk.leesonderkop || '') + '"></div>';
  for(var i=0;i<BH.werk.lees.length;i++){
    var st = BH.werk.lees[i];
    h += '<div class="bh-blok"><div class="bh-blokkop"><span class="caps">Stap ' + (i+1) + '</span>'
      + '<button class="bh-weg" data-bhweg="lees:' + i + '">Verwijderen</button></div>'
      + '<div class="bh-veld"><label>Kopje</label><input type="text" id="bh-lk-' + i + '" value="' + ontsnap(st.kop || '') + '"></div>'
      + '<div class="bh-veld"><label>Tekst</label><textarea id="bh-lh-' + i + '" rows="6">' + ontsnap(st.html || '') + '</textarea>'
      + '<small>Je kunt opmaak gebruiken: &lt;p&gt;tekst&lt;/p&gt; voor een alinea en &lt;strong&gt;dik&lt;/strong&gt; voor nadruk.</small></div>'
      + '</div>';
  }
  return h + '<div class="btnrow"><button class="btn sec" data-bhvoeg="lees">Stap toevoegen</button></div>';
}
function bhVragenHTML(){
  var h = '';
  for(var v=0;v<BH.werk.vragen.length;v++){
    var vr = BH.werk.vragen[v];
    h += '<div class="bh-blok"><div class="bh-blokkop"><span class="caps">Vraag ' + (v+1) + '</span>'
      + '<button class="bh-weg" data-bhweg="vraag:' + v + '">Verwijderen</button></div>'
      + '<div class="bh-veld"><label>De vraag</label><input type="text" id="bh-vv-' + v + '" value="' + ontsnap(vr.v || '') + '"></div>'
      + '<div class="bh-veld"><label>Thema, een of twee woorden, mag leeg</label><input type="text" id="bh-vt-' + v + '" value="' + ontsnap(vr.thema || '') + '"></div>'
      + '<div class="bh-veld"><label>Situatie boven de vraag, bijvoorbeeld het verhaal van een patient. Mag leeg; herhaal dezelfde tekst bij de volgende vragen die erbij horen.</label>'
      + '<textarea id="bh-vc-' + v + '" rows="3">' + ontsnap(typeof vr.casus === 'string' ? vr.casus : (vr.casus && vr.casus.tekst) || '') + '</textarea></div>';
    for(var o=0;o<vr.o.length;o++){
      var op = vr.o[o];
      h += '<div class="bh-optie"><span class="bh-letter">' + 'ABCD'[o] + '</span>'
        + '<div class="bh-optin">'
          + '<input type="text" id="bh-ot-' + v + '-' + o + '" placeholder="Antwoord" value="' + ontsnap(op.t || '') + '">'
          + '<input type="text" id="bh-ow-' + v + '-' + o + '" placeholder="Waarom dit niet klopt" value="' + ontsnap(op.w || '') + '"' + (op.goed ? ' disabled' : '') + '>'
        + '</div>'
        + '<label class="bh-goed"><input type="radio" name="bh-goed-' + v + '" id="bh-og-' + v + '-' + o + '"' + (op.goed ? ' checked' : '') + '> goed</label>'
        + '</div>';
    }
    h += '<div class="bh-veld"><label>Hint, een duwtje zonder het antwoord te verklappen. Laat je dit leeg, dan valt er een fout antwoord af.</label>'
      + '<input type="text" id="bh-vh-' + v + '" value="' + ontsnap(vr.hint || '') + '"></div>'
      + '<div class="bh-veld"><label>Uitleg na het goede antwoord</label><textarea id="bh-vu-' + v + '" rows="3">' + ontsnap(vr.uitleg || '') + '</textarea></div>'
      + '</div>';
  }
  return h + '<div class="btnrow"><button class="btn sec" data-bhvoeg="vraag">Vraag toevoegen</button></div>';
}
function bhJsonHTML(){
  var d = {lees:BH.werk.lees, vragen:BH.werk.vragen};
  return '<div class="bh-veld"><label>Alles van dit deel als tekst. Plak hier een hele les in een keer.</label>'
    + '<textarea id="bh-json" rows="16">' + ontsnap(JSON.stringify(d, null, 1)) + '</textarea></div>'
    + '<div class="btnrow"><button class="btn sec" data-bhjson="1">Overnemen uit het tekstvak</button></div>';
}
function vBeheer(){
  if(!INH.mag){
    return '<div class="ov inst"><h1>Beheer</h1><p class="ziekte-kort">Je hebt geen bewerkrechten voor dit leerpad. '
      + 'De eigenaar kan ze geven via het deelmenu.</p></div>';
  }
  var h = '<div class="ov inst beheer">'
    + '<p class="kruimel"><button class="terug-link" data-nav="overzicht">' + svgIcoon('pijl', 14) + ' Dashboard</button></p>'
    + '<h1>Beheer</h1>';
  if(!BH.deel){
    h += '<p class="ziekte-kort">Kies een deel om de leesstof en de vragen te schrijven. Wat je opslaat staat los van de pagina, dus het blijft staan als het leerpad wordt bijgewerkt.</p>';
    for(var l=0;l<LESSEN.length;l++){
      var L = LESSEN[l], rijen = '';
      for(var o=0;o<L.onderdelen.length;o++){
        var c = L.onderdelen[o];
        rijen += '<button class="lees-rij" data-bhdeel="' + c.id + '">'
          + '<span class="lees-tekst">' + (c.vak ? '<span class="lees-vak">' + c.vak + '</span>' : '')
          + '<b>' + c.naam + '</b><small>' + (c.lees ? c.lees.length : 0) + ' leesstappen, ' + c.vragen.length + ' vragen</small></span>'
          + svgIcoon('pijl', 14) + '</button>';
      }
      h += '<section class="lees-blok"><div class="lees-kop"><span class="caps">' + L.titel + '</span></div>'
         + '<div class="lees-vakken">' + rijen + '</div></section>';
    }
    return h + '</div>';
  }
  var cd = ondVan(BH.deel);
  var tabs = [['lees','Leesstof'],['vragen','Vragen'],['json','Als tekst']], tb = '';
  for(var t=0;t<tabs.length;t++){
    tb += '<button class="afp-tab' + (BH.tab === tabs[t][0] ? ' aan' : '') + '" data-bhtab="' + tabs[t][0] + '">' + tabs[t][1] + '</button>';
  }
  h += '<p class="kruimel"><button class="terug-link" data-bhterug="1">' + svgIcoon('pijl', 14) + ' Alle delen</button></p>'
    + '<h2 class="bh-titel">' + (cd.vak ? '<span class="lees-vak">' + cd.vak + '</span>' : '') + cd.naam + '</h2>'
    + '<div class="afp-tabs">' + tb + '</div>'
    + (BH.melding ? '<p class="bh-melding">' + BH.melding + '</p>' : '')
    + '<div class="bh-lijf">'
    + (BH.tab === 'lees' ? bhLeesHTML() : BH.tab === 'vragen' ? bhVragenHTML() : bhJsonHTML())
    + '</div>'
    + '<div class="btnrow bh-voet"><button class="btn" data-bhbewaar="1">' + (BH.bezig ? 'Bezig' : 'Opslaan') + '</button>'
    + '<button class="btn sec" data-bhterug="1">Terug</button></div>';
  return h + '</div>';
}
/* De vaste balk met icoontjes aan de linkerkant (alleen op een breed scherm). */
function railBalk(){
  function knop(attr, icoon, tekst, aan, uit){
    return '<button class="railknop' + (aan ? ' aan' : '') + (uit ? ' uit' : '') + '" ' + attr
         + (uit ? ' disabled' : '') + (aan ? ' aria-current="page"' : '') + ' title="' + tekst + '">'
         + svgIcoon(uit ? 'slot' : icoon, 21) + '<span>' + tekst + '</span></button>';
  }
  return knop('data-nav="overzicht"', 'huis', 'Dashboard', S.scherm === 'overzicht')
       + '<span class="railstreep"></span>'
       + knop('data-railnaar="leesstof"', 'boek', 'Leesstof', S.scherm === 'leesstof')
       + knop('data-railnaar="begrippen"', 'lijst', 'Begrippen', S.scherm === 'begrippen')
       + knop('data-flash="start"', 'kaarten', 'Flash&shy;cards', S.scherm === 'flash')
       + knop('data-railnaar="opdrachten"', 'opdracht', 'Opdrachten', S.scherm === 'opdrachten')
       + knop('data-railnaar="ziektes"', 'hart', 'Ziekte&shy;beelden', S.scherm === 'ziektes')
       + '<span class="railvul"></span>'
       + '<span class="railstreep"></span>'
       + knop('data-instellingen="1"', 'tand', 'Instellingen', S.scherm === 'instellingen');
}
function tabBalk(){
  var v = verderStap();
  function tab(attr, icoon, tekst, aan){
    return '<button class="tab' + (aan ? ' aan' : '') + '" ' + attr + (aan ? ' aria-current="page"' : '') + '>'
         + svgIcoon(icoon, 22) + '<span>' + tekst + '</span></button>';
  }
  return tab('data-nav="overzicht"', 'huis', 'Dashboard', S.scherm === 'overzicht' && !ladeOpen)
       + (v ? tab('data-nav="' + v.c.id + '"', 'speel', v.begin ? 'Begin' : 'Verder', S.scherm === 'onderdeel' && !ladeOpen) : '')
       + (S.instap ? tab('data-lade="1"', 'lijst', 'Inhoud', ladeOpen) : tab('disabled', 'lijst', 'Inhoud', false));
}
function renderChrome(){
  document.getElementById('score').textContent = S.score;
  document.getElementById('modlabel').textContent =
    (S.scherm === 'overzicht') ? 'Dashboard'
    : (S.scherm === 'instellingen') ? 'Instellingen'
    : (S.scherm === 'leesstof') ? 'Leesstof'
    : (S.scherm === 'videos') ? 'Videos'
    : (S.scherm === 'begrippen') ? 'Begrippenlijst'
    : (S.scherm === 'opdrachten') ? 'Opdrachten'
    : (S.scherm === 'vqlab') ? 'De V/Q-schuif'
    : (S.scherm === 'ziektes') ? 'Ziektebeelden'
    : (S.scherm === 'ziekte') ? 'Ziektebeeld'
    : (S.scherm === 'flash') ? 'Flashcards'
    : (S.scherm === 'oefen') ? 'Oefensessie'
    : (S.scherm === 'klassement') ? 'Klassement'
    : (S.scherm === 'beheer') ? 'Beheer'
    : (S.scherm === 'casus') ? 'Casus'
    : (S.scherm === 'casuslijst') ? 'Casu&iuml;stiek'
    : (S.scherm === 'bloklijst') ? 'Oefenblokken'
    : !S.ond ? 'E-learning'
    : S.ond.les.titel + ' \u00b7 onderdeel ' + S.ond.inLes + ' van ' + S.ond.les.onderdelen.length;

  /* Hoe ver je bent in waar je nu mee bezig bent, en niet in het hele pad. */
  var vak = document.getElementById('voort'), nu = 0, van = 0;
  if(S.scherm === 'oefen' && S.oefen){ nu = Math.min(S.oefen.pos + 1, S.oefen.lijst.length); van = S.oefen.lijst.length; }
  else if(S.scherm === 'flash' && S.flash){ nu = Math.min(S.flash.pos + 1, S.flash.lijst.length); van = S.flash.lijst.length; }
  else if(S.scherm === 'onderdeel' && S.ond && gevuld(S.ond)){
    van = S.ond.vragen.length;
    for(var q=0;q<van;q++) if(S.pogingen[key(S.ond, q)]) nu++;
  }
  if(!PUNTEN_AAN) van = 0; /* geen teller in de balk zolang de punten uit staan */
  vak.hidden = !van;
  if(van){
    document.getElementById('voortbalk').style.width = Math.round(nu / van * 100) + '%';
    document.getElementById('voorttekst').textContent = nu + ' van de ' + van;
  }

  if(zoekOpen) zetZoek(false);

  document.querySelector('.top').classList.toggle('stil', true || S.scherm === 'overzicht' || S.scherm === 'instellingen' || S.scherm === 'ziekte' || S.scherm === 'leesstof' || S.scherm === 'videos' || S.scherm === 'begrippen' || S.scherm === 'opdrachten' || S.scherm === 'vqlab' || S.scherm === 'ziektes' || S.scherm === 'klassement' || S.scherm === 'beheer' || S.scherm === 'casus' || S.scherm === 'casuslijst' || S.scherm === 'bloklijst');

  var shell = document.querySelector('.shell');
  var ov = (S.scherm === 'overzicht' || S.scherm === 'instellingen' || S.scherm === 'ziekte' || S.scherm === 'leesstof' || S.scherm === 'videos' || S.scherm === 'begrippen' || S.scherm === 'opdrachten' || S.scherm === 'vqlab' || S.scherm === 'ziektes' || S.scherm === 'klassement' || S.scherm === 'beheer' || S.scherm === 'casus' || S.scherm === 'casuslijst' || S.scherm === 'bloklijst' || S.scherm === 'flash');
  var dicht = S.dicht && !smal();
  shell.className = 'shell' + (ov ? ' vol' : '') + (dicht ? ' dicht' : '');
  elZij.className = 'zij' + (dicht ? ' dicht' : '') + (ladeOpen ? ' open' : '');
  var lk = document.getElementById('ladeknop');
  lk.hidden = true;
  document.getElementById('tabbalk').innerHTML = tabBalk();
  document.getElementById('rail').innerHTML = railBalk();
  lk.innerHTML = klapIcoon() + '<span>Inhoud</span>';
  lk.setAttribute('aria-expanded', ladeOpen);
  document.getElementById('ladeachter').hidden = !ladeOpen;
  document.body.classList.toggle('lade', ladeOpen);
  if(S.scherm === 'oefen'){ elZij.innerHTML = oefenZij(); return; }
  if(dicht){
    elZij.innerHTML = '<button class="klap" data-klap="1" aria-label="Inhoud tonen" aria-expanded="false">' + klapIcoon() + '</button>';
    return;
  }
  var h = '<div class="lade-kop"><span class="caps">Inhoud</span><button class="lade-dicht" data-lade="1" aria-label="Inhoud sluiten">&times;</button></div>'
        + zoekVak('zoekzij')
        + '<div class="zij-kop"><h2 class="caps">Inhoud</h2>'
        + '<button class="klap" data-klap="1" aria-label="Inhoud inklappen" aria-expanded="true">' + klapIcoon() + '</button></div>';
  /* In een onderdeel is dat onderdeel het huidige; op het overzicht het onderdeel waar je verder gaat. */
  var huidig = (S.scherm === 'onderdeel') ? S.ond : ondVan(verderId());
  var hierLes = huidig ? huidig.les : null;
  for(var l=0;l<LESSEN.length;l++){
    var L = LESSEN[l], openZij = hierLes ? (L.nr === hierLes.nr) : lesIsOpen(L);
    if(S.lesOpen['z' + L.nr] === true) openZij = true;
    if(S.lesOpen['z' + L.nr] === false) openZij = false;
    h += '<button class="deel caps' + (openZij ? ' open' : '') + '" data-zijklap="' + L.nr + '" aria-expanded="' + openZij + '">'
       + '<span>' + L.titel.toLowerCase() + '</span><span class="deel-tel">' + afInLes(L) + '/' + L.onderdelen.length + '</span></button>';
    if(!openZij) continue;
    for(var o=0;o<L.onderdelen.length;o++){
      var c = L.onderdelen[o], bezig = !!(huidig && huidig.id === c.id), af = klaar(c);
      var st = !gevuld(c) ? 'nog te vullen'
             : af ? (PUNTEN_AAN ? (puntenVan(c) + ' ptn') : 'afgerond')
             : (bezig ? 'bezig' : 'nog niet geopend');
      h += '<button class="mod' + (af ? ' af' : '') + (gevuld(c) ? '' : ' leeg') + '" data-nav="' + c.id + '" aria-current="' + bezig + '">'
         + '<span class="mk">' + (af ? '&#10003;' : (bezig ? '&#9654;' : '&middot;')) + '</span>'
         + '<span>' + c.inLes + '. ' + c.naam + '<span class="st">' + st + '</span></span></button>';
    }
  }
  for(var b=0;b<BINNENKORT.length;b++)
    h += '<button class="deel caps slot" disabled><span>' + BINNENKORT[b].titel.toLowerCase() + '</span><span class="deel-tel">' + svgIcoon('slot', 12) + '</span></button>';
  var tv = totaalVragen(), pv = padPct();
  h += '<div class="zij-voet">' + afgerondeOnderdelen() + ' van de ' + PAD.length + ' onderdelen afgerond'
     + (tv ? ' &middot; ' + gemaakt() + ' van de ' + tv + ' vragen' : '')
     + '<div class="bar"><i style="width:' + pv + '%"></i></div></div>';
  elZij.innerHTML = h;
}

/* Een onderdeel kan met een opdracht beginnen in plaats van met een vraag.
   Die telt dan als de eerste vraag van het onderdeel. */
/* Onderdelen die met een opdracht beginnen in plaats van met een vraag.
   De sleutel is het onderdeel, de waarde de opdracht die erbij hoort. */
/* Een opdracht bij een onderdeel: de sleepopdracht, of een casus met monitor.
   {soort:'casus', k:<sleutel in CASUS>, naam:..., sub:...} */
CASUS.devries = {
  naam:'Mevrouw De Vries, 72 jaar',
  monnaam:'De Vries, A.',
  luister:[],
  intro:'Opgenomen voor onderzoek. Ze is al maanden moe en de laatste weken wordt ze duizelig als ze opstaat. De monitor toont een pols van 104 en een saturatie van 99%. Haar dochter zegt dat ze zo bleek ziet. Loop de ABCDE langs en bepaal wat hier speelt.',
  monitor:{hr:104, spo2:99, rr:20, bp:'118/70', temp:'36,8', o2:'kamerlucht'},
  monitorStart:{hr:104, spo2:99, rr:20},
  abcde:[
    ['A','Luchtweg','Praat in hele zinnen, luchtweg vrij.', -1],
    ['B','Ademhaling','Ademfrequentie 20, saturatie 99% bij kamerlucht, beiderzijds normaal ademgeruis.', -1],
    ['C','Circulatie','Pols 104 per minuut en regulair, bloeddruk 118/70. Handen warm, capillaire refill 2 seconden. Opvallend bleke handpalmen en bleke slijmvliezen van het ooglid.', 0],
    ['D','Bewustzijn','Helder en volledig ori&euml;nterend. Wordt duizelig en ziet zwart voor de ogen bij het opstaan.', 1],
    ['E','Omgeving','Temperatuur 36,8. Lab: Hb 4,2 mmol/l, MCV 71 fl. Ze vertelt dat haar ontlasting al tijden donker is.', 2]
  ],
  stappen:[
    {abc:'B, C', v:'Een saturatie van 99%, en toch moe, bleek en een pols van 104. Waar zit het probleem?',
     thema:'Herkennen',
     hint:'De meter zegt hoe vol de dragers zitten, niet hoeveel dragers er langskomen.',
     o:[{t:'Bij de dragers: er is te weinig hemoglobine om de zuurstof mee te vervoeren', goed:true},
        {t:'In de long: de opname van zuurstof schiet tekort', w:'Dan was de saturatie gezakt. Met 99% bij kamerlucht doet de long precies wat zij moet doen.'},
        {t:'In de circulatie: het bloed komt niet overal aan', w:'Haar handen zijn warm en de refill is 2 seconden; de doorstroming is in orde.'},
        {t:'In de cel: zij kan de zuurstof niet gebruiken', w:'Dat is histotoxische hypoxie, bijvoorbeeld bij cyanide. Daar past dit beeld niet bij.'}],
     uitleg:'De aanvoer en de doorstroming kloppen allebei. Wat ontbreekt zijn de dragers zelf: anemische hypoxie. De saturatiemeter laat dat niet zien, want de cellen die er zijn, zitten gewoon vol.'},
    {abc:'C', v:'Waarom klopt haar hart 104 keer per minuut terwijl ze rustig in bed ligt?',
     thema:'Fysiologie',
     hint:'Als elke lading kleiner is, hoe krijg je dan toch genoeg rondgepompt?',
     o:[{t:'Ze heeft pijn en is gespannen van de opname', w:'Dat kan de pols iets opjagen, maar verklaart niet samen met de bleekheid en het lage Hb dit hele beeld.'},
        {t:'Het hart pompt vaker rond zodat de schaarse dragers vaker langs het weefsel komen', goed:true},
        {t:'Het hart werkt harder omdat de bloeddruk te laag is', w:'Haar bloeddruk is 118/70, dus daar ligt het niet aan.'},
        {t:'Door de bloedarmoede is het bloed dunner en stroomt het sneller', w:'Het bloed stroomt inderdaad wat vlotter, maar de snelle pols is een actieve reactie van het lichaam, geen gevolg van de stroperigheid.'}],
     uitleg:'Tachycardie is compensatie. Minder zuurstof per hartslag betekent meer hartslagen per minuut. Samen met de versnelde ademhaling houdt het lichaam het lang vol, en juist daardoor valt een langzaam ontstane anemie vaak laat op.'},
    {abc:'E', v:'Het lab meldt een Hb van 4,2 mmol/l en een MCV van 71 fl. Wat zegt dat MCV je?',
     thema:'Herkennen',
     hint:'Onder de 80 fl zijn de cellen te klein. Welke bouwstof ontbreekt er dan?',
     o:[{t:'Normocytair: de cellen zijn normaal, er zijn er alleen te weinig', w:'Normocytair is 80 tot 100 fl. Met 71 fl zijn de cellen duidelijk te klein.'},
        {t:'Macrocytair: er is een tekort aan vitamine B12 of foliumzuur', w:'Dan was het MCV juist boven de 100 geweest.'},
        {t:'Microcytair: dit past bij een ijzergebrek', goed:true},
        {t:'Het MCV is hier niet te beoordelen zonder het ijzergehalte', w:'Het MCV wijst de richting al aan; het ijzer bevestigt alleen wat je vermoedt.'}],
     uitleg:'Onder de 80 fl spreek je van microcytair. Zonder ijzer kan het hemoglobine niet goed opgebouwd worden en blijven de cellen klein. Daarmee heb je niet alleen een anemie, maar ook een richting voor de oorzaak.',
     monitor:{bp:'118/70', temp:'36,8'}},
    {abc:'C, E', doe:true, v:'Microcytair en donkere ontlasting. Waar ga je nu naar op zoek?',
     thema:'Handeling',
     hint:'IJzer raakt niet zomaar op. Waar kan het langzaam verdwenen zijn?',
     o:[{t:'Naar een bron van langdurig, onopvallend bloedverlies', goed:true},
        {t:'Naar een verborgen infectie die de afbraak versnelt', w:'Bij versnelde afbraak verwacht je geen microcytaire cellen en geen donkere ontlasting.'},
        {t:'Naar een tekort aan vitamine B12 in haar voeding', w:'Een B12-tekort geeft grote cellen, geen kleine.'},
        {t:'Naar een nierfunctiestoornis, want die geeft te weinig EPO', w:'Dan waren de cellen normaal van grootte geweest.'}],
     uitleg:'Donkere ontlasting past bij bloed uit het maagdarmkanaal. Chronisch occult bloedverlies, bijvoorbeeld bij een coloncarcinoom of een maagzweer, put de ijzervoorraad langzaam uit. Je vraagt dus door naar ontlasting, maagklachten en medicatie zoals NSAID&#39;s en antistolling, en je meldt het bij de arts.'},
    {abc:'B', v:'Een collega wil haar alvast twee liter zuurstof via de neusbril geven. Wat verwacht je daarvan?',
     thema:'Behandeling',
     hint:'Hoe vol zaten haar dragers ook alweer?',
     o:[{t:'Dat helpt goed: met meer zuurstof vervoert elke cel meer', w:'Elke cel zit al bijna helemaal vol. Er kan vrijwel niets bij.'},
        {t:'Dat helpt nauwelijks: haar dragers zitten al vol, er zijn er alleen te weinig', goed:true},
        {t:'Dat is gevaarlijk, want extra zuurstof remt haar ademhaling', w:'Die voorzichtigheid geldt bij sommige COPD-pati&euml;nten, niet hier.'},
        {t:'Dat helpt pas als de saturatie onder de 94% zakt', w:'Het gaat er niet om wanneer je begint, maar om de vraag of er nog iets te winnen valt. En dat is er niet.'}],
     uitleg:'Bij anemische hypoxie is extra zuurstof geen oplossing. Een beetje wint het alleen op de kleine hoeveelheid die los in het plasma oplost. De echte behandeling richt zich op de dragers: de oorzaak van het bloedverlies aanpakken, ijzer aanvullen, en bij een te laag Hb een transfusie overwegen.'},
    {abc:'D', v:'Ze wil naar het toilet en komt overeind. Waarom wordt ze juist dan duizelig?',
     thema:'Fysiologie',
     hint:'Welk orgaan merkt een tekort als eerste, en wat gebeurt er met het bloed bij opstaan?',
     o:[{t:'Bij het opstaan zakt het bloed naar de benen, en er is nauwelijks reserve voor de hersenen', goed:true},
        {t:'Door de inspanning daalt haar saturatie kortdurend', w:'De saturatie blijft gewoon goed; dat is nou juist het verraderlijke aan dit beeld.'},
        {t:'Ze staat te snel op en wordt onzeker van de omgeving', w:'Het zwart voor de ogen komt van de doorbloeding van de hersenen, niet van onzekerheid.'},
        {t:'Haar bloeddruk is te hoog en dat geeft duizeligheid', w:'Haar bloeddruk is normaal, en te hoog zou dit beeld niet geven.'}],
     uitleg:'Bij het opstaan zakt een deel van het bloed naar de benen. Normaal vangt het lichaam dat direct op, maar met weinig dragers is er geen marge. De hersenen hebben geen voorraad en melden dat meteen: zwart voor de ogen, duizeligheid en soms flauwvallen.'},
    {abc:'C, D, E', doe:true, v:'Wat doe je als verpleegkundige nu concreet voor haar?',
     thema:'Handeling',
     hint:'Je kunt haar Hb niet verhogen, maar je kunt wel voorkomen dat ze valt.',
     o:[{t:'Alles gelijk houden en morgen opnieuw het Hb prikken', w:'Afwachten lost de duizeligheid niet op en doet niets aan het valrisico van vandaag.'},
        {t:'Haar bedrust voorschrijven tot het Hb is gestegen', w:'Volledige bedrust brengt eigen risico&#39;s mee en is hier niet nodig; begeleid opstaan wel.'},
        {t:'Rustig laten opstaan in stappen, begeleiden bij lopen en de bevindingen melden', goed:true},
        {t:'Extra zuurstof ophogen tot ze minder duizelig is', w:'De duizeligheid komt niet door een tekort aan zuurstof in het bloed, maar door een tekort aan dragers.'}],
     uitleg:'Je rapporteert het Hb, het MCV en de donkere ontlasting aan de arts, en intussen voorkom je schade: eerst even op de bedrand zitten, dan pas staan, en begeleiding bij het lopen. Houd pols, bloeddruk en klachten in de gaten, en let op tekenen dat het bloedverlies doorgaat.'}
  ],
  slot:['Een saturatie van 99% sluit een ernstig zuurstoftekort niet uit: bij anemie zitten de dragers vol, er zijn er alleen te weinig.',
        'Een snelle pols in rust is bij anemie compensatie, en die compensatie verbergt het tekort lang.',
        'Het MCV wijst de richting: onder de 80 fl denk je aan ijzergebrek, en dan zoek je naar bloedverlies.',
        'Extra zuurstof lost een dragertekort niet op; de behandeling richt zich op de oorzaak, op ijzer en zo nodig op transfusie.']
};
var OPDRACHT_BIJ = {oorzaken:{naam:'De driehoek van Virchow',
  sub:'Leg elke risicofactor bij de juiste hoek van de driehoek'},
anemoorz:{naam:'Wat het MCV verraadt',
  sub:'Leg elke oorzaak van anemie bij de celgrootte die het lab zou meten'},
hypoxie:{naam:'Welke vorm van hypoxie?',
  sub:'Leg elke situatie bij de plek in de keten waar het misgaat'},
symp:{naam:'Symptomen',
  sub:'Leg elk teken bij de fase van het zuurstoftekort'},
kleppen:{naam:'Waar ligt welke klep?',
  sub:'Leg elke klep bij de twee ruimtes waartussen hij ligt'},
hyp:{naam:'Waar hapert de gaswisseling?',
  sub:'Leg elke situatie bij ventilatie, diffusie of perfusie'},
histoxoorz:{naam:'Oorzaken en symptomen',
  sub:'Leg elk teken bij de oorzaak die het verraadt'}};
/* Waar in de reeks de opdracht valt: na zoveel vragen. 0 is helemaal vooraan. */
var OPDRACHT_NA = {vq:10, hypoxie:10, hyp:30};
/* Een regel die zegt waar een reeks over gaat, in plaats van hoeveel vragen
   erin zitten. Staat er niets, dan valt hij terug op de onderkop. */
var REEKS_SUB = {
  'Vormen van Hypoxie':'Hypoxemisch, ischemisch, anemisch en histotoxisch uit elkaar houden',
  'De V/Q-verhouding':'Van surfactant tot de V/Q-schaal',
  'De bouw van de gaswisseling':'Waar lucht en bloed elkaar raken',
  'Zuurstof Dissociatiecurve':'Welke kant de curve op schuift, en wat de P50 daarover zegt',
  'Het stille tekort':'Van beenmerg tot milt, en waarom de meter niets laat zien',
  'De levensloop van een erytrocyt':'Zet de weg van stamcel tot ijzervoorraad op volgorde',
  'Drie wegen naar bloedarmoede':'Waar het misgaat, en wat het MCV daarover zegt',
  'Wat het lichaam verbergt':'De klachten bij anemie en de compensatie eronder',
  'Van sikkel tot crisis':'Van mutatie tot vaso-occlusie en de complicaties',
  'De cel en het mitochondrion':'Waar de zuurstof verbrand wordt, en wat er gebeurt als dat stilvalt',
  'Herkennen aan meter en lab':'Een gerust getal op de meter naast een oplopend lactaat',
  'Cyanide, koolmonoxide en zuurstof':'Twee giffen bij dezelfde brand, en wat zuurstof nog doet'
};
/* Losse casussen bij een onderdeel: ze staan in het opdrachtenoverzicht en
   openen op hun eigen pagina. */
/* Hoe een reeks casussen heet op de opdrachtenpagina. */
var CASUS_REEKS = {
  vq:{naam:'Casu&iuml;stiek', sub:'Oefen je klinisch redeneren aan het bed',
      intro:'Elke casus loopt de ABCDE langs bij een pati&euml;nt. Je bepaalt onderweg aan welke kant van de V/Q-schaal het probleem zit en wat je als volgende doet.',
      lof:'Geen enkele misser. Je ziet het verschil tussen shunt en dode ruimte scherp.'},
  oorzaken:{naam:'Casu&iuml;stiek', sub:'Een nabloeding die de monitor lang verborgen houdt',
      intro:'Elke casus loopt de ABCDE langs bij een pati&euml;nt bij wie de circulatie hapert. Je let op wat het lichaam compenseert, en wat dat verraadt.',
      lof:'Geen enkele misser. Je prikt door een nette bloeddruk heen.'},
  anemsymp:{naam:'Casu&iuml;stiek', sub:'Een anemie die zich maandenlang heeft laten verbergen',
      intro:'Deze casus loopt de ABCDE langs bij een pati&euml;nt met een laag Hb. Je let op wat de meter wel en niet laat zien, en op wat het lab je over de oorzaak vertelt.',
      lof:'Geen enkele misser. Je kijkt bij anemie verder dan de saturatiemeter.'}
,
  /* Deze reeks hangt niet onder een onderdeel maar rechtstreeks onder de les:
     bij histotoxische hypoxie staat nog geen leesstof. */
  histotox:{naam:'Casu&iuml;stiek', sub:'Een zuurstoftekort dat de monitor niet laat zien', les:'Histotoxische Hypoxie',
      intro:'Deze casus loopt de ABCDE langs bij een pati&euml;nt na een brand. Je let op wat er gebeurt als de zuurstof wel aankomt maar de cel er niets mee kan.',
      lof:'Geen enkele misser. Je prikt door een saturatie van 100 procent heen.'}
};
var CASUS_BIJ = {};
function startOpdracht(c){ return (c && OPDRACHT_BIJ[c.id]) ? 1 : 0; }
/* Waar de opdracht in de reeks valt: na zoveel vragen, en nooit voorbij het eind. */
function opdrachtPlek(c){
  if(!startOpdracht(c)) return 0;
  var n = (OPDRACHT_NA && OPDRACHT_NA[c.id]) || 0;
  return Math.max(0, Math.min(n, c.vragen.length));
}
function opdrachtAf(c){ return !!(S.opdrachtAf || {})[c.id]; }
/* De opdracht staat op zijn eigen plek in de rij. Spring je naar een vraag
   verderop, dan houdt hij je niet tegen. */
function opdrachtOpen(c){ return !!startOpdracht(c) && !opdrachtAf(c) && S.vIdx === opdrachtPlek(c); }
/* Hoeveel er bij het vraagnummer op te tellen valt: de opdracht telt mee zodra
   je eraan toe bent. */
function opdrachtVoor(c, vi){ return (startOpdracht(c) && vi >= opdrachtPlek(c)) ? 1 : 0; }
/* Aan het begin, zodra de instaptoets achter de rug is en je nog geen
   leerdoel hebt gekozen. */
/* =======================================================================
   INTRODUCTIE
   =======================================================================
   De eerste keer dat je het leerpad opent loop je in drie stapjes binnen:
   wie je bent, hoe vaak je wilt leren, en waar je begint. */
var PROF = {klaar:false, db:null, id:null};
function profSchrijf(naam){
  if(!PROF.db || !PROF.id) return;
  if(!naam){ try{ naam = localStorage.getItem('vpaz-naam') || window.VPAZ_NAAM || ''; }catch(e){ naam = window.VPAZ_NAAM || ''; } }
  if(!naam && PROF.naam) naam = PROF.naam;
  var o = {introAf:true}; if(naam) o.naam = naam;
  PROF.gemeld = true; PROF.naam = naam || '';
  try{ PROF.db.doc('data/users/' + PROF.id + '/profiel').set(o).catch(function(){}); }catch(e){}
}
(function(){ var b0 = bewaar; bewaar = function(){ var x = b0.apply(this, arguments); try{ if(S.introAf && PROF.db && !PROF.gemeld) profSchrijf(''); }catch(e){} return x; }; })();
function profKlaar(){ if(PROF.klaar) return; PROF.klaar = true; try{ render(); }catch(e){} }
function profVerbind(){
  setTimeout(profKlaar, 4000);
  var n = 0;
  (function wacht(){
    if(!(window.claude && window.claude.use)){ if(++n < 6) return setTimeout(wacht, 700); return profKlaar(); }
    Promise.all([window.claude.use('db'), window.claude.use('user')]).then(function(r){
      var db = r[0], us = r[1];
      if(!db || !us) return profKlaar();
      return Promise.resolve(us.id()).then(function(id){
        if(!id) return profKlaar();
        PROF.db = db; PROF.id = id;
        return db.doc('data/users/' + id + '/profiel').get().then(function(snap){
          var d = snap && snap.exists ? (snap.data() || {}) : null;
          if(d && (d.naam || d.introAf)){
            PROF.gemeld = true; PROF.naam = d.naam || '';
            try{ if(d.naam && !localStorage.getItem('vpaz-naam')){ localStorage.setItem('vpaz-naam', d.naam); localStorage.setItem('vpaz-naam-eigen', '1'); } }catch(e){}
            if(d.naam && !window.VPAZ_NAAM) window.VPAZ_NAAM = d.naam;
            if(!S.introAf){ S.introAf = true; S.introStap = 0; bewaar(); }
          } else {
            var ln = ''; try{ ln = localStorage.getItem('vpaz-naam') || ''; }catch(e){}
            if(ln || S.introAf) profSchrijf(ln);
          }
          profKlaar();
        });
      });
    }).catch(function(){ profKlaar(); });
  })();
}
function introAan(){
  return S.scherm === 'overzicht' && !S.quiz && !S.introAf && PROF.klaar;
}
var INTRO_STAPPEN = 1;
/* Hoeveel vragen per keer, uitgedrukt in de tijd die iemand heeft. */
var TIJDKEUZES = [[5, 10, 'vijf minuten'], [10, 20, 'tien minuten'], [20, 30, 'twintig minuten']];
function introKop(stap){
  /* Met maar een stap valt er niets te tellen: dan alleen de kop. */
  if(INTRO_STAPPEN < 2) return '<div class="intro-kop"><span class="caps">VPAZ E-Learning</span></div>';
  var b = '';
  for(var i=1;i<=INTRO_STAPPEN;i++) b += '<i class="' + (i <= stap ? 'aan' : '') + '"></i>';
  return '<div class="intro-kop"><span class="caps">VPAZ E-Learning</span>'
       + '<span class="intro-stap">Stap ' + stap + ' van ' + INTRO_STAPPEN + '</span></div>'
       + '<div class="intro-balk" aria-hidden="true">' + b + '</div>';
}
function introHTML(){
  var stap = S.introStap || 1, naam = gebruikersNaam();
  if(stap === 1){
    return '<div class="doelvenster intro">' + introKop(1)
      + '<h2 id="leerdoelkop">Hoe mogen we je noemen?</h2>'
      + '<div class="naamrij"><input type="text" id="intronaam" maxlength="32" placeholder="Voornaam" autocomplete="given-name" value="">'
      + '<button class="btn" data-intro="naam">Verder' + svgIcoon('pijl', 15) + '</button></div>'
      + '<p class="doeltoel">De naam verschijnt op je dashboard en blijft op dit apparaat staan. Je past hem later aan in Instellingen.</p>'
      + '</div>';
  }
  return '';
}
/* Zonder vragen is er geen instaptoets; het leerpad begint dan meteen. */
function instapBestaat(){ return INSTAP.length > 0; }
function instapOver(){
  if(!instapBestaat() && !S.instap){
    S.instap = {dag:'', score:0, zwak:[], antw:{}, leeg:true};
    S.quiz = null;
  }
}
function doelVraagAan(){
  /* Helemaal aan het begin, nog voor de instaptoets. Alleen niet terwijl de
     toets zelf loopt, want dan zou het venster er middenin springen. */
  return S.scherm === 'overzicht' && !S.quiz && !S.streakDoel;
}
function uitslagAan(){
  if(S.reeksUit && S.scherm === 'onderdeel' && S.ond && S.ond.id === S.reeksUit.id) return true;
  if(!(S.scherm === 'onderdeel' && S.ond && gevuld(S.ond)
      && S.fase === 'vragen' && S.vIdx >= S.ond.vragen.length)) return false;
  /* Staat de opdracht achter de laatste vraag, dan sta je daar op dezelfde
     index. Eerst die opdracht, en pas daarna de uitslag. */
  if(opdrachtOpen(S.ond)) return false;
  /* Zonder gemaakte vragen valt er ook niets te vieren: je bent hier dan
     alleen omdat je los naar de opdracht sprong. */
  return eersteOpen(S.ond) >= S.ond.vragen.length;
}
/* Wat er nieuw op het scherm komt schuift zachtjes omhoog. Alleen als het scherm zelf wisselt,
   niet bij elke klik op een antwoord: dan zou de vraag telkens springen. */
var _vorigScherm = '';
function laatVerschijnen(){
  var nu = S.scherm + '|' + (S.ond ? S.ond.id : '') + '|' + (S.fase || '') + '|' + (S.quiz ? 'q' : (S.instap ? 'd' : 'i'));
  var wissel = (nu !== _vorigScherm); _vorigScherm = nu;
  [elMid, elRe].forEach(function(el){
    el.classList.remove('verschijn');
    if(wissel){ void el.offsetWidth; el.classList.add('verschijn'); }
  });
}
/* In de leesmodus loopt de index rechts mee met waar je leest. */
var _spy = null;
function leesSpy(){
  if(_spy){ _spy.disconnect(); _spy = null; }
  var secties = document.querySelectorAll('.leesdeel');
  if(!secties.length || !window.IntersectionObserver) return;
  var knoppen = document.querySelectorAll('.leesnav .stap-rij');
  _spy = new IntersectionObserver(function(rijen){
    for(var r=0;r<rijen.length;r++){
      if(!rijen[r].isIntersecting) continue;
      var nr = +rijen[r].target.id.replace('leesdeel', '');
      for(var k=0;k<knoppen.length;k++) knoppen[k].classList.toggle('hier', k === nr);
    }
  }, {rootMargin:'-80px 0px -65% 0px'});
  for(var s2=0;s2<secties.length;s2++) _spy.observe(secties[s2]);
}
function zetVorm(){
  var b = document.body;
  b.classList.toggle('punten-uit', !PUNTEN_AAN);
  /* Een losse sleepopdracht (zonder vragen eromheen) krijgt de volle
     vraagpagina, niet het smalle lege-opzet-kader. */
  var losseSleep = S.scherm === 'onderdeel' && S.ond && S.fase === 'vragen' && !gevuld(S.ond)
    && typeof opdrachtOpen === 'function' && opdrachtOpen(S.ond)
    && OPDRACHT_BIJ[S.ond.id] && !OPDRACHT_BIJ[S.ond.id].soort;
  b.classList.toggle('vraagfase', S.scherm === 'casus' || S.scherm === 'oefen' || (S.scherm === 'onderdeel' && S.fase === 'vragen' && gevuld(S.ond)) || losseSleep);
  b.classList.toggle('leegfase', S.scherm === 'onderdeel' && S.ond && !gevuld(S.ond) && !losseSleep && !(S.fase === 'lees' && S.ond.lees && S.ond.lees.length));
  b.classList.toggle('leesfase', S.scherm === 'onderdeel' && S.fase === 'lees');
  b.classList.remove('leesmodus');
}
/* ---------------- leesstof in schermvullende slides ----------------
   We meten echt op hoe hoog elk blok wordt bij deze kolombreedte, en vullen
   daarmee precies een scherm. Zo hoef je nooit te scrollen voor de knop. */
var _meetvak = null, _slides = {}, _gebruikteRuimte = 0;
var _meetvak2 = null;
function meetvak2(breed){
  if(!_meetvak2){
    _meetvak2 = document.createElement('div');
    _meetvak2.id = 'meetvak2';
    _meetvak2.className = 'leesvlak';
    _meetvak2.setAttribute('aria-hidden', 'true');
    _meetvak2.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden;pointer-events:none';
    document.body.appendChild(_meetvak2);
  }
  _meetvak2.style.width = breed + 'px';
  return _meetvak2;
}
function meetvak(breed){
  if(!_meetvak){
    _meetvak = document.createElement('div');
    _meetvak.id = 'meetvak';
    _meetvak.setAttribute('aria-hidden', 'true');
    _meetvak.className = 'leesvlak';
    _meetvak.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden;pointer-events:none';
    document.body.appendChild(_meetvak);
  }
  _meetvak.style.width = breed + 'px';
  return _meetvak;
}
function leesRuimte(){
  /* De ruimte tussen de kop en de knoppenrij: dat is wat een slide mag worden.
     We lezen het af aan de vorige tekening op het scherm, dus het klopt met de
     echte opmaak. */
  var vlak = document.querySelector('#midden .leesvlak');
  var rij = document.querySelector('#midden .leesrij');
  if(vlak){
    var top = meetTop(vlak) + rolY();
    var rijH = rij ? meetH(rij) + 20 : 110;
    /* Iets krapper dan de ruimte die er is: regelafstand en marges vallen in de
       echte opmaak altijd nog een tikje ruimer uit dan in de meting. */
    return Math.max(220, (vensterH() - top - rijH - 14) * 0.9);
  }
  return Math.max(220, vensterH() - 300 - 110);
}
/* Na het tekenen: de slide krijgt precies de hoogte die er is, zodat de pagina
   zelf nooit scrolt en de knop altijd in beeld staat. Past het net niet, dan
   meten we een keer opnieuw op met de echte maten. */
var _hermeten = false;
/* De plaat naast de roadmap: de lege marge binnen de svg wegsnijden, zodat de
   tekening de verhoudingen van zijn kader zo dicht mogelijk nadert. */
function plaatStrak(){
  /* de ademteug-plaat: symmetrisch om de middenlijn, zodat de luchtpijp
     gecentreerd staat; de simulatieplaat: gewoon strak om de inhoud */
  strakkePlaat('.keten-split .vq-plaat', true);
  strakkePlaat('.pleurasim .vq-plaat:not(.ds-plaat)', false);
  strakkePlaat('.plaat-vol .vq-plaat', false);
  simKaderGelijk();
  volumeGelijk();
  tabelKoppen();
  fotoVergroot();
}
/* Een foto in de leesstof kun je groter bekijken: klik op de plaat zelf of op
   het knopje in de hoek. */
function fotoVergroot(){
  var platen = document.querySelectorAll('#midden .vq-foto .vq-plaat'), i;
  for(i = 0; i < platen.length; i++){
    var img = platen[i];
    if(img.dataset.groot) continue;
    img.dataset.groot = '1';
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    img.setAttribute('aria-label', 'Plaat groter bekijken');
    var fig = img.closest('.vq-figuur');
    if(fig && !fig.querySelector('.plaatzoom')){
      var kn = document.createElement('button');
      kn.className = 'plaatzoom';
      kn.type = 'button';
      kn.dataset.plaatgroot = '1';
      kn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" '
        + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg><span>Vergroten</span>';
      fig.appendChild(kn);
    }
  }
}
function plaatOpen(img){
  if(!img) return;
  var vak = document.getElementById('plaatuit');
  if(!vak){
    vak = document.createElement('div');
    vak.id = 'plaatuit';
    vak.className = 'plaatuit';
    vak.innerHTML = '<button class="plaatuit-sluit" type="button" data-plaatdicht="1" aria-label="Sluiten">'
      + '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" '
      + 'stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><img alt="">';
    document.body.appendChild(vak);
  }
  var groot = vak.querySelector('img');
  groot.src = img.getAttribute('src');
  groot.alt = img.getAttribute('alt') || '';
  vak.hidden = false;
  var sluit = vak.querySelector('.plaatuit-sluit');
  if(sluit) sluit.focus();
}
function plaatDicht(){
  var vak = document.getElementById('plaatuit');
  if(vak) vak.hidden = true;
}
/* Op een smal scherm staat een tabel onder elkaar in plaats van naast elkaar.
   Dan zijn de kolomkoppen weg, en lezen de cellen als losse zinnen. Daarom
   krijgt elke cel de naam van zijn kolom mee, die daar als labeltje verschijnt. */
function tabelKoppen(){
  var tabellen = document.querySelectorAll('.ana-tabel table');
  for(var t=0;t<tabellen.length;t++){
    var koppen = tabellen[t].querySelectorAll('thead th');
    if(koppen.length < 2) continue;
    var rijen = tabellen[t].querySelectorAll('tbody tr');
    for(var r=0;r<rijen.length;r++){
      var cel = rijen[r].children;
      for(var k=0;k<cel.length;k++){
        if(cel[k].tagName === 'TH') continue;
        if(koppen[k]) cel[k].setAttribute('data-kop', koppen[k].textContent.trim());
      }
    }
  }
}
/* op de longvolumes-dia loopt de witte kaart rechts door tot de onderkant
   van de tabel links; de tekening schaalt mee. */
/* Een fotokaart precies zo hoog maken als de kolom ernaast: de foto schaalt
   op zijn hoogte mee, houdt zijn verhouding en blijft gecentreerd. */
function fotoOpHoogte(fig, hoog){
  var z = zoomNu();
  var img = fig.querySelector('.vq-plaat');
  if(!img) return;
  var st = window.getComputedStyle(fig);
  var pad = (parseFloat(st.paddingTop) || 0) + (parseFloat(st.paddingBottom) || 0);
  var cap = fig.querySelector('figcaption');
  var capH = 0;
  if(cap){
    var cs = window.getComputedStyle(cap);
    capH = cap.getBoundingClientRect().height / z + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
  }
  var ruimte = Math.floor(hoog - pad - capH - 2);
  if(ruimte < 90) return;
  fig.style.height = hoog + 'px';
  fig.style.minHeight = hoog + 'px';
  img.style.maxHeight = ruimte + 'px';
  img.style.width = 'auto';
  img.style.maxWidth = '100%';
  img.style.marginLeft = 'auto';
  img.style.marginRight = 'auto';
}
function volumeGelijk(){
  var vs = document.querySelector('.volume-split');
  if(!vs || vs.dataset.gelijk) return;
  try{
    /* Een foto die nog moet laden heeft nog geen hoogte. Dan meten we straks
       pas, anders zetten we de kaart op de hoogte van een leeg plaatje. */
    var beelden = vs.querySelectorAll('img'), nogNiet = false, bi;
    for(bi = 0; bi < beelden.length; bi++){
      if(beelden[bi].complete && beelden[bi].naturalWidth) continue;
      nogNiet = true;
      (function(el){
        function opnieuw(){ vs.removeAttribute('data-gelijk'); volumeGelijk(); }
        el.addEventListener('load', opnieuw, {once:true});
        el.addEventListener('error', opnieuw, {once:true});
      })(beelden[bi]);
    }
    if(nogNiet) return;
    var fig = vs.querySelector('.vs-rechts .vq-figuur') || vs.querySelector('.vs-links .vq-figuur');
    var tab = vs.querySelector('.vs-links .ana-tabel') || vs.querySelector('.vs-links .vq-tabel')
           || vs.querySelector('.vs-rechts .ana-tabel') || vs.querySelector('.vs-rechts .vq-tabel');
    if(fig && tab && fig.closest('.vs-links') === tab.closest('.vs-links')) tab = null;
    var z = zoomNu();
    if(fig && tab){
      /* De kaart loopt tot onderaan de kolom ernaast, zodat de twee kolommen
         op dezelfde hoogte eindigen. Een te hoge fotokaart krimpt mee (de foto
         schaalt dan op zijn hoogte), een te lage groeit mee. */
      var kolom = fig.closest('.vs-rechts') ? vs.querySelector('.vs-links') : vs.querySelector('.vs-rechts');
      var doel = kolom ? Math.round((kolom.getBoundingClientRect().bottom - fig.getBoundingClientRect().top) / z) : 0;
      var tabOnder = Math.round((tab.getBoundingClientRect().bottom - fig.getBoundingClientRect().top) / z);
      if(!doel || doel < tabOnder) doel = tabOnder;
      var eigen = Math.ceil(fig.getBoundingClientRect().height / z);
      if(doel > 160){
        if(eigen > doel + 4){
          if(fig.classList.contains('vq-foto')) fotoOpHoogte(fig, doel);
        } else if(!fig.classList.contains('vq-foto') || doel - eigen <= Math.max(60, eigen * 0.25)){
          /* Een fotokaart rekken we maar een beetje: een foto kan niet breder
             worden dan zijn kolom, dus al het extra wordt wit in het kader. */
          fig.style.minHeight = doel + 'px';
        }
      }
    }
    /* twee kaarten naast elkaar: allebei even hoog als de hoogste */
    var fl = vs.querySelector('.vs-links .vq-figuur'), fr = vs.querySelector('.vs-rechts .vq-figuur');
    if(fl && fr && !tab){
      var hmax = Math.ceil(Math.max(fl.getBoundingClientRect().height, fr.getBoundingClientRect().height) / z);
      fl.style.minHeight = hmax + 'px';
      fr.style.minHeight = hmax + 'px';
    }
    vs.dataset.gelijk = '1';
  }catch(e){}
}
/* Elke rechterkaart krijgt exact dezelfde hoogte en plek als de animatiekaart
   op de roadmap-dia: die dia wordt onzichtbaar meegemeten. */
function simKaderGelijk(){
  /* alle rechterkaarten volgen de roadmap-referentie (zelfde hoogte en plek) */
  kaderGelijk('.pleurasim', '.ps-rechts .vq-figuur', false);
  kaderGelijk('.roltrap-split.gas-split', '.roltrap-split.gas-split .rs-rechts .vq-figuur', false);
  kaderGelijk('.roltrap-split:not(.gas-split)', '.roltrap-split:not(.gas-split) .rs-rechts .vq-figuur');
}
function roadmapKaart(eigenEerst){
  /* de referentiekaart: liefst een kaart-dia uit dezelfde stap, anders de
     roadmap-dia van het onderdeel; onzichtbaar meegemeten */
  var c = S.ond;
  if(!c || !c.lees) return null;
  var orde = [];
  if(eigenEerst === false){
    for(var q0 = 0; q0 < c.lees.length; q0++) orde.push(q0);
  } else {
    orde = [S.stap];
    for(var q = 0; q < c.lees.length; q++) if(q !== S.stap) orde.push(q);
  }
  var bron = null;
  for(var o = 0; o < orde.length && !bron; o++){
    var st = orde[o];
    if(!c.lees[st]) continue;
    var hh = c.lees[st].html || '';
    if(hh.indexOf('keten-split') < 0 && hh.indexOf('gas-split') < 0) continue;
    var slides = leesSlides(c, st);
    for(var i = 0; i < slides.length; i++){
      if(slides[i].indexOf('keten-split') > -1 || slides[i].indexOf('gas-split') > -1){ bron = slides[i]; break; }
    }
  }
  if(!bron) return null;
  var vak = meetvak(Math.round(elMid.clientWidth));
  vak.innerHTML = bron;
  var f = vak.querySelector('.ks-rechts .vq-figuur') || vak.querySelector('.rs-rechts .vq-figuur');
  var uit = null;
  if(f && vak.firstElementChild){
    uit = {hoog: f.getBoundingClientRect().height,
           top: f.getBoundingClientRect().top - vak.firstElementChild.getBoundingClientRect().top};
  }
  vak.innerHTML = '';
  return uit;
}
function kaderGelijk(selWrap, selFig, eigenEerst){
  var wrap = document.querySelector(selWrap);
  if(!wrap || wrap.dataset.gelijk) return;
  try{
    var doel = roadmapKaart(eigenEerst);
    if(!doel || !(doel.hoog > 60)) return;
    var eigen = document.querySelector(selFig);
    if(!eigen) return;
    eigen.style.minHeight = Math.round(doel.hoog) + 'px';
    eigen.style.maxHeight = Math.round(doel.hoog) + 'px';
    eigen.style.flex = '0 0 auto';
    /* alleen de kaart schuift mee naar de plek van de roadmap-kaart;
       de tekst links blijft gewoon bovenaan beginnen */
    eigen.style.marginTop = '';
    var vlakEl = document.querySelector('#midden .leesvlak');
    var blok = vlakEl || wrap.closest('.pleurasim-blok') || wrap;
    for(var r = 0; r < 2; r++){
      var eigenTop = eigen.getBoundingClientRect().top - blok.getBoundingClientRect().top;
      var delta = Math.round(doel.top - eigenTop);
      if(Math.abs(delta) <= 2) break;
      var basis = parseFloat(window.getComputedStyle(eigen).marginTop) || 0;
      eigen.style.marginTop = (basis + delta) + 'px';
    }
    /* op de gaswisselings- en pH-dia schuift de linkerkant mee omlaag,
       zodat die op dezelfde hoogte begint als de kaart rechts */
    {
      var links = null;
      if(wrap.classList.contains('gas-split')) links = wrap.querySelector('.rs-links .keten');
      if(links){
        links.style.marginTop = '';
        var m02 = parseFloat(window.getComputedStyle(links).marginTop) || 0;
        for(var r2 = 0; r2 < 2; r2++){
          var linksTop = links.getBoundingClientRect().top - blok.getBoundingClientRect().top;
          var delta2 = Math.round(doel.top - linksTop);
          if(Math.abs(delta2) <= 2) break;
          var basis2 = parseFloat(window.getComputedStyle(links).marginTop) || 0;
          var wens2 = basis2 + delta2;
          if(wens2 < m02) wens2 = m02;
          links.style.marginTop = wens2 + 'px';
        }
      }
    }
    wrap.dataset.gelijk = '1';
  }catch(e){}
}
function strakkePlaat(sel, symmetrisch){
  var kp = document.querySelector(sel);
  if(!kp || kp.dataset.strak) return;
  try{
    var bb = kp.getBBox();
    if(!bb || !(bb.width > 0)) return;
    /* ruime rand: de animaties bewegen de tekening een paar eenheden */
    var x = bb.x - 10, w = bb.width + 20;
    if(symmetrisch){
      var vb = (kp.getAttribute('viewBox') || '0 0 540 272').split(/\s+/).map(Number);
      var mid = vb[0] + vb[2] / 2;
      var half = Math.max(mid - bb.x, (bb.x + bb.width) - mid) + 10;
      x = mid - half; w = half * 2;
    }
    var hoogte = bb.height + 20;
    kp.setAttribute('viewBox', x + ' ' + (bb.y - 10) + ' ' + w + ' ' + hoogte);
    var fig = kp.closest('.vq-figuur');
    if(fig) fig.style.setProperty('--plaat-ratio', (w / hoogte).toFixed(3));
    kp.dataset.strak = '1';
  }catch(e){}
}
function leesPassen(){
  if(!(S.scherm === 'onderdeel' && S.fase === 'lees')){ _hermeten = false; return; }
  var vlak = document.querySelector('#midden .leesvlak');
  var rij = document.querySelector('#midden .leesrij');
  if(!vlak) return;
  var top = meetTop(vlak) + rolY();
  var rijH = rij ? meetH(rij) + 20 : 110;
  var shell = document.querySelector('.shell');
  var onder = shell ? (parseFloat(window.getComputedStyle(shell).paddingBottom) || 0) : 0;
  var ruim = Math.max(200, vensterH() - top - rijH - onder - 10);
  /* Eerst zonder minimum meten: hoe hoog is deze dia echt, en hoeveel ruimte is
     er werkelijk? Past hij, dan vult hij het scherm; past hij net niet, dan mag
     de pagina een stukje langer worden in plaats van dat de tekening een dia
     verderop belandt. */
  vlak.style.height = '';
  vlak.style.overflowY = 'visible';
  vlak.style.minHeight = '0px';
  var natuur = meetH(vlak);
  var teveel = document.documentElement.scrollHeight - vensterH();
  ruim = Math.max(200, ruim - Math.max(0, teveel));
  vlak.style.minHeight = (natuur < ruim ? Math.round(ruim) : 0) + 'px';
  /* De tekening schaalt mee met de ruimte die er is, zodat hij samen met zijn
     tekst op een dia past. */
  /* De tekening pakt de ruimte die op deze dia overblijft: liever een grote
     plaat die het scherm vult dan een klein plaatje met veel wit eromheen. */
  var plaatEl = vlak.querySelector('.vq-figuur .vq-plaat');
  var plaatMax;
  if(plaatEl){
    var nuHoog = meetH(plaatEl);
    var over = ruim - natuur;
    var doel = nuHoog + (over > 20 ? over - 10 : (over < -4 ? over : 0));
    var bodem = vensterB() < 620 ? 86 : 120;
    plaatMax = Math.max(bodem, Math.min(Math.min(560, ruim - 80), Math.round(doel)));
  } else {
    plaatMax = Math.max(140, Math.min(330, Math.round(ruim - 120)));
  }
  var oudeMax = parseFloat(document.documentElement.style.getPropertyValue('--plaat-max')) || 0;
  if(Math.abs(plaatMax - oudeMax) > 4){
    document.documentElement.style.setProperty('--plaat-max', plaatMax + 'px');
    if(!_hermeten){ _hermeten = true; _slides = {}; render(); _hermeten = false; return; }
  }
  if(_hermeten){ _hermeten = false; return; }
  /* Opnieuw opdelen als de echte hoogte flink afwijkt van waarmee we hebben
     gerekend: te weinig (dan scrolt het) of te veel (dan blijft het leeg). */
  if(Math.abs(ruim * 1.42 - _gebruikteRuimte) > 28){
    _hermeten = true;
    _slides = {};
    render();
    _hermeten = false;
  }
}
/* Een kort stuk met een tabel erin blijft bij elkaar. De tabel hoort bij de
   tekst eromheen, en belandt hij een dia verderop, dan lijkt het alsof er niets
   staat. Liever een pagina die een stukje doorscrolt. */
function heelOmTabel(html){
  if(html.indexOf('ana-tabel') < 0 && html.indexOf('<table') < 0) return false;
  return html.replace(/<[^>]+>/g, '').length < 1600;
}
/* Elk kopje in de leesstof krijgt zijn eigen punaise, zodat je een los stuk
   van een bladzijde op je dashboard kunt zetten. De sleutel is het onderdeel,
   de stap en het hoeveelste kopje het is. */
function kopPunaises(html, id, stap){
  var n = -1;
  return String(html).replace(/<p class="leeskopje">([\s\S]*?)<\/p>/g, function(heel, tekst){
    n++;
    return '<p class="leeskopje">' + tekst + pinKnop('leeskop', id + '-' + stap + '-' + n) + '</p>';
  });
}
function kopTekst(c, stap, n){
  var uit = '', i = -1;
  String((c.lees[stap] || {}).html || '').replace(/<p class="leeskopje">([\s\S]*?)<\/p>/g, function(heel, tekst){
    i++; if(i === n) uit = kaalTekst(tekst);
    return heel;
  });
  return uit;
}
/* =======================================================================
   DE HARTKLEPPEN: VIER SCHERMEN OM MEE TE DOEN
   Scherm 1 laat zien waarom er kleppen zijn, scherm 2 waar ze zitten,
   scherm 3 en 4 hoe de twee soorten werken. De leesstof zet alleen een
   plekhouder neer; wat je hier leest bouwt het scherm.
   ======================================================================= */
var KLEP = {kies:null, av:'vul', uit:'open', deel:null};

var KLEP_INFO = {
  tri:{t:'Tricuspidalisklep', soort:'Boezem-kamerklep', kleur:'av',
       lig:'Tussen de rechterboezem en de rechterkamer.',
       d:'Drie slippen, opgehangen aan peesdraden. Hij houdt het bloed in de rechterkamer zodra die knijpt, zodat het naar de longslagader gaat en niet terug de boezem in.'},
  mitr:{t:'Mitralisklep', soort:'Boezem-kamerklep', kleur:'av',
       lig:'Tussen de linkerboezem en de linkerkamer.',
       d:'Twee slippen, ook aan peesdraden. Hij moet de hoogste druk van het hele hart keren: de linkerkamer perst het bloed het hele lichaam in.'},
  pulm:{t:'Pulmonalisklep', soort:'Halvemaanvormige klep', kleur:'sl',
       lig:'Bij de uitgang van de rechterkamer, naar de longslagader.',
       d:'Drie zakjes tegen de vaatwand. Geen peesdraden nodig: stroomt het bloed terug, dan lopen de zakjes vol en sluiten ze elkaar af.'},
  aorta:{t:'Aortaklep', soort:'Halvemaanvormige klep', kleur:'sl',
       lig:'Bij de uitgang van de linkerkamer, naar de aorta.',
       d:'Ook drie zakjes. Vlak erboven ontspringen de kransslagaders, die zich juist vullen als deze klep dicht is.'}
};

var KLEP_DEEL = {
  bladen:{t:'De klepbladen', d:'De slippen zelf: dunne vliezen die tegen elkaar aan sluiten. Bij de vulling hangen ze open de kamer in; knijpt de kamer, dan duwt de druk ze tegen elkaar.'},
  peesdraden:{t:'De peesdraden', d:'De chordae: draden tussen de rand van elke slip en de papillairspieren. Ze zijn niet elastisch. Staan ze strak, dan kan de slip niet verder dan dicht.'},
  papillair:{t:'De papillairspieren', d:'Spiertjes in de wand van de kamer. Ze trekken samen op hetzelfde moment als de kamer, zetten de peesdraden strak en houden zo de slippen op hun plek.'}
};

/* ---------------- scherm 1: waarom kleppen ---------------- */
function klepStroom(){
  var cel = function(x, vert){ return '<circle class="kcel" cx="' + x + '" cy="90" r="9" fill="#BE3B2E"' + (vert ? ' style="animation-delay:' + vert + 's"' : '') + '/>'; };
  return '<div class="klepvak klep-stroom">'
    + '<svg viewBox="0 0 560 180" role="img" aria-label="Bloed stroomt door een klep heen en wordt bij terugstromen tegengehouden">'
      + '<rect x="20" y="50" width="520" height="80" rx="40" fill="#F4F8FA" stroke="#7E95A8" stroke-width="2.4"/>'
      /* vooruit: de klep staat open en het bloed gaat erdoorheen */
      + '<g class="kscene kscene-a">'
        + '<path d="M276 52 L250 86" stroke="#7E95A8" stroke-width="5" stroke-linecap="round" fill="none"/>'
        + '<path d="M276 128 L250 94" stroke="#7E95A8" stroke-width="5" stroke-linecap="round" fill="none"/>'
        + '<g class="kcellen">' + cel(60) + cel(110, .5) + cel(160, 1) + '</g>'
        + '<path d="M420 90 h70" stroke="#BE3B2E" stroke-width="3" fill="none" marker-end="url(#kpijl)"/>'
      + '</g>'
      /* terug: de klep sluit en houdt het bloed tegen */
      + '<g class="kscene kscene-b">'
        + '<path d="M276 52 L300 86" stroke="#7E95A8" stroke-width="5" stroke-linecap="round" fill="none"/>'
        + '<path d="M276 128 L300 94" stroke="#7E95A8" stroke-width="5" stroke-linecap="round" fill="none"/>'
        + '<circle class="kcel kterug" cx="400" cy="90" r="9" fill="#BE3B2E"/>'
        + '<path d="M470 90 h-60" stroke="#9E4256" stroke-width="3" fill="none" marker-end="url(#kpijlterug)"/>'
        + '<path d="M318 70 l22 40 M340 70 l-22 40" stroke="#9E4256" stroke-width="3" stroke-linecap="round"/>'
      + '</g>'
      + '<defs>'
        + '<marker id="kpijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#BE3B2E"/></marker>'
        + '<marker id="kpijlterug" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9E4256"/></marker>'
      + '</defs>'
    + '</svg>'
    + '<p class="klepbij"><span class="kbij-a">Vooruit: de druk duwt de klep open en het bloed stroomt erdoor.</span>'
    + '<span class="kbij-b">Terug: het bloed duwt de klep juist dicht en komt niet verder.</span></p>'
    + '</div>';
}

/* ---------------- scherm 2: waar zitten ze ---------------- */
function klepKnop(k, cx, cy, rx, ry){
  var inf = KLEP_INFO[k], aan = (KLEP.kies === k);
  return '<g class="klepknop ' + inf.kleur + (aan ? ' aan' : '') + '" data-klepkies="' + k + '" role="button" tabindex="0"'
    + ' aria-label="' + inf.t + '" aria-pressed="' + aan + '">'
    + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx + 9) + '" ry="' + (ry + 9) + '" class="kring"/>'
    + '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" class="kvlak"/>'
    + '<path d="M' + (cx - rx * .6) + ' ' + cy + ' Q ' + cx + ' ' + (cy + ry * .55) + ' ' + (cx + rx * .6) + ' ' + cy + '" class="kslip"/>'
    + '</g>';
}
function klepKaart(){
  var inf = KLEP.kies ? KLEP_INFO[KLEP.kies] : null, k, knoppen = '';
  var orde = ['tri', 'mitr', 'pulm', 'aorta'];
  for(var i=0;i<orde.length;i++){
    k = orde[i];
    var ki = KLEP_INFO[k], aan = (KLEP.kies === k);
    knoppen += '<button class="klepkeus ' + ki.kleur + (aan ? ' aan' : '') + '" data-klepkies="' + k + '"'
      + ' aria-pressed="' + aan + '">' + ki.t + '</button>';
  }
  var paneel = inf
    ? '<div class="klepuitleg ' + inf.kleur + '"><span class="caps">' + inf.soort + '</span>'
      + '<b>' + inf.t + '</b><p>' + inf.lig + '</p><p>' + inf.d + '</p></div>'
    : '<div class="klepuitleg leeg"><p>Klik een klep aan en lees wat het voor een klep is, van welke soort hij is en waar hij ligt.</p></div>';
  return '<div class="klepvak klep-kaart">'
    + '<div class="klepkeuzes">' + knoppen + '</div>'
    + paneel
    + '<p class="kleplegenda"><span class="kl av">Boezem-kamerkleppen</span><span class="kl sl">Halvemaanvormige kleppen</span></p>'
    + '</div>';
}
/* ---------------- bloeddruksimulator: slagvolume, frequentie, weerstand ---------------- */
var BD_NORM = {sv:70, hf:70, svr:100};
var BD = {sv:70, hf:70, svr:100};
var BD_SCHUIVEN = [
  {k:'sv',  t:'Slagvolume (SV)',        min:20, max:120, stap:5, links:'leeg hart', rechts:'goed gevuld'},
  {k:'hf',  t:'Hartfrequentie (HF)',    min:40, max:170, stap:5, links:'traag',     rechts:'snel'},
  {k:'svr', t:'Vaatweerstand (SVR)',    min:50, max:160, stap:5, links:'wijde vaten', rechts:'nauwe vaten'}
];
function bdWaarde(sc){
  if(sc.k === 'sv')  return BD.sv + ' ml';
  if(sc.k === 'hf')  return BD.hf + ' /min';
  return BD.svr + '%';
}
function bdKomma(x){ return String(x).replace('.', ','); }
function bdStand(){
  var hmv = BD.sv * BD.hf / 1000;
  var map = hmv * (BD.svr / 100) * 19;
  var kleur = 'var(--groen)', zin;
  if(map < 50){
    kleur = 'var(--bloed-rood, #BE3B2E)';
    zin = 'MAP ' + Math.round(map) + ' mmHg. Te laag: bij deze druk stroomt er door nier, darm en huid vrijwel niets meer.';
  } else if(map < 65){
    kleur = 'var(--amber)';
    zin = 'MAP ' + Math.round(map) + ' mmHg. Krap: onder de 65 mmHg valt de filtratie in de nier als eerste stil.';
  } else if(map > 110){
    kleur = 'var(--amber)';
    zin = 'MAP ' + Math.round(map) + ' mmHg. Hoog: de kamer moet tegen een zware last in uitdrijven.';
  } else {
    zin = 'MAP ' + Math.round(map) + ' mmHg. De organen houden genoeg druk over om te doorbloeden.';
  }
  return {hmv:hmv, map:map, kleur:kleur, zin:zin};
}
function bdOpdracht(){
  var st = bdStand();
  if(BD.sv > 40){
    return '<b>Opdracht.</b> Zet het slagvolume op de helft, 35 ml. Welke schuif krijgt de MAP daarna weer boven de 65?';
  }
  if(st.map >= 65){
    return '<b>Gelukt.</b> Met een frequentie van ' + BD.hf + ' en een weerstand van ' + BD.svr
      + '% houd je de druk op peil, terwijl er per slag maar ' + BD.sv + ' ml uit gaat. Zo ziet compensatie eruit.';
  }
  return '<b>Opdracht.</b> Het slagvolume staat op ' + BD.sv + ' ml en de MAP op ' + Math.round(st.map)
    + '. Draai de frequentie of de weerstand omhoog tot je boven de 65 komt.';
}
function bdBalk(y, hoog, deel, kleur, naam, waarde){
  var x = 118, breed = 276;
  var vul = Math.max(2, Math.min(breed, breed * deel));
  return '<text x="108" y="' + (y + hoog / 2 + 5) + '" class="bd-naam">' + naam + '</text>'
    + '<rect x="' + x + '" y="' + y + '" width="' + breed + '" height="' + hoog + '" rx="' + (hoog / 2) + '" fill="#EFE9F0"/>'
    + '<rect x="' + x + '" y="' + y + '" width="' + vul.toFixed(1) + '" height="' + hoog + '" rx="' + (hoog / 2) + '" fill="' + kleur + '"/>'
    + '<text x="' + (x + breed) + '" y="' + (y - 7) + '" class="bd-getal">' + waarde + '</text>';
}
function bdSvgInhoud(){
  var st = bdStand();
  var grens = 118 + 276 * (65 / 140);
  return '<text x="108" y="26" class="bd-kop">pompen</text>'
    + bdBalk(40, 20, Math.min(1, st.hmv / 10), '#39569B', 'HMV', bdKomma(st.hmv.toFixed(1)) + ' L/min')
    + bdBalk(94, 20, Math.min(1, (BD.svr - 40) / 130), '#4C2E52', 'SVR', BD.svr + '%')
    + '<line x1="118" y1="140" x2="394" y2="140" stroke="#DDD5DE" stroke-width="1.5"/>'
    + '<text x="108" y="146" class="bd-kop">geeft druk</text>'
    + bdBalk(170, 34, Math.min(1, st.map / 140), st.map < 65 ? '#BE3B2E' : '#8FBF93', 'MAP', Math.round(st.map) + ' mmHg')
    + '<line x1="' + grens.toFixed(1) + '" y1="162" x2="' + grens.toFixed(1) + '" y2="212" stroke="#241F2B" stroke-width="2" stroke-dasharray="4 4"/>'
    + '<text x="' + grens.toFixed(1) + '" y="230" class="bd-grens">65 mmHg</text>'
    + '<text x="118" y="262" class="bd-regel">' + BD.sv + ' ml &#215; ' + BD.hf + ' /min = ' + bdKomma(st.hmv.toFixed(1)) + ' L/min</text>'
    + '<text x="118" y="284" class="bd-regel">' + bdKomma(st.hmv.toFixed(1)) + ' L/min &#215; ' + BD.svr + '% weerstand = ' + Math.round(st.map) + ' mmHg</text>';
}
function bdSim(){
  var st = bdStand(), i, schuiven = '';
  for(i = 0; i < BD_SCHUIVEN.length; i++){
    var sc = BD_SCHUIVEN[i];
    var pct = ((BD_NORM[sc.k] - sc.min) / (sc.max - sc.min)) * 100;
    schuiven += '<div class="ds-schuif ds-factor">'
      + '<label for="bd-' + sc.k + '"><b>' + sc.t + '</b>'
      + '<span id="bd-w-' + sc.k + '">' + bdWaarde(sc) + '</span></label>'
      + '<div class="ds-baan">'
      + '<input type="range" id="bd-' + sc.k + '" min="' + sc.min + '" max="' + sc.max + '" '
      + 'step="' + sc.stap + '" value="' + BD[sc.k] + '" data-bdschuif="' + sc.k + '">'
      + '<i class="ds-nul" style="left:calc(9px + ' + pct.toFixed(1) + '% - ' + (pct * 0.18).toFixed(2) + 'px)"></i>'
      + '</div>'
      + '<small><span>' + sc.links + '</span><span>' + sc.rechts + '</span></small>'
      + '</div>';
  }
  return '<div class="pleurasim-blok"><div class="pleurasim bd-sim">'
    + '<div class="ps-links">'
    + '<p>Het hart levert per minuut een hoeveelheid bloed, en de vaten bepalen hoe nauw de uitgang is. '
    + 'Die twee samen maken de druk. Schuif aan een van de drie en kijk wat er met de MAP gebeurt; '
    + 'het streepje op elke baan is de normale stand.</p>'
    + '<div class="ds-schuiven">' + schuiven + '</div>'
    + '<p class="ps-status" id="bd-status" style="color:' + st.kleur + '">' + st.zin + '</p>'
    + '<p class="bd-opdracht" id="bd-opdracht">' + bdOpdracht() + '</p>'
    + '</div>'
    + '<div class="ps-rechts"><figure class="vq-figuur" style="--plaat-ratio:1.35"><div class="plaat-rij">'
    + '<svg id="bd-svg" viewBox="0 0 410 300" class="vq-plaat bd-plaat" role="img" aria-label="drie balken: '
    + 'het hartminuutvolume, de vaatweerstand en de gemiddelde arteriele druk die daaruit volgt">'
    + bdSvgInhoud()
    + '</svg></div></figure></div></div>'
    + '<p class="ds-knoprij"><button class="btn sec klein" data-bdreset="1">Reset</button></p>'
    + '</div>';
}
function bdWerkBij(){
  var sv = document.getElementById('bd-svg');
  if(!sv) return;
  sv.innerHTML = bdSvgInhoud();
  var st = bdStand(), i;
  var stt = document.getElementById('bd-status');
  if(stt){ stt.innerHTML = st.zin; stt.style.color = st.kleur; }
  var op = document.getElementById('bd-opdracht');
  if(op) op.innerHTML = bdOpdracht();
  for(i = 0; i < BD_SCHUIVEN.length; i++){
    var w = document.getElementById('bd-w-' + BD_SCHUIVEN[i].k);
    if(w) w.innerHTML = bdWaarde(BD_SCHUIVEN[i]);
  }
}
function bdReset(){
  for(var k in BD_NORM) if(Object.prototype.hasOwnProperty.call(BD_NORM, k)) BD[k] = BD_NORM[k];
  render();
}
/* ---------------- scherm 3: de boezem-kamerklep ---------------- */
function klepAv(){
  var knijp = (KLEP.av === 'knijp');
  var d = KLEP.deel && KLEP_DEEL[KLEP.deel] ? KLEP_DEEL[KLEP.deel] : null;
  function deel(naam, inhoud){
    return '<g class="klepdeel' + (KLEP.deel === naam ? ' aan' : '') + '" data-klepdeel="' + naam + '" role="button" tabindex="0"'
      + ' aria-label="' + KLEP_DEEL[naam].t + '" aria-pressed="' + (KLEP.deel === naam) + '">' + inhoud + '</g>';
  }
  var bladen = knijp
    ? '<path d="M150 118 L228 142 L306 118" fill="none" stroke="#4C2E52" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<path d="M150 118 L176 206 M306 118 L280 206" fill="none" stroke="#4C2E52" stroke-width="6" stroke-linecap="round"/>';
  var draden = knijp
    ? '<path d="M176 150 L150 268 M212 152 L160 268 M244 152 L296 268 M280 150 L306 268" fill="none" stroke="#8C8A85" stroke-width="2.4"/>'
    : '<path d="M176 206 C 168 236 158 250 150 268 M280 206 C 288 236 298 250 306 268" fill="none" stroke="#8C8A85" stroke-width="2.4"/>';
  var spieren = '<path d="M134 268 h32 l-6 46 h-20 Z M290 268 h32 l-6 46 h-20 Z" fill="#C3A9A3" stroke="#A8887F" stroke-width="2"'
    + (knijp ? ' transform="translate(0,-14) scale(1 .86)" transform-origin="228 314"' : '') + '/>';
  return '<div class="klepvak klep-av">'
    + '<div class="kleptabs">'
      + '<button class="kleptab' + (knijp ? '' : ' aan') + '" data-klepav="vul" aria-pressed="' + (!knijp) + '">Kamer vult zich</button>'
      + '<button class="kleptab' + (knijp ? ' aan' : '') + '" data-klepav="knijp" aria-pressed="' + knijp + '">Kamer trekt samen</button>'
    + '</div>'
    + '<svg viewBox="0 0 456 376" role="img" aria-label="De boezem-kamerklep tijdens de vulling en tijdens de samentrekking">'
      + '<path d="M118 96 C 118 240 160 330 228 338 C 296 330 338 240 338 96" fill="#F7F1EF" stroke="#C3A9A3" stroke-width="2.4"/>'
      + '<path d="M118 96 h220" fill="none" stroke="#C3A9A3" stroke-width="2.4" stroke-dasharray="6 5"/>'
      + (knijp
          ? '<path d="M228 300 v-44" stroke="#BE3B2E" stroke-width="4" fill="none" marker-end="url(#kav1)"/>'
          : '<path d="M228 60 v52" stroke="#39569B" stroke-width="4" fill="none" marker-end="url(#kav2)"/>')
      + deel('peesdraden', draden + '<text x="350" y="232" class="kdeelnaam" style="text-anchor:start">peesdraden</text>')
      + deel('papillair', spieren + '<text x="228" y="366" class="kdeelnaam">papillairspieren</text>')
      + deel('bladen', bladen + '<text x="118" y="84" class="kdeelnaam" style="text-anchor:start">klepbladen</text>')
      + '<defs>'
        + '<marker id="kav1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#BE3B2E"/></marker>'
        + '<marker id="kav2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#39569B"/></marker>'
      + '</defs>'
    + '</svg>'
    + (d ? '<div class="klepuitleg av"><b>' + d.t + '</b><p>' + d.d + '</p></div>'
         : '<div class="klepuitleg leeg"><p>Als de kamer zich vult, staat de klep open. Trekt de kamer samen, dan stijgt de druk en wordt de klep dichtgeduwd. Klik de klepbladen, de peesdraden of de papillairspieren aan.</p></div>')
    + '</div>';
}

/* ---------------- scherm 4: de halvemaanvormige klep ---------------- */
function klepUit(){
  var dicht = (KLEP.uit === 'dicht');
  var zak = dicht
    ? '<path d="M142 96 C 180 120 208 150 228 186 C 248 150 276 120 314 96" fill="#BE3B2E" fill-opacity=".14" stroke="#BE3B2E" stroke-width="5" stroke-linejoin="round"/>'
      + '<path d="M228 186 v34" fill="none" stroke="#BE3B2E" stroke-width="3" stroke-dasharray="5 5"/>'
    : '<path d="M142 96 C 150 150 154 190 156 226 M314 96 C 306 150 302 190 300 226" fill="none" stroke="#BE3B2E" stroke-width="5" stroke-linecap="round"/>';
  return '<div class="klepvak klep-uit">'
    + '<div class="kleptabs">'
      + '<button class="kleptab' + (dicht ? '' : ' aan') + '" data-klepuit="open" aria-pressed="' + (!dicht) + '">Bloed stroomt naar buiten</button>'
      + '<button class="kleptab' + (dicht ? ' aan' : '') + '" data-klepuit="dicht" aria-pressed="' + dicht + '">Bloed dreigt terug te stromen</button>'
    + '</div>'
    + '<svg viewBox="0 0 456 320" role="img" aria-label="Een halvemaanvormige klep bij de uitgang van de kamer, open en gesloten">'
      + '<path d="M142 290 V96 M314 290 V96" fill="none" stroke="#7E95A8" stroke-width="2.6"/>'
      + '<path d="M142 96 C 142 60 180 44 228 44 C 276 44 314 60 314 96" fill="none" stroke="#7E95A8" stroke-width="2.6"/>'
      + zak
      + (dicht
          ? '<path d="M228 28 v38" stroke="#9E4256" stroke-width="4" fill="none" marker-end="url(#ku2)"/>'
            + '<path d="M206 214 l44 44 M250 214 l-44 44" stroke="#9E4256" stroke-width="3.4" stroke-linecap="round"/>'
          : '<path d="M228 240 v-176" stroke="#BE3B2E" stroke-width="4" fill="none" marker-end="url(#ku1)"/>')
      + '<defs>'
        + '<marker id="ku1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#BE3B2E"/></marker>'
        + '<marker id="ku2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#9E4256"/></marker>'
      + '</defs>'
    + '</svg>'
    + '<div class="klepuitleg sl">'
      + (dicht
          ? '<b>De kamer ontspant</b><p>De kamerdruk daalt onder de druk in de slagader. Het bloed dat terug dreigt te stromen vult de zakvormige klepbladen, en daardoor sluit de klep. Er is geen enkele peesdraad voor nodig.</p>'
          : '<b>De kamer knijpt</b><p>Zodra de kamerdruk hoger wordt dan de druk in de slagader, gaat de klep open. De zakjes worden platgedrukt tegen de vaatwand en het bloed stroomt er langs naar buiten.</p>')
    + '</div></div>';
}

function klepWidgets(html){
  return String(html).replace(/<div data-klepsim="([a-z]+)"><\/div>/g, function(heel, naam){
    if(naam === 'stroom') return klepStroom();
    if(naam === 'kaart') return klepKaart();
    if(naam === 'av') return klepAv();
    if(naam === 'uit') return klepUit();
    return heel;
  });
}

function leesSlides(c, stap){
  var breed = elMid ? Math.round(elMid.clientWidth) : 0;
  var html = klepWidgets(termKnoppen(kopPunaises(c.lees[stap].html, c.id, stap)));
  /* Een stap met 'heel' blijft altijd een pagina, hoe klein het scherm ook
     is; wie wil, scrolt daar gewoon. */
  if(c.lees[stap].heel) return [html];
  /* Staat er een afgedwongen paginawissel in, dan is dat een keuze van de
     schrijver en gaat die voor op het heel houden om een tabel. */
  if(html.indexOf('nieuwe-dia') < 0 && heelOmTabel(html)) return [html];
  if(!breed) return leesStukken(html);
  var sleutel = c.id + '|' + stap + '|' + breed + '|' + Math.round(window.innerHeight);
  if(_slides[sleutel]) return _slides[sleutel];
  var vak = meetvak(breed);
  vak.innerHTML = html;
  var kinderen = Array.prototype.slice.call(vak.children);
  if(!kinderen.length){ vak.innerHTML = ''; return [html]; }
  var ruimte = leesRuimte() * 1.42, uit = [], nu = "", hoog = 0;
  /* Zonder tekening die mee kan krimpen houden we ons strak aan het scherm. */
  var strak = leesRuimte() * 1.05;
  _gebruikteRuimte = ruimte;
  function meet(el){
    /* getBoundingClientRect, want een svg heeft geen offsetHeight. */
    var st = window.getComputedStyle(el);
    var h = el.getBoundingClientRect().height;
    if(!isFinite(h)) h = 0;
    return h + (parseFloat(st.marginTop) || 0) + (parseFloat(st.marginBottom) || 0);
  }
  /* Blokken, en als een blok zelf al te hoog is: zijn onderdelen apart, in
     hetzelfde jasje, zodat bijvoorbeeld drie kaarten over twee slides mogen. */
  function isPlaat(el){
    return el.tagName === 'FIGURE' || el.tagName === 'TABLE'
        || el.classList.contains('vq-kaarten') || el.classList.contains('ana-tabel')
        || el.classList.contains('plaatblok') || el.classList.contains('ziekte-plaat')
        || !!(el.querySelector && el.querySelector('figure,svg'));
  }
  /* Een blok met een tekening erin mag meekrimpen met de ruimte. */
  function isRek(el){
    return (el.tagName === 'FIGURE' && el.classList.contains('vq-figuur'))
        || !!(el.querySelector && el.querySelector('.vq-figuur'));
  }
  var blokken = [];
  for(var i=0;i<kinderen.length;i++){
    var el = kinderen[i], h = meet(el);
    /* Een blok met de klasse nieuwe-dia dwingt een paginawissel af: wat erna
       komt, hoort inhoudelijk bij een nieuw stuk. */
    if(el.classList && el.classList.contains('nieuwe-dia')){
      blokken.push({breek:true, html:'', h:0});
      continue;
    }
    var sub = Array.prototype.slice.call(el.children);
    /* Alleen een rij losse kaarten of een lijst mag over slides verdeeld
       worden; een figuur met onderschrift blijft bij elkaar. */
    var mag = el.classList.contains('vq-kaarten') || el.tagName === 'UL' || el.tagName === 'OL';
    if(h > strak && sub.length > 1 && mag){
      /* We meten elke groep echt op, in hetzelfde jasje, want een kaart alleen
         is iets anders dan een kaart naast twee andere. */
      var vak2 = meetvak2(breed);
      function groepHoogte(inhoud){
        var w = el.cloneNode(false); w.innerHTML = inhoud;
        vak2.innerHTML = w.outerHTML;
        var ww = vak2.firstElementChild;
        return ww ? meet(ww) : 0;
      }
      var groep = '', gh = 0;
      for(var j=0;j<sub.length;j++){
        var kandidaat = groep + sub[j].outerHTML;
        var kh = groepHoogte(kandidaat);
        if(groep && kh > strak){
          var w1 = el.cloneNode(false); w1.innerHTML = groep;
          blokken.push({html:w1.outerHTML, h:gh, plaat:true});
          groep = sub[j].outerHTML; gh = groepHoogte(groep);
        } else {
          groep = kandidaat; gh = kh;
        }
      }
      if(groep){ var w2 = el.cloneNode(false); w2.innerHTML = groep; blokken.push({html:w2.outerHTML, h:gh, plaat:true}); }
      vak2.innerHTML = '';
    } else {
      blokken.push({html:el.outerHTML, h:h, plaat:isPlaat(el),
                    rek:isRek(el)});
    }
  }
  /* Een kopje hoort bij wat eronder staat: we plakken het vast aan het
     volgende blok, zodat het nooit alleen onderaan een dia achterblijft. */
  for(var m = blokken.length - 2; m >= 0; m--){
    if(/^\s*<h[2-4][\s>]/i.test(blokken[m].html)
       || /^\s*<[a-z0-9]+[^>]*class="[^"]*(?:bij-volgende|leeskopje)/i.test(blokken[m].html)){
      var vlg = blokken[m + 1];
      blokken.splice(m, 2, {html: blokken[m].html + vlg.html,
                            h: blokken[m].h + vlg.h, plaat: vlg.plaat, rek: vlg.rek});
    }
  }
  /* Tekst en een tekening mogen samen op een dia, zolang het past. We meten de
     combinatie echt op, want naast elkaar is iets anders dan onder elkaar.
     Twee tekeningen nooit samen: doorklikken gaat van plaat naar plaat. */
  var vakS = meetvak2(breed);
  function meetSlide(inhoud){
    vakS.innerHTML = inhoud;
    return vakS.getBoundingClientRect().height;
  }
  var alPlaat = false, alRek = false;
  for(var k=0;k<blokken.length;k++){
    var b = blokken[k];
    if(b.breek){
      if(nu){ uit.push(nu); nu = ''; hoog = 0; alPlaat = false; alRek = false; }
      continue;
    }
    var kandidaat = nu ? nu + b.html : b.html;
    var kh = meetSlide(kandidaat);
    /* Een dia met een tekening mag ruimer rekenen: de tekening krimpt daarna
       mee met de ruimte die er is. Tekst kan dat niet, dus daar houden we ons
       strak aan de hoogte van het scherm. */
    var grens = (b.rek || alRek) ? ruimte : strak;
    /* Een tekening blijft bij de tekst die eraan voorafgaat: hij krimpt daarna
       mee met de ruimte die overblijft. Alleen als de tekst zelf de dia al
       vult, krijgt de tekening een eigen dia. */
    var plakRek = b.rek && nu && !alRek && hoog <= ruimte - 100;
    if(nu && !plakRek && (kh > grens || (b.rek && alRek))){
      uit.push(nu);
      nu = b.html; hoog = meetSlide(nu); alPlaat = !!b.plaat; alRek = !!b.rek;
    } else {
      nu = kandidaat; hoog = kh;
      if(b.plaat) alPlaat = true;
      if(b.rek) alRek = true;
    }
  }
  vakS.innerHTML = '';
  if(nu) uit.push(nu);
  vak.innerHTML = '';
  _slides[sleutel] = uit;
  return uit;
}
function render(){
  ladeOpen = false;
  if(typeof longGeluidStop === 'function') longGeluidStop();
  /* De vormklassen gaan vooraf, zodat de kolombreedte al klopt als we straks
     meten hoeveel er op een scherm past. */
  zetVorm();
  if(S.scherm === 'overzicht'){ elMid.innerHTML = vOverzicht(); elRe.innerHTML = ''; }
  else if(S.scherm === 'instellingen'){ elMid.innerHTML = vInstellingen(); elRe.innerHTML = ''; }
  else if(S.scherm === 'leesstof'){ elMid.innerHTML = vLeesstofPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'videos'){ elMid.innerHTML = vVideosPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'begrippen'){ elMid.innerHTML = vBegrippenPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'opdrachten'){ elMid.innerHTML = vOpdrachtenPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'vqlab'){ elMid.innerHTML = vVqLab(); elRe.innerHTML = ''; }
  else if(S.scherm === 'ziektes'){ elMid.innerHTML = vZiektesPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'klassement'){ elMid.innerHTML = vKlassement(); elRe.innerHTML = ''; }
  else if(S.scherm === 'beheer'){ elMid.innerHTML = vBeheer(); elRe.innerHTML = ''; }
  else if(S.scherm === 'casus'){ elMid.innerHTML = vCasusPagina(); elRe.innerHTML = ''; }
  else if(S.scherm === 'bloklijst'){ elMid.innerHTML = vBlokLijst(); elRe.innerHTML = ''; }

  else if(S.scherm === 'ziekte'){ elMid.innerHTML = vZiekte(); elRe.innerHTML = ''; ziStart(); }
  else if(S.scherm === 'flash'){ elMid.innerHTML = vFlash(); elRe.innerHTML = ''; }
  else if(S.scherm === 'oefen'){ elMid.innerHTML = vOefen(); elRe.innerHTML = vOefenRechts(); }
  else {
    elMid.innerHTML = vMidden(S.ond);
    /* Tijdens het lezen staat er niets over de vragen op het scherm, en tijdens
       de vragen niets uit de leesstof. Elk van de twee krijgt de hele pagina. */
    elRe.innerHTML = (S.fase === 'lees') ? '' : vRechts(S.ond);
  }
  laatVerschijnen();
  if(typeof curveStart === 'function') curveStart();

  feestCheck();
  var fv = document.getElementById('feest'), fAan = !!S.feestLes || !!S.oefenKlaar;
  var ok = S.oefenKlaar;
  if(fAan) document.getElementById('feestin').innerHTML =
      '<div class="feest-embleem' + ((!S.feestLes && ok && !ok.goed) ? ' open' : '') + '">'
      + svgIcoon((S.feestLes || !ok || ok.goed) ? 'vink' : 'herstart', 26) + '</div>'
    + '<h2 class="bevestig-kop feest-kop" id="feestkop">'
      + (S.feestLes ? 'Gefeliciteerd!' : (ok && ok.kop) || 'Klaar') + '</h2>'
    + '<p class="bevestig-tekst feest-tekst">' + (S.feestLes
        ? 'Je hebt <b>' + S.feestLes + '</b> helemaal afgerond.'
        : (ok && ok.tekst) || '') + '</p>'
    + '<div class="btnrow uitrij feest-rij"><button class="btn" data-feestdicht="1">Verder</button></div>';
  fv.hidden = !fAan;

  var venster = document.getElementById('uitslag'), aan = uitslagAan();
  if(aan) document.getElementById('uitslagin').innerHTML = uitslagHTML(S.ond, S.reeksUit);
  venster.hidden = !aan;
  /* Waar de ja-knop heen gaat, in woorden: de plek waar je op klikte. */
  var STOP_NAMEN = {overzicht:'het dashboard', leesstof:'de leesstof', begrippen:'de begrippen',
                    opdrachten:'opdrachten', ziektes:'de ziektebeelden', instellingen:'de instellingen'};
  var bv = document.getElementById('bevestig'), bvAan = !!S.stopVraag;
  if(bvAan) document.getElementById('bevestigin').innerHTML =
      '<h2 class="bevestig-kop" id="bevestigkop">Weet je zeker dat je terug wilt?</h2>'
    + '<p class="bevestig-tekst">' + (S.herkans
        ? 'Je bent bezig met een herkansing. Stop je nu, dan telt deze poging niet mee en blijft je vorige score staan.'
        : (S.stopReeks && S.stopReeks.soort === 'casusnu')
        ? 'Deze casus is nog niet af. Stop je nu, dan vervallen je antwoorden en begin je de volgende keer weer bij de eerste stap.'
        : (S.stopReeks && S.stopReeks.soort === 'leesnu')
        ? 'Je bent nog bezig met dit onderdeel. Stop je nu, dan maak je het niet af en begin je de volgende keer weer vooraan.'
        : 'Deze opdracht is nog niet af. Stop je nu, dan vervallen je antwoorden en begin je de volgende keer weer bij de eerste vraag.')
    + '</p>'
    + '<div class="btnrow uitrij"><button class="btn sec" data-stopnee="1">Nee, verder gaan</button>'
    + '<button class="btn" data-stopja="1">Ja, terug naar ' + (STOP_NAMEN[S.stopVraag] || 'opdrachten') + '</button></div>';
  bv.hidden = !bvAan;
  var casv = document.getElementById('casuitslag'), casAan = casusSlotAan();
  if(casAan) document.getElementById('casuitslagin').innerHTML = S.reeksKlaar ? reeksUitslagHTML() : casusUitslagHTML(S.ziekte);
  casv.hidden = !casAan;
  /* Alleen de korte kennismaking staat nog bovenop de pagina; het leerdoel
     wordt niet meer gevraagd. */
  var dv = document.getElementById('doelvenster'), introA = introAan(), doelAan = false;
  if(introA) document.getElementById('doelvensterin').innerHTML = introHTML();
  dv.hidden = !introA;
  if(introA && (S.introStap || 1) === 1){
    var nv = document.getElementById('intronaam');
    if(nv && document.activeElement !== nv) setTimeout(function(){ try{ nv.focus(); }catch(e){} }, 60);
  }
  /* Het leerdoel vraag je een keer, bovenop de pagina, voordat de rest begint. */
  document.body.classList.toggle('vast', aan || doelAan || introA || casAan || bvAan);

  document.body.classList.toggle('instapmodus', S.scherm === 'overzicht' && (!S.instap || !!S.quiz));
  document.body.classList.toggle('quizmodus', S.scherm === 'overzicht' && !!S.quiz);
  zetVorm();
  leesSpy();
  renderChrome();
  leesPassen();
  plaatStrak();
  if(typeof hideTip === 'function') hideTip();
}

/* =======================================================================
   ZOEKEN
   ======================================================================= */
/* Een platte lijst met alles wat doorzoekbaar is. Hij wordt een keer
   opgebouwd, want de inhoud van het pad verandert niet tijdens het gebruik. */
var _ontleed = document.createElement('div');
/* Een formule als PO<sub>2</sub> moet ook zonder opmaak leesbaar blijven. Door
   de kleine cijfers om te zetten naar hun eigen teken blijft er PO\u2082 staan in
   plaats van PO 2, ook in de begrippenlijst en op je dashboard. */
var SUB_TEKEN = {'0':'\u2080','1':'\u2081','2':'\u2082','3':'\u2083','4':'\u2084','5':'\u2085','6':'\u2086','7':'\u2087','8':'\u2088','9':'\u2089','+':'\u208A','-':'\u208B','\u2212':'\u208B'};
var SUP_TEKEN = {'0':'\u2070','1':'\u00B9','2':'\u00B2','3':'\u00B3','4':'\u2074','5':'\u2075','6':'\u2076','7':'\u2077','8':'\u2078','9':'\u2079','+':'\u207A','-':'\u207B','\u2212':'\u207B'};
function kleineCijfers(h){
  function om(tabel){
    return function(_, t){
      return String(t).replace(/&minus;|&#8722;/g, '\u2212').replace(/&plus;/g, '+')
        .replace(/[0-9+\-\u2212]/g, function(ch){ return tabel[ch] || ch; });
    };
  }
  return String(h).replace(/<sub>([^<]*)<\/sub>/gi, om(SUB_TEKEN))
                  .replace(/<sup>([^<]*)<\/sup>/gi, om(SUP_TEKEN));
}
function kaalTekst(h){
  _ontleed.innerHTML = kleineCijfers(h).replace(/<[^>]*>/g, ' ');
  return (_ontleed.textContent || '').replace(/\s+/g, ' ').trim();
}
/* Letters zonder accent, zodat 'patient' ook 'pati\u00ebnt' vindt en 'een' ook '\u00e9\u00e9n'. */
function plat(t){
  return String(t).toLowerCase().replace(/[\u00e0-\u00e5]/g,'a').replace(/[\u00e8-\u00eb]/g,'e')
    .replace(/[\u00ec-\u00ef]/g,'i').replace(/[\u00f2-\u00f6]/g,'o').replace(/[\u00f9-\u00fc]/g,'u').replace(/\u00e7/g,'c');
}
var _zoeklijst = null;
function bouwZoeklijst(){
  var uit = [];
  for(var i=0;i<PAD.length;i++){
    var c = PAD[i];
    uit.push({soort:'onderdeel', id:c.id, kop:c.naam, bij:c.les.titel, flard:c.sub,
              tekst:kaalTekst([c.naam, c.sub, c.leestitel, c.leesonderkop, (c.plan||[]).join(' ')].join(' '))});
    var L = c.lees || [];
    for(var k=0;k<L.length;k++){
      var lijf = kaalTekst(L[k].html);
      uit.push({soort:'leesstof', id:c.id, stap:k, kop:kaalTekst(L[k].kop), bij:c.naam, flard:lijf,
                tekst:kaalTekst(L[k].kop) + ' ' + lijf});
    }
    /* Kennisvragen staan bewust niet in de zoekresultaten: wie iets opzoekt
       wil de uitleg, niet een vraag waarin het woord toevallig valt. */
  }
  for(var g in GLOS){
    if(!GLOS.hasOwnProperty(g)) continue;
    uit.push({soort:'begrip', sleutel:g, kop:kaalTekst(GLOS[g].t), bij:'Woordenlijst', flard:kaalTekst(GLOS[g].d),
              tekst:kaalTekst(GLOS[g].t + ' ' + GLOS[g].d)});
  }
  /* De ziektebeelden horen er ook in: zoek je op een aandoening, dan wil je
     daarheen en niet naar een vraag waarin het woord toevallig voorkomt. */
  for(var zb=0;zb<ZIEKTEBEELDEN.length;zb++){
    var z = ZIEKTEBEELDEN[zb];
    uit.push({soort:'ziekte', id:z.k, kop:kaalTekst(z.t), bij:'Ziektebeeld · ' + z.groep, flard:kaalTekst(z.kort),
              tekst:kaalTekst([z.t, z.lat || '', z.kort, z.ana, z.fys, z.pat].join(' '))});
  }
  for(var n=0;n<uit.length;n++){ uit[n].zoek = plat(uit[n].tekst); uit[n].kopplat = plat(uit[n].kop); }
  return uit;
}
function zoeklijst(){ if(!_zoeklijst) _zoeklijst = bouwZoeklijst(); return _zoeklijst; }
/* De eerste leesstofstap waarin een begrip voorkomt, zodat je vanuit de woordenlijst kunt doorklikken. */
function leesstofBij(term){
  var t = plat(term), beste = null, hoogste = 0;
  for(var i=0;i<zoeklijst().length;i++){
    var r = zoeklijst()[i];
    if(r.soort !== 'leesstof' || r.zoek.indexOf(t) < 0) continue;
    /* Liefst een stap waar het begrip in het kopje of in de naam van het onderdeel staat,
       anders de stap waar het het vaakst voorkomt. */
    var score = r.zoek.split(t).length - 1
              + (r.kopplat.indexOf(t) >= 0 ? 50 : 0)
              + (plat(r.bij).indexOf(t) >= 0 ? 30 : 0);
    if(score > hoogste){ hoogste = score; beste = r; }
  }
  return beste;
}

var RANG = {ziekte:0, begrip:1, onderdeel:2, leesstof:3, vraag:4};
function zoekResultaten(term){
  var t = plat(term).trim();
  if(t.length < 2) return [];
  var woorden = t.split(/\s+/), uit = [];
  for(var i=0;i<zoeklijst().length;i++){
    var r = zoeklijst()[i], score = 0, raak = true;
    /* Je zoekt hier een ziektebeeld of een begrip op; de rest van het leerpad
       vind je via de leesstof en de opdrachten zelf. */
    if(r.soort !== 'ziekte' && r.soort !== 'begrip') continue;
    for(var w=0;w<woorden.length;w++){
      var pos = r.zoek.indexOf(woorden[w]);
      if(pos < 0){ raak = false; break; }
      /* Een treffer in de kop telt zwaarder dan een treffer ergens in de tekst. */
      score += (r.kopplat.indexOf(woorden[w]) >= 0) ? 12 : 3;
      if(pos === 0 || r.zoek.charAt(pos-1) === ' ') score += 4;
    }
    if(raak) uit.push({r:r, score:score - RANG[r.soort]});
  }
  uit.sort(function(a,b){ return b.score - a.score; });
  return uit.slice(0, 24).map(function(x){ return x.r; });
}

/* Het stukje tekst rond de eerste treffer, zodat je ziet waarom iets matcht. */
function zoekFlard(r, term){
  var bron = r.flard || '';
  if(!bron) return '';
  if(r.soort === 'begrip' || r.soort === 'onderdeel') return licht(bron, term);
  var w = plat(term).trim().split(/\s+/)[0];
  var i = plat(bron).indexOf(w);
  if(i < 0) return licht(bron.slice(0, 120), term) + (bron.length > 120 ? '&hellip;' : '');
  var van = Math.max(0, i - 45), tot = Math.min(bron.length, i + 95);
  return (van > 0 ? '&hellip;' : '') + licht(bron.slice(van, tot), term) + (tot < bron.length ? '&hellip;' : '');
}
/* De gezochte woorden in de tekst oplichten. plat() houdt de lengte gelijk, dus de posities kloppen. */
function licht(tekst, term){
  var woorden = plat(term).trim().split(/\s+/).filter(function(w){ return w.length >= 2; });
  var p = plat(tekst), stukken = [], i = 0;
  while(i < tekst.length){
    var beste = -1, lengte = 0;
    for(var w=0;w<woorden.length;w++){
      var pos = p.indexOf(woorden[w], i);
      if(pos >= 0 && (beste < 0 || pos < beste)){ beste = pos; lengte = woorden[w].length; }
    }
    if(beste < 0){ stukken.push(ontsnap(tekst.slice(i))); break; }
    stukken.push(ontsnap(tekst.slice(i, beste)), '<mark>', ontsnap(tekst.slice(beste, beste + lengte)), '</mark>');
    i = beste + lengte;
  }
  return stukken.join('');
}
function ontsnap(t){
  return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
var ZOEKWOORD = {ziekte:'Ziektebeeld', onderdeel:'Onderdeel', leesstof:'Leesstof', vraag:'Vraag', begrip:'Begrip'};

function toonZoek(term){
  var vak = document.getElementById('zoekuit');
  if(term.trim().length < 2){ vak.innerHTML = ''; return; }
  var res = zoekResultaten(term);
  if(!res.length){
    vak.innerHTML = '<p class="zoekleeg">Niets gevonden voor <b>' + ontsnap(term) + '</b>. Onderdelen die nog niet gevuld zijn staan er ook nog niet in.</p>';
    return;
  }
  var h = '<p class="zoekaantal">' + res.length + (res.length === 1 ? ' resultaat' : ' resultaten') + '</p><div class="zoeklijst">';
  for(var i=0;i<res.length;i++){
    var r = res[i];
    var begrip = (r.soort === 'begrip');
    var doel = begrip ? ''
      : (r.soort === 'ziekte') ? ' data-zoekziekte="' + r.id + '"'
      : ' data-zoekga="' + r.id + '"'
        + (r.soort === 'leesstof' ? ' data-zoekstap="' + r.stap + '"' : '')
        + (r.soort === 'vraag' ? ' data-zoekvraag="' + r.vraag + '"' : '');
    var spring = '';
    if(begrip){
      var lb = leesstofBij(r.kop);
      if(lb) spring = '<button class="zoekspring" data-zoekga="' + lb.id + '" data-zoekstap="' + lb.stap + '">'
                    + 'Lees erover bij ' + ontsnap(lb.bij) + ': ' + ontsnap(lb.kop) + svgIcoon('pijl', 13) + '</button>';
    }
    h += '<' + (begrip ? 'div' : 'button') + ' class="zoekrij' + (begrip ? ' stil' : '') + '"' + doel + '>'
       + '<span class="zoeksoort">' + ZOEKWOORD[r.soort] + '</span>'
       + '<span class="zoektekst"><b>' + licht(r.kop, term) + '</b>'
       /* Alleen het eerste woord krijgt de accentkleur; wat erachter staat is
          toelichting en blijft rustig. */
       + '<i>' + ontsnap(String(r.bij).split(' · ')[0])
         + (String(r.bij).indexOf(' · ') > -1 ? '<span class="zoekbij"> · ' + ontsnap(String(r.bij).split(' · ').slice(1).join(' · ')) + '</span>' : '')
         + '</i>'
       + (r.flard ? '<em>' + zoekFlard(r, term) + '</em>' : '')
       + spring
       + '</span></' + (begrip ? 'div' : 'button') + '>';
  }
  return void (vak.innerHTML = h + '</div>');
}

var zoekOpen = false, zoekTerm = '', zoekActief = null, ladeOpen = false;
/* Het leerpad kent alleen nog de bureaubladopmaak. Deze vraag blijft
   bestaan omdat de rest van de pagina hem stelt, maar het antwoord is
   voortaan altijd nee. */
function smal(){ return false; }
function zoekVak(extra, tekst){
  return '<div class="zoekvak' + (extra ? ' ' + extra : '') + '">' + svgIcoon('loep', 16)
       + '<input class="zoekin" type="search" placeholder="' + (tekst || 'Zoek een onderwerp, een begrip of een vraag') + '"'
       + ' value="' + ontsnap(zoekTerm) + '" autocomplete="off" spellcheck="false" aria-label="Zoeken"></div>';
}
/* Het paneel met resultaten hangt onder het vak waarin je typt. */
function plaatsZoek(){
  var balk = document.getElementById('zoekbalk');
  if(!zoekActief || !document.body.contains(zoekActief)) return;
  var vak = zoekActief.closest('.zoekvak'), r = vak.getBoundingClientRect();
  var vw = document.documentElement.clientWidth;
  var breed = Math.min(Math.max(r.width, 640), vw - 24);
  var left = Math.max(12, Math.min(r.left + window.scrollX, vw - breed - 12 + window.scrollX));
  balk.style.width = breed + 'px';
  balk.style.left = left + 'px';
  balk.style.top = (r.bottom + window.scrollY + 8) + 'px';
}
function zetZoek(aan){
  /* Het paneel komt pas als er iets te zoeken valt: minstens twee letters. */
  if(aan && zoekTerm.trim().length < 2) aan = false;
  zoekOpen = aan;
  var balk = document.getElementById('zoekbalk');
  balk.hidden = !aan;
  if(aan){ toonZoek(zoekTerm); plaatsZoek(); }
}

/* =======================================================================
   INTERACTIE
   ======================================================================= */
/* Ga je weg bij een vraag die je nog niet goed hebt, dan blijft hij als
   overgeslagen staan: oranje in de rij, zodat je hem makkelijk terugvindt. */
function markeerOver(){
  var c = S.ond;
  if(!c || S.scherm !== 'onderdeel' || S.fase !== 'vragen' || !c.vragen || !c.vragen.length) return;
  var vi = S.vIdx;
  if(vi < 0 || vi >= c.vragen.length) return;
  if(opdrachtOpen(c)) return;
  var k = key(c, vi);
  S.over = S.over || {};
  if(!S.pogingen[k]) S.over[k] = true;
}
function modKies(j){
  var c = S.ond, vi = S.vIdx, k = key(c, vi);
  var gek = S.gekozen[k] || (S.gekozen[k] = []);
  if(gek.indexOf(j) >= 0) return;
  gek.push(j);
  if(!c.vragen[vi].o[j].goed){ if(gek.length === 1) markeerFout(k); return; }
  var poging = gek.length, pts = beloon(poging);
  /* Wie een hint gebruikt krijgt hooguit het aantal punten van een tweede poging. */
  if(S.hint[k]) pts = Math.min(pts, 5);
  if(poging === 1) markeerGoed(k);
  S.pogingen[k] = poging; S.punten[k] = pts; S.score += pts;
  boekXp(pts); planIn(k, poging);
}
function oefenKies(j){
  var O = S.oefen, q = O.lijst[O.pos], c = q.c;
  var gek = O.gekozen[q.k] || (O.gekozen[q.k] = []);
  if(gek.indexOf(j) >= 0) return;
  gek.push(j);
  if(!c.vragen[q.v].o[j].goed){ if(gek.length === 1) markeerFout(q.k); return; }
  var poging = gek.length, pts = beloon(poging);
  if(poging === 1){ O.goed++; markeerGoed(q.k); }
  O.xp += pts;
  boekXp(pts);
  if(!S.pogingen[q.k]){
    S.pogingen[q.k] = poging; S.punten[q.k] = pts; S.score += pts;
    S.gekozen[q.k] = gek.slice();
  }
  planIn(q.k, poging);
}

document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-nav],[data-opt],[data-next],[data-hint],[data-opnieuwvragen],[data-reset],[data-klap],[data-les],[data-oefen],[data-oefennext],[data-stap],[data-fase],[data-vraag],[data-lees],[data-leesnaar],[data-zoekga],[data-zoekziekte],[data-zoekopen],[data-uitdicht],[data-feestdicht],[data-reeksopnieuw],[data-reeksuit],[data-opdopnieuw],[data-stopja],[data-stopnee],[data-doelopen],[data-doel],[data-lesklap],[data-zijklap],[data-lade],[data-paneel],[data-instap],[data-intro],[data-introtijd],[data-introkl],[data-vqo2],[data-vqvoorbeeld],[data-iopt],[data-streakdoel],[data-streakopen],[data-instellingen],[data-railnaar],[data-opdga],[data-klopnieuw],[data-opdrachtklaar],[data-opdrachtterug],[data-curvekies],[data-curvezet],[data-curvecheck],[data-curvereset],[data-opdklap],[data-dsreset],[data-bdreset],[data-plaatgroot],[data-plaatdicht],[data-p5reset],[data-bhdeel],[data-bhterug],[data-bhtab],[data-bhvoeg],[data-bhweg],[data-bhjson],[data-bhbewaar],[data-leesfilter],[data-klkeus],[data-klaanmelden],[data-klafmelden],[data-instapnieuw],[data-wisalles],[data-naamopslaan],[data-begripopen],[data-begripga],[data-begrip],[data-flash],[data-ziekteopen],[data-ziekte],[data-zireset],[data-voomhoog],[data-voomlaag],[data-vocheck],[data-vovolgende],[data-ziektetab],[data-leesklap],[data-casreset],[data-casdicht],[data-casvolgend],[data-casklaar],[data-casreeksopnieuw],[data-casherkans],[data-casopt],[data-cashint],[data-casuit],[data-pin],[data-naarles],[data-dashbewerk],[data-dashstandaard],[data-wop],[data-wneer],[data-wzien],[data-luister],[data-caskijk],[data-svup],[data-svneer],[data-svcheck],[data-leesaf],[data-klepkies],[data-klepav],[data-klepuit],[data-klepdeel]') : null;
  if(!t) return;

  /* Midden in een reeks of herkansing: waar je ook heen klikt, eerst de vraag
     of je echt wilt stoppen. De knoppen binnen de reeks zelf blijven gewoon
     werken; alles wat je ervan wegvoert, komt eerst langs het venster. */
  if(S.stopVraag === null || S.stopVraag === undefined){
    var wegwijzer = t.dataset.nav !== undefined || t.dataset.lees !== undefined
      || t.dataset.opdga !== undefined || t.dataset.zoekga !== undefined
      || t.dataset.zoekziekte !== undefined
      || t.dataset.naarles !== undefined || t.dataset.ziekte !== undefined
      || t.dataset.flash !== undefined || t.dataset.les !== undefined
      || t.dataset.begripopen !== undefined || t.dataset.ziekteopen !== undefined;
    if(wegwijzer){
      var bezigWeg = reeksBezigNu() || casusBezigNu() || leesBezigNu() || opdrachtBezigNu();
      if((S.herkans || bezigWeg) && (S.scherm === 'casus' || (S.scherm === 'onderdeel' && (S.fase === 'vragen' || S.fase === 'lees')))){
        /* Klik je naar het dashboard, dan kom je daar ook uit; voor de rest
           blijft het opdrachtenoverzicht de uitgang. */
        S.stopVraag = (t.dataset.nav === 'overzicht') ? 'overzicht' : 'opdrachten';
        if(!S.herkans && bezigWeg) S.stopReeks = bezigWeg;
        render(); return;
      }
    }
  }
  if(t.dataset.lade){ ladeOpen = !ladeOpen; renderChrome(); return; }
  if(t.dataset.paneel){ t.closest('.paneel').classList.toggle('open'); return; }
  if(t.dataset.klap){ S.dicht = !S.dicht; renderChrome(); return; }
  if(t.dataset.stap !== undefined){
    S.stap = +t.dataset.stap;
    var dl = (t.dataset.deel === undefined) ? 0 : +t.dataset.deel;
    if(dl < 0){ var lees = S.ond.lees[S.stap]; dl = smal() ? leesStukken(lees.html).length - 1 : 0; }
    S.deel = dl;
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.vraag !== undefined){
    if(S.reeksUit) S.reeksUit = null;
    markeerOver();
    S.vIdx = +t.dataset.vraag; S.fase = 'vragen';
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.fase){
    if(t.dataset.fase === 'vragen') S.alleenLees = false;
    S.fase = t.dataset.fase; S.stap = 0; S.deel = 0;
    if(S.fase === 'vragen') S.vIdx = eersteOpen(S.ond);
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.les){
    var el = document.getElementById('les' + t.dataset.les);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
  if(t.dataset.lesklap){ var Lk = LESSEN.filter(function(x){ return String(x.nr) === t.dataset.lesklap; })[0]; if(Lk){ S.lesOpen[Lk.nr] = !lesIsOpen(Lk); bewaar(); render(); } return; }
  if(t.dataset.zijklap){ var nr = t.dataset.zijklap, nuOpen = t.getAttribute('aria-expanded') === 'true'; S.lesOpen['z' + nr] = !nuOpen; bewaar(); renderChrome(); return; }
  if(t.dataset.doelopen){ S.doelOpen = !S.doelOpen; render(); return; }
  if(t.dataset.doel){ S.dagdoel = +t.dataset.doel; S.doelOpen = false; bewaar(); render(); return; }
  if(t.dataset.intro){
    var iw = t.dataset.intro;
    if(iw === 'naam'){
      var veld = document.getElementById('intronaam'), nn = veld ? veld.value.trim().slice(0, 32) : '';
      try{
        if(nn){ localStorage.setItem('vpaz-naam', nn); localStorage.setItem('vpaz-naam-eigen', '1'); window.VPAZ_NAAM = nn; }
      }catch(e9){}
      S.introAf = true; S.introStap = 0; S.scherm = 'overzicht';
      profSchrijf(nn);
      bewaar(); render(); return;
    }
    if(iw === 'toets'){ S.introAf = true; S.introStap = 0; instapStart(); bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
    if(iw === 'klklaar'){ S.introStap = 2; bewaar(); render(); return; }
    if(iw === 'begin'){
      S.introAf = true; S.introStap = 0; S.scherm = 'overzicht'; bewaar(); render();
      window.scrollTo({top:0, behavior:'smooth'}); return;
    }
    S.introAf = true; S.introStap = 0; bewaar(); render(); return;
  }
  if(t.dataset.streakdoel){
    S.streakDoel = +t.dataset.streakdoel; S.streakOpen = false;
    bewaar(); render(); return;
  }
  if(t.dataset.vqo2){ VQ.o2 = !VQ.o2; render(); return; }
  if(t.dataset.vqvoorbeeld){
    for(var vb2=0;vb2<VQ_VOORBEELD.length;vb2++){
      if(VQ_VOORBEELD[vb2].k === t.dataset.vqvoorbeeld){ VQ.v = VQ_VOORBEELD[vb2].v; VQ.q = VQ_VOORBEELD[vb2].q; }
    }
    render(); return;
  }
  if(t.dataset.introtijd){
    S.dagdoel = +t.dataset.introtijd;
    bewaar(); render(); return;
  }
  if(t.dataset.introkl){ klKeusZet(t.dataset.introkl); render(); return; }
  if(t.dataset.klepkies !== undefined){
    KLEP.kies = (KLEP.kies === t.dataset.klepkies) ? null : t.dataset.klepkies;
    _slides = {}; render(); return;
  }
  if(t.dataset.klepav !== undefined){ KLEP.av = t.dataset.klepav; KLEP.deel = null; _slides = {}; render(); return; }
  if(t.dataset.klepuit !== undefined){ KLEP.uit = t.dataset.klepuit; _slides = {}; render(); return; }
  if(t.dataset.klepdeel !== undefined){
    KLEP.deel = (KLEP.deel === t.dataset.klepdeel) ? null : t.dataset.klepdeel;
    _slides = {}; render(); return;
  }
  if(t.dataset.leesaf){
    var cLa = S.ond;
    if(cLa && S.fase === 'lees'){
      var laZet = S.leesAf[cLa.id] || (S.leesAf[cLa.id] = {});
      var laK = leesKey(cLa, S.stap);
      if(lvAantal(cLa, S.stap)){
        var laS = laK + '|stof';
        if(laZet[laS]){ delete laZet[laS]; delete laZet[laK]; } else laZet[laS] = true;
        lvHerreken(cLa, S.stap);
      } else if(laZet[laK]) delete laZet[laK]; else laZet[laK] = true;
      bewaar(); render();
    }
    return;
  }
  if(t.dataset.instellingen){ S.scherm = 'instellingen'; S.doelOpen = false; render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
  if(t.dataset.flash){
    var fw = t.dataset.flash, F = S.flash;
    if(fw === 'start'){ startFlash(); }
    else if(fw === 'draai'){
      F.om = !F.om;
      var fk = document.querySelector('.flashkaart');
      if(fk){ fk.classList.toggle('om', F.om); setTimeout(render, 380); return; }
    }
    else if(fw === 'opnieuw' || fw === 'moeilijk' || fw === 'goed' || fw === 'makkelijk'){
      var bk2 = F.lijst[F.pos];
      beoordeelKaart(bk2.k, fw);
      if(fw === 'opnieuw'){ F.opnieuw++; flashOpnieuw(F, bk2); } else { F.klaar++; }
      F.pos++; F.om = false; tikDag(); bewaar();
    }
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.begripga){
    S.scherm = 'begrippen'; S.begripOpen = true; S.begrip = t.dataset.begripga;
    begripFilter = '';
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.begripopen){ S.begripOpen = !S.begripOpen; render(); return; }
  if(t.dataset.ziekteopen){ S.ziekteOpen = (S.ziekteOpen === false); bewaar(); render(); return; }
  if(t.dataset.zireset){ ziReset(); voTeken(); return; }
  if(t.dataset.voomhoog !== undefined){ voWissel(+t.dataset.voomhoog, +t.dataset.voomhoog - 1); voTeken(); return; }
  if(t.dataset.voomlaag !== undefined){ voWissel(+t.dataset.voomlaag, +t.dataset.voomlaag + 1); voTeken(); return; }
  if(t.dataset.vocheck){ voCheck(); voTeken(); return; }
  if(t.dataset.svup !== undefined){ var svb1 = t.closest('.sv-blok'); if(svb1){ sleepWissel(+svb1.dataset.svvraag, +t.dataset.svup, -1); render(); } return; }
  if(t.dataset.svneer !== undefined){ var svb2 = t.closest('.sv-blok'); if(svb2){ sleepWissel(+svb2.dataset.svvraag, +t.dataset.svneer, 1); render(); } return; }
  if(t.dataset.svcheck !== undefined){ sleepCheck(+t.dataset.svcheck); bewaar(); render(); return; }
  if(t.dataset.vovolgende){ voVolgende(); voTeken(); window.scrollTo({top:window.scrollY - 80, behavior:'smooth'}); return; }
  if(t.dataset.ziektetab){ S.ziekteTab = t.dataset.ziektetab; render(); return; }
  if(t.dataset.leesklap){
    var lk = t.closest('.leesklap');
    ZIEKTE_LEES_OPEN[t.dataset.leesklap] = !(lk && lk.classList.contains('open'));
    render(); return;
  }
  if(t.dataset.casreset){ casusReset(); longGeluidStop(); render(); return; }
  if(t.dataset.wop){ var io1 = dashBuur(t.dataset.wop, -1); if(io1 >= 0){ dashSchuif(t.dataset.wop, io1); render(); } return; }
  if(t.dataset.wneer){ var io2 = dashBuur(t.dataset.wneer, 1); if(io2 >= 0){ dashSchuif(t.dataset.wneer, io2); render(); } return; }
  if(t.dataset.wzien){
    S.dashUit = S.dashUit || {};
    if(S.dashUit[t.dataset.wzien]) delete S.dashUit[t.dataset.wzien]; else S.dashUit[t.dataset.wzien] = true;
    bewaar(); render(); return;
  }
  if(t.dataset.naarles){
    var nl = t.dataset.naarles.split('|');
    S.scherm = nl[0]; S.reeks = null; bewaar(); render();
    var doel = document.getElementById('lesblok-' + nl[1]);
    if(doel) doel.scrollIntoView({behavior:'smooth', block:'start'});
    else window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(t.dataset.pin){
    var pd = t.dataset.pin.split('|'), pt = pd[0], pi = pd.slice(1).join('|');
    S.pins = S.pins || [];
    var weg = -1;
    for(var pq=0;pq<S.pins.length;pq++) if(S.pins[pq].t === pt && String(S.pins[pq].id) === pi) weg = pq;
    if(weg >= 0) S.pins.splice(weg, 1); else S.pins.push({t:pt, id:pi});
    bewaar(); render(); return;
  }
  if(t.dataset.casuit){ CA.slotDicht = false; casusSlotBij(); return; }
  if(t.dataset.caskijk !== undefined){
    CA.kijk = +t.dataset.caskijk; longGeluidStop();
    casusVerversen();
    var cs2 = document.querySelector('.casus-stap'); if(cs2 && cs2.getBoundingClientRect().top < 0) cs2.scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
  if(t.dataset.casvolgend){
    var rijv = casusReeksNu(), pv = casusPlek() + 1;
    if(pv < rijv.length){
      S.casIdx = pv; S.ziekte = rijv[pv].k; S.reeksKlaar = false;
      longGeluidStop(); casusReset();
      var vv = document.getElementById('casuitslag'); if(vv) vv.hidden = true;
      document.body.classList.remove('vast');
      bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'});
    }
    return;
  }
  if(t.dataset.casklaar){
    S.reeksKlaar = true; S.herkans = null; bewaar(); casusSlotBij(); return;
  }
  if(t.dataset.casherkans){
    var kh = t.dataset.casherkans, rijh = casusReeksNu();
    S.casKlaar = S.casKlaar || {}; delete S.casKlaar[kh];
    for(var rh=0;rh<rijh.length;rh++) if(rijh[rh].k === kh) S.casIdx = rh;
    S.ziekte = kh; S.reeksKlaar = false; S.scherm = 'casus';
    S.herkans = {soort:'cas', ond:S.casusOnd || 'vq'};
    longGeluidStop(); casusReset();
    var vh = document.getElementById('casuitslag'); if(vh) vh.hidden = true;
    document.body.classList.remove('vast');
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(t.dataset.casreeksopnieuw){
    /* Je scores blijven staan: alleen een betere vervangt ze. */
    var rijo = casusReeksNu();
    S.casKlaar = S.casKlaar || {};
    for(var ro=0;ro<rijo.length;ro++) delete S.casKlaar[rijo[ro].k];
    S.reeksKlaar = false; S.casIdx = 0; S.ziekte = rijo.length ? rijo[0].k : S.ziekte;
    S.herkans = {soort:'cas', ond:S.casusOnd || 'vq'};
    longGeluidStop(); casusReset();
    var vo = document.getElementById('casuitslag'); if(vo) vo.hidden = true;
    document.body.classList.remove('vast');
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(t.dataset.casdicht){
    CA.slotDicht = true;
    if(S.reeksKlaar && t.dataset.casdicht !== 'naar'){ S.reeksKlaar = false; S.scherm = 'opdrachten'; }
    var cvd = document.getElementById('casuitslag'); if(cvd) cvd.hidden = true;
    document.body.classList.remove('vast');
    if(t.dataset.casdicht === 'naar'){ longGeluidStop(); S.scherm = 'opdrachten'; render(); window.scrollTo({top:0, behavior:'smooth'}); }
    return;
  }
  if(t.dataset.luister){ longGeluid(t.dataset.luister); return; }
  if(t.dataset.cashint){
    CA.hint[+t.dataset.cashint] = true;
    casusVerversen();
    return;
  }
  if(t.dataset.casopt){
    var cs = t.dataset.casopt.split('-'), si = +cs[0], oi = +cs[1], cz = CASUS[S.ziekte];
    if(!CA.gek[si]) CA.gek[si] = [];
    CA.gek[si].push(oi);
    if(cz && cz.stappen[si].o[oi].goed){
      CA.kijk = si;
      if(si === CA.pos) CA.pos++;
      while(CA.pos < cz.stappen.length && stapRaak(cz, CA.pos)) CA.pos++;
    }
    casusVerversen();
    casusSlotBij();
    return;
  }
  if(t.dataset.ziekte){
    S.ziekte = t.dataset.ziekte; S.scherm = 'ziekte'; S.ziekteTab = 'ana'; ZIEKTE_LEES_OPEN = {}; ziReset(); casusReset();
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.begrip){
    S.begrip = (S.begrip === t.dataset.begrip) ? null : t.dataset.begrip;
    var bk = document.querySelector('.paneel.begrippen'); if(bk) bk.outerHTML = begrippenKaart(bk.classList.contains('kaal')); else render();
    return;
  }
  if(t.dataset.naamopslaan){
    var veld = document.getElementById('roepnaam'), nw = veld ? veld.value.trim().slice(0, 32) : '';
    try{
      if(nw){ localStorage.setItem('vpaz-naam', nw); localStorage.setItem('vpaz-naam-eigen', '1'); }
      else { localStorage.removeItem('vpaz-naam'); localStorage.removeItem('vpaz-naam-eigen'); }
    }catch(e){}
    if(nw){ window.VPAZ_NAAM = nw; profSchrijf(nw); } else { try{ delete window.VPAZ_NAAM; }catch(e2){ window.VPAZ_NAAM = ''; } }
    KL.laatst = '';
    klSchrijf();
    var m = document.getElementById('naammelding'); if(m){ m.hidden = false; }
    return;
  }
  if(t.dataset.stopnee){ S.stopVraag = null; S.stopReeks = null; render(); return; }
  if(t.dataset.stopja){
    /* De knop belooft opdrachten, dus daar kom je uit: niet op de pagina waar je
       toevallig op klikte toen het venster verscheen. */
    /* Je komt uit waar je heen klikte: de zijbalk onthoudt zijn doel in
       S.stopVraag, anders valt het terug op het opdrachtenoverzicht. */
    var waar = (typeof S.stopVraag === 'string' && S.stopVraag) ? S.stopVraag : 'opdrachten';
    var hk = S.herkans || S.stopReeks;
    /* Een afgebroken poging laat niets achter: volgende keer begin je vooraan. */
    if(hk && hk.soort === 'reeks'){
      var hc = ondVan(hk.id);
      if(hc) for(var hv=hk.van; hv<hk.tot; hv++){
        var hs = key(hc, hv);
        delete S.pogingen[hs]; delete S.punten[hs]; delete S.gekozen[hs]; delete S.hint[hs]; delete SLEEPV[hs];
      }
    } else if(hk && hk.soort === 'sleepopd'){
      curveReset(); curveBewaar();
    } else if(hk && hk.soort === 'casusnu'){
      casusReset();
    } else if(hk && hk.soort === 'cas'){
      var hr = casusRij(hk.ond || S.casusOnd || 'vq');
      S.casKlaar = S.casKlaar || {};
      for(var hx=0;hx<hr.length;hx++) delete S.casKlaar[hr[hx].k];
      casusReset();
    }
    S.stopVraag = null; S.stopReeks = null; S.herkans = null; S.reeks = null; S.reeksUit = null;
    S.reeksKlaar = false; longGeluidStop();
    S.scherm = waar;
    if(waar === 'begrippen') S.begripOpen = true;
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.opdopnieuw){
    var oo = t.dataset.opdopnieuw.split(':'), owat2 = oo[0], odat = oo[1];
    if(owat2 === 'reeks'){
      var rp = odat.split('-'), rc = ondVan(rp[0]);
      if(rc){
        for(var rw=+rp[1]; rw<+rp[2]; rw++){
          var slw = key(rc, rw);
          delete S.pogingen[slw]; delete S.punten[slw]; delete S.gekozen[slw]; delete S.hint[slw]; delete SLEEPV[slw];
        }
        S.reeksUit = null; S.scherm = 'onderdeel'; S.ond = rc; S.fase = 'vragen';
        S.vIdx = +rp[1]; S.reeks = reeksVoor(rc, S.vIdx);
        S.herkans = {soort:'reeks', id:rc.id, van:+rp[1], tot:+rp[2]};
      }
    } else if(owat2 === 'cas'){
      var rijx = casusRij(odat);
      S.casKlaar = S.casKlaar || {};
      for(var rx=0;rx<rijx.length;rx++) delete S.casKlaar[rijx[rx].k];
      if(rijx.length){
        S.casusOnd = odat; S.casIdx = 0; S.ziekte = rijx[0].k; S.reeksKlaar = false;
        S.scherm = 'casus'; longGeluidStop(); casusReset();
        S.herkans = {soort:'cas', ond:odat};
      }
    }
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.reeksuit){
    S.reeksUit = null; S.reeks = null; S.scherm = 'opdrachten';
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.reeksopnieuw){
    var ro2 = t.dataset.reeksopnieuw.split('-'), oc2 = ondVan(ro2[0]);
    if(oc2){
      for(var rz=+ro2[1]; rz<+ro2[2]; rz++){
        var sl2 = key(oc2, rz);
        delete S.pogingen[sl2]; delete S.punten[sl2]; delete S.gekozen[sl2]; delete S.hint[sl2]; delete SLEEPV[sl2];
      }
      S.reeksUit = null; S.vIdx = +ro2[1]; S.reeks = reeksVoor(oc2, S.vIdx);
      S.herkans = {soort:'reeks', id:oc2.id, van:+ro2[1], tot:+ro2[2]};
      bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'});
    }
    return;
  }
  if(t.dataset.feestdicht){
    S.feestLes = null; S.oefenKlaar = null;
    render(); return;
  }
  if(t.dataset.uitdicht){
    if(S.reeksUit){ S.reeksUit = null; S.reeks = null; S.scherm = 'opdrachten'; render(); return; }
    if(S.ond && S.ond.vragen.length) S.vIdx = S.ond.vragen.length - 1;
    render(); return;
  }
  if(t.dataset.zoekziekte){
    S.ziekte = t.dataset.zoekziekte; S.scherm = 'ziekte'; S.ziekteTab = 'ana';
    ZIEKTE_LEES_OPEN = {}; ziReset(); casusReset();
    zoekTerm = ''; zetZoek(false); render(); window.scrollTo({top:0, behavior:'smooth'});
    return;
  }
  if(t.dataset.zoekga){
    var cz = ondVan(t.dataset.zoekga);
    if(cz){
      S.scherm = 'onderdeel'; S.ond = cz;
      if(t.dataset.zoekstap !== undefined){ S.fase = 'lees'; S.stap = +t.dataset.zoekstap; S.deel = 0; S.vIdx = eersteOpen(cz); }
      else if(t.dataset.zoekvraag !== undefined){ S.fase = 'vragen'; S.vIdx = +t.dataset.zoekvraag; S.stap = 0; }
      else { S.fase = (cz.lees && cz.lees.length) ? 'lees' : 'vragen'; S.stap = 0; S.vIdx = eersteOpen(cz); }
      zoekTerm = ''; zetZoek(false); render(); window.scrollTo({top:0, behavior:'smooth'});
    }
    return;
  }
  if(t.dataset.leesnaar !== undefined){
    var doel = document.getElementById('leesdeel' + t.dataset.leesnaar);
    if(doel) window.scrollTo({top: doel.getBoundingClientRect().top + window.pageYOffset - 84, behavior:'smooth'});
    return;
  }
  if(t.dataset.lees){
    var cl = ondVan(t.dataset.lees);
    S.alleenLees = !!t.dataset.alleenlees;
    S.alleenOpd = false;
    var naarStap = t.dataset.leesstap ? Math.max(0, +t.dataset.leesstap) : 0;
    var naarKop = (t.dataset.leeskop !== undefined) ? +t.dataset.leeskop : -1;
    if(cl){ S.scherm = 'onderdeel'; S.ond = cl; S.fase = 'lees';
            S.stap = Math.min(naarStap, Math.max(0, (cl.lees || []).length - 1)); S.deel = 0; S.vIdx = eersteOpen(cl);
            render();
            /* Een vastgezet kopje staat soms op een volgend scherm van dezelfde
               bladzijde: dan bladeren we door tot het in beeld staat. */
            if(naarKop >= 0){
              var doel = '[data-pin="leeskop|' + cl.id + '-' + S.stap + '-' + naarKop + '"]';
              var aantal = leesSlides(cl, S.stap).length;
              for(var dd=0; dd<aantal && !document.querySelector(doel); dd++){
                S.deel = dd + 1; render();
              }
              var kn = document.querySelector(doel);
              var kop = (kn && kn.closest) ? kn.closest('.leeskopje') : null;
              if(kop && kop.scrollIntoView){ kop.scrollIntoView({block:'center', behavior:'smooth'}); return; }
            }
            window.scrollTo({top:0, behavior:'smooth'}); }
    return;
  }
  if(t.dataset.wisalles){
    var ww = t.dataset.wisalles;
    if(ww === 'vraag'){ S.wisVraag = true; render(); return; }
    if(ww === 'nee'){ S.wisVraag = false; render(); return; }
    wisAlles();
    return;
  }
  if(t.dataset.instapnieuw){
    var w2 = t.dataset.instapnieuw;
    if(w2 === 'vraag'){ S.instapVraag = true; render(); return; }
    if(w2 === 'nee'){ S.instapVraag = false; render(); return; }
    S.instapVraag = false; S.instap = null; S.quiz = null; S.scherm = 'overzicht';
    instapStart(); bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.opdrachtklaar){
    S.opdrachtAf = S.opdrachtAf || {};
    S.opdrachtAf[t.dataset.opdrachtklaar] = true;
    S.over = S.over || {};
    if(typeof CURVE === 'object' && CURVE && CURVE.klaar) delete S.over['opd:' + t.dataset.opdrachtklaar];
    else S.over['opd:' + t.dataset.opdrachtklaar] = true;
    if(S.ond && !gevuld(S.ond)){ S.scherm = 'overzicht'; bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
    /* Kwam je hier los van de vragenreeks, dan ga je terug naar het
       opdrachtenoverzicht; liep je de reeks door, dan naar de eerste vraag
       die nog openstaat, niet naar de plek van de opdracht. */
    if(S.ond && eersteOpen(S.ond) >= opdrachtPlek(S.ond)){
      /* Alles gemaakt en de opdracht erachter af: dan volgt de uitslag. */
      S.vIdx = (eersteOpen(S.ond) >= S.ond.vragen.length)
        ? S.ond.vragen.length
        : eersteOpen(S.ond);
    } else {
      S.scherm = 'opdrachten';
    }
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.opdrachtterug){
    S.opdrachtAf = S.opdrachtAf || {};
    S.opdrachtAf[t.dataset.opdrachtterug] = false;
    S.fase = 'vragen';
    var oo = ondVan(t.dataset.opdrachtterug);
    if(oo) S.vIdx = Math.max(S.vIdx, opdrachtPlek(oo));
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.opdklap){
    if(!S.opdOpen) S.opdOpen = {};
    if(S.opdOpen[t.dataset.opdklap]) delete S.opdOpen[t.dataset.opdklap];
    else S.opdOpen[t.dataset.opdklap] = true;
    render(); return;
  }
  if(t.dataset.dsreset){ dsReset(); return; }
  if(t.dataset.bdreset){ bdReset(); return; }
  if(t.dataset.plaatgroot){ plaatOpen(t.closest('.vq-figuur').querySelector('.vq-plaat')); return; }
  if(t.dataset.plaatdicht){ plaatDicht(); return; }
  if(t.dataset.p5reset){ p5Reset(); return; }
  if(t.dataset.curvekies){
    if(CURVE.klaar) return;
    CURVE.gekozen = (CURVE.gekozen === t.dataset.curvekies) ? null : t.dataset.curvekies;
    curveTeken(); return;
  }
  if(t.dataset.curvezet){
    if(CURVE.gekozen) curveZet(CURVE.gekozen, t.dataset.curvezet);
    return;
  }
  if(t.dataset.curvecheck){
    CURVE.klaar = true; CURVE.gekozen = null;
    /* Elke keer nakijken telt mee; je beste ronde blijft staan. */
    CURVE.gescoord = true;
    curveTel();
    curveBewaar();
    render(); return;
  }
  if(t.dataset.curvereset){
    if(t.dataset.curvereset === 'leeg'){
      /* Een verse ronde: alles terug in de voorraad, en het nakijken telt
         straks weer mee voor je score. */
      curveReset(); curveBewaar(); render(); return;
    }
    if(CURVE.klaar){
      /* Opnieuw na het nakijken: wat goed stond blijft staan, alleen de
         foute kaartjes gaan terug naar de voorraad. */
      var itsR = sleepSet().items;
      for(var ir=0;ir<itsR.length;ir++){
        var kk = itsR[ir].k;
        if(CURVE.plaats[kk] && CURVE.plaats[kk] !== itsR[ir].kant) delete CURVE.plaats[kk];
      }
      CURVE.klaar = false; CURVE.gekozen = null; curveSchud();
    } else {
      curveReset();
    }
    curveBewaar();
    render(); return;
  }
  if(t.dataset.bhdeel){ bhOpen(t.dataset.bhdeel); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
  if(t.dataset.bhterug){ bhLeesVelden(); BH.deel = null; BH.melding = ''; render(); return; }
  if(t.dataset.bhtab){ bhLeesVelden(); BH.tab = t.dataset.bhtab; render(); return; }
  if(t.dataset.bhvoeg){
    bhLeesVelden();
    if(t.dataset.bhvoeg === 'lees') BH.werk.lees.push({kop:'', html:''});
    else BH.werk.vragen.push({v:'', thema:'', o:[{t:'', goed:true},{t:'', w:''},{t:'', w:''},{t:'', w:''}], uitleg:''});
    render(); return;
  }
  if(t.dataset.bhweg){
    bhLeesVelden();
    var dl = t.dataset.bhweg.split(':'), ix = +dl[1];
    if(dl[0] === 'lees') BH.werk.lees.splice(ix, 1); else BH.werk.vragen.splice(ix, 1);
    render(); return;
  }
  if(t.dataset.bhjson){
    var jv = document.getElementById('bh-json');
    try{
      var d = JSON.parse(jv.value);
      if(d.lees) BH.werk.lees = d.lees;
      if(d.vragen) BH.werk.vragen = d.vragen;
      BH.melding = 'Overgenomen. Vergeet niet op te slaan.';
    }catch(e){ BH.melding = 'Dat is geen geldige tekst: ' + e.message; }
    render(); return;
  }
  if(t.dataset.bhbewaar){
    bhLeesVelden();
    BH.bezig = true; BH.melding = ''; render();
    inhBewaar(BH.deel, {lees:BH.werk.lees, vragen:BH.werk.vragen,
                        leestitel:BH.werk.leestitel, leesonderkop:BH.werk.leesonderkop},
      function(goed, waarom){
        BH.bezig = false;
        BH.melding = goed ? 'Opgeslagen. Iedereen die het leerpad opent ziet dit nu.'
                          : 'Opslaan lukte niet (' + waarom + '). Je hebt mogelijk geen bewerkrechten.';
        render();
      });
    return;
  }
  if(t.dataset.leesfilter){ leesFilter = t.dataset.leesfilter; render(); return; }
  if(t.dataset.klkeus){ klKeusZet(t.dataset.klkeus); return; }
  if(t.dataset.klaanmelden){ webAanmelden(); return; }
  if(t.dataset.klafmelden){ webAfmelden(); return; }
  if(t.dataset.klopnieuw){
    KL.status = 'uit'; KL.pogingen = 0; KL.wachtTimer = null; KL.rijen = null;
    klVerbind(); render(); return;
  }
  if(t.dataset.railnaar){
    /* Midden in een reeks of een herkansing: even vragen of je het echt wilt
       afbreken. Stop je, dan vervallen de antwoorden van deze poging. */
    var bezig = reeksBezigNu() || casusBezigNu() || leesBezigNu() || opdrachtBezigNu();
    if((S.herkans || bezig) && (S.scherm === 'casus' || (S.scherm === 'onderdeel' && (S.fase === 'vragen' || S.fase === 'lees')))){
      S.stopVraag = t.dataset.railnaar;
      if(!S.herkans && bezig) S.stopReeks = bezig;
      render(); return;
    }
    S.scherm = t.dataset.railnaar; S.reeks = null;
    if(S.scherm === 'begrippen') S.begripOpen = true;
    if(S.scherm === 'ziektes') S.ziekteOpen = true;
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.opdga){
    /* Via de opdrachtenpagina krijg je alleen de opdrachten, zonder leesstof. */
    S.alleenOpd = true; S.alleenLees = false;
    var og = t.dataset.opdga.split(':'), owat = og[0], owie = og[1];
    if(owat === 'vq'){ S.scherm = 'vqlab'; bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
    if(owat === 'deel'){ gaNaar(owie); return; }
    if(owat === 'vraag'){
      var vd = owie.split('-'), vc = ondVan(vd[0]);
      if(vc){
        S.scherm = 'onderdeel'; S.ond = vc; S.fase = 'vragen'; S.vIdx = +vd[1] || 0;
        S.reeks = reeksVoor(vc, S.vIdx);
        /* Is deze reeks al helemaal gemaakt, dan begin je niet opnieuw bij
           vraag 1 maar zie je je uitslag. */
        S.reeksUit = null;
        var rr2 = reeksVoor(vc, S.vIdx), alAf2 = true;
        if(rr2){
          for(var ra=rr2.van;ra<rr2.tot;ra++) if(!S.pogingen[key(vc, ra)]) alAf2 = false;
          if(alAf2) S.reeksUit = {id:vc.id, van:rr2.van, tot:rr2.tot, naam:rr2.naam};
        }
      }
      bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
    }
    if(owat === 'sleep'){
      var oc = ondVan(owie);
      if(oc){
        S.scherm = 'onderdeel'; S.ond = oc; S.fase = 'vragen';
        S.opdrachtAf = S.opdrachtAf || {}; S.opdrachtAf[owie] = false;
        S.reeks = null; S.reeksUit = null;
        if(typeof curveHervat === 'function') curveHervat(owie);
        else if(typeof curveReset === 'function') curveReset();
        if(typeof casusReset === 'function') casusReset();
        var opk = OPDRACHT_BIJ[owie];
        if(opk && opk.soort === 'casus') S.ziekte = opk.k;
        S.vIdx = opdrachtPlek(oc);
      }
    } else if(owat === 'bloklijst'){
      var bc = ondVan(owie.split('-')[0]);
      if(bc){
        S.blok = {id:bc.id, naam:bc.naam};
        S.reeks = null; S.reeksUit = null;
        S.scherm = 'bloklijst';
      }
    } else if(owat === 'blok'){
      var kd = owie.split('-'), kc = ondVan(kd[0]);
      if(kc){
        var kVan = +kd[1] || 0, kTot = +kd[2] || 0;
        S.scherm = 'onderdeel'; S.ond = kc; S.fase = 'vragen'; S.vIdx = kVan;
        /* Een blok loopt dwars door de reeksen heen, dus hij draagt de naam
           van het onderdeel. */
        S.reeks = {id:kc.id, van:kVan, tot:kTot, naam:kc.naam};
        /* Is dit blok al helemaal gemaakt, dan zie je je uitslag in plaats
           van opnieuw vraag een. */
        S.reeksUit = null;
        var alAfB = true;
        for(var rb2=kVan;rb2<kTot;rb2++) if(!S.pogingen[key(kc, rb2)]) alAfB = false;
        if(alAfB) S.reeksUit = {id:kc.id, van:kVan, tot:kTot, naam:S.reeks.naam};
      }
    } else if(owat === 'caslijst'){
      S.casusOnd = owie;
      var rijs = casusRij(owie), eerstOpen = -1;
      for(var rs=0;rs<rijs.length;rs++) if(!((S.casKlaar || {})[rijs[rs].k])){ eerstOpen = rs; break; }
      if(rijs.length){
        longGeluidStop();
        if(eerstOpen < 0){
          /* Deze ronde is af: je ziet je uitslag in plaats van patient 1. Bij
             een reeks van meer patienten is dat de uitslag over alle
             patienten, bij een losse casus die van die casus zelf. */
          S.casIdx = rijs.length - 1; S.ziekte = rijs[rijs.length - 1].k;
          casusHervat(S.ziekte);
          S.reeksKlaar = rijs.length > 1;
        } else {
          casusReset();
          S.casIdx = eerstOpen; S.ziekte = rijs[eerstOpen].k; S.reeksKlaar = false;
        }
        S.scherm = 'casus';
      }
    } else if(owat === 'vqcasus'){
      S.ziekte = owie; S.scherm = 'casus'; longGeluidStop();
      S.reeksKlaar = false; casusHervat(owie);
      var crv = casusReeksVan(owie);
      if(crv){
        S.casusOnd = crv;
        var rijv = casusRij(crv);
        for(var rv=0;rv<rijv.length;rv++) if(rijv[rv].k === owie) S.casIdx = rv;
      }
    } else if(owat === 'zvolg' || owat === 'zcasus'){
      S.ziekte = owie; S.scherm = 'ziekte'; S.ziekteTab = (owat === 'zcasus') ? 'pat' : 'fys';
      ZIEKTE_LEES_OPEN = {}; ziReset(); casusReset();
    }
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.nav){ gaNaar(t.dataset.nav); return; }
  if(t.dataset.reset){
    var rw = t.dataset.reset;
    if(rw === 'nee'){ S.resetVraag = false; render(); return; }
    if(rw !== 'ja'){ S.resetVraag = true; render(); return; }
    /* Pas na een bevestiging. Je antwoorden en punten gaan weg; je flashcards,
       je reeks en je instaptoets blijven staan. */
    S.resetVraag = false;
    S.score = 0; S.xp = 0; S.pogingen = {}; S.punten = {}; S.gekozen = {};
    S.doos = {}; S.terug = {}; S.fout = {}; S.oefen = null; S.opdrachtAf = {}; S.opdrachtPct = {}; S.opdrachtGedaan = {}; S.opdrachtStand = {};
    S.scherm = 'overzicht'; S.instOpen = false;
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.oefen){ var osoort = t.dataset.oefen;
    startOefenen(osoort === 'fout' ? 'fout' : osoort === 'ondfout' ? 'ondfout' : osoort === 'ond' ? 'ond' : 'dag', t.dataset.ond);
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
  if(t.dataset.instap){
    var w = t.dataset.instap;
    if(w === 'start' || w === 'opnieuw'){ instapStart(); S.instOpen = false; }
    else if(w === 'volgende'){ S.quiz.pos++; }
    else if(w === 'klaar'){ instapKlaar(); }
    else if(w === 'terug'){ S.quiz = null; }
    render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
  if(t.dataset.iopt !== undefined){
    if(S.quiz && S.quiz.antw[S.quiz.pos] === undefined){ S.quiz.antw[S.quiz.pos] = +t.dataset.iopt; render();
      if(smal()){ var su = document.querySelector('.instap .feedback'); if(su) setTimeout(function(){ su.scrollIntoView({block:'start', behavior:'smooth'}); }, 60); } }
    return;
  }
  if(t.dataset.oefennext){
    S.oefen.pos++;
    /* Laatste vraag gehad: geen uitslagpagina, maar een korte melding en
       terug naar waar je vandaan kwam. */
    if(S.oefen.pos >= S.oefen.lijst.length){
      /* Wat staat er na deze ronde nog open? Alleen wat je in een keer goed
         had is van de lijst af. */
      var nogOpen = 0, totaalV = S.oefen.lijst.length;
      for(var oq=0;oq<totaalV;oq++) if(S.fout[S.oefen.lijst[oq].k]) nogOpen++;
      var goedV = totaalV - nogOpen;
      S.oefenKlaar = nogOpen
        ? {kop:'Nog niet helemaal', goed:false,
           tekst:(goedV === 0
             ? (nogOpen === 1 ? 'Deze vraag blijft klaarstaan bij <b>Wat je nog lastig vindt</b>.'
                              : 'Deze ' + nogOpen + ' vragen blijven klaarstaan bij <b>Wat je nog lastig vindt</b>.')
             : goedV + ' van de ' + totaalV + ' had je in &eacute;&eacute;n keer goed. De andere '
               + (nogOpen === 1 ? 'blijft' : nogOpen + ' blijven')
               + ' klaarstaan bij <b>Wat je nog lastig vindt</b>.')}
        : {kop:'Klaar', goed:true,
           tekst:(totaalV === 1
             ? 'In &eacute;&eacute;n keer goed. Deze vraag staat niet meer bij <b>Wat je nog lastig vindt</b>.'
             : 'Alle ' + totaalV + ' in &eacute;&eacute;n keer goed. Ze staan niet meer bij <b>Wat je nog lastig vindt</b>.')};
      S.oefen = null; S.scherm = 'overzicht';
    }
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return; }
  if(t.dataset.opt !== undefined){
    if(S.scherm === 'oefen') oefenKies(+t.dataset.opt); else modKies(+t.dataset.opt);
    bewaar(); render();
    /* Op een telefoon staat de uitleg onder de opties, dus schuif hem in beeld. */
    if(smal()){ var u = document.querySelector('.strip-uitleg'); if(u) setTimeout(function(){ u.scrollIntoView({block:'start', behavior:'smooth'}); }, 60); }
    return;
  }
  if(t.dataset.opnieuwvragen){
    var co = ondVan(t.dataset.opnieuwvragen);
    if(co){
      for(var q=0;q<co.vragen.length;q++){
        var sl = key(co, q);
        delete S.pogingen[sl]; delete S.punten[sl]; delete S.gekozen[sl]; delete S.hint[sl]; delete SLEEPV[sl];
        if(S.over) delete S.over[sl];
        if(S.fout) delete S.fout[sl];
        if(S.doos) delete S.doos[sl];
        if(S.terug) delete S.terug[sl];
      }
      if(startOpdracht(co) && S.opdrachtAf){
        S.opdrachtAf[co.id] = false;
        if(S.opdrachtPct) delete S.opdrachtPct[co.id];
        if(S.opdrachtGedaan) delete S.opdrachtGedaan[co.id];
        if(S.opdrachtStand) delete S.opdrachtStand[co.id];
      }
      if(S.over) delete S.over['opd:' + co.id];
      if(typeof curveReset === 'function') curveReset();
      S.scherm = 'onderdeel'; S.ond = co; S.fase = 'vragen'; S.vIdx = 0;
      bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'});
    }
    return;
  }
  if(t.dataset.hint){
    if(S.ond && S.fase === 'vragen'){ S.hint[key(S.ond, S.vIdx)] = 1; bewaar(); render(); }
    return;
  }
  if(t.dataset.next){
    markeerOver();
    var rkn = reeksNu(S.ond);
    if(rkn && S.vIdx >= rkn.tot - 1){
      /* Einde van de reeks: eerst je uitslag, en pas daarna terug. */
      reeksBestBij(S.ond, rkn.van, rkn.tot);
      S.reeksUit = {id:S.ond.id, van:rkn.van, tot:rkn.tot, naam:rkn.naam};
      S.herkans = null;
      bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
    }
    if(S.vIdx < S.ond.vragen.length) S.vIdx++;
    bewaar(); render(); window.scrollTo({top:0, behavior:'smooth'}); return;
  }
});
/* ---------- widgets slepen op het dashboard ---------- */
var SLEEP_W = null;
function widgetVan(el){ return (el && el.closest) ? el.closest('.widget') : null; }
document.addEventListener('dragstart', function(e){
  var g = (e.target && e.target.closest) ? e.target.closest('.wgrijp') : null;
  if(!g) return;
  var w = widgetVan(g); if(!w) return;
  SLEEP_W = w.dataset.wid;
  w.classList.add('sleept');
  if(e.dataTransfer){ e.dataTransfer.effectAllowed = 'move';
    try{ e.dataTransfer.setData('text/plain', SLEEP_W); }catch(_){}
    /* Sleep het hele blok mee als beeld, niet alleen het greepje. */
    if(e.dataTransfer.setDragImage) try{ e.dataTransfer.setDragImage(w, 24, 18); }catch(_){}
  }
});
document.addEventListener('dragover', function(e){
  if(!SLEEP_W) return;
  var w = widgetVan(e.target); if(!w || w.dataset.wid === SLEEP_W) return;
  /* Vastgezet staat vast bovenaan: je kunt er niets voor of achter laten vallen. */
  if(w.dataset.wid === 'pins') return;
  e.preventDefault();
  if(e.dataTransfer) e.dataTransfer.dropEffect = 'move';
  var r = w.getBoundingClientRect(), boven = (e.clientY - r.top) < r.height / 2;
  var alle = document.querySelectorAll('.widget');
  for(var i=0;i<alle.length;i++) alle[i].classList.remove('valboven', 'valonder');
  w.classList.add(boven ? 'valboven' : 'valonder');
});
document.addEventListener('drop', function(e){
  if(!SLEEP_W) return;
  var w = widgetVan(e.target); if(!w || w.dataset.wid === 'pins') return;
  e.preventDefault();
  var r = w.getBoundingClientRect(), boven = (e.clientY - r.top) < r.height / 2;
  var ids = dashIds(), bron = SLEEP_W, doel = w.dataset.wid;
  if(bron !== doel){
    ids.splice(ids.indexOf(bron), 1);
    var plek = ids.indexOf(doel) + (boven ? 0 : 1);
    ids.splice(plek, 0, bron);
    S.dashOrde = ids; bewaar();
  }
  SLEEP_W = null; render();
});
document.addEventListener('dragend', function(){
  SLEEP_W = null;
  var alle = document.querySelectorAll('.widget');
  for(var i=0;i<alle.length;i++) alle[i].classList.remove('sleept', 'valboven', 'valonder');
});
/* ---------- stappen slepen in een sleepvraag ---------- */
var SLEEP_SV = null;
document.addEventListener('dragstart', function(e){
  var li = (e.target && e.target.closest) ? e.target.closest('.sv-item') : null;
  if(!li || li.getAttribute('draggable') !== 'true') return;
  SLEEP_SV = +li.dataset.svpos;
  li.classList.add('sleep');
  if(e.dataTransfer){ e.dataTransfer.effectAllowed = 'move';
    try{ e.dataTransfer.setData('text/plain', String(SLEEP_SV)); }catch(_){} }
});
document.addEventListener('dragover', function(e){
  if(SLEEP_SV === null) return;
  var li = (e.target && e.target.closest) ? e.target.closest('.sv-item') : null;
  if(!li) return;
  e.preventDefault();
  var alle = document.querySelectorAll('.sv-item');
  for(var i=0;i<alle.length;i++) alle[i].classList.toggle('over', alle[i] === li);
});
document.addEventListener('drop', function(e){
  if(SLEEP_SV === null) return;
  var li = (e.target && e.target.closest) ? e.target.closest('.sv-item') : null;
  if(!li) return;
  e.preventDefault();
  var blok = li.closest('.sv-blok');
  if(blok){
    var st = sleepStand(S.ond, +blok.dataset.svvraag);
    var naar = +li.dataset.svpos;
    if(st && naar !== SLEEP_SV){
      var item = st.orde.splice(SLEEP_SV, 1)[0];
      st.orde.splice(naar, 0, item);
      st.fout = [];
    }
  }
  SLEEP_SV = null; render();
});
document.addEventListener('dragend', function(){
  if(SLEEP_SV === null) return;
  SLEEP_SV = null;
  var alle = document.querySelectorAll('.sv-item');
  for(var i=0;i<alle.length;i++) alle[i].classList.remove('sleep', 'over');
});
/* ---------- het casusvenster ---------- */
document.getElementById('casuitslag').addEventListener('click', function(e){
  if(e.target !== this) return;
  CA.slotDicht = true; this.hidden = true; document.body.classList.remove('vast');
  if(S.reeksKlaar){ S.reeksKlaar = false; S.scherm = 'opdrachten'; render(); }
});

/* ---------- het uitslagvenster ---------- */
document.getElementById('uitslag').addEventListener('click', function(e){
  if(e.target !== this) return;
  if(S.reeksUit){ S.reeksUit = null; S.reeks = null; S.scherm = 'opdrachten'; render(); return; }
  if(S.ond && S.ond.vragen.length) S.vIdx = S.ond.vragen.length - 1;
  render();
});

/* ---------- zoeken ---------- */
document.body.appendChild(document.getElementById('zoekbalk'));
document.addEventListener('input', function(e){
  if(e.target.dataset && e.target.dataset.psschuif){
    PS.p = +e.target.value;
    psWerkBij();
    return;
  }
  if(e.target.dataset && e.target.dataset.dsschuif){
    DS[e.target.dataset.dsschuif] = +e.target.value;
    dsWerkBij();
    return;
  }
  if(e.target.dataset && e.target.dataset.bdschuif){
    BD[e.target.dataset.bdschuif] = +e.target.value;
    bdWerkBij();
    return;
  }
  if(e.target.dataset && e.target.dataset.p5schuif){
    P5.p = +e.target.value;
    p5WerkBij();
    return;
  }
  if(e.target.dataset && e.target.dataset.zbschuif){
    ZB.v = +e.target.value;
    zbWerkBij();
    return;
  }
  if(e.target.dataset && e.target.dataset.vqschuif){
    VQ[e.target.dataset.vqschuif] = +e.target.value;
    render();
    var veld = document.getElementById('vq-' + e.target.dataset.vqschuif);
    if(veld) veld.focus();
    return;
  }
  if(e.target.classList && e.target.classList.contains('begripin')){
    begripFilter = e.target.value;
    var kaart = document.querySelector('.paneel.begrippen'); if(!kaart) return;
    var pos = e.target.selectionStart;
    kaart.outerHTML = begrippenKaart(kaart.classList.contains('kaal'));
    var veld = document.querySelector('.begripin'); if(veld){ veld.focus(); try{ veld.setSelectionRange(pos, pos); }catch(x){} }
    return;
  }
  if(!e.target.classList || !e.target.classList.contains('zoekin')) return;
  zoekTerm = e.target.value; zoekActief = e.target;
  zetZoek(true);
});
document.addEventListener('focusin', function(e){
  if(!e.target.classList || !e.target.classList.contains('zoekin')) return;
  zoekActief = e.target;
  zetZoek(true);
});
document.addEventListener('click', function(e){
  if(!zoekOpen) return;
  if(e.target.closest && (e.target.closest('#zoekbalk') || e.target.closest('.zoekvak'))) return;
  zetZoek(false);
});
window.addEventListener('resize', function(){ if(zoekOpen) plaatsZoek(); });
document.addEventListener('keydown', function(e){
  /* Enter in een naamveld doet hetzelfde als de knop ernaast. */
  if(e.key === 'Enter' && document.activeElement && document.activeElement.id === 'intronaam'){
    e.preventDefault();
    var kIntro = document.querySelector('[data-intro="naam"]'); if(kIntro) kIntro.click();
    return;
  }
  if(e.key === 'Enter' && document.activeElement && document.activeElement.id === 'roepnaam'){
    e.preventDefault();
    var kNaam = document.querySelector('[data-naamopslaan]'); if(kNaam) kNaam.click();
    return;
  }
  if(e.key === 'Escape' && zoekOpen){ zetZoek(false); if(zoekActief) zoekActief.blur(); return; }
  if(e.key === 'Escape' && ladeOpen){ ladeOpen = false; renderChrome(); return; }
  if(S.scherm === 'flash' && S.flash && S.flash.pos < S.flash.lijst.length && !/input|textarea/i.test(document.activeElement.tagName)){
    var kn = null;
    if(e.key === ' ' || e.key === 'Enter'){ kn = S.flash.om ? null : '[data-flash="draai"]'; if(!S.flash.om){ e.preventDefault(); } }
    if(S.flash.om && e.key === '1') kn = '[data-flash="opnieuw"]';
    if(S.flash.om && e.key === '2') kn = '[data-flash="moeilijk"]';
    if(S.flash.om && e.key === '3') kn = '[data-flash="goed"]';
    if(S.flash.om && e.key === '4') kn = '[data-flash="makkelijk"]';
    if(kn){ var el = document.querySelector(kn); if(el){ el.click(); return; } }
  }

  if(e.key === 'Escape' && uitslagAan()){
    S.vIdx = S.ond.vragen.length - 1; render(); return;
  }
  if((e.key === 'f' || e.key === 'F') && (e.metaKey || e.ctrlKey)){
    var veld = Array.prototype.filter.call(document.querySelectorAll('.zoekin'), function(x){ return x.offsetParent; })[0];
    if(veld){ e.preventDefault(); veld.focus(); veld.select(); }
  }
});

/* ---------- de rondjes met een i ---------- */
var tipEl = document.getElementById('tip');
function hideTip(){ tipEl.hidden = true; }
/* Dezelfde bladwijzer als bij een begrip, maar dan achter een term in de
   leesstof. De stand wordt bij het opbouwen van de dia ingevuld, want de
   leesstof zelf weet niet wat jij bewaard hebt. */
function termBewaarHTML(k){
  var g = GLOS[k], aan = !!(S.bewaardBegrip && S.bewaardBegrip[k]);
  var naam = g ? g.t : k;
  return '<button class="term-bewaar' + (aan ? ' aan' : '') + '" data-tipbewaar="' + k + '" data-tipterm="1"'
    + ' aria-label="' + (aan ? 'Verwijder ' + naam + ' uit je bewaarde begrippen' : 'Bewaar ' + naam) + '"'
    + ' title="' + (aan ? 'Bewaard' : 'Bewaar dit begrip') + '">'
    + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">'
    + '<path d="M6.5 3.5 H17.5 V20.5 L12 15.8 L6.5 20.5 Z" fill="' + (aan ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
    + '</button>';
}
function termKnoppen(html){
  return String(html).replace(/<i data-termbewaar="([a-z0-9_-]+)"><\/i>/g, function(heel, k){
    return GLOS[k] ? termBewaarHTML(k) : '';
  });
}
function bewaarKnopHTML(k){
  var aan = !!(S.bewaardBegrip && S.bewaardBegrip[k]);
  return '<button class="tipbewaar' + (aan ? ' aan' : '') + '" data-tipbewaar="' + k + '"'
    + ' aria-label="' + (aan ? 'Verwijder dit begrip uit je bewaarde begrippen' : 'Bewaar dit begrip om later terug te kijken') + '"'
    + ' title="' + (aan ? 'Bewaard' : 'Bewaar dit begrip') + '">'
    + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">'
    + '<path d="M6.5 3.5 H17.5 V20.5 L12 15.8 L6.5 20.5 Z" fill="' + (aan ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
    + '</button>';
}
function toonTip(b){
  var g = (b.dataset.tipkort ? TIPS[b.dataset.tip] : null) || GLOS[b.dataset.tip] || TIPS[b.dataset.tip];
  if(!g){ hideTip(); return; }
  tipEl.dataset.van = b.dataset.tip;
  tipEl.innerHTML = '<b>' + g.t + '</b>' + g.d + bewaarKnopHTML(b.dataset.tip);
  tipEl.hidden = false;
  var zz = zoomNu();
  var r = b.getBoundingClientRect(), w = tipEl.offsetWidth, hh = tipEl.offsetHeight;
  var left = r.left / zz + rolX() + (r.width / zz) / 2 - w / 2;
  /* niet over de zijbalk heen: de tip blijft binnen het middenvlak */
  var rand = 12;
  var mid = document.getElementById('midden');
  if(mid){ var mr = mid.getBoundingClientRect(); if(mr.width > 0) rand = Math.max(12, mr.left / zz + rolX() + 2); }
  left = Math.max(rand, Math.min(left, document.documentElement.clientWidth - w - 12));
  var top = r.bottom / zz + rolY() + 9;
  if(r.bottom / zz + hh + 24 > vensterH() && r.top / zz - hh - 12 > 0) top = r.top / zz + rolY() - hh - 9;
  tipEl.style.left = left + 'px';
  tipEl.style.top = top + 'px';
}
document.addEventListener('click', function(e){
  /* de bewaarknop in de tip of in de begrippenlijst */
  var bw = e.target.closest ? e.target.closest('[data-tipbewaar]') : null;
  if(bw){
    e.preventDefault();
    var k = bw.dataset.tipbewaar;
    if(!S.bewaardBegrip) S.bewaardBegrip = {};
    if(S.bewaardBegrip[k]) delete S.bewaardBegrip[k]; else S.bewaardBegrip[k] = true;
    bewaar();
    if(bw.dataset.tipdash){ render(); return; }
    if(bw.dataset.tipterm){ bw.outerHTML = termBewaarHTML(k); return; }
    if(bw.dataset.tiplijst){
      /* alleen de begrippenkaart zelf hertekenen, zodat de pagina niet verspringt */
      var bk2 = document.querySelector('.paneel.begrippen');
      if(bk2) bk2.outerHTML = begrippenKaart(bk2.classList.contains('kaal')); else render();
      return;
    }
    bw.outerHTML = bewaarKnopHTML(k);
    return;
  }
  var b = e.target.closest ? e.target.closest('.info') : null;
  if(!b){ if(!(e.target.closest && e.target.closest('#tip'))) hideTip(); return; }
  e.preventDefault();
  /* op aanraakschermen opent de tik hem; staat hij al open, laat hem dan staan */
  if(tipEl.dataset.van === b.dataset.tip && !tipEl.hidden) return;
  toonTip(b);
}, true);
/* zweven boven het i-icoon laat de uitleg zien; weg ervan verbergt hem weer.
   Een korte vertraging geeft je de kans om naar de tip zelf te bewegen,
   bijvoorbeeld om het begrip te bewaren. */
var tipTimer = null;
function tipStraksDicht(){ clearTimeout(tipTimer); tipTimer = setTimeout(hideTip, 260); }
document.addEventListener('mouseover', function(e){
  if(!e.target.closest) return;
  var b = e.target.closest('.info');
  if(b){ clearTimeout(tipTimer); toonTip(b); return; }
  if(e.target.closest('#tip')) clearTimeout(tipTimer);
});
document.addEventListener('mouseout', function(e){
  if(!e.target.closest) return;
  if(e.target.closest('.info') || e.target.closest('#tip')) tipStraksDicht();
});
document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ hideTip(); plaatDicht(); } });
document.addEventListener('click', function(e){
  var vak = e.target.closest ? e.target.closest('#plaatuit') : null;
  if(vak){ plaatDicht(); return; }
  var pl = e.target.closest ? e.target.closest('#midden .vq-foto .vq-plaat') : null;
  if(pl) plaatOpen(pl);
});
document.addEventListener('keydown', function(e){
  if(e.key !== 'Enter' && e.key !== ' ') return;
  var pl = e.target.closest ? e.target.closest('#midden .vq-foto .vq-plaat') : null;
  if(pl){ e.preventDefault(); plaatOpen(pl); }
});
window.addEventListener('scroll', hideTip, {passive:true});
window.addEventListener('resize', hideTip);
window.addEventListener('resize', function(){ if(S.dicht) renderChrome(); });
var _hermeet = null;
window.addEventListener('resize', function(){
  var gewijzigd = beeldZoom();
  _slides = {};
  if(gewijzigd && !(S.scherm === 'onderdeel' && S.fase === 'lees')){
    clearTimeout(_hermeet);
    _hermeet = setTimeout(function(){ render(); }, 120);
    return;
  }
  if(S.scherm === 'onderdeel' && S.fase === 'lees'){
    clearTimeout(_hermeet);
    _hermeet = setTimeout(function(){ render(); }, 200);
  }
});

beeldZoom();
laad();
husselOpties();
instapBouw();
instapOver();
inhVerbind();
render();
naamOphalen();

/* Zwevend tabje: even spieken in de leerdoelen zonder je plek te verliezen. */
function ldLes(){
  if(S.scherm === 'onderdeel' && S.ond && S.ond.les) return S.ond.les;
  var lz = S.plek && S.plek._laatst, lc = lz && ondVan(lz);
  if(lc && lc.les && ldVanLes(lc.les)) return lc.les;
  for(var l=LESSEN.length-1; l>=0; l--) if(ldVanLes(LESSEN[l])) return LESSEN[l];
  return null;
}
function ldVanLes(L){
  var on = L.onderdelen || [];
  for(var i=0;i<on.length;i++) if(on[i].naam === 'Leerdoelen' && on[i].lees && on[i].lees.length) return on[i];
  return null;
}
function ldDoelOnd(){
  if(S.quiz || S.scherm === 'overzicht') return null;
  var L = ldLes(); if(!L) return null;
  var dz = ldVanLes(L); if(!dz) return null;
  if(S.scherm === 'onderdeel' && S.ond && S.ond.id === dz.id) return null;
  return dz;
}
function ldTab(){
  var oud = document.getElementById('ld-zweef'); if(oud) oud.remove();
  var dz = ldDoelOnd(); if(!dz){ S.ldOpen = false; return; }
  var tmp = document.createElement('div'); tmp.innerHTML = dz.lees[0].html || '';
  var re = tmp.querySelector('.vs-rechts'), inh = re ? re.innerHTML : '';
  var el = document.createElement('div'); el.id = 'ld-zweef'; if(S.ldOpen) el.className = 'open';
  el.innerHTML = '<button type="button" class="ld-tab" onclick="ldWissel()" aria-expanded="' + !!S.ldOpen + '">'
    + '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>'
    + '<span>Leerdoelen</span></button>'
    + '<div class="ld-achter" onclick="ldWissel(false)"></div>'
    + '<aside class="ld-paneel" aria-label="Leerdoelen"><div class="ld-paneel-kop"><span class="caps">' + dz.les.titel + '</span>'
    + '<button type="button" class="ld-dicht" onclick="ldWissel(false)" aria-label="Sluiten">&times;</button></div>'
    + '<div class="ld-paneel-in">' + inh + '</div>'
    + '<button type="button" class="ld-naar" onclick="S.ldOpen=false;gaNaar(\'' + dz.id + '\')">Naar de pagina Leerdoelen</button></aside>';
  document.body.appendChild(el);
  /* Onderdelen zonder eigen doelen (zoals de Inleiding) staan er ook in, bovenaan. */
  var eerste = el.querySelector('.ld-paneel-in .ld-groep'), ons = dz.les.onderdelen || [];
  if(eerste) for(var q=0; q<ons.length; q++){
    var oq = ons[q]; if(oq.naam !== 'Inleiding' || ondLeeg(oq)) continue;
    var pg = document.createElement('p'); pg.className = 'ld-groep'; pg.textContent = oq.naam;
    var ps = document.createElement('div'); ps.className = 'ld-inl-tekst'; ps.textContent = oq.sub || '';
    eerste.parentNode.insertBefore(pg, eerste); eerste.parentNode.insertBefore(ps, eerste);
  }
  ldMarkeer(el, dz.les);
  /* De doelen van het onderdeel waar je nu bent, krijgen een accent. */
  var gr = el.querySelectorAll('.ld-groep');
  for(var g=0; g<gr.length; g++) if(S.scherm === 'onderdeel' && S.ond && gr[g].textContent.trim().toLowerCase() === S.ond.naam.toLowerCase()){
    gr[g].classList.add('hier'); if(gr[g].nextElementSibling) gr[g].nextElementSibling.classList.add('hier');
  }
  try{ ldNu(el, dz); }catch(er){}
  /* Klik op een groep doelen: ga naar dat onderdeel. */
  var on = dz.les.onderdelen || [];
  for(var g2=0; g2<gr.length; g2++){
    var nm = gr[g2].textContent.trim().toLowerCase(), doel = null;
    for(var o=0; o<on.length; o++) if(on[o].naam.toLowerCase() === nm){ doel = on[o]; break; }
    if(!doel) continue;
    (function(id, els){
      for(var x=0; x<els.length; x++){ if(!els[x]) continue;
        els[x].classList.add('ld-klik'); els[x].setAttribute('role','link'); els[x].title = 'Ga naar dit onderdeel';
        els[x].addEventListener('click', function(){ S.ldOpen = false; ldBegin(id); });
      }
    })(doel.id, [gr[g2], gr[g2].nextElementSibling]);
  }
}
/* Hier ben je nu: altijd bovenaan het paneel, met de doelen van dit onderdeel gemarkeerd. */
function ldNu(el, dz){
  if(S.scherm !== 'onderdeel' || !S.ond || S.ond.les !== dz.les || S.ond.id === dz.id) return;
  var c = S.ond, html = (dz.lees[0] && dz.lees[0].html) || '', nrs = [];
  var i = html.indexOf("gaNaar('" + c.id + "')");
  if(i >= 0){ var m = /<span class="ond-doel">([^<]*)<\/span>/.exec(html.slice(i, i + 2000)); if(m) nrs = m[1].match(/\d+/g) || []; }
  var lis = el.querySelectorAll('.ld-lijst li');
  /* Zegt de stap zelf waar hij over gaat (oorzaken, pathofysiologie, behandeling)? Dan alleen dat doel. */
  var kop = (c.lees && c.lees[S.stap] && S.fase === 'lees') ? c.lees[S.stap].kop.toLowerCase() : '', woorden = ['oorza','pathofys','behandel','symptom'], fijn = [];
  for(var w=0; w<woorden.length; w++) if(kop.indexOf(woorden[w]) >= 0) for(var k2=0; k2<lis.length; k2++){
    var v2 = lis[k2].getAttribute('value'); if(v2 && nrs.indexOf(v2) >= 0 && lis[k2].textContent.toLowerCase().indexOf(woorden[w]) >= 0 && fijn.indexOf(v2) < 0) fijn.push(v2);
  }
  if(fijn.length) nrs = fijn.sort();
  if(!el.querySelector('.ld-groep.hier')) for(var k=0; k<lis.length; k++){ var v = lis[k].getAttribute('value'); if(v && nrs.indexOf(v) >= 0) lis[k].classList.add('ld-li-nu'); }
  var stapTxt = '';
  if(c.lees && c.lees.length && S.fase === 'lees' && c.lees[S.stap]) stapTxt = 'Stap ' + (S.stap + 1) + ' van ' + c.lees.length + ': ' + c.lees[S.stap].kop;
  var doelTxt = nrs.length ? 'Hoort bij doel ' + (nrs.length > 1 ? nrs.slice(0,-1).join(', ') + ' en ' + nrs[nrs.length-1] : nrs[0]) : '';
  var b = document.createElement('div'); b.className = 'ld-nu';
  var lab = document.createElement('span'); lab.className = 'ld-nu-lab'; lab.textContent = 'Hier ben je nu';
  var t = document.createElement('b'); t.textContent = c.naam;
  b.appendChild(lab); b.appendChild(t);
  [stapTxt, doelTxt].forEach(function(x){ if(!x) return; var sm = document.createElement('small'); sm.textContent = x; b.appendChild(sm); });
  var inn = el.querySelector('.ld-paneel-in'); if(inn) inn.insertBefore(b, inn.firstChild);
}
/* Vanuit de leerdoelen altijd naar het begin van dat onderdeel. */
function ldBegin(id){
  var c = ondVan(id); if(!c) return;
  if(S.plek) delete S.plek[id];
  gaNaar(id);
  if(c.lees && c.lees.length){ S.fase = 'lees'; S.stap = 0; S.deel = 0; render(); window.scrollTo({top:0}); }
}
function ldWissel(aan){
  S.ldOpen = (aan === undefined) ? !S.ldOpen : aan;
  var el = document.getElementById('ld-zweef'); if(!el) return;
  el.classList.toggle('open', S.ldOpen);
  el.querySelector('.ld-tab').setAttribute('aria-expanded', S.ldOpen);
}
document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && S.ldOpen) ldWissel(false); });
/* Doelen van een afgerond onderdeel krijgen een groen vinkje: voldaan. */
function ldMarkeer(root, L){
  if(!root || !L) return;
  var gr = root.querySelectorAll('.ld-groep');
  for(var g=0; g<gr.length; g++){
    var t = gr[g].textContent.replace('Voldaan','').trim().toLowerCase(), oc = null;
    for(var i=0;i<L.onderdelen.length;i++) if(L.onderdelen[i].naam.toLowerCase() === t) oc = L.onderdelen[i];
    var af = !!(oc && ndOndAf(oc)), lijst = gr[g].nextElementSibling;
    gr[g].classList.toggle('voldaan', af);
    if(lijst && lijst.classList.contains('ld-lijst')) lijst.classList.toggle('voldaan', af);
    if(af && !gr[g].querySelector('.ld-ok')) gr[g].insertAdjacentHTML('beforeend', '<span class="ld-ok"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Voldaan</span>');
  }
}
(function(){ var r0 = render; render = function(){ var x = r0.apply(this, arguments); try{ ldTab(); }catch(er){} try{ if(S.scherm === 'onderdeel' && S.ond && S.ond.naam === 'Leerdoelen') ldMarkeer(document.querySelector('.leesvlak'), S.ond.les); }catch(er){} return x; }; })();
try{ ldTab(); }catch(er){}
try{ profVerbind(); }catch(er){}

/* Tabbladen binnen een leesslide: wissel tussen twee groepen begrippen. */
function ndlTab(b, n){
  var w = b.closest('.ndl-links'); if(!w) return;
  var ks = w.querySelectorAll('.ndl-tabk'), ps = w.querySelectorAll('.ndl-paneel');
  for(var i=0;i<ks.length;i++){ ks[i].classList.toggle('aan', i === n); }
  for(var j=0;j<ps.length;j++){ ps[j].classList.toggle('aan', j === n); }
}
