import { BRAND } from './brand';

export const unsplash = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Κοινή δεξαμενή φωτογραφιών (Unsplash). Ποια χρησιμοποιείται πού: CREDITS.md.
// Για πραγματικό πελάτη, βάλε τις δικές του εικόνες στο public/images/ και γράψε
// απευθείας '/images/...' στα img / heroImg / gallery παρακάτω.
export const STOCK_PHOTO_IDS = [
  '1613490493576-7fde63acd811', // 0  βίλα με πισίνα (εξωτερικό)
  '1600047509807-ba8f99d2cdde', // 1  μονοκατοικία, ξύλινη πρόσοψη
  '1600566753190-17f0baa2a6c3', // 2  κατοικία, ξύλο & γυαλί
  '1600607687939-ce8a6c25118c', // 3  καθιστικό με τζάκι
  '1497366216548-37526070297c', // 4  γραφεία, διάδρομος
  '1524758631624-e2822e304c36', // 5  lounge γραφείου
  '1556911220-bff31c812dba', // 6  κουζίνα
  '1567401893414-76b7b1e5a7a5', // 7  κατάστημα ρούχων
  '1497366811353-6870744d04b2', // 8  αίθουσα συσκέψεων
  '1613977257363-707ba9348227', // 9  βίλα με πισίνα & κήπο
  '1522708323590-d24dbb6b0267', // 10 διαμέρισμα, σαλόνι-κουζίνα
];

export const stock = (i, w) => unsplash(STOCK_PHOTO_IDS[i], w);

export const HERO_IMAGE = stock(0, 2000);
export const QUOTE_IMAGE = stock(1, 1800);

export const FILTERS = [
  { id: 'all', label: 'Όλα' },
  { id: 'res', label: 'Κατοικίες' },
  { id: 'com', label: 'Επαγγελματικά' },
];

export const PORTFOLIO_MARQUEE_ITEMS = [
  `${BRAND.stats.projects} ολοκληρωμένα έργα`,
  `${BRAND.stats.years} χρόνια εμπειρίας`,
  'κατοικίες & επαγγελματικοί χώροι',
  `${BRAND.stats.satisfaction} ικανοποιημένοι πελάτες`,
];

