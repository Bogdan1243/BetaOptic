import myVideo from '../assets/Video_Atelier_Card_Dreapta.mp4';
import myVideoMobile from '../assets/Video_Atelier_Card_Dreapta-mobile.mp4';
import pozaAtelier from '../assets/A-53.webp';
import pozaAtelier640 from '../assets/A-53-640w.webp';
import pozaAtelier960 from '../assets/A-53-960w.webp';
export const HERO_DATA = {
  slogan: "Vizibilitatea ta, viziunea noastră",
  // Carduri afișate în secțiunea Hero (câte 4 pe pagină).
  // Pentru a păstra paginile complete în carusel, adaugă sau șterge carduri în multipli de 4 (ex: 4, 8, 12).
  // Fiecare card are forma { question: "...", answer: "..." }.
  cards: [
    // DE VERIFICAT: Adaugă prețul consultului oftalmologic/optometric și eventualele condiții de gratuitate la achiziția ochelarilor sau decontare CNAS.
    {
      question: "Te așteptăm cu rețeta actualizată de la medicul tău sau putem programa un consult în cabinetul nostru la Dr. Gherman Cristiana sau Dr. Oroș Nicoleta.",
    },
    {
      question: "Îți recomandăm să aduci ochelarii actuali și rețetele anterioare. Analizăm istoricul tău vizual și urmărim modificările dioptriilor în timp, pentru o prescripție cât mai precisă.",
    },
    {
      question: "Alegem lentilele împreună, discutând despre nevoile tale vizuale zilnice: lucrul la calculator, condusul, cititul, timpul liber sau sportul, pentru o soluție optică adaptată stilului tău de viață potrivit.",
    },
    {
      question: "Lentilele se personalizează introducând datele din prescripție și măsurătorile individuale. Montajul lentilelor comandate se face în atelierul nostru propriu, cu echipamente Nidek și Essilor Mr. Blue.",
    },
    // DE VERIFICAT: Adaugă timpul mediu de așteptare pentru o programare la consultul oftalmologic.
    {
      question: "Te poți programa telefonic la: +40 721 316 224 ori în sediul de pe Strada Lucian Blaga 7, Timișoara, de luni până vineri (09:00–18:00) și sâmbăta (09:00–13:00).",
    },
    // DE VERIFICAT: Adaugă numărul exact de zile lucrătoare pentru lentilele pe stoc și pentru lentilele personalizate de comandă / progresive.
    {
      question: "Timpul alocat finalizării comenzii depinde de tipul lentilelor alese. Deoarece montajul se face în laboratorul nostru propriu din Timișoara, predarea este rapidă și atent verificată.",
    },
    {
      question: "Colaborăm cu Nikon — ca unici parteneri oficiali în Timișoara —, Zeiss, Hoya, Essilor și ItalLenti, iar portofoliul de rame include Brunello Cucinelli, Linda Farrow, Henry Jullien, Blackfin, Miu Miu, Maui Jim, Tom Ford și Ray-Ban.",

    },
    // DE VERIFICAT: Adaugă perioada exactă de garanție comercială (ex. 24 luni) pentru rame și tratamentele lentilelor.
    {
      question: "Da, toate ramele și lentilele achiziționate la Beta Optic beneficiază de garanție oficială conform standardului ISO 8980, precum și de serviciul gratuit de ajustare anatomică și verificare a monturii în atelierul nostru.",
    }
  ]
};

