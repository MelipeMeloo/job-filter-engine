const mockJobs = [
  {
    id: 1,
    title: 'SAP ABAP Consultant',
    company: 'TechGlobal GmbH',
    country: 'Germany',
    city: 'Berlin',
    source: 'LinkedIn',
    language: 'EN',
    score: 96,
    description: 'SAP ABAP consultant role with relocation support, visa sponsorship and English-speaking team.',
    url: '#'
  },
  {
    id: 2,
    title: 'SAP Retail CAR Specialist',
    company: 'RetailTech Solutions',
    country: 'Netherlands',
    city: 'Amsterdam',
    source: 'Indeed',
    language: 'EN',
    score: 91,
    description: 'SAP CAR, POSDTA, PMR and retail pricing experience required. Visa sponsorship possible.',
    url: '#'
  },
  {
    id: 3,
    title: 'Junior SAP Internship',
    company: 'Consulting Academy',
    country: 'Germany',
    city: 'Munich',
    source: 'StepStone',
    language: 'DE',
    score: 34,
    description: 'Internship program. Native German required. Unpaid training period.',
    url: '#'
  },
  {
    id: 4,
    title: 'SAP ABAP Developer',
    company: 'Emerald Systems',
    country: 'Ireland',
    city: 'Dublin',
    source: 'Company Career Page',
    language: 'EN',
    score: 88,
    description: 'ABAP development for S/4HANA migration. English team, hybrid work and relocation package.',
    url: '#'
  },
  {
    id: 5,
    title: 'SAP PMR Consultant',
    company: 'Nord Retail Labs',
    country: 'United Kingdom',
    city: 'London',
    source: 'Glassdoor',
    language: 'EN',
    score: 82,
    description: 'Pricing and promotion management consultant. English required, visa sponsorship considered.',
    url: '#'
  },
  {
    id: 6,
    title: 'SAP ABAP Senior Manager',
    company: 'Austrian Consulting Group',
    country: 'Austria',
    city: 'Vienna',
    source: 'EURES',
    language: 'EN',
    score: 61,
    description: 'Lead SAP transformation program with English stakeholders and relocation support.',
    url: '#'
  },
  {
    id: 7,
    title: 'SAP Technical Consultant',
    company: 'Maple Cloud Partners',
    country: 'Canada',
    city: 'Toronto',
    source: 'Indeed',
    language: 'EN',
    score: 79,
    description: 'Technical SAP consultant with ABAP, integrations and English communication. Visa sponsorship available.',
    url: '#'
  },
  {
    id: 8,
    title: 'SAP ABAP Consultant',
    company: 'Pacific ERP',
    country: 'Australia',
    city: 'Sydney',
    source: 'LinkedIn',
    language: 'EN',
    score: 84,
    description: 'SAP ABAP consultant for retail rollout. Relocation support and English-speaking delivery team.',
    url: '#'
  },
  {
    id: 9,
    title: 'SAP CAR Analyst',
    company: 'Kiwi Retail Tech',
    country: 'New Zealand',
    city: 'Auckland',
    source: 'Welcome to the Jungle',
    language: 'EN',
    score: 77,
    description: 'SAP CAR analyst role with retail analytics, PMR exposure and relocation support.',
    url: '#'
  },
  {
    id: 10,
    title: 'SAP ABAP Consultant',
    company: 'BlueWave Enterprise',
    country: 'USA',
    city: 'Austin',
    source: 'Company Career Page',
    language: 'EN',
    score: 72,
    description: 'ABAP and S/4HANA role. Security clearance required for public sector clients.',
    url: '#'
  },
  {
    id: 11,
    title: 'Consultant SAP ABAP',
    company: 'Paris ERP Studio',
    country: 'France',
    city: 'Paris',
    source: 'Welcome to the Jungle',
    language: 'FR',
    score: 69,
    description: 'Projet SAP ABAP avec equipe internationale. English useful, French client workshops.',
    url: '#'
  },
  {
    id: 12,
    title: 'SAP ABAP Freelance Consultant',
    company: 'Remote Contract Hub',
    country: 'United Kingdom',
    city: 'Remote',
    source: 'LinkedIn',
    language: 'EN',
    score: 58,
    description: 'Freelance ABAP contract. English-speaking team, no relocation package.',
    url: '#'
  }
];