// Κάθε έργο = μία κάρτα στο /projects + μία σελίδα στο /project/:slug.
// slug: λατινικά πεζά, αριθμοί και παύλες (μπαίνει στο URL) — μοναδικό.
// cat: 'res' (κατοικία) ή 'com' (επαγγελματικό) — βλ. FILTERS.
// gallery: ακριβώς 5 εικόνες (η σελίδα έργου έχει 5 θέσεις).
export const PROJECTS = [
  {
    slug: 'harmony',
    img: stock(3),
    heroImg: stock(3, 2000),
    ph: 'Καθιστικό',
    title: 'Κατοικία Harmony',
    cats: 'Κατοικία',
    place: 'Ρέθυμνο, 2026',
    cat: 'res',
    details: {
      leadTitle: 'Ένα διαμέρισμα φτιαγμένο για ήρεμη καθημερινότητα.',
      leadText:
        'Η Κατοικία Harmony στο Ρέθυμνο σχεδιάστηκε γύρω από το φυσικό φως και τα ζεστά, φυσικά υλικά. Κάθε δωμάτιο έχει τον δικό του χαρακτήρα, χωρίς να χάνεται η αίσθηση ενότητας του χώρου.',
      description:
        'Η ανακαίνιση ολοκληρώθηκε το 2026 στο Ρέθυμνο: μια κατοικία που συνδυάζει λειτουργικότητα με μια ήρεμη, διαχρονική αισθητική — φτιαγμένη να αντέχει στον χρόνο.',
      owners: 'Δημήτρης & Σοφία Κ.',
      budget: '€180.000',
      servicesText: 'Πρόταση διακόσμησης & επίβλεψη',
      area: '140 m²',
      gallery: [stock(6, 1200), stock(10, 1200), stock(9, 1200), stock(0, 1200), stock(2, 1200)],
    },
  },
  {
    slug: 'executive',
    img: stock(4),
    heroImg: stock(4, 2000),
    ph: 'Αίθουσα συσκέψεων',
    title: 'Γραφεία Executive',
    cats: 'Επαγγελματικός χώρος',
    place: 'Ηράκλειο, 2025',
    cat: 'com',
    details: {
      leadTitle: 'Χώροι εργασίας που εμπνέουν συνεργασία.',
      leadText:
        'Τα Γραφεία Executive στο Ηράκλειο σχεδιάστηκαν με έμφαση στη ροή, το φυσικό φως και την ευελιξία των χώρων συνεργασίας.',
      description:
        'Ολοκληρώθηκε το 2025 στο Ηράκλειο: ένα σύγχρονο περιβάλλον εργασίας με καθαρές γραμμές και ζώνες που προσαρμόζονται στις ανάγκες της ομάδας.',
      owners: 'Executive Group ΑΕ',
      budget: '€2.1 εκατ.',
      servicesText: 'Μελέτη & επίβλεψη υλοποίησης',
      area: '480 m²',
      gallery: [stock(8, 1200), stock(10, 1200), stock(0, 1200), stock(2, 1200), stock(1, 1200)],
    },
  },
  {
    slug: 'modern-co-working',
    img: stock(5),
    heroImg: stock(5, 2000),
    ph: 'Co-working',
    title: 'Modern Co-working',
    cats: 'Επαγγελματικός χώρος',
    place: 'Χανιά, 2026',
    cat: 'com',
    details: {
      leadTitle: 'Ένας κοινόχρηστος χώρος με προσωπικότητα.',
      leadText:
        'Το Modern Co-working στα Χανιά φιλοξενεί ομάδες κάθε μεγέθους, με ευέλικτες ζώνες εργασίας, ηρεμίας και συνάντησης.',
      description:
        'Ολοκληρώθηκε το 2026 στα Χανιά: ένας co-working χώρος σχεδιασμένος να νιώθει φιλόξενος όσο και επαγγελματικός, για ανεξάρτητους επαγγελματίες και μικρές ομάδες.',
      owners: 'Co-working Hub ΙΚΕ',
      budget: '€950.000',
      servicesText: 'Concept & σχεδιασμός χώρου',
      area: '620 m²',
      gallery: [stock(1, 1200), stock(4, 1200), stock(7, 1200), stock(10, 1200), stock(3, 1200)],
    },
  },
  {
    slug: 'luxury-villa',
    img: stock(6),
    heroImg: stock(6, 2000),
    ph: 'Κουζίνα',
    title: 'Luxury Villa',
    cats: 'Κατοικία',
    place: 'Ελούντα, 2026',
    cat: 'res',
    details: {
      leadTitle: 'Μια βίλα που αναπνέει το τοπίο της Ελούντας.',
      leadText:
        'Η Luxury Villa στην Ελούντα σχεδιάστηκε γύρω από τη θέα, το φυσικό φως και τα τοπικά υλικά — ένας χώρος που δένει με το τοπίο του.',
      description:
        'Ολοκληρώθηκε το 2026 στην Ελούντα: μια κατοικία διακοπών με άνετους, ανοιχτούς χώρους και προσεγμένη επιλογή υλικών.',
      owners: 'Κώστας & Άννα Λ.',
      budget: '€1.8 εκατ.',
      servicesText: 'Πρόταση διακόσμησης & επίβλεψη',
      area: '310 m²',
      gallery: [stock(9, 1200), stock(3, 1200), stock(0, 1200), stock(10, 1200), stock(1, 1200)],
    },
  },
  {
    slug: 'retail-experience',
    img: stock(7),
    heroImg: stock(7, 2000),
    ph: 'Κατάστημα',
    title: 'Retail Experience',
    cats: 'Επαγγελματικός χώρος',
    place: 'Ρέθυμνο, 2024',
    cat: 'com',
    details: {
      leadTitle: 'Ένα κατάστημα σχεδιασμένο για την εμπειρία του πελάτη.',
      leadText:
        'Το Retail Experience στο Ρέθυμνο συνδυάζει έκθεση προϊόντων, φωτισμό και διαδρομή πελάτη σε ένα ενιαίο, ευανάγνωστο σύνολο.',
      description:
        'Ολοκληρώθηκε το 2024 στο Ρέθυμνο: ένας εμπορικός χώρος σχεδιασμένος να αναδεικνύει το προϊόν χωρίς να κουράζει το μάτι.',
      owners: 'Retail Group ΟΕ',
      budget: '€420.000',
      servicesText: 'Σχεδιασμός χώρου & φωτισμός',
      area: '210 m²',
      gallery: [stock(2, 1200), stock(6, 1200), stock(10, 1200), stock(4, 1200), stock(8, 1200)],
    },
  },
  {
    slug: 'corporate-office',
    img: stock(8),
    heroImg: stock(8, 2000),
    ph: 'Γραφείο',
    title: 'Corporate Office',
    cats: 'Επαγγελματικός χώρος',
    place: 'Ηράκλειο, 2026',
    cat: 'com',
    details: {
      leadTitle: 'Επαγγελματικοί χώροι που ισορροπούν τη σοβαρότητα με την άνεση.',
      leadText:
        'Το Corporate Office στο Ηράκλειο βασίζεται σε καθαρές γραμμές, ζώνες συνεργασίας και υλικά υψηλής ποιότητας. Ο σχεδιασμός δίνει προτεραιότητα στη λειτουργικότητα, χωρίς να χάνει τον χαρακτήρα της εταιρείας.',
      description:
        'Το Corporate Office ολοκληρώθηκε το 2026 στο Ηράκλειο: ένας σύγχρονος χώρος εργασίας σχεδιασμένος να συνδυάζει αποδοτικότητα και φινέτσα — ένα επαγγελματικό περιβάλλον με καθαρό, λειτουργικό σχεδιασμό.',
      owners: 'Robert & Emily White',
      budget: '€3.5 εκατ.',
      servicesText: 'Μελέτη & επίβλεψη',
      area: '600 m²',
      gallery: [stock(4, 1200), stock(7, 1200), stock(1, 1200), stock(9, 1200), stock(6, 1200)],
    },
  },
  {
    slug: 'serenity-villa',
    img: stock(9),
    heroImg: stock(9, 2000),
    ph: 'Είσοδος κατοικίας',
    title: 'Serenity Villa',
    cats: 'Κατοικία',
    place: 'Άγιος Νικόλαος, 2025',
    cat: 'res',
    details: {
      leadTitle: 'Μια είσοδος που προετοιμάζει για ηρεμία.',
      leadText:
        'Η Serenity Villa στον Άγιο Νικόλαο χτίστηκε γύρω από απλές γραμμές, φυσικά υλικά και άφθονο φυσικό φως.',
      description:
        'Ολοκληρώθηκε το 2025 στον Άγιο Νικόλαο: μια εξοχική κατοικία που σέβεται τον τοπικό χαρακτήρα, με χώρους που ανοίγουν προς τον εξωτερικό χώρο.',
      owners: 'Νίκος & Άννα Μ.',
      budget: '€1.2 εκατ.',
      servicesText: 'Πρόταση διακόσμησης',
      area: '260 m²',
      gallery: [stock(3, 1200), stock(6, 1200), stock(1, 1200), stock(10, 1200), stock(2, 1200)],
    },
  },
  {
    slug: 'minimal-apartment',
    img: stock(10),
    heroImg: stock(10, 2000),
    ph: 'Σαλόνι',
    title: 'Minimal Apartment',
    cats: 'Κατοικία',
    place: 'Χανιά, 2025',
    cat: 'res',
    details: {
      leadTitle: 'Λιτότητα που δεν θυσιάζει την άνεση.',
      leadText:
        'Το Minimal Apartment στα Χανιά βασίζεται σε ουδέτερες παλέτες, καθαρές γραμμές και έξυπνη αποθήκευση.',
      description:
        'Ολοκληρώθηκε το 2025 στα Χανιά: ένα διαμέρισμα σχεδιασμένο να νιώθει ευρύχωρο και ήρεμο, με έμφαση στη λειτουργικότητα.',
      owners: 'Ελένη Π.',
      budget: '€95.000',
      servicesText: 'Διακόσμηση σαλονιού',
      area: '78 m²',
      gallery: [stock(6, 1200), stock(9, 1200), stock(3, 1200), stock(0, 1200), stock(2, 1200)],
    },
  },
];

export const projectPath = (project) => `/project/${project.slug}`;
