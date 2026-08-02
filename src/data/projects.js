export const unsplash = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Shared placeholder-photo pool — indices 3..10 line up 1:1 with PROJECTS pj-1..pj-8
// below, so a project's own hero photo can be looked up by index elsewhere (galleries,
// featured teasers) without re-typing ids.
export const STOCK_PHOTO_IDS = [
  '1613490493576-7fde63acd811',
  '1600047509807-ba8f99d2cdde',
  '1600566753190-17f0baa2a6c3',
  '1600607687939-ce8a6c25118c',
  '1497366216548-37526070297c',
  '1524758631624-e2822e304c36',
  '1600880292203-757bb62b4baf',
  '1441984904996-e0b6ba687e04',
  '1497366811353-6870744d04b2',
  '1613977257363-707ba9348227',
  '1522708323590-d24dbb6b0267',
];

export const HERO_IMAGE = unsplash(STOCK_PHOTO_IDS[0], 2000);
export const QUOTE_IMAGE = unsplash(STOCK_PHOTO_IDS[1], 1800);
export const BAND_IMAGE = unsplash(STOCK_PHOTO_IDS[2], 2000);

export const FILTERS = [
  { id: 'all', label: 'Όλα' },
  { id: 'res', label: 'Κατοικίες' },
  { id: 'com', label: 'Επαγγελματικά' },
];

export const PROJECTS = [
  {
    slot: 'pj-1',
    photoId: STOCK_PHOTO_IDS[3],
    img: unsplash(STOCK_PHOTO_IDS[3]),
    ph: 'Καθιστικό',
    title: 'Κατοικία Harmony',
    cats: 'Κατοικία',
    place: 'Αθήνα, 2026',
    cat: 'res',
  },
  {
    slot: 'pj-2',
    photoId: STOCK_PHOTO_IDS[4],
    img: unsplash(STOCK_PHOTO_IDS[4]),
    ph: 'Αίθουσα συσκέψεων',
    title: 'Γραφεία Executive',
    cats: 'Επαγγελματικός χώρος',
    place: 'Θεσσαλονίκη, 2025',
    cat: 'com',
  },
  {
    slot: 'pj-3',
    photoId: STOCK_PHOTO_IDS[5],
    img: unsplash(STOCK_PHOTO_IDS[5]),
    ph: 'Co-working',
    title: 'Modern Co-working',
    cats: 'Επαγγελματικός χώρος',
    place: 'Αθήνα, 2026',
    cat: 'com',
  },
  {
    slot: 'pj-4',
    photoId: STOCK_PHOTO_IDS[6],
    img: unsplash(STOCK_PHOTO_IDS[6]),
    ph: 'Κουζίνα',
    title: 'Luxury Villa',
    cats: 'Κατοικία',
    place: 'Μύκονος, 2026',
    cat: 'res',
  },
  {
    slot: 'pj-5',
    photoId: STOCK_PHOTO_IDS[7],
    img: unsplash(STOCK_PHOTO_IDS[7]),
    ph: 'Κατάστημα',
    title: 'Retail Experience',
    cats: 'Επαγγελματικός χώρος',
    place: 'Πάτρα, 2024',
    cat: 'com',
  },
  {
    slot: 'pj-6',
    photoId: STOCK_PHOTO_IDS[8],
    img: unsplash(STOCK_PHOTO_IDS[8]),
    ph: 'Γραφείο',
    title: 'Corporate Office',
    cats: 'Επαγγελματικός χώρος',
    place: 'Αθήνα, 2026',
    cat: 'com',
  },
  {
    slot: 'pj-7',
    photoId: STOCK_PHOTO_IDS[9],
    img: unsplash(STOCK_PHOTO_IDS[9]),
    ph: 'Είσοδος κατοικίας',
    title: 'Serenity Villa',
    cats: 'Κατοικία',
    place: 'Πάρος, 2025',
    cat: 'res',
  },
  {
    slot: 'pj-8',
    photoId: STOCK_PHOTO_IDS[10],
    img: unsplash(STOCK_PHOTO_IDS[10]),
    ph: 'Σαλόνι',
    title: 'Minimal Apartment',
    cats: 'Κατοικία',
    place: 'Αθήνα, 2025',
    cat: 'res',
  },
];

export const slugify = (title) =>
  title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// Extra copy for each project's detail page (Project.dc.html), keyed by slugify(title).
