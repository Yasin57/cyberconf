# CyberConf

Application web de consultation et de gestion de conférences.

Le projet utilise **React**, **Vite** et **React Router** pour l'interface. Il communique avec une API fournie et une base de données MongoDB. L'ensemble des services peut être lancé avec Docker Compose.

## Fonctionnalités

- Consulter les conférences et leurs informations.
- Accéder à une page de détail pour chaque conférence.
- Gérer les conférences depuis l'espace d'administration.
- Renseigner l'adresse d'une conférence.
- Ajouter et gérer les parties prenantes d'une conférence.
- Gérer l'accès à l'administration avec une authentification.

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et démarré.
- Git pour récupérer le dépôt.

Aucune installation locale de Node.js n'est nécessaire pour lancer l'application avec Docker Compose.

## Installation et lancement

1. Cloner le dépôt et entrer dans le dossier du projet :

   ```bash
   git clone https://github.com/Yasin57/cyberconf.git
   cd cyberconf
   ```

2. Créer le volume Docker externe utilisé pour conserver les données MongoDB (si ce volume n'existe pas déjà) :

   ```bash
   docker volume create cyberconf_mongo-data
   ```

3. Construire et démarrer les services :

   ```bash
   docker compose up -d --build
   ```

4. Ouvrir l'application dans le navigateur :

   **http://localhost:8080**

Le premier démarrage peut prendre quelques minutes, le temps de télécharger les images Docker et de construire l'application.

## Accès aux services

| Service | Adresse | Utilité |
| --- | --- | --- |
| Application | [http://localhost:8080](http://localhost:8080) | Interface CyberConf |
| API et documentation | [http://localhost:4555](http://localhost:4555) | Communication avec le serveur |
| Mongo Express | [http://localhost:9555](http://localhost:9555) | Consultation de la base MongoDB |

### Compte administrateur

Pour l'environnement local fourni dans le fichier `docker-compose.yml` :

- **Identifiant :** `admin`
- **Mot de passe :** `admin`

Ces identifiants sont prévus pour le développement et les démonstrations en local. Ils ne doivent pas être utilisés tels quels dans un environnement accessible publiquement.

## Commandes Docker utiles

Démarrer les services :

```bash
docker compose up -d
```

Reconstruire l'application et démarrer les services :

```bash
docker compose up -d --build
```

Voir l'état des conteneurs :

```bash
docker compose ps
```

Consulter les journaux :

```bash
docker compose logs -f
```

Arrêter les services :

```bash
docker compose down
```

La commande `docker compose down` arrête et supprime les conteneurs, mais le volume MongoDB externe `cyberconf_mongo-data` est conservé. Les données restent donc disponibles au prochain démarrage.

**Attention :** ne supprime pas le volume `cyberconf_mongo-data` si tu souhaites conserver les conférences et les données enregistrées. Évite notamment les commandes de suppression de volumes sans avoir réalisé une sauvegarde.

## Organisation du projet

Les principaux dossiers du frontend sont organisés de la manière suivante :

| Dossier | Rôle |
| --- | --- |
| `src/components` | Composants de l'interface, avec leurs styles |
| `src/context` | Gestion du contexte de session et des droits administrateur |
| `src/hooks` | Hooks React utilisés pour charger les données |
| `src/services` | Communication avec l'API |
| `src/utils` | Fonctions utilitaires, notamment pour les dates |

Le fichier `src/services/api.js` centralise les requêtes vers l'API. L'application utilise le chemin `/api`.

Nginx sert le frontend et transmet les requêtes `/api` vers le serveur API, ce qui évite de gérer directement les problèmes de CORS depuis le navigateur.

## Technologies utilisées

- **React 19** : création de l'interface.
- **Vite 8** : développement et construction du frontend.
- **React Router 7** : navigation entre les pages.
- **Docker Compose** : lancement des différents services.
- **MongoDB 8** : stockage des données.
- **Mongo Express** : interface d'administration de la base de données.
- **Nginx** : serveur web du frontend et proxy vers l'API.

## Dépannage

Si l'application ne s'ouvre pas ou n'affiche pas les données :

1. Vérifier que Docker Desktop est démarré.
2. Vérifier l'état des conteneurs avec `docker compose ps`.
3. Consulter les journaux avec `docker compose logs -f`.
4. Vérifier que les ports `8080`, `4555` et `9555` ne sont pas déjà utilisés.
5. Vérifier que le volume Docker `cyberconf_mongo-data` existe.

Pour redémarrer les services sans supprimer les données :

```bash
docker compose down
docker compose up -d
```