const countries = ['WORLDWIDE', 'EUROPE', 'Germany', 'Ireland', 'Netherlands', 'United Kingdom', 'Austria', 'France', 'Canada', 'USA', 'Australia', 'New Zealand'];
const europeCountries = new Set(['Germany', 'Ireland', 'Netherlands', 'United Kingdom', 'Austria', 'France']);
const sources = ['LinkedIn', 'Indeed', 'Glassdoor', 'StepStone', 'EURES', 'Arbeitnow', 'Welcome to the Jungle', 'Company Career Page'];
const languages = ['TR', 'EN', 'DE', 'FR', 'ES', 'NL'];
const seedJobs = mockJobs.map((job) => ({ ...job }));
let jobsStore = seedJobs.map((job) => ({ ...job }));
let sourceMode = 'frontend_seed_fallback';

const dictionary = {
  TR: {
    heroTitle: 'İş İlanı Filtreleme Motoru',
    heroText: 'Başlık bazında filtreleme ya da iş açıklaması üzerinden iş aramak istiyorsanız filtreleri kullanabilirsiniz. Ayrıca kaynak ve ülkeleri filtreleyebilirsiniz.',
    applyFilters: 'Filtreleri Uygula',
    totalJobs: 'Toplam İlan',
    totalJobsInline: 'toplam ilan',
    matchingJobsLabel: 'Uygun İlan',
    activeCountry: 'Aktif Ülke',
    filterPanel: 'Filtre Paneli',
    includeExcludeRules: 'Dahil Et / Hariç Tut',
    clear: 'Temizle',
    titleFilters: 'Başlık filtreleri',
    dataImportTitle: 'Kaynak bağlantısı',
    dataImportHint: 'İlan verisi bağlı kaynaklardan otomatik alınacak. İlk canlı kaynak Arbeitnow olarak bağlandı.',
    primarySourceTitle: 'İlk canlı kaynak: Arbeitnow',
    sourceChecking: 'Bağlantı durumu kontrol ediliyor...',
    sourceReady: 'Canlı API hazır',
    sourceCredentialsRequired: 'Resmi/approved API erişimi gerekli',
    sourceInfo: 'Detay',
    titleInclude: 'Başlıkta olsun',
    titleExclude: 'Başlıkta olmasın',
    descriptionFilters: 'Açıklama filtreleri',
    descriptionInclude: 'Açıklamada olsun',
    descriptionExclude: 'Açıklamada olmasın',
    countrySelection: 'Ülke seçimi',
    sourceSelection: 'Kaynak seçimi',
    languageSelection: 'Dil seçimi',
    suitableJobs: 'Uygun İş İlanları',
    card: 'Kart',
    table: 'Tablo',
    filterImpact: 'Filtre Etkisi',
    eliminationSummary: 'Eleme motoru özeti',
    total: 'Toplam',
    suitable: 'Uygun',
    rejected: 'Elenen',
    averageScore: 'Ortalama Skor',
    matchCriteria: 'Eşleşen Kriterler',
    activeFilterSummary: 'Aktif Filtre Özeti',
    hiddenQueryTitle: 'Gizli kaynak query katmanı',
    hiddenQueryText: "Kullanıcının arama terimi kaynaklara gönderilecek sorguya içeride dönüştürülür. Bu prototipte detay UI'da gösterilmez.",
    noResultsHint: 'Exclude kelimelerini veya ülke/kaynak seçimlerini gevşet.',
    titleIncludeShort: 'Başlık olsun',
    titleExcludeShort: 'Başlık olmasın',
    descriptionIncludeShort: 'Açıklama olsun',
    descriptionExcludeShort: 'Açıklama olmasın',
    country: 'Ülke',
    worldwide: 'Dünya çapında',
    europe: 'Avrupa',
    all: 'Hepsi',
    result: 'uygun ilan',
    noResults: 'Bu filtrelerle uygun ilan bulunamadı.',
    go: 'İlana Git',
    matched: 'Eşleşenler',
    language: 'Dil',
    source: 'Kaynak'
  },
  EN: {
    heroTitle: 'Narrow global SAP and IT roles with intelligent filters',
    heroText: 'Combine title, description, country, and source rules in one screening engine. Remove roles that do not match your SAP/ABAP focus and concentrate on opportunities worth reviewing.',
    applyFilters: 'Apply Filters',
    totalJobs: 'Total Jobs',
    totalJobsInline: 'total jobs',
    matchingJobsLabel: 'Matching Jobs',
    activeCountry: 'Active Country',
    filterPanel: 'Filter Panel',
    includeExcludeRules: 'Include / exclude rules',
    clear: 'Clear',
    titleFilters: 'Title filters',
    dataImportTitle: 'Source connection',
    dataImportHint: 'Job data is pulled automatically from connected sources. Arbeitnow is connected as the first live source.',
    primarySourceTitle: 'First live source: Arbeitnow',
    sourceChecking: 'Checking connection status...',
    sourceReady: 'Live API ready',
    sourceCredentialsRequired: 'Official/approved API access required',
    sourceInfo: 'Details',
    titleInclude: 'Must be in title',
    titleExclude: 'Must not be in title',
    descriptionFilters: 'Description filters',
    descriptionInclude: 'Must be in description',
    descriptionExclude: 'Must not be in description',
    countrySelection: 'Country selection',
    sourceSelection: 'Source selection',
    languageSelection: 'Language selection',
    suitableJobs: 'Matching Job Posts',
    card: 'Card',
    table: 'Table',
    filterImpact: 'Filter Impact',
    eliminationSummary: 'Elimination engine summary',
    total: 'Total',
    suitable: 'Matching',
    rejected: 'Rejected',
    averageScore: 'Average Score',
    matchCriteria: 'Matched Criteria',
    activeFilterSummary: 'Active Filter Summary',
    hiddenQueryTitle: 'Hidden source query layer',
    hiddenQueryText: 'The user search intent is converted internally into source queries. This prototype does not show those details in the UI.',
    noResultsHint: 'Relax exclude terms or country/source selections.',
    titleIncludeShort: 'Title include',
    titleExcludeShort: 'Title exclude',
    descriptionIncludeShort: 'Description include',
    descriptionExcludeShort: 'Description exclude',
    country: 'Country',
    worldwide: 'Worldwide',
    europe: 'Europe',
    all: 'All',
    result: 'matching jobs',
    noResults: 'No matching jobs for these filters.',
    go: 'Open Job',
    matched: 'Matched criteria',
    language: 'Language',
    source: 'Source'
  },
  DE: {
    heroTitle: 'Globale SAP- und IT-Rollen mit intelligenten Filtern eingrenzen',
    heroText: 'Kombiniere Titel-, Beschreibungs-, Länder- und Quellenregeln in einer Screening-Logik. Sortiere unpassende Rollen aus und konzentriere dich auf relevante SAP/ABAP-Chancen.',
    applyFilters: 'Filter anwenden',
    totalJobs: 'Jobs gesamt',
    totalJobsInline: 'Jobs gesamt',
    matchingJobsLabel: 'Passende Jobs',
    activeCountry: 'Aktives Land',
    filterPanel: 'Filterbereich',
    includeExcludeRules: 'Include-/Exclude-Regeln',
    clear: 'Zurücksetzen',
    titleFilters: 'Titelfilter',
    dataImportTitle: 'Quellenverbindung',
    dataImportHint: 'Jobdaten werden automatisch aus verbundenen Quellen geladen. Arbeitnow ist als erste Live-Quelle verbunden.',
    primarySourceTitle: 'Erste Live-Quelle: Arbeitnow',
    sourceChecking: 'Verbindungsstatus wird geprüft...',
    sourceReady: 'Live-API bereit',
    sourceCredentialsRequired: 'Offizieller/genehmigter API-Zugang erforderlich',
    sourceInfo: 'Details',
    titleInclude: 'Muss im Titel stehen',
    titleExclude: 'Darf nicht im Titel stehen',
    descriptionFilters: 'Beschreibungsfilter',
    descriptionInclude: 'Muss in der Beschreibung stehen',
    descriptionExclude: 'Darf nicht in der Beschreibung stehen',
    countrySelection: 'Länderauswahl',
    sourceSelection: 'Quellenauswahl',
    languageSelection: 'Sprachauswahl',
    suitableJobs: 'Passende Jobanzeigen',
    card: 'Karten',
    table: 'Tabelle',
    filterImpact: 'Filterwirkung',
    eliminationSummary: 'Zusammenfassung der Filterlogik',
    total: 'Gesamt',
    suitable: 'Passend',
    rejected: 'Ausgeschlossen',
    averageScore: 'Durchschnittsscore',
    matchCriteria: 'Trefferkriterien',
    activeFilterSummary: 'Aktive Filterübersicht',
    hiddenQueryTitle: 'Verborgene Quellenabfrage',
    hiddenQueryText: 'Die Suchabsicht wird intern in Quellenabfragen umgewandelt. Dieses Prototype zeigt diese Details nicht in der UI.',
    noResultsHint: 'Lockere Exclude-Begriffe oder Länder-/Quellenauswahl.',
    titleIncludeShort: 'Titel include',
    titleExcludeShort: 'Titel exclude',
    descriptionIncludeShort: 'Beschreibung include',
    descriptionExcludeShort: 'Beschreibung exclude',
    country: 'Land',
    worldwide: 'Weltweit',
    europe: 'Europa',
    all: 'Alle',
    result: 'passende Jobs',
    noResults: 'Keine passenden Jobs.',
    go: 'Job öffnen',
    matched: 'Treffer',
    language: 'Sprache',
    source: 'Quelle'
  },
  FR: {
    heroTitle: 'Affiner les offres SAP et IT internationales avec des filtres intelligents',
    heroText: 'Combine les règles de titre, description, pays et source dans un moteur de sélection unique. Écarte les offres hors cible SAP/ABAP et concentre-toi sur les opportunités pertinentes.',
    applyFilters: 'Appliquer les filtres',
    totalJobs: 'Offres totales',
    totalJobsInline: 'offres totales',
    matchingJobsLabel: 'Offres compatibles',
    activeCountry: 'Pays actif',
    filterPanel: 'Panneau de filtres',
    includeExcludeRules: 'Règles include / exclude',
    clear: 'Effacer',
    titleFilters: 'Filtres de titre',
    dataImportTitle: 'Connexion source',
    dataImportHint: 'Les offres sont récupérées automatiquement depuis les sources connectées. Arbeitnow est connecté comme première source live.',
    primarySourceTitle: 'Première source live : Arbeitnow',
    sourceChecking: 'Vérification de la connexion...',
    sourceReady: 'API live prête',
    sourceCredentialsRequired: 'Accès API officiel/approuvé requis',
    sourceInfo: 'Détails',
    titleInclude: 'Doit être dans le titre',
    titleExclude: 'Ne doit pas être dans le titre',
    descriptionFilters: 'Filtres de description',
    descriptionInclude: 'Doit être dans la description',
    descriptionExclude: 'Ne doit pas être dans la description',
    countrySelection: 'Sélection du pays',
    sourceSelection: 'Sélection de la source',
    languageSelection: 'Sélection de la langue',
    suitableJobs: 'Offres compatibles',
    card: 'Carte',
    table: 'Tableau',
    filterImpact: 'Impact des filtres',
    eliminationSummary: 'Résumé du moteur d’élimination',
    total: 'Total',
    suitable: 'Compatible',
    rejected: 'Écartées',
    averageScore: 'Score moyen',
    matchCriteria: 'Critères correspondants',
    activeFilterSummary: 'Résumé des filtres actifs',
    hiddenQueryTitle: 'Couche de requête source masquée',
    hiddenQueryText: 'L’intention de recherche est convertie en requêtes source en interne. Ce prototype ne montre pas ces détails dans l’UI.',
    noResultsHint: 'Assouplis les exclusions ou les sélections pays/source.',
    titleIncludeShort: 'Titre include',
    titleExcludeShort: 'Titre exclude',
    descriptionIncludeShort: 'Description include',
    descriptionExcludeShort: 'Description exclude',
    country: 'Pays',
    worldwide: 'Monde entier',
    europe: 'Europe',
    all: 'Tous',
    result: 'offres compatibles',
    noResults: 'Aucune offre compatible.',
    go: 'Voir l’offre',
    matched: 'Critères',
    language: 'Langue',
    source: 'Source'
  },
  ES: {
    heroTitle: 'Reduce empleos globales SAP e IT con filtros inteligentes',
    heroText: 'Combina reglas de título, descripción, país y fuente en un solo motor de selección. Descarta roles fuera de tu foco SAP/ABAP y céntrate en oportunidades realmente relevantes.',
    applyFilters: 'Aplicar filtros',
    totalJobs: 'Empleos totales',
    totalJobsInline: 'empleos totales',
    matchingJobsLabel: 'Empleos compatibles',
    activeCountry: 'País activo',
    filterPanel: 'Panel de filtros',
    includeExcludeRules: 'Reglas include / exclude',
    clear: 'Limpiar',
    titleFilters: 'Filtros de título',
    dataImportTitle: 'Conexión de fuente',
    dataImportHint: 'Los empleos se obtienen automáticamente desde fuentes conectadas. Arbeitnow está conectado como primera fuente en vivo.',
    primarySourceTitle: 'Primera fuente en vivo: Arbeitnow',
    sourceChecking: 'Comprobando conexión...',
    sourceReady: 'API en vivo lista',
    sourceCredentialsRequired: 'Se requiere acceso API oficial/aprobado',
    sourceInfo: 'Detalles',
    titleInclude: 'Debe estar en el título',
    titleExclude: 'No debe estar en el título',
    descriptionFilters: 'Filtros de descripción',
    descriptionInclude: 'Debe estar en la descripción',
    descriptionExclude: 'No debe estar en la descripción',
    countrySelection: 'Selección de país',
    sourceSelection: 'Selección de fuente',
    languageSelection: 'Selección de idioma',
    suitableJobs: 'Empleos compatibles',
    card: 'Tarjeta',
    table: 'Tabla',
    filterImpact: 'Impacto del filtro',
    eliminationSummary: 'Resumen del motor de eliminación',
    total: 'Total',
    suitable: 'Compatible',
    rejected: 'Descartados',
    averageScore: 'Puntuación media',
    matchCriteria: 'Criterios coincidentes',
    activeFilterSummary: 'Resumen de filtros activos',
    hiddenQueryTitle: 'Capa oculta de consulta a fuentes',
    hiddenQueryText: 'La intención de búsqueda se convierte internamente en consultas a fuentes. Este prototipo no muestra esos detalles en la UI.',
    noResultsHint: 'Relaja los términos de exclusión o las selecciones de país/fuente.',
    titleIncludeShort: 'Título include',
    titleExcludeShort: 'Título exclude',
    descriptionIncludeShort: 'Descripción include',
    descriptionExcludeShort: 'Descripción exclude',
    country: 'País',
    worldwide: 'Mundial',
    europe: 'Europa',
    all: 'Todos',
    result: 'empleos compatibles',
    noResults: 'No hay empleos compatibles.',
    go: 'Abrir empleo',
    matched: 'Criterios',
    language: 'Idioma',
    source: 'Fuente'
  },
  NL: {
    heroTitle: 'Verfijn wereldwijde SAP- en IT-rollen met slimme filters',
    heroText: 'Combineer titel-, beschrijvings-, land- en bronregels in één screeningsengine. Filter rollen buiten je SAP/ABAP-focus weg en richt je op kansen die echt relevant zijn.',
    applyFilters: 'Filters toepassen',
    totalJobs: 'Totaal vacatures',
    totalJobsInline: 'totaal vacatures',
    matchingJobsLabel: 'Passende vacatures',
    activeCountry: 'Actief land',
    filterPanel: 'Filterpaneel',
    includeExcludeRules: 'Include-/exclude-regels',
    clear: 'Wissen',
    titleFilters: 'Titelfilters',
    dataImportTitle: 'Bronverbinding',
    dataImportHint: 'Vacaturedata wordt automatisch opgehaald uit gekoppelde bronnen. Arbeitnow is gekoppeld als eerste live bron.',
    primarySourceTitle: 'Eerste live bron: Arbeitnow',
    sourceChecking: 'Verbindingsstatus controleren...',
    sourceReady: 'Live API klaar',
    sourceCredentialsRequired: 'Officiële/goedgekeurde API-toegang vereist',
    sourceInfo: 'Details',
    titleInclude: 'Moet in titel staan',
    titleExclude: 'Mag niet in titel staan',
    descriptionFilters: 'Beschrijvingfilters',
    descriptionInclude: 'Moet in beschrijving staan',
    descriptionExclude: 'Mag niet in beschrijving staan',
    countrySelection: 'Landselectie',
    sourceSelection: 'Bronselectie',
    languageSelection: 'Taalselectie',
    suitableJobs: 'Passende vacatures',
    card: 'Kaart',
    table: 'Tabel',
    filterImpact: 'Filterimpact',
    eliminationSummary: 'Samenvatting van filtermotor',
    total: 'Totaal',
    suitable: 'Passend',
    rejected: 'Afgewezen',
    averageScore: 'Gemiddelde score',
    matchCriteria: 'Overeenkomende criteria',
    activeFilterSummary: 'Actieve filtersamenvatting',
    hiddenQueryTitle: 'Verborgen bronquery-laag',
    hiddenQueryText: 'De zoekintentie wordt intern omgezet naar bronqueries. Dit prototype toont die details niet in de UI.',
    noResultsHint: 'Maak exclude-termen of land-/bronselecties minder streng.',
    titleIncludeShort: 'Titel include',
    titleExcludeShort: 'Titel exclude',
    descriptionIncludeShort: 'Beschrijving include',
    descriptionExcludeShort: 'Beschrijving exclude',
    country: 'Land',
    worldwide: 'Wereldwijd',
    europe: 'Europa',
    all: 'Alle',
    result: 'passende vacatures',
    noResults: 'Geen passende vacatures.',
    go: 'Vacature openen',
    matched: 'Criteria',
    language: 'Taal',
    source: 'Bron'
  }
};

