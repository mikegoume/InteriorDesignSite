# Interior studio: demo portfolio

Demo site για γραφεία διακόσμησης και αρχιτέκτονες (Vite + React). Τοπικά:

```bash
npm install
npm run dev      # http://localhost:5173
npm run build && npm run preview   # έλεγχος του production build
```

Σελίδες: `/` (studio, αρχική) · `/projects` (όλα τα έργα) · `/project/:slug` (σελίδα έργου).
Το `/studio` ανακατευθύνει στο `/`. Κάθε άλλο URL δείχνει σελίδα «δεν βρέθηκε».

## Νέο demo για πελάτη

Καλύτερα σε νέο branch ανά πελάτη (π.χ. `git checkout -b demo-<πελάτης>`).

### 1. Ποια αρχεία αλλάζω

| Αρχείο | Τι περιέχει |
|--------|-------------|
| `src/data/brand.js` | Όνομα studio, tagline, πόλη, email, τηλέφωνο, ωράριο, social, νούμερα (marquee + «Πού ειδικευόμαστε»), χρώματα, ρυθμίσεις demo. **Ξεκίνα από εδώ.** |
| `src/data/projects.js` | Τα έργα (κάρτες στο `/projects` + σελίδες έργων), φωτογραφίες, φίλτρα. |
| `src/data/studio.js` | Περιεχόμενο αρχικής: featured έργα, υπηρεσίες, διαδικασία, κριτικές, πεδία φόρμας, εικόνες hero/intro/CTA. |
| `CREDITS.md` | Ποια φωτογραφία χρησιμοποιείται πού. Ενημέρωσέ το αν αλλάξεις εικόνες. |

Το `<title>`, το description και το `noindex` του `index.html` βγαίνουν αυτόματα από το
`brand.js` (μέσω του plugin στο `vite.config.js`). Δεν χρειάζεται να αλλάξεις το `index.html`.

Τα χρώματα στο `BRAND.colors` γράφουν τα CSS variables (`--bg`, `--ink`, `--cream` κ.λπ.).
Οι ημιδιάφανες αποχρώσεις `rgba(...)` (γραμμές, σκιές πάνω σε εικόνες) μένουν στα components.
Σε πολύ διαφορετική παλέτα θα χρειαστούν κι αυτές μια ματιά.

Κείμενα που δεν είναι στα data αρχεία (π.χ. «Χώροι που σας μοιάζουν» στο hero ή το quote
στο `/projects`) βρίσκονται στα components (`src/components/studio/*`, `src/pages/*`).

### 2. Προσθήκη / αφαίρεση έργου

Στο `src/data/projects.js`, κάθε στοιχείο του `PROJECTS` είναι ένα έργο:

```js
{
  slug: 'villa-elounda',            // URL: /project/villa-elounda (λατινικά, πεζά, παύλες, μοναδικό)
  img: stock(9),                    // εικόνα κάρτας (ή '/images/villa-elounda/cover.jpg')
  heroImg: stock(9, 2000),          // μεγάλη εικόνα στην κορυφή της σελίδας έργου
  ph: 'Είσοδος κατοικίας',          // alt text
  title: 'Villa Elounda',
  cats: 'Κατοικία',                 // κείμενο κατηγορίας
  place: 'Ελούντα, 2026',
  cat: 'res',                       // 'res' ή 'com' (για τα φίλτρα)
  details: {
    leadTitle: '…', leadText: '…', description: '…',
    owners: '…', budget: '…', servicesText: '…', area: '…',
    gallery: [/* ακριβώς 5 εικόνες */],
  },
},
```

- **Προσθήκη:** αντίγραψε ένα υπάρχον έργο και άλλαξε τα πεδία. Η σειρά στον πίνακα είναι η σειρά εμφάνισης.
- **Αφαίρεση:** σβήσε το object. Μετά έλεγξε το `FEATURED_PROJECTS` στο `studio.js`, γιατί κάθε
  featured έργο δείχνει σε ένα `slug`, και αυτό πρέπει να υπάρχει ακόμα.
- **Δικές σου φωτογραφίες:** βάλ' τες στο `public/images/…` και γράψε τη διαδρομή
  (`'/images/…/cover.jpg'`) στη θέση του `stock(n)`.
- Στο τέλος τρέξε `npm run build` και πέρνα από το `/projects` και από κάθε σελίδα έργου.

### 3. Αφαίρεση της ένδειξης Demo (όταν το site γίνει πραγματικό)

Στο `src/data/brand.js` βάλε `demo.enabled: false`. Αυτό:

- κρύβει την ετικέτα «Demo site · σχεδιασμός MG.DEV Studio»,
- κρύβει τη γραμμή «Ενδεικτικές κριτικές» πάνω από τις κριτικές,
- σταματά το μήνυμα «το μήνυμα δεν αποστέλλεται» της φόρμας,
- αλλάζει το `<meta name="robots">` από `noindex` σε `index, follow`.

Πριν ανέβει πραγματικά:

- **Φόρμα:** δεν στέλνει τίποτα, ούτε σε demo ούτε σε live. Σύνδεσέ τη με κάποια υπηρεσία
  (Formspree, Netlify Forms, δικό σου endpoint) στο `src/components/ContactForm.jsx`.
- **Κριτικές και νούμερα:** αντικατάστησέ τα με πραγματικά (`studio.js` → `STUDIO_TESTIMONIALS`,
  `brand.js` → `stats`).
- **Στοιχεία:** email, τηλέφωνο και social links του πελάτη στο `brand.js`.

---

## Vite template notes

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
