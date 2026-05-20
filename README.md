# GloriaFab — Site Web Officiel

Site web premium multilingue pour GloriaFab, atelier de confection textile en Tunisie.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion**
- **next-intl** (FR / EN / IT)

---

## Structure du projet

\`\`\`
gloriafab/
├── app/
│   ├── [locale]/           # Routes multilingues
│   │   ├── page.tsx        # Accueil
│   │   ├── about/          # À propos
│   │   ├── contact/        # Contact
│   │   └── realisations/   # Portfolio
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/           # Sections de la page d'accueil
│   └── ui/
│       └── SocialIcons.tsx
├── data/
│   ├── site.ts             # Config: email, phone, adresse, réseaux
│   └── realisations.ts     # Données du portfolio
├── i18n/
│   ├── routing.ts
│   └── request.ts
├── messages/
│   ├── fr.json             # Traductions françaises
│   ├── en.json             # Traductions anglaises
│   └── it.json             # Traductions italiennes
└── public/
    ├── images/
    │   └── realisations/   # Photos des réalisations (WebP/AVIF)
    └── videos/
        └── hero-textile.mp4 # Vidéo hero (à ajouter)
\`\`\`

---

## Comment modifier le contenu

### 1. Modifier les coordonnées / infos de contact

Éditer **`data/site.ts`** :

\`\`\`ts
export const siteConfig = {
  email: "contact@gloriafab.com",       // Remplacer
  phone: "+216 XX XXX XXX",             // Remplacer par le vrai numéro
  whatsapp: "+216XXXXXXXX",             // Numéro WhatsApp (sans espaces)
  address: {
    line1: "El Guettar",
    line2: "Gafsa, Tunisie",
    mapsUrl: "https://maps.google.com/...", // URL Google Maps réel
    mapsEmbed: "https://www.google.com/maps/embed?...", // Embed URL
  },
  social: {
    linkedin: "https://www.linkedin.com/company/gloriafab",
    facebook: "https://www.facebook.com/gloriafab",
    instagram: "https://www.instagram.com/gloriafab",
  },
};
\`\`\`

### 2. Modifier les textes (FR / EN / IT)

Éditer les fichiers dans **`messages/`** :
- `messages/fr.json` → Textes français
- `messages/en.json` → Textes anglais
- `messages/it.json` → Textes italiens

Structure JSON organisée par page :
- `nav` → Navigation
- `footer` → Pied de page
- `home` → Page d'accueil
- `about` → Page À propos
- `realisations` → Page Portfolio
- `contact` → Page Contact

### 3. Ajouter / modifier une réalisation

Éditer **`data/realisations.ts`** :

\`\`\`ts
{
  id: "nom-unique-kebab-case",          // ID unique, ex: "chemise-homme-slim"
  name: "Nom de la pièce",             // Nom affiché
  category: "vetements",               // vetements | lingerie | travail | sport | uniformes
  audience: "homme",                   // homme | femme | enfant | unisexe
  description: "Description...",       // Texte descriptif
  material: "100% Coton",              // Optionnel
  usage: "Business / Casual",          // Optionnel
  customizable: true,                  // true | false
  images: [                            // 1 à 4 images max
    "/images/realisations/photo1.webp",
    "/images/realisations/photo2.webp",
  ],
  featured: true,                      // true = affiché sur la page d'accueil
}
\`\`\`

**Images :**
- Placer les images dans `/public/images/realisations/`
- Format recommandé : WebP ou AVIF
- Résolution recommandée : 800×1067px (ratio 3:4) pour les cartes

### 4. Ajouter la vidéo hero

1. Placer la vidéo dans `/public/videos/hero-textile.mp4`
2. Dans `components/sections/HeroSection.tsx`, décommenter le bloc `<video>` :
\`\`\`tsx
<video
  ref={videoRef}
  autoPlay muted loop playsInline
  className="absolute inset-0 w-full h-full object-cover opacity-60"
  src="/videos/hero-textile.mp4"
/>
\`\`\`
3. Formats recommandés : MP4 (H.264) + WebM pour compatibilité maximale
4. Compression recommandée : ffmpeg avec CRF 28, résolution max 1920px

### 5. Ajouter Google Maps embed

1. Aller sur Google Maps → trouver l'adresse GloriaFab
2. Cliquer "Partager" → "Intégrer une carte" → Copier l'URL de l'iframe
3. Dans `data/site.ts`, remplacer `mapsEmbed` par cette URL
4. Dans `app/[locale]/contact/ContactContent.tsx`, décommenter la balise `<iframe>`

---

## Installation locale

\`\`\`bash
npm install
npm run dev
# Ouvre http://localhost:3000 → redirige vers /fr
\`\`\`

## Déploiement sur Vercel

### Méthode 1 — Via GitHub (recommandé)

1. **Pousser le projet sur GitHub** :
\`\`\`bash
git init
git add .
git commit -m "Initial commit — GloriaFab website"
git remote add origin https://github.com/VOTRE-COMPTE/gloriafab.git
git push -u origin main
\`\`\`

2. **Connecter à Vercel** :
   - Aller sur [vercel.com](https://vercel.com) → "Add New Project"
   - Sélectionner le repo GitHub `gloriafab`
   - Framework : **Next.js** (détecté automatiquement)
   - Cliquer **Deploy**
   - Vercel génère une URL de type `gloriafab.vercel.app`

### Méthode 2 — Via CLI Vercel

\`\`\`bash
npm i -g vercel
vercel login
vercel --prod
\`\`\`

---

## Connecter un domaine OVH à Vercel

### Étape 1 — Ajouter le domaine dans Vercel

1. Dans le Dashboard Vercel → Projet → **Settings** → **Domains**
2. Cliquer **Add Domain**
3. Saisir `gloriafab.com` (et `www.gloriafab.com`)
4. Vercel affiche les enregistrements DNS à configurer

### Étape 2 — Configurer les DNS dans OVH

1. Aller sur [ovh.com](https://ovh.com) → **Web Cloud** → **Noms de domaine**
2. Sélectionner le domaine → Onglet **Zone DNS**

**Pour le domaine racine (`gloriafab.com`)** :
- Supprimer les enregistrements A existants
- Ajouter un enregistrement **A** :
  - Sous-domaine : vide (ou `@`)
  - Cible : `76.76.21.21` (IP Vercel)
  - TTL : 3600

**Pour `www.gloriafab.com`** :
- Ajouter un enregistrement **CNAME** :
  - Sous-domaine : `www`
  - Cible : `cname.vercel-dns.com`
  - TTL : 3600

3. Attendre la propagation DNS (15 min à 48h)
4. Vercel confirme le domaine avec un certificat SSL automatique

---

## Variables d'environnement (si nécessaire en V2)

Créer un fichier `.env.local` à la racine (ne pas committer) :
\`\`\`env
# V2 — Base de données, CMS, etc.
DATABASE_URL=
NEXT_PUBLIC_GOOGLE_MAPS_KEY=
\`\`\`

---

## Remplacer les images placeholder

Toutes les images Unsplash utilisées sont des **placeholders** à remplacer par de vraies photos GloriaFab.

Chercher dans le code : `images.unsplash.com` → remplacer par `/images/...`

Fichiers à modifier :
- `components/sections/HeroSection.tsx` → Image hero
- `components/sections/PresentationSection.tsx` → Photo atelier
- `app/[locale]/about/AboutContent.tsx` → Photos El Guettar + atelier
- `data/realisations.ts` → Photos de toutes les réalisations

---

## Performance & SEO

- Images : utiliser WebP/AVIF, optimisées via `next/image`
- Lazy loading : activé par défaut sur toutes les images
- Métadonnées : définies par page dans chaque `page.tsx`
- Structure H1/H2 : respectée sur chaque page
- `robots.txt` : généré automatiquement par Next.js
- Sitemap : ajouter `app/sitemap.ts` en V2

---

## V2 — Évolutions prévues

- Panel d'administration des réalisations (base de données)
- Upload d'images
- Formulaire de contact avec emailjs/nodemailer
- Visionneuse 360° de produits
- Sitemap XML dynamique
- Blog / Articles