const state = {
  selectedCountries: new Set(['Germany', 'Ireland', 'Netherlands', 'United Kingdom', 'Canada', 'Australia', 'New Zealand']),
  selectedSources: new Set(['Arbeitnow', 'LinkedIn', 'Indeed', 'EURES', 'Company Career Page', 'Welcome to the Jungle']),
  uiLanguage: 'TR'
};

function currentText() {
  return dictionary[state.uiLanguage] || dictionary.TR;
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function translateStaticUi() {
  const t = currentText();
  document.documentElement.lang = state.uiLanguage.toLowerCase();
  setText('heroTitle', t.heroTitle);
  setText('heroText', t.heroText);
  setText('filterPanelTitle', t.filterPanel);
  setText('filterPanelSubtitle', t.includeExcludeRules);
  setText('resetFilters', t.clear);
  setText('dataImportTitle', t.dataImportTitle);
  setText('dataImportHint', t.dataImportHint);
  setText('primarySourceTitle', t.primarySourceTitle);
  setText('linkedinSourceInfo', t.sourceInfo);
  setText('titleFiltersTitle', t.titleFilters);
  setText('titleIncludeLabel', t.titleInclude);
  setText('titleExcludeLabel', t.titleExclude);
  setText('descriptionFiltersTitle', t.descriptionFilters);
  setText('descriptionIncludeLabel', t.descriptionInclude);
  setText('descriptionExcludeLabel', t.descriptionExclude);
  setText('countrySelectTitle', t.countrySelection);
  setText('sourceSelectTitle', t.sourceSelection);
  setText('applyFilters', t.applyFilters);
  setText('resultsTitle', t.suitableJobs);
  setText('cardViewButton', t.card);
  setText('tableViewButton', t.table);
  setText('insightsTitle', t.filterImpact);
  setText('insightsSubtitle', t.eliminationSummary);
  setText('impactTotalLabel', t.total);
  setText('impactMatchedLabel', t.suitable);
  setText('impactRejectedLabel', t.rejected);
  setText('impactScoreLabel', t.averageScore);
  setText('matchCriteriaTitle', t.matchCriteria);
  setText('activeSummaryTitle', t.activeFilterSummary);
  setText('hiddenQueryTitle', t.hiddenQueryTitle);
  setText('hiddenQueryText', t.hiddenQueryText);
}

function termsFrom(id) {
  return document.getElementById(id).value.split(/\n|,/).map((term) => term.trim()).filter(Boolean);
}

function includesAny(text, terms) {
  if (!terms.length) return true;
  return terms.some((term) => text.toLowerCase().includes(term.toLowerCase()));
}

function includesAll(text, terms) {
  if (!terms.length) return true;
  return terms.every((term) => text.toLowerCase().includes(term.toLowerCase()));
}

function excludesAll(text, terms) {
  if (!terms.length) return true;
  return terms.every((term) => !text.toLowerCase().includes(term.toLowerCase()));
}

function selectedOrAll(set, value) {
  return set.size === 0 || set.has(value);
}

function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]).filter(Boolean))];
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(value = '#') {
  try {
    const url = new URL(value, window.location.origin);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
  } catch {
    // Fall through to the safe placeholder.
  }
  return '#';
}

