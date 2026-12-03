# Fantasy Game Engine

Moteur TypeScript de simulation tactique pour un sport fictif qui combine football et rugby. Le prototype permet aux concepteurs du jeu, aux développeurs et aux personnes qui jouent le rôle de coach en revue de comprendre comment les choix tactiques et les attributs des joueurs se traduisent en actions, occasions et points.

## Essayer la simulation

Utiliser Node.js 24 et npm, comme dans la [CI](.github/workflows/ci.yml).

```bash
git clone https://github.com/metisetmat/fantasy-game.git
cd fantasy-game
npm ci
npm run reports:demo
npm run reports:coach
```

La démo exécute un mini-match entre les équipes prototypes **CONTROL** et **BLITZ**. Ouvrir [le rapport HTML produit du pack versionné](reports/share/coach-report.product.html) dans un navigateur pour voir un exemple immédiatement. Le [manifeste](reports/share/00-share-manifest.txt) répertorie les rapports générés, dont la version imprimable, les variantes de diagnostic et la relecture visuelle des premières actions. Les scripts compilent d’abord le code dans `dist/`. Ce parcours local utilise les effectifs du dépôt.

## Ce que le moteur couvre

- Simulation des séquences tactiques de construction, pressing, transition et finition, avec placement, choix d’action et fatigue.
- Deux points d’entrée de simulation et de restitution. [`runMatch`](src/simulation/runMatch.ts) adapte un `MatchInput` au mini-match. [`runFullMatch`](src/simulation/runFullMatch.ts) fournit un banc d’essai de match complet. Les deux produisent un rapport à partir des entrées simulées.
- Calcul du score à partir des événements actifs. Dans le [modèle illustré par le pack](reports/share/scoring-events-summary.md), le but sur tir vaut 3 points, l’essai 5, la transformation 2 et le drop 2. Le tir de pénalité est inactif. Les diagnostics de lots et les rapports d’autres simulations peuvent afficher des résultats différents.
- Rapports coach HTML, export imprimable et pack d’artefacts pour relire les décisions, les avertissements et les séquences.

## Organisation du code

| Emplacement | Rôle |
| --- | --- |
| [`src/models/`](src/models/) et [`src/data/`](src/data/) | Modèles des joueurs, équipes, tactiques et effectifs prototypes |
| [`src/systems/`](src/systems/) | Règles de jeu, décisions, placement et interactions |
| [`src/simulation/`](src/simulation/) | Exécution des simulations et adaptation des résultats |
| [`src/contracts/`](src/contracts/) | Contrats entre moteur et rapport coach, et vérifications |
| [`src/reports/`](src/reports/) | Rapports, visualisations et génération du pack |
| [`docs/`](docs/) | Conception, modèles de jeu et protocoles de revue |

## Vérifications

```bash
npm test              # Vérification TypeScript
npm run ci:test       # Compilation et vérifications de contrat de la CI
npm run test:all      # Vérification TypeScript, compilation et suite de contrats locale
npm run reports:share
```

Le dernier script régénère `reports/share/`, le pack compact conservé dans Git.

## Statut et limites

Le parcours principal est celui d’un prototype en ligne de commande et de rapports statiques. Le pack versionné correspond au [sprint 9I](reports/share/README.md), centré sur l’export compact du rapport coach. Le mini-match sert à inspecter quelques séquences et le match complet reste un banc d’essai. L’équilibrage global du score, la couverture des scénarios et les fonctions de revue interactive restent des sujets de développement. Le [document de conception](docs/design/fantasy_game_master_design_document_v_3.md) décrit la vision du jeu.
