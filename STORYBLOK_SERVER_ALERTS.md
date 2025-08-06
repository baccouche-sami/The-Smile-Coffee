# Configuration Storyblok pour les Alertes Serveur

Ce guide explique comment configurer Storyblok pour gérer les alertes serveur de manière dynamique.

## Configuration Storyblok

### 1. Créer un Content Type "Server Alerts"

Dans Storyblok, créez un nouveau content type appelé "Server Alerts" avec les champs suivants :

#### Champs requis :
- **Alerts** (Bloks field) - Pour stocker les alertes
- **Status** (Single-Option field) - pending/completed
- **Last Updated** (Date field) - Dernière mise à jour

### 2. Créer un Content Type "Server Alert"

Créez un content type "Server Alert" avec :
- **Table Number** (Number field) - Numéro de table
- **Message** (Text field) - Message d'alerte
- **Timestamp** (Date field) - Heure de l'alerte
- **Status** (Single-Option field) - pending/completed
- **Completed At** (Date field) - Heure de fin (optionnel)

### 3. Créer une Story "server-alerts"

1. Créez une nouvelle story appelée "server-alerts"
2. Sélectionnez le content type "Server Alerts"
3. Ajoutez des bloks "Server Alert" pour les alertes existantes

## Utilisation

### Pour les Clients :
1. Scannez le QR code du menu
2. Consultez le menu
3. Sélectionnez votre table
4. Appuyez sur "Demander un serveur"
5. L'alerte est automatiquement créée dans Storyblok

### Pour les Serveurs :
1. Scannez le QR code de l'interface serveur
2. Consultez les alertes en temps réel
3. Marquez les alertes comme "terminées"
4. Les changements sont synchronisés avec Storyblok

## Avantages de Storyblok

✅ **Gestion centralisée** : Toutes les alertes dans Storyblok
✅ **Temps réel** : Mises à jour instantanées
✅ **Historique** : Conservation des alertes terminées
✅ **Interface intuitive** : Gestion facile via Storyblok
✅ **Multi-utilisateurs** : Plusieurs serveurs peuvent gérer
✅ **Backup automatique** : Storyblok sauvegarde tout

## Configuration Avancée

### Webhooks (Optionnel)
Pour une synchronisation parfaite, configurez des webhooks Storyblok :
- Webhook sur création d'alerte
- Webhook sur mise à jour de statut
- Webhook sur suppression d'alerte

### Permissions
- **Clients** : Lecture seule du menu
- **Serveurs** : Lecture/écriture des alertes
- **Administrateurs** : Accès complet

## URLs d'Accès

- **Menu Client** : `http://localhost:5100/dynamic`
- **Interface Serveur** : `http://localhost:5100/server`
- **QR Codes** : `http://localhost:5100/qr`

## Workflow Complet

1. **Client scanne QR** → Ouvre le menu
2. **Client sélectionne table** → Crée alerte Storyblok
3. **Serveur voit alerte** → Interface temps réel
4. **Serveur prend en charge** → Marque comme terminé
5. **Synchronisation** → Storyblok mis à jour

## Support

Pour toute question sur la configuration Storyblok, consultez la documentation officielle ou contactez l'équipe de développement. 