// Gallery entries index into STOCK_PHOTO_IDS, picked to avoid a project reusing its own
// grid photo as a "different" gallery shot.
export const PROJECT_DETAILS = {
  harmony: {
    leadTitle: 'Ένα διαμέρισμα φτιαγμένο για ήρεμη καθημερινότητα.',
    leadText:
      'Η Κατοικία Harmony στην Αθήνα σχεδιάστηκε γύρω από το φυσικό φως και τα ζεστά, φυσικά υλικά. Κάθε δωμάτιο έχει τον δικό του χαρακτήρα, χωρίς να χάνεται η αίσθηση ενότητας του χώρου.',
    description:
      'Η ανακαίνιση ολοκληρώθηκε το 2026 στην Αθήνα: μια κατοικία που συνδυάζει λειτουργικότητα με μια ήρεμη, διαχρονική αισθητική — φτιαγμένη να αντέχει στον χρόνο.',
    owners: 'Δημήτρης & Σοφία Κ.',
    budget: '€180.000',
    servicesText: 'Πρόταση διακόσμησης & επίβλεψη',
    area: '140 m²',
    gallery: [7, 5, 9, 6, 4],
  },
  executive: {
    leadTitle: 'Χώροι εργασίας που εμπνέουν συνεργασία.',
    leadText:
      'Τα Γραφεία Executive στη Θεσσαλονίκη σχεδιάστηκαν με έμφαση στη ροή, το φυσικό φως και την ευελιξία των χώρων συνεργασίας.',
    description:
      'Ολοκληρώθηκε το 2025 στη Θεσσαλονίκη: ένα σύγχρονο περιβάλλον εργασίας με καθαρές γραμμές και ζώνες που προσαρμόζονται στις ανάγκες της ομάδας.',
    owners: 'Executive Group ΑΕ',
    budget: '€2.1 εκατ.',
    servicesText: 'Μελέτη & επίβλεψη υλοποίησης',
    area: '480 m²',
    gallery: [8, 10, 0, 2, 1],
  },
  'modern-co-working': {
    leadTitle: 'Ένας κοινόχρηστος χώρος με προσωπικότητα.',
    leadText:
      'Το Modern Co-working στην Αθήνα φιλοξενεί ομάδες κάθε μεγέθους, με ευέλικτες ζώνες εργασίας, ηρεμίας και συνάντησης.',
    description:
      'Ολοκληρώθηκε το 2026 στην Αθήνα: ένας co-working χώρος σχεδιασμένος να νιώθει φιλόξενος όσο και επαγγελματικός, για ανεξάρτητους επαγγελματίες και μικρές ομάδες.',
    owners: 'Co-working Athens',
    budget: '€950.000',
    servicesText: 'Concept & σχεδιασμός χώρου',
    area: '620 m²',
    gallery: [1, 4, 7, 10, 3],
  },
  'luxury-villa': {
    leadTitle: 'Μια βίλα που αναπνέει το τοπίο της Μυκόνου.',
    leadText:
      'Η Luxury Villa στη Μύκονο σχεδιάστηκε γύρω από τη θέα, το φυσικό φως και τα τοπικά υλικά — ένας χώρος που δένει με το τοπίο του.',
    description:
      'Ολοκληρώθηκε το 2026 στη Μύκονο: μια κατοικία διακοπών με άνετους, ανοιχτούς χώρους και προσεγμένη επιλογή υλικών.',
    owners: 'Κώστας & Άννα Λ.',
    budget: '€1.8 εκατ.',
    servicesText: 'Πρόταση διακόσμησης & επίβλεψη',
    area: '310 m²',
    gallery: [9, 3, 8, 1, 5],
  },
  'retail-experience': {
    leadTitle: 'Ένα κατάστημα σχεδιασμένο για την εμπειρία του πελάτη.',
    leadText:
      'Το Retail Experience στην Πάτρα συνδυάζει έκθεση προϊόντων, φωτισμό και διαδρομή πελάτη σε ένα ενιαίο, ευανάγνωστο σύνολο.',
    description:
      'Ολοκληρώθηκε το 2024 στην Πάτρα: ένας εμπορικός χώρος σχεδιασμένος να αναδεικνύει το προϊόν χωρίς να κουράζει το μάτι.',
    owners: 'Retail Athens Group',
    budget: '€420.000',
    servicesText: 'Σχεδιασμός χώρου & φωτισμός',
    area: '210 m²',
    gallery: [2, 6, 10, 4, 8],
  },
  'corporate-office': {
    leadTitle: 'Επαγγελματικοί χώροι που ισορροπούν τη σοβαρότητα με την άνεση.',
    leadText:
      'Το Corporate Office στην Αθήνα βασίζεται σε καθαρές γραμμές, ζώνες συνεργασίας και υλικά υψηλής ποιότητας. Ο σχεδιασμός δίνει προτεραιότητα στη λειτουργικότητα, χωρίς να χάνει τον χαρακτήρα της εταιρείας.',
    description:
      'Το Corporate Office ολοκληρώθηκε το 2026 στην Αθήνα: ένας σύγχρονος χώρος εργασίας σχεδιασμένος να συνδυάζει αποδοτικότητα και φινέτσα — ένα επαγγελματικό περιβάλλον με καθαρό, λειτουργικό σχεδιασμό.',
    owners: 'Robert & Emily White',
    budget: '€3.5 εκατ.',
    servicesText: 'Μελέτη & επίβλεψη',
    area: '600 m²',
    gallery: [4, 7, 1, 9, 6],
  },
  'serenity-villa': {
    leadTitle: 'Μια είσοδος που προετοιμάζει για ηρεμία.',
    leadText:
      'Η Serenity Villa στην Πάρο χτίστηκε γύρω από απλές γραμμές, φυσικά υλικά και άφθονο φυσικό φως.',
    description:
      'Ολοκληρώθηκε το 2025 στην Πάρο: μια εξοχική κατοικία που σέβεται τον τοπικό χαρακτήρα, με χώρους που ανοίγουν προς τον εξωτερικό χώρο.',
    owners: 'Νίκος & Άννα Μ.',
    budget: '€1.2 εκατ.',
    servicesText: 'Πρόταση διακόσμησης',
    area: '260 m²',
    gallery: [3, 8, 2, 5, 7],
  },
  'minimal-apartment': {
    leadTitle: 'Λιτότητα που δεν θυσιάζει την άνεση.',
    leadText:
      'Το Minimal Apartment στην Αθήνα βασίζεται σε ουδέτερες παλέτες, καθαρές γραμμές και έξυπνη αποθήκευση.',
    description:
      'Ολοκληρώθηκε το 2025 στην Αθήνα: ένα διαμέρισμα σχεδιασμένο να νιώθει ευρύχωρο και ήρεμο, με έμφαση στη λειτουργικότητα.',
    owners: 'Ελένη Π.',
    budget: '€95.000',
    servicesText: 'Διακόσμηση σαλονιού',
    area: '78 m²',
    gallery: [6, 9, 3, 7, 2],
  },
};