export const OUTLET_HERO_DATA = {
  // Carduri afișate în secțiunea Hero a paginii Outlet (câte 4 pe pagină).
  // Adaugă sau șterge carduri în multipli de 4 (ex: 4, 8, 12) pentru pagini complete.
  cards: [
    {
      question: "Ce este Beta Optic Outlet și ce găsesc aici?",
      answer: "Beta Optic Outlet este showroom-ul nostru din Timișoara unde găsești colecții de rame de vedere și ochelari de soare atent selecționate la prețuri speciale de outlet."
    },
    {
      question: "Unde se află Beta Optic Outlet și ce program are?",
      answer: "Showroom-ul Beta Optic Outlet se află pe Strada Paris 2a, 300003 Timișoara. Te așteptăm de luni până vineri în intervalul orar 10:00–18:00 (sâmbăta și duminica este închis)."
    },
    // DE VERIFICAT: Adaugă prețul consultului oftalmologic în locația Outlet și eventualele reduceri la achiziția ochelarilor.
    {
      question: "Se fac consultații oftalmologice și în locația Outlet?",
      answer: "Da, Beta Optic Outlet dispune de propriul cabinet oftalmologic, unde oferă consultații medicii specialiști oftalmologi Dr. Calaver Iancu Daniela, Dr. Costache Georgiana Larisa și Dr. Zinculescu Laura Miruna."
    },
    // DE VERIFICAT: Adaugă procentul de reducere sau exemple concrete de promoții active în Outlet.
    {
      question: "Ce promoții și oferte găsesc la Beta Optic Outlet?",
      answer: "Rame începând de la 100 de lei, iar în lunile Noiembrie și Decembrie beneficiați de consult gratuit."
    },
    {
      question: "Cum mă pot programa la Beta Optic Outlet?",
      answer: "Te poți programa telefonic la: +40 748 241 952 ori în sediul de pe Strada Paris 2a, Timișoara, de luni până vineri (10:00–18:00)."
    },
    {
      question: "Pot comanda ochelari compleți cu lentile personalizate în Outlet?",
      answer: "Da, ramele alese în Outlet pot fi echipate cu lentile oftalmice personalizate conform rețetei tale, prelucrate și montate cu precizie în atelierul propriu Beta Optic din Timișoara."
    },
    // DE VERIFICAT: Adaugă perioada exactă de garanție pentru ramele și lentilele achiziționate în Outlet.
    {
      question: "Ramele din Outlet au aceeași calitate și garanție?",
      answer: "Absolut: toate ramele de vedere, ochelarii de soare și lentilele din Beta Optic Outlet sunt originale și beneficiază de aceeași calitate garantată, consiliere de specialitate și montaj verificat Beta Optic."
    },
    {
      question: "Care este diferența dintre sediul central și Beta Optic Outlet?",
      answer: "Sediul de pe Str. Lucian Blaga 7 reunește colecțiile actuale de lux și atelierul de montaj, iar Outlet-ul de pe Str. Paris 2a oferă colecții selecționate la prețuri speciale și cabinet oftalmologic propriu."
    }
  ]
};

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Analiza nevoilor tale vizuale",
    description: "Începem prin a analiza activitatea ta curentă",
    icon: "Activity"
  },
  {
    number: "02",
    title: "Alegerea ramelor",
    description: "Îți vom selecta o varietate de rame de ochelari, pentru a alege ceea ce te definește și te reprezintă",
    icon: "Glasses"
  },
  {
    number: "03",
    title: "Despre lentile",
    description: "Vom analiza împreună activitățiile complexe de zi cu zi",
    icon: "Disc"
  },
  {
    number: "04",
    title: "Ajustarea ramei pentru a o simți confortabil",
    icon: "Sliders"
  },
  {
    number: "05",
    title: "Măsurarea parametrilor",
    description: "Măsurarea parametrilor personalizați, specifici lentilelor pe care le vom selecta",
    icon: "Ruler"
  },
  {
    number: "06",
    title: "Montarea lentilelor în laborator propriu",
    description: "Se vor introduce datele personalizate în vederea optimizării detaliilor personale",
    icon: "Wrench"
  },
  {
    number: "07",
    title: "Verificarea monturii, ajustarea și recomandările de utilizare a ochelarului ",
    icon: "CheckCircle2"
  }
];

