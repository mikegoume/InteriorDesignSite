# Φωτογραφίες

Όλες οι φωτογραφίες του demo είναι από το [Unsplash](https://unsplash.com) και φορτώνουν
απευθείας από το CDN του (`images.unsplash.com`) μέσω του `unsplash(id, w)` στο
`src/data/projects.js`. Χρησιμοποιούνται σύμφωνα με την [Unsplash License](https://unsplash.com/license)
(δωρεάν χρήση, και εμπορική, χωρίς υποχρεωτική αναφορά).

Ο αριθμός είναι η θέση στο `STOCK_PHOTO_IDS`. Στον κώδικα γράφεται ως `stock(n)`.

| # | Unsplash ID | Θέμα | Πού εμφανίζεται |
|---|-------------|------|-----------------|
| 0 | [`1613490493576-7fde63acd811`](https://images.unsplash.com/photo-1613490493576-7fde63acd811) | Βίλα με πισίνα, εξωτερικό | `/projects` hero · Διαδικασία «Γνωριμία» · gallery: Harmony, Executive, Luxury Villa, Minimal Apartment |
| 1 | [`1600047509807-ba8f99d2cdde`](https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde) | Μονοκατοικία, ξύλινη πρόσοψη | `/projects` εικόνα quote · Διαδικασία «Ιδέα» · gallery: Executive, Co-working, Luxury Villa, Corporate Office, Serenity Villa |
| 2 | [`1600566753190-17f0baa2a6c3`](https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3) | Κατοικία, ξύλο & γυαλί | Αρχική CTA band · Διαδικασία «Σχεδιασμός» · gallery: Harmony, Executive, Retail, Serenity Villa, Minimal Apartment |
| 3 | [`1600607687939-ce8a6c25118c`](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c) | Καθιστικό με τζάκι | Αρχική hero · έργο **Κατοικία Harmony** (κάρτα + hero) · Featured «Υπνοδωμάτιο» · Υπηρεσία «Διακόσμηση σαλονιού» · Expertise «Κατοικίες» · Κριτική Μαρία Κ. · gallery: Co-working, Luxury Villa, Serenity Villa, Minimal Apartment |
| 4 | [`1497366216548-37526070297c`](https://images.unsplash.com/photo-1497366216548-37526070297c) | Γραφεία, διάδρομος | Έργο **Γραφεία Executive** · Featured «Γραφείο» · Expertise «Επαγγελματικοί χώροι» · Κριτική Γιώργος Δ. · gallery: Co-working, Retail, Corporate Office |
| 5 | [`1524758631624-e2822e304c36`](https://images.unsplash.com/photo-1524758631624-e2822e304c36) | Lounge γραφείου | Έργο **Modern Co-working** · Αρχική hero (αριστερή πλαϊνή) · Υπηρεσία «Πρόταση διακόσμησης» |
| 6 | [`1556911220-bff31c812dba`](https://images.unsplash.com/photo-1556911220-bff31c812dba) | Κουζίνα | Έργο **Luxury Villa** · Αρχική hero (δεξιά πλαϊνή) · Intro (δεξιά) · gallery: Harmony, Retail, Corporate Office, Serenity Villa, Minimal Apartment |
| 7 | [`1567401893414-76b7b1e5a7a5`](https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5) | Κατάστημα ρούχων | Έργο **Retail Experience** · Intro (αριστερά) · gallery: Co-working, Corporate Office |
| 8 | [`1497366811353-6870744d04b2`](https://images.unsplash.com/photo-1497366811353-6870744d04b2) | Αίθουσα συσκέψεων | Έργο **Corporate Office** · εικόνα κλεισίματος στο footer · Υπηρεσία «Σχεδιασμός χώρου» · gallery: Executive, Retail |
| 9 | [`1613977257363-707ba9348227`](https://images.unsplash.com/photo-1613977257363-707ba9348227) | Βίλα με πισίνα & κήπο | Έργο **Serenity Villa** · Υπηρεσία «Επίβλεψη υλοποίησης» · Διαδικασία «Εκτέλεση» · Κριτική Νίκος & Άννα · gallery: Harmony, Luxury Villa, Corporate Office, Minimal Apartment |
| 10 | [`1522708323590-d24dbb6b0267`](https://images.unsplash.com/photo-1522708323590-d24dbb6b0267) | Διαμέρισμα, σαλόνι-κουζίνα | Έργο **Minimal Apartment** · Featured «Σαλόνι κατοικίας» · Υπηρεσία «Διακόσμηση δωματίου» · Κριτική Ελένη Π. · gallery: Harmony, Executive, Co-working, Luxury Villa, Retail, Serenity Villa |

## Έλεγχος (1/12/2026)

- Και τα 11 ID επιστρέφουν HTTP 200 σε όλα τα πλάτη που χρησιμοποιεί το site (500–2400px).
- Καμία φωτογραφία δεν δείχνει αναγνωρίσιμο πρόσωπο ή λογότυπο. Η #2 έχει μια μικρή,
  μακρινή φιγούρα με σκύλο και η #5 θολές φιγούρες πίσω από τζάμι. Και οι δύο είναι μη αναγνωρίσιμες.
- Αντικαταστάθηκαν δύο φωτογραφίες:
  - #6 `1600880292203-757bb62b4baf`: δύο άνθρωποι σε γραφείο, με καθαρά πρόσωπα. Μπήκε κουζίνα.
  - #7 `1441984904996-e0b6ba687e04`: κατάστημα με αφίσα μοντέλου (πρόσωπο). Μπήκε κατάστημα χωρίς πρόσωπα.

## Εκκρεμεί

Τα links παραπάνω δείχνουν το ίδιο το αρχείο της φωτογραφίας στο Unsplash. Δεν βρήκα
τη σελίδα κάθε φωτογραφίας (`unsplash.com/photos/...`) ούτε τον φωτογράφο, γιατί το Unsplash δεν τα
βγάζει από το ID του CDN χωρίς το API του. Για να συμπληρωθούν, βρες κάθε εικόνα στο unsplash.com
(ή με reverse image search) και πρόσθεσε στήλη «Φωτογράφος».