function availableCountries() {
  return [...new Set(['WORLDWIDE', 'EUROPE', ...countries.filter((country) => !['WORLDWIDE', 'EUROPE'].includes(country)), ...uniqueValues(jobsStore, 'country')])];
}

function availableSources() {
  return [...new Set([...sources, ...uniqueValues(jobsStore, 'source')])];
}

function countryMatches(jobCountry) {
  if (state.selectedCountries.size === 0) return true;
  if (state.selectedCountries.has('WORLDWIDE')) return true;
  if (state.selectedCountries.has('EUROPE') && europeCountries.has(jobCountry)) return true;
  return state.selectedCountries.has(jobCountry);
}

function normalizeJob(job, index = 0) {
  if (!job || typeof job !== 'object') return null;
  const title = String(job.title || job.role || '').trim();
  const description = String(job.description || job.summary || '').trim();
  if (!title || !description) return null;
  return {
    id: job.id || `job-${Date.now()}-${index}`,
    title,
    company: String(job.company || 'Unknown Company').trim(),
    country: String(job.country || 'Worldwide').trim(),
    city: String(job.city || job.location || '').trim(),
    source: String(job.source || 'Imported').trim(),
    language: String(job.language || 'EN').trim().toUpperCase(),
    score: Number(job.score) || null,
    description,
    url: String(job.url || '#').trim()
  };
}