export const LENS_BRANDS_MAIN = [
  {
    id: "nikon",
    name: "Nikon",
    fullWidth: true,
    topBadge: "Claritate fără compromis",
    tagline: "Inginerie Ultra-Subțire de Înaltă Definiție",
    origin: "Japonia",
    badge: "Singurii Parteneri Oficiali Nikon din Timișoara",
    text: "Nikon: Măiestria legendară a opticii nipone, tradusă într-o estetică a invizibilului. Suntem singurii parteneri oficiali Nikon din Timișoara. Lentilele Nikon se disting printr-un design ultra-plat și o reducere remarcabilă a grosimii, păstrând liniile feței complet nealterate. O performanță vizuală de înaltă definiție, ascunsă în lentile de o finețe și o transparență aristocratice."
  },
  {
    id: "hoya",
    name: "Hoya",
    tagline: "Rezistență Extremă & Minimalism Japonez",
    origin: "Japonia",
    badge: "Durabilitate Impecabilă",
    text: "Hoya: Echilibrul perfect între durabilitate inegalabilă și estetică minimalistă japoneză. Prin tratamente premium de o rezistență extraordinară, lentilele Hoya sunt concepute să își păstreze puritatea în timp, integrându-se perfect în cele mai subțiri și prețioase rame. Luxul de a te bucura de claritate constantă, într-o formă estetică impecabilă."
  },
  {
    id: "zeiss",
    name: "Zeiss",
    tagline: "Optică Germană Supremă • Din 1846",
    origin: "Germania",
    badge: "Etalon Absolut",
    text: "Zeiss: Etalonul absolut al opticii germane, cu o moștenire de peste 175 de ani. O lentilă Zeiss nu doar corectează vederea, ci oferă o puritate vizuală incontestabilă. Este alegerea naturală a celor care refuză compromisul, unde luxul se traduce printr-o claritate impecabilă și tratamente antireflex invizibile, care lasă privirea și eleganța ramei să vorbească de la sine."
  },
  {
    id: "essilor",
    name: "Essilor",
    tagline: "Pionieri ai Lentilei Progresive",
    origin: "Franța",
    badge: "Inovație Continuă",
    text: "Essilor: Tradiția și inovația franceză, dedicate unui confort vizual obținut fără cel mai mic efort. Inventatori ai lentilei progresive, Essilor transformă complexitatea științifică într-o experiență vizuală fluidă. Un lux al vederii perfect adaptate, care însoțește un stil de viață exigent cu o discreție tehnologică absolută."
  },

  {
    id: "itallenti",
    name: "ItalLenti",
    tagline: "Pionieri ai Lentilei Progresive",
    origin: "Italia",
    badge: "Inovație Continuă",
    text: "Catalogul de lentile ITAL-LENTI se caracterizează printr-o amploare și complexitate extremă a gamei de produse: de la lentile progresive de ultimă generație, cu tehnologie FREE-FORM, ultra personalizate până la lentilele monofocale disponibile în toate materialele, trecând prin lentilele degresive, lentile cu asistență acomodativă, lentile fotocromatice, lentile speciale pentru ochelari de sport sau lentile polarizante pentru o vedere optimă în toate activitățile externe.\n" +
        "\n" +
        "Există mereu o soluție disponibilă în gama ITAL-LENTI pentru fiecare nevoie vizuală."
  }
];



