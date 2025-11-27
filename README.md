# Exercice TypeScript : Gestion de Flotte Spatiale

Bienvenue dans ce 3ème exercice sur TypeScript. Votre objectif est de transformer un code JavaScript existant en un code TypeScript robuste en utilisant vos connaissances sur les classes.

## Objectifs Pédagogiques

- Comprendre et appliquer les modificateurs d'accès (`public`, `private`, `protected`).
- Utiliser `readonly` pour protéger les données immuables.
- Définir des types pour les constructeurs et les méthodes.
- Manipuler des héritages de classes.
- Utiliser des types utilitaires simples comme `Partial` ou des unions si nécessaire.

## Contexte

Vous êtes l'ingénieur en chef d'une station spatiale. Le système actuel de gestion des vaisseaux est écrit en JavaScript standard et manque de sécurité : n'importe qui peut modifier le niveau de carburant ou changer l'identifiant d'un vaisseau !

Votre mission est de typer ce code pour le rendre sûr.

## Instructions

Le code source se trouve dans `src/index.ts`. Il contient des erreurs TypeScript car il n'est pas typé.

### 1. La classe `Spaceship` (Classe Mère)

- **Propriétés :**
  - `id` : Doit être un nombre, généré aléatoirement. **Il ne doit jamais changer après la création** (`readonly`).
  - `name` : Une chaine de caractères. **Accessible de partout**.
  - `fuel` : Un nombre (0-100). **Il ne doit être modifiable que par la classe elle-même** (`private`).
  - `shield` : Un nombre (0-100). **Il doit être accessible par la classe et ses enfants, mais pas depuis l'extérieur** (`protected`).
  
- **Méthodes :**
  - Le constructeur doit prendre le `name` en argument.
  - `refuel(amount)` : Ajoute du carburant. Ne doit pas dépasser 100.
  - `takeDamage(amount)` : Réduit le bouclier.

### 2. Les Classes Enfants

- **`Fighter` (Chasseur)**
  - Hérite de `Spaceship`.
  - Possède une propriété `weaponType` (chaine de caractères) publique.
  - Possède une méthode `attack()` qui consomme 10 unités de carburant.

- **`Transporter` (Transporteur)**
  - Hérite de `Spaceship`.
  - Possède une propriété `cargoCapacity` (nombre) publique.
  - Possède une méthode `loadCargo()` qui vérifie si le bouclier est actif (> 50) avant de charger.

### 3. Typage Avancé (Bonus)

- Créez un type `ShipStatus` qui peut être "Active", "Docked" ou "Destroyed". Ajoutez cette propriété à la classe `Spaceship` (par défaut "Docked").
- Utilisez une Interface `ISpaceshipData` pour typer l'objet retourné par une méthode `getDiagnostic()` que vous ajouterez à `Spaceship`.

## Vérification

Le code ne doit plus souligner d'erreurs en rouge dans votre éditeur (VS Code).
Lancez la compilation avec `npx tsc` pour vérifier qu'il n'y a pas d'erreurs.