function scoreJob(job, filters) {
  if (job.score) return job.score;
  let score = 42;
  filters.titleInclude.forEach((term) => {
    if (job.title.toLowerCase().includes(term.toLowerCase())) score += 13;
  });
  filters.descriptionInclude.forEach((term) => {
    if (job.description.toLowerCase().includes(term.toLowerCase())) score += 7;
  });
  if (countryMatches(job.country)) score += 6;
  if (selectedOrAll(state.selectedSources, job.source)) score += 5;
  return Math.min(98, score);
}

async function checkLinkedInSourceStatus() {
  const t = currentText();
  setText('primarySourceStatus', t.sourceChecking);
  try {
    const response = await fetch('/api/sources/arbeitnow/status');
    const payload = await response.json();
    const text = payload.status === 'ready' ? t.sourceReady : payload.status;
    setText('primarySourceStatus', text);
  } catch {
    setText('primarySourceStatus', t.sourceCredentialsRequired);
  }
}

async function loadJobsFromBackend() {
  try {
    const filters = activeFilters();
    const params = new URLSearchParams({
      titleInclude: filters.titleInclude.join('|'),
      descriptionInclude: filters.descriptionInclude.join('|'),
      countries: [...state.selectedCountries].join('|'),
      sources: [...state.selectedSources].join('|')
    });
    const response = await fetch(`/api/jobs/search?${params.toString()}`);
    const payload = await response.json();
    const jobs = Array.isArray(payload.jobs) ? payload.jobs.map(normalizeJob).filter(Boolean) : [];
    if (!jobs.length) throw new Error('No jobs returned');
    jobsStore = jobs;
    sourceMode = payload.sourceQuery ? `${payload.sourceMode || 'backend'}: ${payload.sourceQuery}` : (payload.sourceMode || 'backend');
    const sourceValues = uniqueValues(jobsStore, 'source');
    if (sourceValues.length) state.selectedSources = new Set(sourceValues);
    renderAll();
  } catch {
    sourceMode = 'frontend_seed_fallback';
    renderAll();
  }
}