export const FRAME_BRANDS_MAIN = [
  {
    id: "brunello-cucinelli",
    name: "Brunello Cucinelli",
    featured: true, // Ocupă 2 coloane
    tagline: "Eleganță Subtilă din Solomeo",
    materials: "Corn Natural • Titan • Acetat Fin",
    text: "Brunello Cucinelli: O expresie desăvârșită a filozofiei din Solomeo, unde luxul nu strigă, ci se simte. Ramele Brunello Cucinelli sunt eliberate de orice monogramă ostentativă, prestanța lor fiind trădată exclusiv de noblețea absolută a materialelor: corn natural, titan și acetați fini. O estetică a rafinamentului suprem, dedicată celor care preferă o eleganță asumată, rezervată și invizibilă maselor."
  },
  {
    id: "linda-farrow",
    name: "Linda Farrow",
    featured: false, // Ocupă 1 coloană (se poziționează în dreapta lui Brunello Cucinelli)
    tagline: "Piese de Moștenire & Detalii din Aur",
    materials: "Acetat Japonez • Aur 22K • Titan",
    text: "Linda Farrow: O reinterpretare a siluetelor iconice ale anilor ’70, transformate în veritabile piese de moștenire. Departe de capriciile modei trecătoare, ramele Linda Farrow se disting prin densitatea excepțională a acetaților japonezi și strălucirea caldă a detaliilor din metale prețioase. Un echilibru perfect între o prezență vizuală marcantă și un rafinament clasic, de o prestanță incontestabilă."
  },
  {
    id: "silhouette",
    name: "Silhouette",
    fullWidth: true, // Ocupă tot rândul de la stânga la dreapta (100%)
    tagline: "Imponderabilitate Austriacă & Design Fără Ramă • Din 1964",
    materials: "High-Tech Titanium • Polimer Patentat SPX®+ • Finisare Manuală în Linz",
    text: "Silhouette: Etalonul mondial absolut al ochelarilor fără ramă și al imponderabilității optice, creat în Austria din 1964. Fiecare pereche Silhouette trece prin peste 100 de etape de manufactură și inspecție manuală în atelierul din Linz, eliminând complet șuruburile și balamalele clasice în favoarea unei arhitecturi din titan high-tech și polimer SPX®+ de doar câteva grame. O fuziune rară între inginerie spațială și rafinament minimalist pur, creată pentru cei care își doresc o vedere fără limite, o stabilitate anatomică ireproșabilă și o prezență de o discreție suverană."
  },
  {
    id: "henry-jullien",
    name: "Henry Jullien",
    featured: true, // Ocupă 2 coloane
    tagline: "Haute Lunetterie Franceză & Aur Laminat (Doublé Or)",
    materials: "Aur Laminat (Doublé Or) • Titan Premium • Oțel Aerospațial",
    text: "Maison Henry Jullien: Fondat în 1921 în regiunea Jura, leagănul opticii franceze, brandul ridică rama de ochelari la rangul de bijuterie fină. Recunoscut la nivel mondial pentru măiestria tehnicii de Aur Laminat (Doublé Or), Henry Jullien îmbină meșteșugul artizanal de patrimoniu cu materiale de înaltă tehnologie pentru un confort și o durabilitate excepțională."
  },
  {
    id: "charriol",
    name: "Charriol",
    featured: false, // Ocupă 1 coloană (se poziționează în dreapta lui Henry Jullien)
    tagline: "Eleganță Elvețiană & Detalii de Prestigiu",
    materials: "Cablu din Oțel Nobil • Aur 22K • Titan",
    text: "Charriol: Adresat celor care cunosc și apreciază brandurile de prestigiu, dorind să poarte accesorii remarcabile printr-un stil sofisticat ce combină o mare doză de originalitate, cu echilibrul dintre tradiție și modernitate. Se diferențiază prin calitatea excepțională a finisării suprafețelor, prin juxtapuneri de materiale și texturi."
  },
  {
    id: "blackfin",
    name: "Blackfin",
    featured: false,
    tagline: "Minimalism Arhitectural din Dolomiți",
    materials: "Titan Japonez Pur • Prelucrare Manuală",
    text: "Blackfin: Minimalismul arhitectural ridicat la rang de artă în inima Dolomiților. Ramele Blackfin redefinesc discreția prin puritatea absolută a titanului prelucrat manual. Fără artificii de design sau detalii inutile, ele oferă luxul suprem al imponderabilității și o estetică esențializată, menită să completeze o ținută impecabilă prin rigoare și proporții perfecte."
  },
  {
    id: "alain-mikli",
    name: "Alain Mikli",
    featured: false,
    tagline: "Identitate Artistică & Eleganță Intelectuală",
    materials: "Acetați Exclusivi • Cromatică Profundă",
    text: "Alain Mikli: O fuziune rară între vocația artistică și rigoarea optică. Creațiile Alain Mikli transcend noțiunea de simplu accesoriu, devenind piese cu o identitate puternică, dar profund rafinată. Prin utilizarea acetaților exclusivi și a nuanțelor profunde, nestridente, aceste rame se adresează spiritelor erudite, care apreciază o formă de eleganță intelectuală și sofisticată."
  },
  {
    id: "charmant",
    name: "Charmant",
    featured: false,
    tagline: "Luxul Tăcut al Ingineriei Japoneze",
    materials: "Excellence Titan • Ergonomie Sensorială",
    text: "Charmant: Luxul tăcut al ingineriei japoneze de excepție. Artizanii Charmant creează ochelari a căror complexitate tehnologică este ascunsă sub un design de o simplitate dezarmantă. Excelența lor nu este făcută pentru a fi privită, ci pentru a fi purtată: un confort absolut și o flexibilitate inegalabilă, reprezentând o experiență senzorială rezervată exclusiv purtătorului."
  },
  {
    id: "oliver-peoples",
    name: "Oliver Peoples",
    halfWidth: true, // Ocupă jumătate de rând (50%)
    tagline: "Estetică Vintage din Sunset Boulevard • Los Angeles",
    materials: "Acetat Custom Takiron • Filigran Metalic Gravat • Titan",
    text: "Oliver Peoples: Născut în inima Hollywood-ului în 1987, brandul californian definește eleganța intelectuală cu accente retro-contemporane. Eliberate de logo-uri stridente, ramele Oliver Peoples sunt recunoscute de cunoscători prin nuanțele calde de carapace de țestoasă create exclusiv, pinii funcționali discreți și filigranul metalic gravat cu precizie de bijutier pe armătura brațelor."
  },
  {
    id: "bottega-veneta",
    name: "Bottega Veneta",
    halfWidth: true, // Ocupă jumătate de rând (50%)
    tagline: "Haute Couture Venețiană & Sculptură Contemporană",
    materials: "Acetat Italian de Înaltă Densitate • Metal Aurit • Detalii Intrecciato",
    text: "Bottega Veneta: Esența meșteșugului italian din Vicenza transpusă în volume arhitecturale îndrăznețe și linii de o puritate sculpturală. Ramele Bottega Veneta îmbină forța expresivă a acetaților fațetați manual cu semnătura iconică a benzii metalice tridimensionale, oferind o prezență magnetică, sofisticată și inconfundabilă."
  }
];

