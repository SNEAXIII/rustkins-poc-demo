# Rustkins POC — dépôt de démo

Petit projet Node exécuté par le [POC Rustkins](https://github.com/SNEAXIII/rustkins-poc). Ses pipelines sous `.rustkins/` suivent la spec YAML v1 : un réussit, un échoue sur `build` pour montrer `test` en `skipped`.

## Scripts

Aucune dépendance npm.

| Script | Effet |
| --- | --- |
| `npm run build` | copie `src/greet.js` dans `dist/greet.js`, avec un en-tête |
| `npm run build:broken` | affiche un message d'erreur et sort en code 1 |
| `npm test` | lance `node --test`, qui vérifie `dist/greet.js` |

## Pipelines

Les deux pipelines se lancent à la main (`on: { manual: {} }`) et tournent sur `node:22`.

| Fichier | Jobs | Résultat attendu |
| --- | --- | --- |
| `.rustkins/ci.yml` | `build`, puis `test` (`needs: [build]`) | `success` |
| `.rustkins/broken.yml` | le step `Build` de `build` lance `npm run build:broken` | `build` en `failed`, `test` en `skipped` |

Le job `test` relance `npm install` et `npm run build` : la V0 ne transmet pas d'artifacts entre jobs.

## Vérifier en local

```sh
docker run --rm -v "$PWD":/w -w /w node:22 sh -c "npm install && npm run build && npm test"
```
