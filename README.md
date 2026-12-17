# CyberConf

Front React (Vite + React Router) de consultation et de gestion de conférences, branché sur l'API fournie.

## Lancer le projet (Docker Desktop démarré)

    docker compose up -d --build

| Service | URL |
| --- | --- |
| Application | http://localhost:8080 |
| API et documentation | http://localhost:4555 |
| mongo-express | http://localhost:9555 |

Compte administrateur : `admin` / `admin`.

- Arrêter : `docker compose down`
- Repartir de zéro : `docker compose down -v`

## Organisation

- `src/components` : un dossier par composant avec son CSS, `shared/` pour les composants partagés
- `src/context` : session (token, droits admin)
- `src/hooks` : chargement des données
- `src/services` : appels à l'API (URL définie dans `api.js`)
- `src/utils` : dates

nginx sert l'application et transmet `/api` à l'API, ce qui évite les problèmes de CORS.