function activeFilters() {
  return {
    titleInclude: termsFrom('titleInclude'),
    titleExclude: termsFrom('titleExclude'),
    descriptionInclude: termsFrom('descriptionInclude'),
    descriptionExclude: termsFrom('descriptionExclude')
  };
}

function matchingReasons(job, filters) {
  const title = filters.titleInclude.filter((term) => job.title.toLowerCase().includes(term.toLowerCase()));
  const desc = filters.descriptionInclude.filter((term) => job.description.toLowerCase().includes(term.toLowerCase()));
  return [...title, ...desc, job.country, job.source, job.language].slice(0, 7);
}

function filteredJobs() {
  const filters = activeFilters();
  return jobsStore.filter((job) => (
    includesAll(job.title, filters.titleInclude) &&
    excludesAll(job.title, filters.titleExclude) &&
    includesAny(job.description, filters.descriptionInclude) &&
    excludesAll(job.description, filters.descriptionExclude) &&
    countryMatches(job.country) &&
    selectedOrAll(state.selectedSources, job.source)
  ));
}

function optionLabel(value, groupId) {
  const t = currentText();
  if (groupId === 'countryChips' && value === 'WORLDWIDE') return t.worldwide;
  if (groupId === 'countryChips' && value === 'EUROPE') return t.europe;
  return value;
}

