import { BRAND } from './brand';
import { stock } from './projects';

export const STUDIO_HERO_IMAGE = stock(3, 2400);
export const STUDIO_SIDE_L_IMAGE = stock(5, 500);
export const STUDIO_SIDE_R_IMAGE = stock(6, 500);
export const STUDIO_INTRO_L_IMAGE = stock(7, 900);
export const STUDIO_INTRO_R_IMAGE = stock(6, 900);
export const STUDIO_CTA_IMAGE = stock(2, 2000);
export const STUDIO_BAND_IMAGE = stock(8, 2000);

export const STUDIO_MARQUEE_ITEMS = [
  `${BRAND.stats.projects} ολοκληρωμένα έργα`,
  `${BRAND.stats.years} χρόνια εμπειρίας`,
  'εξατομικευμένες λύσεις',
  'concept & moodboard',
  'επίβλεψη υλοποίησης',
];

// Homepage teasers link out to real portfolio entries (by slug) rather than owning
// separate detail pages — keeps every "Δείτε το έργο" click landing somewhere real.
export const FEATURED_PROJECTS = [
  { title: 'Σαλόνι κατοικίας', cats: 'Διακόσμηση εσωτερικού', place: 'Χανιά, 2025', img: stock(10), slug: 'minimal-apartment' },
  { title: 'Γραφείο', cats: 'Επαγγελματικός χώρος', place: 'Ηράκλειο, 2025', img: stock(4), slug: 'executive' },
  { title: 'Υπνοδωμάτιο', cats: 'Διακόσμηση δωματίου', place: 'Ρέθυμνο, 2024', img: stock(3), slug: 'harmony' },
];

export const STUDIO_SERVICES = [
  { title: 'Πρόταση διακόσμησης', text: 'Ολοκληρωμένο concept, παλέτα υλικών και χρωμάτων, moodboard και λίστα επίπλων.', img: stock(5, 800), ph: 'Moodboard' },
  { title: 'Διακόσμηση σαλονιού', text: 'Διάταξη χώρου, επιλογή καθιστικού, φωτισμού και υφασμάτων.', img: stock(3, 800), ph: 'Σαλόνι' },
  { title: 'Διακόσμηση δωματίου', text: 'Υπνοδωμάτιο, παιδικό ή γραφείο — ήρεμες παλέτες και έξυπνη αποθήκευση.', img: stock(10, 800), ph: 'Δωμάτιο' },
  { title: 'Σχεδιασμός χώρου', text: 'Κατόψεις και λειτουργική οργάνωση πριν από κάθε αγορά.', img: stock(8, 800), ph: 'Κάτοψη' },
  { title: 'Επίβλεψη υλοποίησης', text: 'Συνεργασία με συνεργεία και προμηθευτές ώστε το αποτέλεσμα να βγει όπως σχεδιάστηκε.', img: stock(9, 800), ph: 'Εργοτάξιο' },
];

export const STUDIO_EXPERTISE = [
  { label: 'Επαγγελματικοί χώροι', sub: 'Γραφεία, καταστήματα\nκαι χώροι φιλοξενίας', stat: BRAND.stats.commercial, statLabel: 'Επαγγελματικά έργα', img: stock(4, 1200), ph: 'Επαγγελματικός χώρος' },
  { label: 'Κατοικίες', sub: 'Διαμερίσματα, μονοκατοικίες\nκαι εξοχικά', stat: BRAND.stats.residential, statLabel: 'Έργα κατοικιών', img: stock(3, 1200), ph: 'Κατοικία' },
];

export const STUDIO_PROCESS = [
  { num: '01', tag: 'Έρευνα', title: 'Γνωριμία', text: 'Συζητάμε ανάγκες, τρόπο ζωής και προϋπολογισμό.', img: stock(0, 900), ph: 'Γνωριμία' },
  { num: '02', tag: 'Concept', title: 'Ιδέα', text: 'Παρουσιάζουμε διατάξεις, ιδέες και κατευθύνσεις σχεδιασμού.', img: stock(1, 900), ph: 'Concept' },
  { num: '03', tag: 'Μελέτη', title: 'Σχεδιασμός', text: 'Αναλυτικά σχέδια, υλικά και τελικές προδιαγραφές.', img: stock(2, 900), ph: 'Υλικά' },
  { num: '04', tag: 'Υλοποίηση', title: 'Εκτέλεση', text: 'Επιβλέπουμε την εφαρμογή ώστε το αποτέλεσμα να ταιριάζει με τη μελέτη.', img: stock(9, 900), ph: 'Αποτέλεσμα' },
];

export const STUDIO_TESTIMONIALS = [
  {
    name: 'Μαρία Κ.', role: 'Κατοικία, Ρέθυμνο', img: stock(3, 1200), ph: 'Ολοκληρωμένο έργο',
    title: 'Μεταμόρφωσαν το σπίτι μας σε κάτι που μας μοιάζει απόλυτα.',
    text: 'Από την πρώτη συνάντηση ένιωσα ότι ακούστηκε αυτό που ζητούσα. Οι προτάσεις ήταν συγκεκριμένες, τα υλικά προσεγμένα και το αποτέλεσμα ξεπέρασε τις προσδοκίες μας — μέσα στον χρόνο και τον προϋπολογισμό που είχαμε συμφωνήσει.',
  },
  {
    name: 'Γιώργος Δ.', role: 'Γραφεία, Ηράκλειο', img: stock(4, 1200), ph: 'Επαγγελματικός χώρος',
    title: 'Ένα γραφείο που τελικά δουλεύει για την ομάδα μας.',
    text: 'Ζητήσαμε έναν χώρο που να αντέχει σε καθημερινή χρήση χωρίς να μοιάζει ψυχρός. Η μελέτη έλυσε προβλήματα ροής που είχαμε χρόνια και οι συνεργάτες τους παρέδωσαν στην ώρα τους.',
  },
  {
    name: 'Ελένη Π.', role: 'Ανακαίνιση, Χανιά', img: stock(10, 1200), ph: 'Καθιστικό',
    title: 'Καθαρές αποφάσεις, χωρίς άγχος σε καμία φάση.',
    text: 'Είχαμε πολλές ιδέες και μηδενική σειρά. Μας βοήθησαν να κρατήσουμε τα σωστά, να απορρίψουμε τα υπόλοιπα και να δούμε το αποτέλεσμα πριν ξεκινήσει η εργασία.',
  },
  {
    name: 'Νίκος & Άννα', role: 'Εξοχική κατοικία, Άγιος Νικόλαος', img: stock(9, 1200), ph: 'Εξοχική κατοικία',
    title: 'Σεβάστηκαν τον χαρακτήρα του σπιτιού.',
    text: 'Φοβόμασταν ότι θα χαθεί η αίσθηση του τόπου. Αντίθετα, τα υλικά και ο φωτισμός ανέδειξαν ό,τι αγαπούσαμε ήδη στον χώρο — με πολύ μεγαλύτερη άνεση στην καθημερινότητα.',
  },
];

export const STUDIO_CONTACT_FIELDS = [
  { key: 'name', label: 'Ονοματεπώνυμο', type: 'text' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Τηλέφωνο', type: 'tel' },
  { key: 'heading-project', label: 'Το έργο σας', type: 'heading' },
  { key: 'ptype', label: 'Τύπος χώρου', type: 'select', options: ['Κατοικία', 'Σαλόνι', 'Υπνοδωμάτιο', 'Επαγγελματικός χώρος', 'Άλλο'] },
  { key: 'loc', label: 'Τοποθεσία', type: 'text' },
  { key: 'message', label: 'Λεπτομέρειες', type: 'textarea' },
];