// Branduri de ochelari de soare (afișate sub separatorul "Ochelari de Soare")
export const SUNGLASS_BRANDS_MAIN = [
  {
    id: "miu-miu",
    name: "Miu Miu",
    featured: false,
    tagline: "Avangardă Chic Italiană",
    materials: "Acetat Sculptural • Cristale • Metal Aurit",
    text: "Miu Miu: Spiritul nonconformist al casei Prada, tradus într-o estetică jucăușă și profund sofisticată. Ochelarii de soare Miu Miu îmbină geometrii îndrăznețe cu detalii prețioase și finisaje de atelier, creând piese cu o personalitate magnetică. O feminitate modernă, curajoasă și rafinată, pentru cele care tratează stilul ca pe o formă de exprimare personală."
  },
  {
    id: "oakley",
    name: "Oakley",
    featured: false,
    tagline: "Performanță Optică fără Compromis",
    materials: "O-Matter • Lentile Prizm™ • Aliaje C-5",
    text: "Oakley: Etalonul mondial al performanței optice sportive, născut în California. Fiecare model Oakley este conceput în jurul preciziei vizuale și al stabilității anatomice, iar tehnologia Prizm™ amplifică contrastul și detaliile pentru o percepție superioară a mediului. Ochelari creați pentru mișcare, rezistență și claritate absolută, indiferent de condiții."
  },
  {
    id: "maui-jim",
    name: "Maui Jim",
    featured: false,
    tagline: "Claritate Polarizată din Hawaii",
    materials: "Lentile PolarizedPlus2® • Titan • Nylon Premium",
    text: "Maui Jim: Născut sub soarele intens al insulelor Hawaii, Maui Jim a transformat protecția vizuală într-o experiență senzorială. Tehnologia brevetată PolarizedPlus2® elimină reflexiile și intensifică culorile naturale, dezvăluind lumea în nuanțe vii și contraste profunde. O combinație rară între confort lejer, protecție UV completă și o claritate cu adevărat remarcabilă."
  }
];