function chipHtml(value, active, groupId) {
  return `<button class="select-chip ${active ? 'active' : ''}" type="button" data-value="${value}">${optionLabel(value, groupId)}</button>`;
}

function renderChipGroup(id, values, set) {
  const root = document.getElementById(id);
  root.innerHTML = values.map((value) => chipHtml(value, set.has(value), id)).join('');
  root.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.value;
      if (set.has(value)) set.delete(value);
      else set.add(value);
      renderAll();
    });
  });
}

function renderJobs() {
  const t = currentText();
  const filters = activeFilters();
  const jobs = filteredJobs();
  const grid = document.getElementById('jobsGrid');

  if (!jobs.length) {
    grid.innerHTML = `<div class="empty-state"><strong>${t.noResults}</strong><span>${t.noResultsHint}</span></div>`;
  } else {
    grid.innerHTML = jobs.map((job) => {
      const reasons = matchingReasons(job, filters);
      const companyInitials = escapeHtml(job.company.split(' ').map((word) => word[0]).join('').slice(0, 2));
      return `
        <article class="job-card">
          <div class="job-card-top">
            <div class="company-mark">${companyInitials}</div>
            <div>
              <h4>${escapeHtml(job.title)}</h4>
              <p>${escapeHtml(job.company)}</p>
            </div>
            <div class="match-ring" style="--score:${scoreJob(job, filters) * 3.6}deg"><span>${scoreJob(job, filters)}%</span></div>
          </div>
          <div class="job-meta">
            <span>${escapeHtml(job.country)} / ${escapeHtml(job.city)}</span>
            <span>${escapeHtml(t.source)}: ${escapeHtml(job.source)}</span>
            <span>${escapeHtml(t.language)}: ${escapeHtml(job.language)}</span>
          </div>
          <p class="job-description">${escapeHtml(job.description)}</p>
          <div class="matched-tags">
            <b>${escapeHtml(t.matched)}</b>
            ${reasons.map((reason) => `<span>${escapeHtml(reason)}</span>`).join('')}
          </div>
          <a class="job-link" href="${safeUrl(job.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.go)}</a>
        </article>
      `;
    }).join('');
  }

  document.getElementById('resultSummary').textContent = `${jobs.length} ${t.result} / ${jobsStore.length} ${t.totalJobsInline}`;
}

