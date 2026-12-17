/* Alle lessen met hun onderdelen, leerdoelen en banners. */
var LESSEN = [

{ nr:0, start:true, beeld:'img/long.png', eigenblok:true,
  titel:'Longen en Gaswisseling', banner:'img/banners/longen-en-gaswisseling.webp',
  sub:'Van de lucht in de longen tot de verbranding in de cel: waar het tekort kan ontstaan',
  bron:[
    'Hoorcollege Respiratie 1'
  ],
  leerdoelen:[
    "De definities van Ventilatie, Perfusie en Diffusie uitleggen",
    "De anatomische structuren van het respiratoire membraan benoemen",
    "Vier typen stoornissen van het respiratoire membraan beschrijven",
    "Oorzaken van een verstoorde diffusie over het respiratoire membraan kunnen verklaren",
    "Uitleggen hoe de Ventilatie en Perfusie ratio tot stand komt",
    "Vier soorten mechanismen beschrijven om homostage te behouden in de Ventilatie – Perfusie ratio",
    "Veel voorkomende pathologie die een verstoring in de Ventilatie – Perfusie verhouding veroorzaken kunnen verklaren"
  ],
  onderdelen:[
    {id:'i0doel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'cel', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'c1lich', naam:'Basis: Het Lichaam Beschrijven', sub:'Homeostase, vlakken, richtingen, organische stoffen en DNA', icoon:'cel', soort:'gemengd', plan:['Homeostase', 'Vlakken en Richtingen', 'Organische Verbindingen en DNA'], leestitel:'Basis: Het Lichaam Beschrijven', lees:[], vragen:[]},
    {id:'c1ziek', naam:'Basis: Van Ziekte Tot Behandeling', sub:'Epidemiologie, etiologie, pathogenese, diagnostiek en behandeling', icoon:'cel', soort:'gemengd', plan:['Epidemiologie, Etiologie en Pathogenese', 'Diagnostiek', 'Behandeling en Ziektebeloop'], leestitel:'Basis: Van Ziekte Tot Behandeling', lees:[], vragen:[]},
    {id:'vpinl', naam:'Inleiding', sub:'Ventilatie, diffusie en perfusie: de drie stappen naar het bloed', icoon:'cel', soort:'gemengd', plan:['Drie Stappen naar het Bloed', 'Van Buitenlucht naar Bloed'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'vpana', naam:'Anatomie: Het Respiratoire Membraan', sub:'Longblaasje, haarvat en de lagen daartussen', icoon:'cel', soort:'gemengd', plan:['Longblaasje en Haarvat', 'De Lagen van het Membraan'], leestitel:'Anatomie: Het Respiratoire Membraan', lees:[], vragen:[]},
    {id:'vpdif', naam:'Fysiologie: Diffusie', sub:'De vier factoren die de diffusie bepalen', icoon:'cel', soort:'gemengd', plan:['Wat Bepaalt de Diffusie?', 'Diffusie bij Rust en Inspanning'], leestitel:'Fysiologie: Diffusie', lees:[], vragen:[]},
    {id:'vpmem', naam:'Pathologie: Stoornissen van het Membraan', sub:'Vier typen stoornissen en hun oorzaken', icoon:'cel', soort:'gemengd', plan:['Vier Typen Stoornissen', 'Oorzaken Verklaren'], leestitel:'Pathologie: Stoornissen van het Membraan', lees:[], vragen:[]},
    {id:'vpvq', naam:'Fysiologie: De Ventilatie-Perfusieratio', sub:'Hoe lucht en bloed op elkaar passen', icoon:'cel', soort:'gemengd', plan:['Hoe de Ratio Ontstaat', 'Boven en Onder in de Long'], leestitel:'Fysiologie: De Ventilatie-Perfusieratio', lees:[], vragen:[]},
    {id:'vphom', naam:'Regulatie: Vier Mechanismen', sub:'Hoe de long de balans tussen lucht en bloed bewaart', icoon:'cel', soort:'gemengd', plan:['Zo Houdt de Long de Balans', 'Als de Mechanismen Tekortschieten'], leestitel:'Regulatie: Vier Mechanismen', lees:[], vragen:[]},
    {id:'vppath', naam:'Pathologie: Verstoorde V/Q', sub:'Shunt, dode ruimte en veel voorkomende ziekten', icoon:'cel', soort:'gemengd', plan:['Shunt en Dode Ruimte', 'Veel Voorkomende Ziektebeelden'], leestitel:'Pathologie: Verstoorde V/Q', lees:[], vragen:[]},
    {id:'curve', naam:'Zuurstof Dissociatiecurve', sub:'Hoe hemoglobine zuurstof vasthoudt en loslaat, en wat de curve verschuift', icoon:'cel', soort:'gemengd',
     plan:[
       'Zelf proberen: de dissociatiecurve',
       'De P50: het getal onder de curve'
     ],
     leestitel:'Zuurstof Dissociatiecurve', lees:[], vragen:[]},
    {id:'hypoxie', naam:'Vormen van Hypoxie', sub:'Hypoxemisch, ischemisch, anemisch en histotoxisch naast elkaar', icoon:'cel', soort:'gemengd',
     plan:[
       'Wat hypoxie is, en het verschil met hypoxemie',
       'De vier vormen van hypoxie naast elkaar',
       'Waar elke vorm in het leerpad terugkomt'
     ],
     leestitel:'Vormen van Hypoxie', lees:[], vragen:[]},
    {id:'symp', naam:'Symptomen', sub:'Zuurstoftekort aflezen aan de pati&euml;nt', icoon:'hart', soort:'gemengd',
     plan:[
       'De vroege tekenen: RATT',
       'De late tekenen: BEDC'
     ],
     leestitel:'Symptomen', lees:[], vragen:[]},
    {id:'oedeem', naam:'Oedeem', sub:'Vocht waar het niet hoort, en wat dat met de gaswisseling doet', icoon:'cel', soort:'gemengd',
     plan:[
       'Waarom vocht uit een vat loopt',
       'De vier oorzaken naast elkaar',
       'Van longoedeem naar een shunt'
     ],
     leestitel:'Oedeem', lees:[], vragen:[]}
  ]},

{ nr:1,
  titel:'Hypoxemische Hypoxie', banner:'img/banners/hypoxemische-hypoxie.webp',
  sub:'Er komt te weinig zuurstof in het bloed',
  bron:[
    'Hoorcollege Respiratie 1'
  ],
  leerdoelen:[
    "De anatomische structuren van de luchtwegen (Airway) benoemen",
    "Het verschil tussen hypoxie en hypoxemie toelichten",
    "De fysiologie van obstructieve en restrictieve luchtweg aandoeningen uitleggen",
    "De werking van veel gebruikte behandelingen van obstructieve en restrictieve luchtweg aandoeningen verklaren"
  ],
  onderdelen:[
    {id:'hhdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'long', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'hhinl', naam:'Inleiding', sub:'Hypoxie en hypoxemie, en de weg van de zuurstof', icoon:'long', soort:'gemengd', plan:['Hypoxie en Hypoxemie', 'Hypoxie Herkennen', 'De Weg van de Zuurstof'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'hhana', naam:'Anatomie van de Luchtwegen', sub:'Van neus tot longblaasje', icoon:'long', soort:'gemengd', plan:['Bovenste Luchtwegen', 'Onderste Luchtwegen', 'Longen, Longkwabben en Longblaasjes'], leestitel:'Anatomie van de Luchtwegen', lees:[], vragen:[]},
    {id:'hyp', naam:'Longfunctie', sub:'Van ademteug tot gaswisseling: hoe de long werkt en waar het misgaat', icoon:'long', soort:'gemengd',
     plan:[
       'De luchtwegen, de blaasjes, het haarvat en het vlies ertussen',
       'Ventilatie, diffusie en perfusie, het zuur-base-evenwicht en de dissociatiecurve',
       'De vier vormen en het zuurstof geven'
     ],
     leestitel:'Longfunctie', lees:[], vragen:[]},
    {id:'chemo', naam:'Ademhalingsregulatie', sub:'Wie meet het zuur en de zuurstof, en wat doet de ademhaling daarmee', icoon:'long', soort:'gemengd',
     plan:[
       'Waar de centrale en de perifere chemoreceptoren liggen',
       'Welke prikkel elk van de twee oppikt',
       'Wat er met de ventilatie gebeurt als ze vuren'
     ],
     leestitel:'Ademhalingsregulatie', lees:[], vragen:[]},
    {id:'vq', naam:'V/Q-mismatch', sub:'Bloed zonder lucht, lucht zonder bloed, en alles wat ertussen ligt', icoon:'long', soort:'gemengd',
     plan:[
       'De V/Q-verhouding in een gezond stukje long',
       'Shunt, lage V/Q en dode ruimte naast elkaar',
       'Wat extra zuurstof wel en niet oplost'
     ],
     leestitel:'Shunt of dode ruimte', lees:[], vragen:[]},
    {id:'hhoorz', naam:'Oorzaken van Hypoxemische Hypoxie', sub:'Grote hoogte, diffusie en een pneumothorax', icoon:'long', soort:'gemengd', plan:['Drie Oorzaken', 'Grote Hoogte', 'Diffusie: Pneumonie, Longoedeem en Emfyseem', 'Pneumothorax'], leestitel:'Oorzaken van Hypoxemische Hypoxie', lees:[], vragen:[]},
    {id:'hhobres', naam:'Obstructief en Restrictief', sub:'COPD, astma en een stijve long', icoon:'long', soort:'gemengd', plan:['Twee Soorten Longziekten', 'Longfunctie Meten', 'COPD', 'Astma', 'Restrictieve Longziekten'], leestitel:'Obstructief en Restrictief', lees:[], vragen:[]},
    {id:'hhbeh', naam:'Behandeling', sub:'Zuurstof, medicijnen en de oorzaak aanpakken', icoon:'long', soort:'gemengd', plan:['Zuurstof Geven', 'Zuurstof bij COPD', 'Medicijnen bij Obstructie', 'Behandeling per Oorzaak'], leestitel:'Behandeling', lees:[], vragen:[]}
  ]},


{ nr:2,
  titel:'Ischemische Hypoxie', banner:'img/banners/ischemische-hypoxie.webp',
  opdrachtKop:true,
  sub:'Het bloed komt niet op zijn bestemming',
  bron:[
    'Hoorcollege Respiratie 2'
  ],
  leerdoelen:[
    "De oorzaken van ischemische benoemen die hypoxie kunnen veroorzaken",
    "De noodzaak van zuurstoftransport naar de weefsels verklaren",
    "De rol van zuurstof zuurstoftekort bij cel schade uitleggen",
    "De behandeling van hypoxische ischemie uitleggen"
  ],
  onderdelen:[
    {id:'ihdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'hart', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'ihinl', naam:'Inleiding', sub:'Van hypoxemische naar ischemische hypoxie', icoon:'hart', soort:'gemengd', plan:['Herhaling: Hypoxemische Hypoxie', 'Wat is Ischemie?', 'Lokaal of in het Hele Lichaam'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'ihana', naam:'Anatomie: Hart en Vaten', sub:'De bloedsomloop, de vaatwand en de kransslagaders', icoon:'hart', soort:'gemengd', plan:['De Bloedsomloop', 'Slagaders, Haarvaten en Aders', 'De Kransslagaders'], leestitel:'Anatomie: Hart en Vaten', lees:[], vragen:[]},
    {id:'ihfys', naam:'Fysiologie: Zuurstof naar de Weefsels', sub:'Waarom transport nodig is, het zuurstofaanbod en de doorstroming', icoon:'hart', soort:'gemengd', plan:['Waarom Zuurstoftransport Nodig is', 'Het Zuurstofaanbod', 'Doorstroming Regelen', 'Zuurstof Afgeven aan het Weefsel'], leestitel:'Fysiologie: Zuurstof naar de Weefsels', lees:[], vragen:[]},
    {id:'oorzaken', naam:'Oorzaken', sub:'Occlusie of onvoldoende circulatie: twee manieren waarop de aanvoer hapert', icoon:'hart', soort:'gemengd',
     plan:[
       'De twee oorzaken van ischemische hypoxie naast elkaar',
       'De driehoek van Virchow: vaatwandschade, stase en samenstelling'
     ],
     leestitel:'Oorzaken', lees:[], vragen:[]},
    {id:'ihpath', naam:'Pathologie: Van Ischemie tot Celschade', sub:'Wat er in de cel gebeurt, infarct en ziektebeelden', icoon:'hart', soort:'gemengd', plan:['Wat er in de Cel Gebeurt', 'Omkeerbaar of Onomkeerbaar', 'Ziektebeelden door Ischemie'], leestitel:'Pathologie: Van Ischemie tot Celschade', lees:[], vragen:[]},
    {id:'beh', naam:'Behandeling', sub:'Het vat weer open en de pomp ondersteund: de aanvoer herstellen', icoon:'hart', soort:'gemengd',
     plan:[
       'Waarom extra zuurstof hier weinig doet',
       'Behandeling bij occlusie en bij onvoldoende circulatie',
       'Preventie langs de driehoek van Virchow'
     ],
     leestitel:'Behandeling', lees:[], vragen:[]},
    {id:'ihbeh', naam:'Behandeling in de Praktijk', sub:'Tijd is weefsel, medicijnen en verpleegkundige zorg', icoon:'hart', soort:'gemengd', plan:['Tijd is Weefsel', 'Medicijnen bij Ischemie', 'Zuurstof en Verpleegkundige Zorg'], leestitel:'Behandeling in de Praktijk', lees:[], vragen:[]}
  ]},

{ nr:3,
  titel:'Anemische Hypoxie', banner:'img/banners/anemische-hypoxie.webp',
  sub:'De dragers schieten tekort',
  bron:[
    'Hoorcollege Respiratie 2'
  ],
  leerdoelen:[
    "Vormen anemie benoemen die hypoxie kunnen veroorzaken",
    "De fysiologie uitleggen van zuurstof transport van de longen naar de weefsels",
    "De behandeling van anemie verklaren"
  ],
  onderdelen:[
    {id:'andoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'cel', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'aninl', naam:'Inleiding', sub:'Wat anemische hypoxie is en de vier typen op een rij', icoon:'cel', soort:'gemengd', plan:['Wat is Anemische Hypoxie?'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'anem', naam:'Rode bloedcellen', sub:'Van beenmerg tot milt: hoe de zuurstofdragers ontstaan, werken en weer verdwijnen', icoon:'cel', soort:'gemengd',
     plan:[
       'Wat anemie is, en waarom het zuurstoftekort geeft',
       'Aanmaak in het beenmerg en de rol van EPO',
       'De drie bouwstoffen die het beenmerg nodig heeft',
       'Hemoglobine, en de afbraak in de milt'
     ],
     leestitel:'Rode bloedcellen', lees:[], vragen:[]},
    {id:'anfys', naam:'Fysiologie: Zuurstoftransport', sub:'Van long naar weefsel: opgelost, gebonden en de dissociatiecurve', icoon:'cel', soort:'gemengd', plan:['Opgelost en Gebonden', 'Het Zuurstofgehalte', 'De Dissociatiecurve'], leestitel:'Fysiologie: Zuurstoftransport', lees:[], vragen:[]},
    {id:'anemoorz', naam:'Oorzaken', sub:'Aanmaak, verlies of afbraak: drie manieren waarop het misgaat, en hoe het MCV ze uit elkaar houdt', icoon:'cel', soort:'gemengd',
     plan:[
       'Verminderde aanmaak, bloedverlies en versnelde afbraak',
       'De indeling op celgrootte: microcytair, normocytair en macrocytair'
     ],
     leestitel:'Oorzaken', lees:[], vragen:[]},
    {id:'anemsymp', naam:'Symptomen', sub:'Wat je ziet als de weefsels tekortkomen, en hoe het lichaam probeert bij te sturen', icoon:'hart', soort:'gemengd',
     plan:[
       'De klachten per orgaansysteem',
       'Hoe het lichaam compenseert'
     ],
     leestitel:'Symptomen', lees:[], vragen:[]},
    {id:'sikkelcel', naam:'Sikkelcelanemie', sub:'Als hemoglobine de verkeerde vorm krijgt: stijve cellen, verstopte vaten en pijncrises', icoon:'cel', soort:'gemengd',
     plan:[
       'De mutatie en hemoglobine S',
       'Vaso-occlusie, pijncrises en icterus',
       'De complicaties op de lange termijn'
     ],
     leestitel:'Sikkelcelanemie', lees:[], vragen:[]},
    {id:'anbeh', naam:'Behandeling van Anemie', sub:'IJzer, B12, foliumzuur, EPO, transfusie en sikkelcel', icoon:'cel', soort:'gemengd', plan:['De Oorzaak Bepaalt de Behandeling', 'Bloedtransfusie', 'Behandeling bij Sikkelcelanemie'], leestitel:'Behandeling van Anemie', lees:[], vragen:[]}
  ]},

{ nr:4,
  titel:'Histotoxische Hypoxie', banner:'img/banners/histotoxische-hypoxie.webp',
  sub:'De cel kan de zuurstof niet gebruiken',
  bron:[
    'Hoorcollege Respiratie 2'
  ],
  leerdoelen:[
    "Hypoxie verklaren bij cyanide vergiftiging en koolstofmonoxide vergiftiging",
    "De observaties bij cyanide en koolstofmonoxide vergiftiging verklaren",
    "De behandeling bij cyanide en koolstofmonoxide vergiftiging uitleggen"
  ],
  onderdelen:[
    {id:'hxdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'cel', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'hxinl', naam:'Inleiding', sub:'Wat histotoxische hypoxie is: twee giffen bij één brand', icoon:'cel', soort:'gemengd', plan:['Wat is Histotoxische Hypoxie?'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'histotox', naam:'Celademhaling', sub:'Wat er misgaat als de zuurstof wel aankomt maar niet verbrand wordt', icoon:'cel', soort:'gemengd',
     plan:[
       'De cel en het mitochondrion',
       'Herkennen aan meter en lab',
       'Cyanide, koolmonoxide en zuurstof'
     ],
     leestitel:'Celademhaling', lees:[], vragen:[]},
    {id:'hxco', naam:'Koolmonoxide', sub:'Hoe koolmonoxide het hemoglobine en de cel bezet', icoon:'cel', soort:'gemengd', plan:['Hoe Koolmonoxide Hypoxie Geeft'], leestitel:'Koolmonoxide', lees:[], vragen:[]},
    {id:'hxcn', naam:'Cyanide', sub:'Hoe cyanide de energiecentrale van de cel stillegt', icoon:'cel', soort:'gemengd', plan:['Hoe Cyanide de Cel Blokkeert'], leestitel:'Cyanide', lees:[], vragen:[]},
    {id:'histoxoorz', naam:'Oorzaken en symptomen', sub:'Welk teken hoort bij welke oorzaak na een brand', icoon:'cel', soort:'gemengd',
     plan:[
       'De drie oorzaken naast elkaar',
       'Wat je meet en wat je ziet'
     ],
     leestitel:'Oorzaken en symptomen', lees:[], vragen:[]},
    {id:'hxobs', naam:'Observaties', sub:'Wat je ziet en meet bij koolmonoxide en cyanide', icoon:'cel', soort:'gemengd', plan:['Observaties bij Koolmonoxide', 'Observaties bij Cyanide', 'Het Verschil Meten'], leestitel:'Observaties', lees:[], vragen:[]},
    {id:'hxbeh', naam:'Behandeling', sub:'Zuurstof, hyperbare zuurstof en het antidotum', icoon:'cel', soort:'gemengd', plan:['Behandeling bij Koolmonoxide', 'Behandeling bij Cyanide'], leestitel:'Behandeling', lees:[], vragen:[]}
  ]},

{ nr:5, beeld:'img/hart.png', eigenblok:true,
  titel:'Hart en Circulatie', banner:'img/banners/hart-en-circulatie.webp',
  sub:'De pomp achter de aanvoer: bouw, werking en wat er misgaat',
  bron:[],
  leerdoelen:[
    "De bloedsomloop aan de hand van de 'law of eight' beschrijven",
    'Uitleggen welke factoren invloed hebben op de pompfunctie van het hart',
    'Uitleggen welke factoren invloed hebben op de veneuze terugstroom',
    'Uitleggen welke factoren invloed hebben op de arteriële distributie',
    'De invloed van de microcirculatie op de bloeddruk beschrijven'
  ],
  onderdelen:[
    {id:'hcdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'hart3d', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
{id:'bloeddruk', naam:'Waarom bestaat bloeddruk?', sub:'Wat de cel nodig heeft, en de twee formules erachter', icoon:'druk', soort:'gemengd',
     plan:[
       'De vraag en de leerdoelen',
       'De aanvoer naar de cel',
       'De capillaire triade',
       'De twee formules',
       'Schuif aan de bloeddruk',
       'Wat betekent dit aan het bed?'
     ],
     leestitel:'Waarom bestaat bloeddruk?', lees:[], vragen:[]},
    {id:'hartbouw', naam:'Bouw van het hart', sub:'Vier holtes, vier kleppen en twee bloedsomlopen', icoon:'hart3d', soort:'gemengd',
     plan:[
       'Twee pompen in een huis',
       'De kleppen',
       'De kransslagaders'
     ],
     leestitel:'Bouw van het hart', lees:[], vragen:[]},
    {id:'kleppen', naam:'De hartkleppen', sub:'Vijf schermen: waar ze zitten en hoe ze werken', icoon:'hart', soort:'gemengd',
     plan:[
       'Kleppen en drukverschillen',
       'Vier kleppen, twee soorten',
       'Hoe werken AV-kleppen?',
       'Hoe werken de uitgangskleppen?',
       'Controleer je kennis'
     ],
     leestitel:'De hartkleppen', lees:[], vragen:[]},
    {id:'hcload', naam:'Preload en Afterload', sub:'Vulling en weerstand: wat ze doen met het slagvolume en wat er misgaat', icoon:'hart3d', soort:'gemengd',
     plan:['Wat Is Preload?', 'Wat Is Afterload?', 'Preload, Afterload en Contractiliteit', 'Te Leeg, Te Vol, Te Nauw, Te Wijd'],
     leestitel:'Preload en Afterload', lees:[], vragen:[]},
    {id:'hcpath', naam:'Pathologie: Kleppen en Kransslagaders', sub:'Stenose, insufficiëntie, angina pectoris en het hartinfarct', icoon:'hart3d', soort:'gemengd', plan:['Klepstenose en Klepinsufficiëntie', 'Kransslagaders: Van Atherosclerose Tot Infarct'], leestitel:'Pathologie: Kleppen en Kransslagaders', lees:[], vragen:[]}
  ]},

{ nr:6, lesnr:6,
  titel:'Bloeddruk', icoon:'meter', banner:'img/banners/bloeddruk.webp', bannertitel:'Bloeddruk',
  sub:'Circulatie: hoe de bloeddruk ontstaat en wordt geregeld',
  bron:[],
  leerdoelen:["De bloedsomloop aan de hand van de 'law of eight' beschrijven","Uitleggen welke factoren invloed hebben op de pompfunctie van het hart","Uitleggen welke factoren invloed hebben op de veneuze terugstroom","Uitleggen welke factoren invloed hebben op de arteriële distributie","De invloed van de microcirculatie op de bloeddruk beschrijven"],
  onderdelen:[
    {id:'bddoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'meter', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'bdinl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'meter', soort:'gemengd', plan:['Wat is bloeddruk?', 'Waar hangt de bloeddruk van af?'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'bdsom', naam:'De bloedsomloop', sub:'Twee circulaties, de vaatwand en de law of eight', icoon:'meter', soort:'gemengd', plan:['Twee circulaties', 'De opbouw van de vaatwand', 'De law of eight'], leestitel:'De bloedsomloop', lees:[], vragen:[]},
    {id:'bdpomp', naam:'De pompfunctie van het hart', sub:'Bouw van het hart, hoe het pompt en wat er mis kan gaan', icoon:'meter', soort:'gemengd', plan:['Bouw van het hart', 'Hoe het hart pompt', 'Pompfunctiestoornissen en bewaking'], leestitel:'De pompfunctie van het hart', lees:[], vragen:[]},
    {id:'bdven', naam:'Veneuze terugstroom en preload', sub:'Terugstroom naar het hart en het Frank-Starlingmechanisme', icoon:'meter', soort:'gemengd', plan:['Wat is veneuze terugstroom?', 'Het Frank-Starlingmechanisme', 'Bewaking van het veneuze vaatstelsel'], leestitel:'Veneuze terugstroom en preload', lees:[], vragen:[]},
    {id:'bdart', naam:'Arteriële distributie en afterload', sub:'Vaatweerstand, stoornissen en de regeling van de bloeddruk', icoon:'meter', soort:'gemengd', plan:['Afterload en vaatweerstand', 'Functiestoornissen van de arteriële circulatie', 'De bloeddruk regelen'], leestitel:'Arteriële distributie en afterload', lees:[], vragen:[]},
    {id:'bdmicro', naam:'De microcirculatie', sub:'Haarvaten, autoregulatie en bewaking per orgaan', icoon:'meter', soort:'gemengd', plan:['Drie vormen van microcirculatie', 'Autoregulatie', 'Bewaking van de microcirculatie'], leestitel:'De microcirculatie', lees:[], vragen:[]},
    {id:'bdpath', naam:'Hoge en lage bloeddruk', sub:'Hypertensie en hypotensie', icoon:'meter', soort:'gemengd', plan:['Hypertensie', 'Hypotensie'], leestitel:'Hoge en lage bloeddruk', lees:[], vragen:[]}
  ]},
{ nr:7, lesnr:7,
  titel:'Hartfalen', icoon:'hart', banner:'img/banners/hartfalen.webp', bannertitel:'Hartfalen',
  sub:'Circulatie: wanneer het hart niet genoeg pompt',
  bron:[],
  leerdoelen:["De oorzaken van hartfalen benoemen","Systolisch en diastolisch hartfalen beschrijven","De oorzaken en pathofysiologie van hartfalen uitleggen","De symptomen van hartfalen beschrijven","De behandelingen van hartfalen benoemen"],
  onderdelen:[
    {id:'hfdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'hart', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'hfinl', naam:'Inleiding', sub:'Wat is hartfalen en hoe pompt het hart?', icoon:'hart', soort:'gemengd', plan:['Wat is Hartfalen?', 'De Pompfunctie in het Kort'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'hfaf', naam:'Anatomie en Fysiologie: Het Gezonde Hart', sub:'Twee pompen, het hartminuutvolume en hoe het lichaam het hart regelt', icoon:'hart', soort:'gemengd', plan:['Bouw: Twee Pompen Achter Elkaar', 'Werking: Hartminuutvolume en Regeling'], leestitel:'Anatomie en Fysiologie: Het Gezonde Hart', lees:[], vragen:[]},
    {id:'hfoorz', naam:'Oorzaken van Hartfalen', sub:'Zes oorzaken en wat er gebeurt na een hartinfarct', icoon:'hart', soort:'gemengd', plan:['Zes Oorzaken', 'Na een Hartinfarct'], leestitel:'Oorzaken van Hartfalen', lees:[], vragen:[]},
    {id:'hfsysdia', naam:'Systolisch en Diastolisch Hartfalen', sub:'De ejectiefractie, pompen of vullen', icoon:'hart', soort:'gemengd', plan:['De Ejectiefractie', 'Pompen of Vullen?'], leestitel:'Systolisch en Diastolisch Hartfalen', lees:[], vragen:[]},
    {id:'hfpath', naam:'Pathofysiologie', sub:'Links en rechts, vooruit en achteruit, compensatie', icoon:'hart', soort:'gemengd', plan:['Links en Rechts, Vooruit en Achteruit', 'Het Lichaam Compenseert'], leestitel:'Pathofysiologie', lees:[], vragen:[]},
    {id:'hfsym', naam:'Symptomen en Diagnose', sub:'Klachten herkennen en verklaren, onderzoek', icoon:'hart', soort:'gemengd', plan:['Symptomen Herkennen', 'Diagnose'], leestitel:'Symptomen en Diagnose', lees:[], vragen:[]},
    {id:'hfbeh', naam:'Behandeling', sub:'Vier pijlers, medicatie en adviezen', icoon:'hart', soort:'gemengd', plan:['Vier Pijlers', 'Medicatie en Adviezen Uitgelegd'], leestitel:'Behandeling', lees:[], vragen:[]}
  ]},
{ nr:8, lesnr:8,
  titel:'Cardiogene en Hypovolemische Shock', icoon:'druk', banner:'img/banners/cardiogene-en-hypovolemische-shock.webp', bannertitel:'Cardiogene en\nHypovolemische Shock',
  sub:'Circulatie: Shock door pompfalen of volumetekort',
  bron:[],
  leerdoelen:["De oorzaken van cardiogene Shock en Hypovolemische Shock benoemen","De pathofysiologie van cardiogene Shock en Hypovolemische Shock beschrijven","De behandelingen van cardiogene Shock en Hypovolemische Shock uitleggen"],
  onderdelen:[
    {id:'shcvdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'druk', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'shcvinl', naam:'Inleiding', sub:'Wat is Shock en hoe verloopt het?', icoon:'druk', soort:'gemengd', plan:['Wat is Shock?', 'De Fasen van Shock'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'shcvaf', naam:'Anatomie en Fysiologie: Bloedvolume en Compensatie', sub:'Waar het bloed zit en hoe het lichaam de bloeddruk bewaakt', icoon:'druk', soort:'gemengd', plan:['Waar Zit het Bloed en Vocht?', 'Hoe het Lichaam de Bloeddruk Bewaakt'], leestitel:'Anatomie en Fysiologie: Bloedvolume en Compensatie', lees:[], vragen:[]},
    {id:'shcvcard', naam:'Cardiogene Shock', sub:'Oorzaken, pathofysiologie, herkennen en behandelen', icoon:'druk', soort:'gemengd', plan:['Oorzaken van Cardiogene Shock', 'Pathofysiologie van Cardiogene Shock', 'Cardiogene Shock Herkennen', 'Behandeling van Cardiogene Shock'], leestitel:'Cardiogene Shock', lees:[], vragen:[]},
    {id:'shcvhypo', naam:'Hypovolemische Shock', sub:'Oorzaken, pathofysiologie, bloedverlies en behandelen', icoon:'druk', soort:'gemengd', plan:['Oorzaken van Hypovolemische Shock', 'Pathofysiologie van Hypovolemische Shock', 'Klassen van Bloedverlies', 'Behandeling van Hypovolemische Shock'], leestitel:'Hypovolemische Shock', lees:[], vragen:[]},
    {id:'shcvvip', naam:'De VIP-Behandeling', sub:'Ventilatie, infusie en pompkracht', icoon:'druk', soort:'gemengd', plan:['Ventilatie, Infusie en Pompkracht'], leestitel:'De VIP-Behandeling', lees:[], vragen:[]},
    {id:'shcvvgl', naam:'Twee Vormen Vergeleken', sub:'Wat is gelijk en wat is anders?', icoon:'druk', soort:'gemengd', plan:['Cardiogeen en Hypovolemisch'], leestitel:'Twee Vormen Vergeleken', lees:[], vragen:[]}
  ]},
{ nr:9, lesnr:9,
  titel:'Obstructieve Shock', icoon:'vat', banner:'img/banners/obstructieve-shock.webp', bannertitel:'Obstructieve\nShock',
  sub:'Circulatie: Shock doordat de bloedstroom wordt geblokkeerd',
  bron:[],
  leerdoelen:["De oorzaken van obstructieve Shock benoemen","De pathofysiologie van obstructieve Shock beschrijven","De behandelingen van obstructieve Shock uitleggen"],
  onderdelen:[
    {id:'shobdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'vat', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'shobinl', naam:'Inleiding', sub:'Wat is obstructieve Shock en waar zit de blokkade?', icoon:'vat', soort:'gemengd', plan:['Wat is Obstructieve Shock?', 'De Anatomie: Waar Zit de Blokkade?'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'shobtamp', naam:'Harttamponade', sub:'Vocht rond het hart: oorzaken, herkennen en behandelen', icoon:'vat', soort:'gemengd', plan:['Oorzaken en Pathofysiologie', 'Herkennen en Behandelen'], leestitel:'Harttamponade', lees:[], vragen:[]},
    {id:'shobpnx', naam:'Spanningspneumothorax', sub:'Lucht onder druk in de borstholte', icoon:'vat', soort:'gemengd', plan:['Oorzaken en Pathofysiologie', 'Herkennen en Behandelen'], leestitel:'Spanningspneumothorax', lees:[], vragen:[]},
    {id:'shobemb', naam:'Longembolie', sub:'Een stolsel in de longslagader', icoon:'vat', soort:'gemengd', plan:['Oorzaken en Pathofysiologie', 'Herkennen en Behandelen'], leestitel:'Longembolie', lees:[], vragen:[]},
    {id:'shobvgl', naam:'Drie Vormen Vergeleken', sub:'Wat is gelijk en wat is anders?', icoon:'vat', soort:'gemengd', plan:['Tamponade, Pneumothorax en Longembolie'], leestitel:'Drie Vormen Vergeleken', lees:[], vragen:[]}
  ]},
{ nr:10, lesnr:10,
  titel:'Distributieve Shock', icoon:'curve', banner:'img/banners/distributieve-shock.webp', bannertitel:'Distributieve\nShock',
  sub:'Circulatie: Shock door verwijde vaten',
  bron:[],
  leerdoelen:["De oorzaken van distributieve Shock benoemen","De pathofysiologie van distributieve Shock beschrijven","De behandelingen van distributieve Shock uitleggen"],
  onderdelen:[
    {id:'shdidoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'curve', soort:'gemengd', plan:['Waar deze les over gaat en wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'shdiinl', naam:'Inleiding', sub:'Wat is Shock en wat maakt hem distributief?', icoon:'curve', soort:'gemengd', plan:['Wat is Shock?', 'Wat is Distributieve Shock?'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'shdivat', naam:'De Vaten en de Bloeddruk', sub:'Vaatwand, vaattonus, lekkende haarvaten en wat er misgaat', icoon:'curve', soort:'gemengd', plan:['De Vaatwand en de Vaattonus', 'Lekkende Haarvaten', 'Wat er Misgaat: de Pathofysiologie'], leestitel:'De Vaten en de Bloeddruk', lees:[], vragen:[]},
    {id:'shdisep', naam:'Septische Shock', sub:'Infectie, ontspoorde afweer, SIRS en SOFA, behandeling', icoon:'curve', soort:'gemengd', plan:['Oorzaak: een Infectie', 'Wat Gebeurt er in het Lichaam?', 'Vroege Herkenning: SIRS en SOFA', 'Behandeling van Septische Shock'], leestitel:'Septische Shock', lees:[], vragen:[]},
    {id:'shdiana', naam:'Anafylactische Shock', sub:'Allergie, mestcellen en histamine, adrenaline', icoon:'curve', soort:'gemengd', plan:['Oorzaken en Pathofysiologie', 'Symptomen Herkennen', 'Behandeling van Anafylactische Shock'], leestitel:'Anafylactische Shock', lees:[], vragen:[]},
    {id:'shdineu', naam:'Neurogene Shock', sub:'Uitval van de sympathicus na ruggenmergletsel', icoon:'curve', soort:'gemengd', plan:['Oorzaak en Pathofysiologie', 'Behandeling van Neurogene Shock'], leestitel:'Neurogene Shock', lees:[], vragen:[]},
    {id:'shdivgl', naam:'Drie Vormen Vergeleken', sub:'Oorzaak, verloop en behandeling naast elkaar', icoon:'curve', soort:'gemengd', plan:['Septisch, Anafylactisch en Neurogeen'], leestitel:'Drie Vormen Vergeleken', lees:[], vragen:[]}
  ]},
{ nr:11, lesnr:11,
  titel:'Circulatie Stolling', icoon:'drup', banner:'img/banners/circulatie-stolling.webp', bannertitel:'Circulatie Stolling',
  sub:'Hoe bloedstolling werkt en wat er mis kan gaan',
  bron:[],
  leerdoelen:["Het proces van bloedstolling uitleggen","De oorzaken, symptomen, gevolgen en behandeling van trombose, trombocytopenie, hemofilie, uitleggen en beredeneren"],
  onderdelen:[
    {id:'stdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'drup', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'stinl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'drup', soort:'gemengd', plan:['Bloedstolling is een balans'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'sthemo', naam:'Het proces van bloedstolling', sub:'Vaatvernauwing, bloedplaatjes, de stollingscascade en het oplossen van een stolsel', icoon:'drup', soort:'gemengd', plan:['Vaatvernauwing en de plaatjesprop', 'De stollingscascade', 'De stollingsfactoren', 'Het stolsel oplossen'], leestitel:'Het proces van bloedstolling', lees:[], vragen:[]},
    {id:'sttromb', naam:'Trombose', sub:'Triade van Virchow, symptomen, gevolgen en behandeling', icoon:'drup', soort:'gemengd', plan:['Oorzaken: de triade van Virchow', 'Symptomen en gevolgen', 'Behandeling'], leestitel:'Trombose', lees:[], vragen:[]},
    {id:'stplaat', naam:'Trombocytopenie', sub:'Te weinig, te veel of slecht werkende bloedplaatjes', icoon:'drup', soort:'gemengd', plan:['Te weinig bloedplaatjes', 'Te veel of slecht werkende plaatjes'], leestitel:'Trombocytopenie', lees:[], vragen:[]},
    {id:'sthemof', naam:'Hemofilie', sub:'Tekort aan stollingsfactoren, vitamine K en stollingstijden', icoon:'drup', soort:'gemengd', plan:['Hemofilie A en B', 'Vitamine K en stollingstijden'], leestitel:'Hemofilie', lees:[], vragen:[]}
  ]},
{ nr:12, lesnr:12,
  titel:'Zenuwstelsel', banner:'img/banners/zenuwstelsel.webp', bannertitel:'Het Zenuwstelsel',
  sub:'Van neuron tot synaps: hoe een zenuwcel een signaal maakt en doorgeeft',
  bron:[],
  leerdoelen:[
    'Beschrijven hoe een neuron is opgebouwd',
    'De neuronen en gliacellen indelen naar soort en functie',
    'Uitleggen op welke manieren transport van deeltjes over een celmembraan plaatsvindt',
    'Uitleggen hoe de rustpotentiaal van neuronen ontstaat',
    'Onderscheid maken tussen afferent/efferent, centraal/perifeer, motorisch/sensorisch en animaal/vegetatief',
    'De begrippen depolarisatie, repolarisatie en hyperpolarisatie fysiologisch verklaren',
    'Een actiepotentiaal beschrijven en de verschillende fasen waaruit deze is opgebouwd, verklaren',
    'Twee manieren van voortgeleiding van het actiepotentiaal over het neuron beschrijven',
    'Uitleggen hoe impulsgeleiding over verschillende soorten zenuwen plaatsvindt',
    'Uitleggen door welke factoren de impulsgeleidingssnelheid wordt bepaald',
    'Van verschillende sensorische prikkels benoemen over welk type vezel ze worden voortgeleid',
    'Uitleggen op welke twee manieren impulsen worden overgedragen tussen cellen',
    'Een aantal belangrijke neurotransmitters en hun receptoren benoemen',
    'Beschrijven hoe catecholaminen, serotonine en acetylcholine worden afgebroken',
    'Factoren benoemen die de snelheid van impulsoverdracht be&iuml;nvloeden'
  ],
  onderdelen:[
    {id:'zdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd',
     plan:[
       'Waar deze les over gaat',
       'Wat je straks kunt'
     ],
     leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'zinl', naam:'Inleiding', sub:'De opstap naar het zenuwstelsel', icoon:'brein', soort:'gemengd',
     plan:[
       'Wat doet het zenuwstelsel?',
       'Centraal en perifeer',
       'Test jezelf: vijf vragen'
     ],
     leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'zneuron', naam:'Neuron en gliacellen', sub:'Hoe een zenuwcel is opgebouwd, en de cellen eromheen', icoon:'brein', soort:'gemengd',
     plan:[
       'Beschrijven hoe een neuron is opgebouwd',
       'De neuronen en gliacellen indelen naar soort en functie'
     ],
     leestitel:'Neuron en gliacellen', lees:[], vragen:[]},
    {id:'zrust', naam:'Membraantransport en rustpotentiaal', sub:'Hoe deeltjes de celwand passeren, en waarom een neuron in rust geladen is', icoon:'brein', soort:'gemengd',
     plan:[
       'Uitleggen op welke manieren transport van deeltjes over een celmembraan plaatsvindt',
       'Uitleggen hoe de rustpotentiaal van neuronen ontstaat'
     ],
     leestitel:'Membraantransport en rustpotentiaal', lees:[], vragen:[]},
    {id:'zindeling', naam:'Indeling van het zenuwstelsel', sub:'Centraal en perifeer, afferent en efferent, animaal en vegetatief', icoon:'brein', soort:'gemengd',
     plan:[
       'Onderscheid maken tussen afferent/efferent, centraal/perifeer, motorisch/sensorisch en animaal/vegetatief'
     ],
     leestitel:'Indeling van het zenuwstelsel', lees:[], vragen:[]},
    {id:'zactie', naam:'Het actiepotentiaal', sub:'Depolarisatie, repolarisatie en hyperpolarisatie', icoon:'brein', soort:'gemengd',
     plan:[
       'De begrippen depolarisatie, repolarisatie en hyperpolarisatie fysiologisch verklaren',
       'Een actiepotentiaal beschrijven en de verschillende fasen waaruit deze is opgebouwd, verklaren'
     ],
     leestitel:'Het actiepotentiaal', lees:[], vragen:[]},
    {id:'zgeleiding', naam:'Impulsgeleiding', sub:'Hoe het signaal over de zenuw reist, en wat de snelheid bepaalt', icoon:'brein', soort:'gemengd',
     plan:[
       'Twee manieren van voortgeleiding van het actiepotentiaal over het neuron beschrijven',
       'Uitleggen hoe impulsgeleiding over verschillende soorten zenuwen plaatsvindt',
       'Uitleggen door welke factoren de impulsgeleidingssnelheid wordt bepaald',
       'Van verschillende sensorische prikkels benoemen over welk type vezel ze worden voortgeleid'
     ],
     leestitel:'Impulsgeleiding', lees:[], vragen:[]},
    {id:'zsynaps', naam:'Synaps en neurotransmitters', sub:'Hoe het signaal van cel naar cel overspringt', icoon:'brein', soort:'gemengd',
     plan:[
       'Uitleggen op welke twee manieren impulsen worden overgedragen tussen cellen',
       'Een aantal belangrijke neurotransmitters en hun receptoren benoemen',
       'Beschrijven hoe catecholaminen, serotonine en acetylcholine worden afgebroken',
       'Factoren benoemen die de snelheid van impulsoverdracht be&iuml;nvloeden'
     ],
     leestitel:'Synaps en neurotransmitters', lees:[], vragen:[]},
    {id:'zpath', naam:'Pathologie: Stoornissen in Prikkel en Geleiding', sub:'Elektrolyten, epilepsie, MS, myasthenia gravis en Parkinson', icoon:'brein', soort:'gemengd', plan:['Stoornissen van het Membraanpotentiaal', 'Stoornissen van de Myelineschede', 'Stoornissen in de Synaps'], leestitel:'Pathologie: Stoornissen in Prikkel en Geleiding', lees:[], vragen:[]}
  ]},
{ nr:13, lesnr:13,
  titel:'Zenuwstelsel II: CZS en PZS', icoon:'brein', banner:'img/banners/zenuwstelsel-ii-czs-en-pzs.webp', bannertitel:'Zenuwstelsel II:\nCZS en PZS',
  sub:'Anatomie en fysiologie van het centrale en perifere zenuwstelsel',
  bron:[],
  leerdoelen:["De verschillende delen van de grote hersenen beschrijven naar plaats en functie","De functie van de verschillende delen van de hersenstam uitleggen","De functie van een aantal hersenzenuwen uitleggen","De functie van basale kernen beschrijven","De lokalisatie van functies in de cortex beschrijven","De plaats en functie van het ruggenmerg en de ruggenmergzenuwen uitleggen","Een beschrijving geven van de reflexboog en de verschillende reflexen","De functie en ligging van de verschillende delen van het autonome zenuwstelsel beschrijven","Het effect van ortho- en parasympathische stimulatie op een aantal organen beschrijven","De plaats en functie van de meningen benoemen","De functie en enkele delen van het limbisch systeem beschrijven","De bloedvoorziening van de verschillende delen van het centrale zenuwstelsel beschrijven","De liquorcirculatie beschrijven"],
  onderdelen:[
    {id:'zzdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'zzinl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'brein', soort:'gemengd', plan:['Van zenuwcel naar zenuwstelsel'], leestitel:'Inleiding', lees:[], vragen:[]},
    {id:'zzgrote', naam:'De grote hersenen', sub:'Delen van de hersenen, basale kernen en functies in de cortex', icoon:'brein', soort:'gemengd', plan:['Bouw en kwabben', 'Functies in de cortex', 'De tussenhersenen', 'Basale kernen'], leestitel:'De grote hersenen', lees:[], vragen:[]},
    {id:'zzstam', naam:'Hersenstam en hersenzenuwen', sub:'Middenhersenen, pons en verlengde merg, en de twaalf hersenzenuwen', icoon:'brein', soort:'gemengd', plan:['Delen van de hersenstam', 'De twaalf hersenzenuwen'], leestitel:'Hersenstam en hersenzenuwen', lees:[], vragen:[]},
    {id:'zzlimb', naam:'Limbisch systeem', sub:'Emotie, geheugen en motivatie', icoon:'brein', soort:'gemengd', plan:['Delen van het limbisch systeem', 'Emotie en lichaam'], leestitel:'Limbisch systeem', lees:[], vragen:[]},
    {id:'zzrug', naam:'Ruggenmerg en reflexen', sub:'Ruggenmerg, ruggenmergzenuwen en de reflexboog', icoon:'brein', soort:'gemengd', plan:['Ruggenmerg en ruggenmergzenuwen', 'Wortels, dermatomen en HNP', 'De reflexboog', 'Soorten reflexen'], leestitel:'Ruggenmerg en reflexen', lees:[], vragen:[]},
    {id:'zzauto', naam:'Autonome zenuwstelsel', sub:'Orthosympathicus en parasympathicus, en hun effect op organen', icoon:'brein', soort:'gemengd', plan:['Bouw en ligging', 'Effect op organen'], leestitel:'Autonome zenuwstelsel', lees:[], vragen:[]},
    {id:'zzvlies', naam:'Hersenvliezen, liquor en bloedvoorziening', sub:'Meningen, liquorcirculatie en de bloedtoevoer naar het CZS', icoon:'brein', soort:'gemengd', plan:['De hersenvliezen', 'De liquorcirculatie', 'Bloedvoorziening van het CZS'], leestitel:'Hersenvliezen, liquor en bloedvoorziening', lees:[], vragen:[]}
  ]},
{ nr:14, lesnr:14,
  titel:'Neurologische Ziektebeelden I', icoon:'brein', banner:'img/banners/neurologische-ziektebeelden-i.webp', bannertitel:'Neurologische\nZiektebeelden I',
  sub:'Zenuwstelsel: neurologische symptomen, syndromen en ziektebeelden',
  bron:[],
  leerdoelen:[],
  onderdelen:[
    {id:'nz1doel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'nz1inl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'brein', soort:'gemengd', plan:['De opstap naar deze les','Test jezelf'], leestitel:'Inleiding', lees:[], vragen:[]}
  ]},
{ nr:15, lesnr:15,
  titel:'Neurologische Ziektebeelden II', icoon:'brein', banner:'img/banners/neurologische-ziektebeelden-ii.webp', bannertitel:'Neurologische\nZiektebeelden II',
  sub:'Zenuwstelsel: neurologische symptomen, syndromen en ziektebeelden',
  bron:[],
  leerdoelen:[],
  onderdelen:[
    {id:'nz2doel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'nz2inl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'brein', soort:'gemengd', plan:['De opstap naar deze les','Test jezelf'], leestitel:'Inleiding', lees:[], vragen:[]}
  ]},
{ nr:16, lesnr:16,
  titel:'Pijn en Pijnbestrijding', icoon:'brein', banner:'img/banners/pijn-en-pijnbestrijding.webp', bannertitel:'Pijn en\nPijnbestrijding',
  sub:'Zenuwstelsel: hoe pijn ontstaat en hoe je die bestrijdt',
  bron:[],
  leerdoelen:[],
  onderdelen:[
    {id:'pijndoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'pijninl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'brein', soort:'gemengd', plan:['De opstap naar deze les','Test jezelf'], leestitel:'Inleiding', lees:[], vragen:[]}
  ]},
{ nr:17, lesnr:17,
  titel:'Sympathicus en Parasympathicus', icoon:'brein', banner:'img/banners/sympathicus-en-parasympathicus.webp', bannertitel:'Sympathicus en\nParasympathicus',
  sub:'Zenuwstelsel: het autonome zenuwstelsel in actie',
  bron:[],
  leerdoelen:[],
  onderdelen:[
    {id:'sympdoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'brein', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'sympinl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'brein', soort:'gemengd', plan:['De opstap naar deze les','Test jezelf'], leestitel:'Inleiding', lees:[], vragen:[]}
  ]},
{ nr:18, lesnr:18,
  titel:'Lokale Anesthetica en Antiaritmica', icoon:'capsule', banner:'img/banners/lokale-anesthetica-en-antiaritmica.webp', bannertitel:'Lokale Anesthetica\nen Antiaritmica',
  sub:'Zenuwstelsel: geneesmiddelen die prikkelgeleiding remmen',
  bron:[],
  leerdoelen:[],
  onderdelen:[
    {id:'lokandoel', naam:'Leerdoelen', sub:'Waar deze les over gaat en wat je straks kunt', icoon:'capsule', soort:'gemengd', plan:['Waar deze les over gaat','Wat je straks kunt'], leestitel:'Leerdoelen', lees:[], vragen:[]},
    {id:'lokaninl', naam:'Inleiding', sub:'De opstap naar deze les', icoon:'capsule', soort:'gemengd', plan:['De opstap naar deze les','Test jezelf'], leestitel:'Inleiding', lees:[], vragen:[]}
  ]}

];