export const FRAME_BRANDS_EXTRA = [
  {
    name: "Ad Lib",
    origin: "Japonia / Franța",
    category: "Design Urban Dinamic",
    material: "Titan & Beta-Titan Flexibil",
    desc: "Linii contemporane inspirate din cultura urbană, confort ultra-ușor din titan și contraste cromatice"
  },
  {
    name: "Ana Hickmann",
    origin: "Europa",
    category: "Eleganță Feminină Contemporană",
    material: "Acetat Fin & Detalii Duo-Fashion",
    desc: "Siluete feminine sofisticate cu brațe rotative Duo-Fashion și finisaje prețioase"
  },
  {
    name: "Armani Exchange",
    origin: "Italia",
    category: "Stil Urban Modern",
    material: "Bio-Acetat & Oțel Inoxidabil",
    desc: "Design tineresc cu ADN milanez, geometrii curate și materiale ușoare pentru purtare zilnică"
  },
  {
    name: "Azzaro",
    origin: "Franța",
    category: "Șic Francez",
    material: "Acetat Clasic & Inox Fin",
    desc: "Rafinament mediteranean parizian, linii fluide și accente de croială impecabilă"
  },
  {
    name: "Balenciaga",
    origin: "Franța",
    category: "Avangardă High-Fashion",
    material: "Acetat Dens & Aliaje Turnate",
    desc: "Siluete futuriste sculpturale, linii cat-eye ascuțite și volumetrii avangardiste"
  },
  {
    name: "Bulget",
    origin: "Europa",
    category: "Rafinament Clasic & Confort",
    material: "Acetat Polizat & Aliaje Ușoare",
    desc: "Proporții echilibrate, ergonomie verificată și un raport excelent între eleganță și funcționalitate"
  },
  {
    name: "Burberry",
    origin: "Marea Britanie",
    category: "Tradiție Britanică",
    material: "Acetat Nobil & Oțel Inoxidabil",
    desc: "Eleganță britanică clasică, detalii subtile Tartan și proporții atemporale"
  },
  {
    name: "Bvlgari",
    origin: "Italia",
    category: "Haute Joaillerie Romană",
    material: "Metale Nobile & Cristale Emblematice",
    desc: "Motive Haute Joaillerie Serpenti și B.zero1, rafinament somptuos de bijuterie"
  },
  {
    name: "Chantal Thomass",
    origin: "Franța",
    category: "Haute Lingerie Eyewear",
    material: "Acetat Finisat Manual",
    desc: "Feminitate senzuală pariziană, linii retro-șic și detalii sofisticate de atelier"
  },
  {
    name: "Cocoa Mint",
    origin: "Marea Britanie",
    category: "Design Britanic Sofisticat",
    material: "Acetat Mazzucchelli & Oțel Fin",
    desc: "Colecții britanice premiate pentru armonia cromatică, confort anatomic și detalii rafinate"
  },
  {
    name: "Dolce&Gabbana",
    origin: "Italia",
    category: "Glamour Italian",
    material: "Acetat Decorat & Accente Aurii",
    desc: "Opulență mediteraneană, motive baroce rafinate și accente luxoase distinctive"
  },
  {
    name: "Emporio Armani",
    origin: "Italia",
    category: "Eleganță Urbană",
    material: "Bio-Acetat & Titan Fin",
    desc: "Linii dinamice urbane, minimalism contemporan și confort pentru purtare zilnică"
  },
  {
    name: "Fitche",
    origin: "Franța",
    category: "Minimalism Tehnic & Ergonomie",
    material: "Oțel Chirurgical & Acetat",
    desc: "Design francez cu linii arhitecturale curate, greutate redusă și stabilitate pe fizionomie"
  },
  {
    name: "Gigi Studios",
    origin: "Spania",
    category: "Design Independent Barcelona",
    material: "Titan Japonez & Acetat Italian",
    desc: "Design independent din Barcelona, realizat manual cu o atenție meticuloasă la detalii"
  },
  {
    name: "Giorgio Armani",
    origin: "Italia",
    category: "Lux Discret Milanez",
    material: "Acetat Fin & Titan Lustruit",
    desc: "Esența luxului discret milanez, proporții armonioase și sobrietate aristocratică"
  },
  {
    name: "Gucci",
    origin: "Italia",
    category: "Fashion Eclectic",
    material: "Acetat Multistrat & Metal Auriu",
    desc: "Estetică eclectică sofisticată, motive monogramă reinterpretate și lux asumat"
  },
  {
    name: "Hickmann Eyewear",
    origin: "Europa",
    category: "Stil Contemporan & Versatilitate",
    material: "Acetat Multistrat & Titan",
    desc: "Rame moderne cu accente arhitecturale subtile și ergonomie adaptată purtării îndelungate"
  },
  {
    name: "Jimmy Choo",
    origin: "Marea Britanie",
    category: "Glamour Red-Carpet",
    material: "Acetat Italian & Detalii Cristal",
    desc: "Strălucire couture londoneză, aplicații fine de cristal și siluete feminine magnetice"
  },
  {
    name: "Lamarca",
    origin: "Italia",
    category: "Artă Mozaic în Acetat",
    material: "Acetat Mazzucchelli Termosudat Manual",
    desc: "Măiestrie artizanală italiană unde policromia acetatului este sculptată și fațetată ca o bijuterie"
  },
  {
    name: "Michael Kors",
    origin: "SUA",
    category: "Jet-Set Chic American",
    material: "Acetat & Metal Aurit",
    desc: "Eleganță cosmopolită new-yorkeză, forme clasice reinterpretate și accente metalice emblematice"
  },
  {
    name: "Minamoto",
    origin: "Japonia",
    category: "Măiestrie Artizanală Sabae",
    material: "Titan Japonez Pur 100% & Toc din Lemn Paulownia",
    desc: "Filozofie Zen și tradiție niponă din Sabae, cu rame din titan pur gravate manual"
  },
  {
    name: "Montblanc",
    origin: "Germania",
    category: "Excelență Tehnică & Statut",
    material: "Rășină Prețioasă & Titan Finisat",
    desc: "Rigoare mecanică germană, emblema stelei albe alpine și materiale nobile durabile"
  },
  {
    name: "Nina Ricci",
    origin: "Franța",
    category: "Romantism Parizian",
    material: "Acetat Translucid & Metal Fin",
    desc: "Gratie pariziană luminoasă, nuanțe pudrate și linii delicate de inspirație haute couture"
  },
  {
    name: "Persol",
    origin: "Italia",
    category: "Tradiție Artizanală Clasică",
    material: "Acetat de Bumbac & Sistem Meflecto",
    desc: "Moștenire torineză din 1917, săgeata argintie Silver Arrow și balamale flexibile"
  },
  {
    name: "Prada",
    origin: "Italia",
    category: "Minimalism Arhitectural",
    material: "Acetat Pur & Detalii Geometrice",
    desc: "Geometrii arhitecturale conceptuale, unghiuri curate și eleganță milaneză pură"
  },
  {
    name: "Ray-Ban",
    origin: "Italia",
    category: "Design Iconic Global",
    material: "Acetat & Aliaje Metalice",
    desc: "Modele iconice de referință mondială, ergonomie verificată și stil inconfundabil"
  },
  {
    name: "Reserve",
    origin: "Europa",
    category: "Colecții Clasice & Funcționale",
    material: "Acetat & Aliaje Metalice Ușoare",
    desc: "Linii clasice atemporale, construcție rezistentă și confort zilnic echilibrat"
  },
  {
    name: "Roundten",
    origin: "Spania",
    category: "Design Modular & Tehnologie Flex",
    material: "Polimeri High-Tech & Oțel Chirurgical",
    desc: "Inovație optică cu flexibilitate ridicată, greutate minimă și rezistență mecanică superioară"
  },
  {
    name: "Saint Laurent",
    origin: "Franța",
    category: "Parizian Minimalist",
    material: "Acetat Negru Profund & Titan",
    desc: "Eleganță pariziană minimalistă, siluete androgine curate și atitudine sobră"
  },
  {
    name: "Sferoflex",
    origin: "Italia",
    category: "Balamale Flexibile Brevetate",
    material: "Acetat & Metal cu Sistem Sferoflex",
    desc: "Tehnologie italiană brevetată a balamalei sferice elastice pentru o adaptare perfectă pe tâmple"
  },
  {
    name: "Starck",
    origin: "Franța",
    category: "Bionism Biomecanic",
    material: "Balamale Sphere 360° & Titan",
    desc: "Viziune semnată de Philippe Starck cu balamaua biomecanică 360° inspirată din articulația umană"
  },
  {
    name: "Swarovski",
    origin: "Austria",
    category: "Haute Cristallerie",
    material: "Cristale Fațetate & Metal Rodiat",
    desc: "Jocuri de lumină radiante, fațetări precise de cristal și eleganță rafinată"
  },
  {
    name: "Tiffany&Co",
    origin: "SUA",
    category: "Bijuterie Clasică Americană",
    material: "Acetat Fin & Argint/Aur Tratate",
    desc: "Rafinament new-yorkez inconfundabil cu atingeri de Tiffany Blue și motive iconice T"
  },
  {
    name: "Tom Ford",
    origin: "Italia",
    category: "Lux Cosmopolit",
    material: "Acetat Japonez Dens & Titan",
    desc: "Design sculptural cu balamaua iconică T-Logo și eleganță cosmopolită magnetică"
  },
  {
    name: "Versace",
    origin: "Italia",
    category: "Opulență & Caracter",
    material: "Acetat Lucios & Accente Nobile",
    desc: "Prezență impunătoare, emblema Medusa iconică și finisaje metalice somptuoase"
  },
  {
    name: "Vogue",
    origin: "Italia",
    category: "Fashion Contemporan",
    material: "Acetat Ușor & Metal Polizat",
    desc: "Tendințe contemporane vibrante, profiluri expresive și eleganță accesibilă"
  },
  {
    name: "Woodys",
    origin: "Spania",
    category: "Cromatică Vibrantă din Barcelona",
    material: "Acetat Italian & Titan Japonez",
    desc: "Design expresiv din Barcelona ce combină transparențe cromatice unice și structuri ușoare"
  }
];

