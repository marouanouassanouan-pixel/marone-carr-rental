# MARONE Car Rental (FR/AR)

Site bilingue (FR par défaut + AR) pour location de voitures.  
Bouton flottant de réservation via WhatsApp, design responsive.

## Lien de production (GitHub Pages)
Après le déploiement, votre site sera accessible ici :  
**https://marouan.github.io/marone-car-rental/**

## Contenu
- `index.html`
- `style.css`
- `script.js`
- `images/logo.png`
- `.nojekyll`
- `deploy.sh`

## Déploiement rapide (navigateur)
1. Créez un dépôt **public** sur votre compte GitHub **marouan** nommé **marone-car-rental**.
2. Téléversez **tous les fichiers** de ce dossier (décompressez le ZIP puis glisser-déposer).
3. Rendez-vous dans **Settings → Pages**.
4. Dans **Build and deployment** : choisissez **Branch: `main` / root** puis **Save**.
5. Patientez une minute, puis ouvrez :  
   https://marouan.github.io/marone-car-rental/

## Déploiement via commandes (optionnel)
```bash
git init
git branch -M main
git add .
git commit -m "Initial commit - MARONE Car Rental"
git remote add origin https://github.com/marouan/marone-car-rental.git
git push -u origin main
```
Activez ensuite GitHub Pages : **Settings → Pages** (Branch: main / root).

## Personnalisation
- Numéro WhatsApp: `+212 6 65 19 99 41` (modifiez au besoin dans `script.js` et `index.html`).
- Modifiez les prix/voitures dans la section **Notre flotte** de `index.html`.
- Images chargées dynamiquement depuis Unsplash (mots-clés par modèle).
