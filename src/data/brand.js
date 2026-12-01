// ───────────────────────────────────────────────────────────────────────────
// Ρυθμίσεις πελάτη — ό,τι αλλάζει από demo σε demo ζει εδώ.
// Για νέο πελάτη: άλλαξε αυτό το αρχείο + τα projects.js / studio.js.
// Το αρχείο διαβάζεται και από το vite.config.js (για το index.html), οπότε
// πρέπει να μένει «σκέτα δεδομένα»: χωρίς imports και χωρίς browser APIs.
// ───────────────────────────────────────────────────────────────────────────

export const BRAND = {
  // Ταυτότητα
  name: 'interior studio', // λογότυπο header, curtain, footer, <title>
  tagline: 'Interior design studio', // κάτω γραμμή footer
  city: 'Ηράκλειο',
  region: 'Κρήτη',
  pageTitle: 'Το πορτφόλιο μας', // <title>: «{name} — {pageTitle}»
  description: 'Έργα που ορίζουν τον χώρο — portfolio κατοικιών και επαγγελματικών χώρων στην Κρήτη.',

  // Επικοινωνία
  email: 'hello@example.com',
  phone: '+30 2810 000 000', // όπως εμφανίζεται
  phoneHref: '+302810000000', // για το tel: link, χωρίς κενά
  hours: 'Δευ — Σαβ · 10:00—19:00',
  social: [
    { label: 'Instagram', handle: '@interiorstudio', url: 'https://www.instagram.com/' },
  ],

  // Νούμερα (marquee + «Πού ειδικευόμαστε»). Ενδεικτικά στο demo.
  stats: {
    projects: '30+', // ολοκληρωμένα έργα
    years: '3', // χρόνια εμπειρίας
    residential: '35+', // έργα κατοικιών
    commercial: '16+', // επαγγελματικά έργα
    satisfaction: '100%', // ικανοποιημένοι πελάτες
  },

  // Βασικά χρώματα → CSS custom properties του global.css (εφαρμόζονται στο main.jsx).
  // Τα ημιδιάφανα rgba(...) (γραμμές, σκιές πάνω σε εικόνες) μένουν στα components.
  colors: {
    bg: '#EFEBE5', // --bg        φόντο σελίδας
    surface: '#E7E2DB', // --surface   footer, curtain
    ink: '#4A423B', // --ink       κύριο κείμενο
    inkStrong: '#3A342E', // --ink-strong κουμπί φόρμας, ενεργό φίλτρο
    inkDeep: '#2B2622', // --ink-deep  πολύ σκούρο κείμενο (κουμπιά, marquee footer)
    inkSoft: '#7A716A', // --ink-soft  παράγραφοι
    inkFaint: '#A39A92', // --ink-faint δευτερεύουσες ετικέτες
    label: '#8A817A', // --label     ετικέτες πεδίων
    cream: '#F4F0EA', // --cream     κείμενο πάνω σε εικόνες
  },

  // Ένδειξη demo. Όταν το site γίνει πραγματικό: enabled: false
  // (κρύβει την ετικέτα, τη γραμμή πάνω από τις κριτικές, το μήνυμα της φόρμας
  // και αφαιρεί το noindex από το index.html).
  demo: {
    enabled: true,
    label: 'Demo site · σχεδιασμός MG.DEV Studio',
    url: 'https://www.instagram.com/mg.dev_studio/',
    testimonialsNote: 'Ενδεικτικές κριτικές — το site είναι demo',
    formNote: 'Αυτό είναι demo site — το μήνυμα δεν αποστέλλεται πουθενά.',
  },
};

export const CSS_COLOR_VARS = {
  bg: '--bg',
  surface: '--surface',
  ink: '--ink',
  inkStrong: '--ink-strong',
  inkDeep: '--ink-deep',
  inkSoft: '--ink-soft',
  inkFaint: '--ink-faint',
  label: '--label',
  cream: '--cream',
};

export const IS_DEMO = BRAND.demo.enabled;
