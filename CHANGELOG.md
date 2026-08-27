# Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.8.0] - 2026-08-27

### Added
- Pages dédiées "Pour qui ?" (`/pour-qui` + `/pour-qui/<slug>`) pour les 4 personas du repositionnement persona-first (L'Intuitif·ve, Le/La Diplômé·e Frustré·e, Le/La Curieux·se Débutant·e, Le/La Producteur·rice Autodidacte)
- Nouvelle entrée de nav "Pour qui ?", entre Accueil et Modules
- Teaser personas sur la page d'accueil, renvoyant vers le hub `/pour-qui`

## [0.7.0] - 2026-07-21

### Added
- Registre des cycles (`src/data/cycles.ts`) : historique Automne-Hiver 2025 et Printemps-Été 2026 (terminés), Automne-Hiver 2026 (actif), Printemps-Été 2027 (à venir)
- Tableau "Nos cycles" sur la page `/modules`, affichant l'historique et le statut de chaque cycle
- Mention du prochain cycle dans la FAQ "Que se passe-t-il après le cycle ?"

### Changed
- Activation du cycle Automne-Hiver 2026 (septembre à décembre) : dates de séances mises à jour pour les 4 modules de théorie actifs (et les modules masqués, par cohérence)
- Tarif recalculé automatiquement à partir du cycle actif (25€/mois × nombre de mois du cycle, soit 100€ pour ce cycle de 4 mois) au lieu d'un montant fixe
- Généralisation du texte des modalités de paiement (formulations relatives "à l'inscription"/"à mi-cycle" au lieu de mois calendaires codés en dur)
- Toutes les pages lisent désormais l'année et la durée du cycle depuis les données plutôt que des valeurs "2026"/"janvier à mai"/"5 mois" codées en dur, pour simplifier les futures bascules de cycle

## [0.6.0] - 2026-07-20

### Added
- Nouveau module "Théorie Débutant 1", premier palier du parcours de théorie musicale, sans aucun prérequis (contenu de premier jet à affiner)
- Parcours de théorie musicale en 4 paliers progressifs : Débutant 1, Débutant 2, Intermédiaire 1, Intermédiaire 2
- Champ `hidden` sur les modules pour les masquer du site sans perdre leurs données (réactivation possible plus tard)

### Changed
- Recentrage de l'offre sur la théorie musicale : Piano, MAO et Rythmique sont masqués (données conservées, pages non générées, non sélectionnables dans le formulaire de contact)
- Renommage des modules existants pour coller au parcours en 4 paliers : "Théorie Débutant" → "Théorie Débutant 2", "Théorie Intermédiaire" → "Théorie Intermédiaire 1", "Théorie Avancée" → "Théorie Intermédiaire 2" (URLs mises à jour en conséquence)
- Réactivation du module "Théorie Intermédiaire 2" (ex-"Théorie Avancée"), qui était en pause
- Passage d'un tarif dégressif par nombre de modules à un tarif unique et plat (les modules de théorie sont des paliers concurrents, pas cumulables)
- Simplification de l'organisation mensuelle : abandon de l'alternance "Semaine Théorie"/"Semaine Pratique", les 4 modules de théorie tiennent sur 4 jours consécutifs (Lundi à Jeudi) de la même semaine
- Mise à jour de la FAQ, des témoignages et des pages À propos / Modules en conséquence

## [0.5.0] - 2026-01-29

### Added
- Système de dark mode complet avec bascule manuelle
- Composant DarkModeToggle avec icônes soleil/lune dans le header
- Script de gestion du dark mode avec sauvegarde dans localStorage
- Détection automatique de la préférence système pour le thème
- Variables CSS dark mode pour toutes les palettes de couleurs (warm et terracotta)
- Adaptation complète de tous les backgrounds, textes et bordures pour le dark mode sur toutes les pages
- Transitions douces entre les thèmes clair et sombre

### Changed
- Configuration Tailwind avec stratégie `class` pour le dark mode
- Adaptation de tous les composants (Header, Footer, Section, ModuleCard, CTA, LevelTag, ContactForm) pour le dark mode
- Adaptation de toutes les pages (index, modules, contact, a-propos, pedagogie) pour le dark mode
- Palette de couleurs inversée et adaptée pour le dark mode avec maintien de la lisibilité

## [0.4.0] - 2026-01-XX

### Added
- Section témoignages sur la page d'accueil avec 3 témoignages du groupe CDMC 2025 - Théorie Débutant
- Badges/tags visuels pour identifier le groupe et le module dans les témoignages
- Design de badges arrondis avec bordures et ombres pour un rendu plus physique
- FAQ sur la possibilité de rejoindre un module en cours de route

### Changed
- Inversion de l'ordre des sections : "Esprit & pédagogie" avant "Tarifs & engagement"
- Refonte du concept de "pré-inscription" vers "demande d'informations" sur toutes les pages
- Remplacement de tous les libellés "Je me pré-inscris" par "Demander des informations"
- Adaptation des messages et formulaires pour un ton moins engageant, plus informatif
- Refonte du message sur l'engagement : mise en avant de la possibilité de rejoindre en cours de route
- Remplacement des mentions d'engagement obligatoire par un message de flexibilité
- Adaptation des sections "Engagement" en "Rejoindre le groupe" sur toutes les pages
- Mise à jour de la FAQ paiement pour mentionner l'adaptation du paiement si on rejoint en cours de route
- Correction de l'attribution des témoignages (Raf et Flo)

### Fixed
- Correction de l'assignation des noms aux bons témoignages

## [0.3.0] - 2026-01-XX

### Added
- Contenu détaillé des séances pour le module Théorie Débutant avec 5 séances complètes
- Section détaillée affichant le programme de chaque séance avec objectifs et contenu
- Indicateurs visuels pour les séances passées (opacité réduite, badge "Passée")
- Indicateurs visuels pour les dates passées dans la section "Planning et dates 2026"
- Logique de détection automatique des dates passées basée sur la date actuelle
- Affichage de la date pour chaque séance dans le contenu détaillé

### Changed
- Amélioration de l'affichage des séances avec distinction visuelle entre passées et à venir
- Conservation de l'ordre chronologique tout en atténuant visuellement les éléments passés

## [0.2.0] - 2025-12-XX

### Added
- Système de flags de statut pour les modules :
  - Flag "Prochainement" pour les modules en pause (Théorie Avancée, Rythmique)
  - Flag "Bientôt complet" pour les modules presque complets (Théorie Débutant)
- Badges visuels avec styles atténués pour les modules en pause
- Messages d'invitation à la pré-inscription pour les modules en pause avec indication d'utilisation du champ commentaire
- Tableau récapitulatif complet des dates avec liens vers les pages des modules
- Tri automatique des modules (actifs en premier, puis modules en pause)
- Section détaillée "Rythme et durée" avec format des séances et engagement
- Section "Vue d'ensemble des dates" avec tableau chronologique complet
- Section "Lieu" avec informations pratiques

### Changed
- Fusion de la page planning dans la page modules pour une meilleure organisation et navigation
- Refactorisation de l'organisation des cours : suppression de la page planning dédiée, intégration dans la page modules
- Mise à jour de tous les liens pour pointer vers les sections appropriées dans la page modules (`/modules#organisation-mensuelle`, `/modules#dates-recap`)
- Amélioration de l'affichage des modules avec indicateurs de statut visuels
- Amélioration des messages "coming soon" avec détails sur la pré-inscription et utilisation du champ commentaire

### Removed
- Page `/planning` dédiée (fusionnée dans `/modules`)

## [0.1.0] - 2025-11-XX

### Added
- Structure initiale du site CDMC
- Pages principales : accueil, modules, pédagogie, à propos, contact
- Système de modules avec pages individuelles
- Formulaires de contact et pré-inscription intégrés à Notion
- Design responsive avec palette de couleurs warm/terracotta
- Accessibilité WCAG 2.1 niveau AA