export const ATELIER_GALLERY = [
  {
    title: "Atelierul Beta Optic",
    type: "photo",
    image: pozaAtelier,
    srcSet: `${pozaAtelier640} 640w, ${pozaAtelier960} 960w, ${pozaAtelier} 1200w`,
    sizes: "(max-width: 767px) 360px, (max-width: 1023px) 640px, 1200px",
  },
  {
    title: "Laboratorul de Șlefuire Automatizată",
    subtitle: "Mașinări CNC de ultimă generație",
    type: "video",
    image: myVideo,
    mobileVideo: myVideoMobile,
    detail: "Lentilele sunt prelucrate cu diamant sintetic pentru o fixare impecabilă în șanțul ramei."
  }];

export const INSTAGRAM_POSTS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=800&q=80",
    caption: "Puritatea materialelor. Rame Silhouette confecționate din titan high-tech și polimer SPX®+. #BetaOptic #QuietLuxury",
    likes: "248",
    comments: "14"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=800&q=80",
    caption: "Claritate fără egal cu tratamentele invizibile Zeiss SmartLife. Viziune fără oboseală la ecrane. #ZeissVision #BetaOptic",
    likes: "412",
    comments: "29"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=800&q=80",
    caption: "Artizanii noștri calibrează mecanic fiecare ramă Linda Farrow înainte de predare. #AtelierBetaOptic #Precision",
    likes: "318",
    comments: "19"
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1582142839970-2b9e058a6963?auto=format&fit=crop&w=800&q=80",
    caption: "Imponderabilitate din Dolomiți. Blackfin Titanium — doar 9 grame de rafinament arhitectural. #BlackfinEyewear",
    likes: "529",
    comments: "33"
  }
];
