# COMATRA FISH MARINE - Site Web Officiel

Site web professionnel pour COMATRA FISH MARINE, spécialiste en pêche durable, aquaculture innovante et distribution de produits aquatiques en Côte d'Ivoire, Bénin et Togo.

## 🌊 À Propos

COMATRA FISH MARINE est un acteur clé de la pêche durable et de l'aquaculture innovante en Afrique de l'Ouest. Nous fournissons des poissons nobles, coquillages et crustacés avec des procédés respectueux de l'environnement et une chaîne du froid maîtrisée.

## 🚀 Technologies Utilisées

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Base de données**: PostgreSQL avec Drizzle ORM
- **Email**: SendGrid pour les formulaires de contact
- **Cartes**: Google Maps API pour la localisation des agences
- **Déploiement**: Prêt pour Vercel/Netlify

## 📦 Installation

1. **Cloner le repository**
   ```bash
   git clone https://github.com/votre-repo/comatra-fish-marine.git
   cd comatra-fish-marine
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration des variables d'environnement**
   
   Créer un fichier `.env` à la racine du projet :
   ```env
   # Base de données
   DATABASE_URL=your_postgresql_connection_string
   
   # SendGrid Configuration
   SENDGRID_API_KEY=your_sendgrid_api_key
   SENDGRID_FROM_EMAIL=contact@comatra.example
   
   # Emails de contact
   CONTACT_EMAIL=contact@comatra.example
   COTONOU_EMAIL=cotonou@comatra.example
   ABIDJAN_EMAIL=abidjan@comatra.example
   LOME_EMAIL=lome@comatra.example
   NEWSLETTER_EMAIL=newsletter@comatra.example
   
   # Google Maps
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   
   # Session (générer une clé sécurisée)
   SESSION_SECRET=your_secure_session_secret
   ```

4. **Configurer la base de données**
   ```bash
   # Générer et appliquer les migrations
   npm run db:push
   ```

## 🛠️ Développement

1. **Démarrer le serveur de développement**
   ```bash
   npm run dev
   ```
   
   Le site sera accessible sur `http://localhost:5000`

2. **Structure du projet**
   ```
   ├── client/                 # Frontend React
   │   ├── src/
   │   │   ├── components/     # Composants réutilisables
   │   │   ├── pages/          # Pages de l'application
   │   │   ├── lib/            # Utilitaires et services
   │   │   └── hooks/          # Hooks React personnalisés
   │   └── public/             # Fichiers statiques
   ├── server/                 # Backend Express
   ├── shared/                 # Types et schémas partagés
   └── ...
   ```

## 🎨 Palette de Couleurs

Le site utilise une palette "Ocean" spécialement conçue :

- `#01356d` - Bleu très foncé (couleur principale)
- `#016ca5` - Bleu foncé (accents/boutons secondaires)
- `#0396c7` - Bleu moyen (boutons primaires/liens)
- `#04bbdf` - Bleu clair vif (hover/highlights)
- `#90e0ef` - Bleu pastel (fonds de sections/cartes)
- `#beedf4` - Très clair (arrière-plans et surfaces)

## 🔧 Configuration SendGrid

1. **Créer un compte SendGrid** sur [sendgrid.com](https://sendgrid.com)

2. **Générer une clé API** :
   - Aller dans Settings > API Keys
   - Créer une nouvelle clé avec permissions "Mail Send"
   - Ajouter la clé dans `SENDGRID_API_KEY`

3. **Configurer le domaine** :
   - Vérifier votre domaine d'envoi
   - Configurer `SENDGRID_FROM_EMAIL` avec votre domaine vérifié

## 🗺️ Configuration Google Maps

1. **Obtenir une clé API Google Maps** :
   - Aller sur [Google Cloud Console](https://console.cloud.google.com)
   - Activer "Maps JavaScript API"
   - Créer une clé API avec restrictions appropriées

2. **Configurer les variables** :
   ```env
   GOOGLE_MAPS_API_KEY=your_api_key
   VITE_GOOGLE_MAPS_API_KEY=your_api_key
   ```

## 🚀 Déploiement

### Vercel (Recommandé)

1. **Préparer le build**
   ```bash
   npm run build
   ```

2. **Déployer sur Vercel**
   ```bash
   vercel --prod
   ```

3. **Configurer les variables d'environnement** dans le dashboard Vercel

### Alternative - Autres plateformes

Le projet est compatible avec :
- Netlify
- Railway
- Render
- Heroku

## 📱 Fonctionnalités

### Pages
- ✅ Accueil avec hero section et présentation
- ✅ À propos - Histoire et vision de l'entreprise  
- ✅ Produits & Services - Catalogue complet
- ✅ Nos Agences - Localisation et contacts
- ✅ Partenaires & Références - Collaborations
- ✅ Blog/Actualités - Articles et nouveautés
- ✅ Contact - Formulaire et informations

### Fonctionnalités techniques
- 📱 Design responsive (mobile-first)
- 🎨 Interface moderne avec Tailwind CSS
- 📧 Formulaires de contact avec envoi email
- 🗺️ Cartes interactives Google Maps
- 🔍 SEO optimisé (meta tags, sitemap, robots.txt)
- ♿ Accessible (WCAG AA)
- 🚀 Performance optimisée
- 🔒 Sécurisé (validation côté serveur)

## 🧪 Tests et Qualité

```bash
# Vérification TypeScript
npm run check

# Linting (si configuré)
npm run lint
