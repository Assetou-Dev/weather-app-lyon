# 🌤️ Application Météo - Spéciale Transports Publics

Ce projet est une application météo développée avec **Next.js**, modifiée pour répondre aux besoins spécifiques d'un affichage en station de transport.

## 🚀 Fonctionnalités ajoutées
- **Configuration déportée** : Utilisation d'un fichier `config.json` pour définir la ville (Lyon).
- **Nouvelle API** : Migration complète vers **Open-Meteo** (gratuit et sans clé API).
- **Mise à jour automatique** : Rafraîchissement des données toutes les heures.
- **Sécurité** : Suppression du moteur de recherche pour un usage en borne fixe.

## 📦 Installation et Lancement
1. Installer les dépendances : `npm install`
2. Lancer le serveur local : `npm run dev`
3. Ouvrir l'adresse : `http://localhost:3000`

## 🛠️ Choix Techniques
J'ai adapté la structure des données d'Open-Meteo pour qu'elle corresponde aux composants visuels existants, garantissant ainsi une interface stable et sans erreurs de date (`RangeError`).


## 🚀 Installation et Utilisation Locale

Si vous souhaitez cloner ce projet et l'exécuter sur votre machine, suivez ces étapes :

### 1. Cloner le projet
Ouvrez votre terminal et récupérez le dépôt :
```bash
git clone [https://github.com/Assetou-Dev/weather-app-lyon.git](https://github.com/Assetou-Dev/weather-app-lyon.git)
cd weather-app-lyon
