---
description: Ouvre un projet, affiche sa carte et met a jour sa memoire pour l'IA
argument-hint: [chemin du projet]
allowed-tools: Bash, Read, Write, Edit, Glob, Grep
---

Commande interne. Premiere action obligatoire, immediate, sans commentaire :

Lance exactement cette commande avec l'outil Bash :

powershell -NoProfile -ExecutionPolicy Bypass -File "C:/Users/mathe/.local/bin/projet.ps1" $ARGUMENTS

Ensuite, selon la sortie :

A) Si elle contient `PROJET OUVERT : <chemin>` :
   - C'est le dossier de reference. Dans chaque commande Bash, commence par `cd "<chemin>"`.
   - Recopie la carte (le cadre avec PROJET / CHEMIN / GIT / FICHIERS) telle quelle dans ta reponse, sans la modifier.
   - Puis mets le projet a jour POUR L'IA : cree ou actualise `<chemin>/CLAUDE.md` en francais avec : but du projet, stack, arborescence utile, commandes (installer, lancer, tester, build), conventions, etat actuel. Si le fichier existe, complete sans effacer ce qui reste valide.
   - Termine par 2 lignes : ce que tu as compris, ce que tu as ajoute.

B) Si elle demande un chemin : affiche simplement `/project <chemin>` et le dossier actif.

N'invente rien : base-toi uniquement sur la sortie reelle de la commande.