function renderStats() {
  const jobs = filteredJobs();
  const filters = activeFilters();
  const rejected = jobsStore.length - jobs.length;
  const avg = Math.round(jobs.reduce((sum, job) => sum + scoreJob(job, filters), 0) / Math.max(1, jobs.length));
  document.getElementById('impactTotal').textContent = jobsStore.length;
  document.getElementById('impactMatched').textContent = jobs.length;
  document.getElementById('impactRejected').textContent = rejected;
  document.getElementById('impactScore').textContent = `${avg}%`;
}

function renderInsights() {
  const t = currentText();
  const filters = activeFilters();
  const bars = [
    [t.titleIncludeShort, filters.titleInclude.length],
    [t.titleExcludeShort, filters.titleExclude.length],
    [t.descriptionIncludeShort, filters.descriptionInclude.length],
    [t.descriptionExcludeShort, filters.descriptionExclude.length],
    [t.country, state.selectedCountries.size],
    [t.source, state.selectedSources.size]
  ];
  const max = Math.max(...bars.map((item) => item[1]), 1);

  document.getElementById('matchBars').innerHTML = bars.map(([label, value]) => `
    <div class="criteria-row">
      <span>${label}</span>
      <div><i style="width:${(value / max) * 100}%"></i></div>
      <b>${value}</b>
    </div>
  `).join('');

  document.getElementById('summaryChips').innerHTML = [
    `Mode: ${sourceMode}`,
    `${t.titleIncludeShort}: ${filters.titleInclude.length}`,
    `${t.titleExcludeShort}: ${filters.titleExclude.length}`,
    `${t.descriptionIncludeShort}: ${filters.descriptionInclude.length}`,
    `${t.descriptionExcludeShort}: ${filters.descriptionExclude.length}`,
    `${t.country}: ${state.selectedCountries.size || t.all}`,
    `${t.source}: ${state.selectedSources.size || t.all}`
  ].map((item) => `<span>${item}</span>`).join('');
}

function renderAll() {
  translateStaticUi();
  renderChipGroup('countryChips', availableCountries(), state.selectedCountries);
  renderChipGroup('sourceChips', availableSources(), state.selectedSources);
  renderJobs();
  renderStats();
  renderInsights();
}

function resetFilters() {
  document.getElementById('titleInclude').value = 'SAP\nConsultant';
  document.getElementById('titleExclude').value = 'Senior Manager\nInternship\nFreelance';
  document.getElementById('descriptionInclude').value = 'visa sponsorship\nrelocation\nEnglish';
  document.getElementById('descriptionExclude').value = 'native German\nsecurity clearance\nunpaid';
  state.selectedCountries = new Set(['Germany', 'Ireland', 'Netherlands', 'United Kingdom', 'Canada', 'Australia', 'New Zealand']);
  state.selectedSources = new Set(['Arbeitnow', 'LinkedIn', 'Indeed', 'EURES', 'Company Career Page', 'Welcome to the Jungle']);
  renderAll();
}

['titleInclude', 'titleExclude', 'descriptionInclude', 'descriptionExclude'].forEach((id) => {
  document.getElementById(id).addEventListener('input', renderAll);
});

document.getElementById('uiLanguage').addEventListener('change', (event) => {
  state.uiLanguage = event.target.value;
  renderAll();
});
document.getElementById('resetFilters').addEventListener('click', resetFilters);
document.getElementById('applyFilters').addEventListener('click', loadJobsFromBackend);
document.getElementById('linkedinSourceInfo').addEventListener('click', () => {
  window.open('/backend/README.md', '_blank');
});
renderAll();
checkLinkedInSourceStatus();
loadJobsFromBackend();
