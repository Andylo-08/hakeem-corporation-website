# Spécification de sécurité Firestore — L'École des Bâtisseurs

## 1. Invariants de données
1. Toute demande dans `/batisseurs_waitlist/{entryId}` contient obligatoirement `fullName`, `whatsapp`, `domain` (parmi les 8 valeurs autorisées), `consent: true`, `status: 'nouveau'` à la création, et `createdAt == request.time`.
2. Aucune lecture (`get`/`list`), modification (`update`) ou suppression (`delete`) de `/batisseurs_waitlist/{entryId}` n'est autorisée pour le public ni pour un utilisateur non administrateur (protection des données personnelles / numéros WhatsApp).
3. Seul un administrateur authentifié avec `email_verified == true` (email amorcé ou présence dans `/admins/{uid}`) peut lire la liste, mettre à jour le seul champ `status`, ou supprimer une entrée.
4. Les champs `fullName`, `whatsapp`, `domain`, `message`, `consent` et `createdAt` sont immuables après création.
5. Aucun utilisateur client ne peut créer, modifier ou supprimer un document dans `/admins/{adminId}`.

## 2. Les 12 charges utiles hostiles (« Dirty Dozen »)
1. **Consentement refusé** : `consent: false` à la création -> `PERMISSION_DENIED`.
2. **Champ fantôme (Shadow Field)** : ajout de `isAdmin: true` ou `verified: true` -> `PERMISSION_DENIED`.
3. **Domaine invalide** : `domain: "Piratage"` hors énumération -> `PERMISSION_DENIED`.
4. **Statut forcé à la création** : `status: "contacte"` ou `"archive"` au lieu de `"nouveau"` -> `PERMISSION_DENIED`.
5. **Horodatage client falsifié** : `createdAt` différent de `request.time` -> `PERMISSION_DENIED`.
6. **Saturation mémoire sur `message`** : chaîne > 1000 caractères -> `PERMISSION_DENIED`.
7. **Empoisonnement d'identifiant** : `entryId` contenant des espaces/caractères spéciaux ou > 128 caractères -> `PERMISSION_DENIED`.
8. **Extraction PII publique** : `list` ou `get` anonyme sur `/batisseurs_waitlist` -> `PERMISSION_DENIED`.
9. **Extraction PII par e-mail non vérifié** : `email` correspondant à l'admin mais `email_verified: false` -> `PERMISSION_DENIED`.
10. **Altération de numéro WhatsApp par update** : tentative de modifier `whatsapp` au lieu de `status` -> `PERMISSION_DENIED`.
11. **Mauvais type sur `status`** : `status: true` ou chaîne > 20 caractères -> `PERMISSION_DENIED`.
12. **Auto-promotion RBAC** : tentative de `setDoc` sur `/admins/{uid}` par un utilisateur connecté -> `PERMISSION_DENIED`.
