# GEOFRANCE SIG — Cadastre de Florensac · V45 hybride

La première ouverture nécessite Internet. La commune enregistrable dans cette version est Florensac (Hérault, 34101). Les données détaillées sont téléchargées par le navigateur et conservées sur l’appareil.

## Préparer une sortie hors connexion

1. Ouvrir le fichier HTML téléchargé dans un navigateur récent en mode normal, ou visiter le site en HTTPS. Sur téléphone, ouvrir le menu en haut à gauche de la carte.
2. Laisser l’onglet ouvert jusqu’à la mention **Copie prête** dans **Florensac hors ligne**. En cas d’échec, vérifier la connexion, puis utiliser **Enregistrer**.
3. Activer **Utiliser la copie locale** pour essayer le plan cadastral. Rechercher **AI 116** et ouvrir le PDF. Désactiver le bouton pour retrouver les services en ligne.
4. Avant de partir, couper le réseau et rouvrir le même fichier ou la même adresse dans le même navigateur et le même profil. Vérifier la carte et la recherche.

La coupure détectée active automatiquement le mode hors ligne. Si le réseau est connecté mais inutilisable, activer le mode local manuellement. Si le navigateur refuse le stockage d’un fichier local, préférer la version hébergée en HTTPS.

La copie est propre au navigateur. Les autres appareils, fichiers déplacés et adresses du site peuvent nécessiter une nouvelle préparation. La navigation privée, la suppression des données ou un manque d’espace peuvent rendre cette copie indisponible. Garder la V43 en secours si une ouverture sans préparation préalable est indispensable.

## Consultation

| Fonction | Copie locale | En ligne |
| --- | --- | --- |
| Plan cadastral, numéros et bâtiments de Florensac | Oui | Oui |
| Recherche par référence, fiche et surfaces | Oui | Oui |
| Zonage PLU de Florensac | Zones enregistrées, sans prescriptions | Service du GPU avec relais local |
| PDF A4 au 1/1 500 | Plan cadastral et zonage, sans fond de rues | Fond OSM France ou Plan IGN selon disponibilité |
| Recherche par adresse, BDNB, Street View, liens externes | Indisponibles | Selon la disponibilité des services |
| Vues aériennes, Plan IGN et OpenStreetMap | Indisponibles | Oui |

Les curseurs règlent les opacités du cadastre et du PLU. Les numéros s’affichent à partir du zoom 17 si la place le permet. La maison recentre la carte. La croix et Échap effacent la sélection. Imprimer le PDF sur A4 à 100 % sans ajustement. Le cadre de 174 × 110 mm représente 261 × 165 m. L’échelle à l’écran est indicative.

Les superficies bâties sont estimées par intersection des emprises et de la parcelle, sans double comptage des parties superposées. Le solde est calculé à partir de la contenance cadastrale. Aucune donnée de propriétaire n’est affichée. Les informations indisponibles sont signalées.

## Copie et actualisations

L’application conserve dans IndexedDB ses modules cartographiques, le module PDF et une copie compressée des parcelles, du bâti et du zonage. Les fonds distants ne sont pas téléchargés en masse. Au test du 19 décembre 2026, la copie communale occupait environ 1,81 Mo, auxquels s’ajoutaient environ 1,14 Mo de modules. Le trafic du premier chargement et des fonds de carte varie.

Après 24 h, la vérification s’effectue à la prochaine ouverture en ligne, au retour dans l’onglet ou au contrôle périodique si la page reste ouverte. Une nouvelle édition du parcellaire ou des bâtiments déclenche le rechargement des deux couches. Le zonage est relu à chaque contrôle. La date du PLU indique la date de récupération, sans préjuger de la date d’approbation du document. **Actualiser** force une nouvelle récupération. Une réponse incomplète ou une édition antérieure laisse la copie enregistrée intacte.

Lors du test, le Parcellaire Express de l’IGN indiquait le 1er juin 2026 pour les deux couches, avec 12 726 parcelles et 5 492 bâtiments. Le GPU a fourni 55 zones. La V43 conserve séparément les données Etalab du 1er septembre 2026. La V45 n’importe pas la V43.

## Déploiement sur GitHub Pages

Décompresser l’archive et placer son contenu à la racine du dossier publié. Conserver ensemble `index.html`, `sw.js` et `.nojekyll`. Le service worker enregistre la page HTML en HTTPS ou sur localhost. Ne pas ouvrir directement le fichier dans l’archive ZIP. Le fichier HTML autonome téléchargé séparément se lance sans serveur.

Le code, le logo et les coordonnées de contact figurant dans le PDF seront visibles des visiteurs si le site est publié.

## Sources et licences

- [Géoplateforme IGN](https://data.geopf.fr/wfs?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetCapabilities&NAMESPACE=CADASTRALPARCELS.PARCELLAIRE_EXPRESS) — Parcellaire Express issu du cadastre DGFiP, fonds et BD TOPO IGN.
- [API Carto IGN](https://apicarto.ign.fr/api/gpu/zone-urba?partition=DU_34101) et [Géoportail de l’Urbanisme](https://www.geoportail-urbanisme.gouv.fr/) — zonage de Florensac.
- [Contour communal](https://geo.api.gouv.fr/communes/34101?format=geojson&geometry=contour), [BDNB](https://bdnb.io/), [Géorisques](https://www.georisques.gouv.fr/), [OpenStreetMap et ses contributeurs](https://www.openstreetmap.org/copyright) et OSM France.
- Leaflet 1.9.4 (BSD-2-Clause), Turf 6.5.0 (MIT), jsPDF 2.5.2 (MIT) et police Manrope (OFL), via unpkg et jsDelivr. Les conditions des fournisseurs et les licences des données restent applicables. Voir `LICENSE.txt` pour les éléments originaux.
