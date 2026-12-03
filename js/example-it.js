// Exemple de démo : une entreprise de services IT qui migre vers le cloud sous menace de rançongiciel.
// Entreprise fictive, inspirée de situations courantes dans le secteur.

export const IT_SCENARIO = {
  company: 'DataNova Maroc',
  place: 'Technopark de Casablanca · entreprise fictive',
  lead: 'DataNova Maroc héberge et exploite les applications métier de 40 clients, dont des banques et des assureurs. Son contrat de datacenter prend fin dans 12 semaines.',
  stake: 'Elle doit migrer toute son infrastructure vers un cloud hybride avant cette date, alors que les attaques par rançongiciel visent de plus en plus le secteur. Les contrats imposent 99,9 % de disponibilité, avec des pénalités en cas d’incident.',
  facts: [
    { figure: '12', unit: 'semaines', text: 'pour migrer avant la fermeture du datacenter' },
    { figure: '40', unit: 'clients', text: 'hébergés, dont des banques et des assureurs' },
    { figure: '99,9', unit: '% de disponibilité', text: 'exigés par contrat, avec pénalités' },
    { figure: '1', unit: 'administrateur', text: 'connaît vraiment l’ancienne infrastructure' },
    { figure: '6', unit: 'mois avant l’audit', text: 'de certification ISO 27001 exigé par les banques clientes' },
  ],
  timeline: [
    { week: 0, label: 'Lancement du projet' },
    { week: 8, label: 'Bascule des clients' },
    { week: 12, label: 'Fermeture du datacenter' },
  ],
  timelineCaption: 'Il reste 4 semaines entre la bascule des clients et la fermeture du datacenter pour corriger, sécuriser et tester les sauvegardes',
  resultTitle: 'de la migration vers le cloud',
};

export const IT_GROUPS = [
  { id: 'infra', name: 'Infrastructure & Cloud' },
  { id: 'soc', name: 'Cybersécurité (SOC)' },
  { id: 'dev', name: 'Développement & DevOps' },
  { id: 'support', name: 'Support & Relation client' },
  { id: 'grc', name: 'Conformité & Juridique' },
];

export const IT_QUESTIONS = {
  risk: 'Quels risques cette migration fait-elle peser sur votre département ?',
  others: [
    { key: 'q2', title: 'Quelles sont les causes possibles de ces risques ?', hint: 'Une cause par ligne' },
    { key: 'q3', title: 'Quelles conséquences pour DataNova et ses clients si ces risques se réalisent ?', hint: 'Une conséquence par ligne' },
  ],
  measure: 'Quelles mesures proposez-vous pour réduire ces risques ?',
};

// Catalogue de mots-clés (texte sans accents ni apostrophes) pour regrouper les réponses sans IA
export const IT_THEMES = [
  { id: 'ransomware', label: 'Attaque par rançongiciel',
    kw: ['rancongiciel', 'ransomware', 'ransom', 'rancon', 'cryptolocker', 'extorsion', 'lockbit', ['chiffr', 'donnees'], ['chiffr', 'serveur'], ['chiffr', 'fichier']] },
  { id: 'phishing', label: 'Hameçonnage et ingénierie sociale',
    kw: ['hameconnage', 'phishing', 'ingenierie sociale', 'mail frauduleux', 'faux mail', 'faux e mail', 'usurpation', 'arnaque', 'fraude au president', 'lien malveillant', 'piece jointe'] },
  { id: 'fuite', label: 'Fuite de données clients',
    kw: ['fuite', 'exfiltr', 'vol de donnees', 'vol des donnees', ['donnees', 'expos'], ['donnees', 'vole'], 'divulgation', 'donnees sensibles', 'donnees bancaires', 'confidentialite'] },
  { id: 'config', label: 'Mauvaise configuration du cloud',
    kw: ['configuration', 'mal configur', 'misconfig', 'bucket', 'port ouvert', 'ports ouverts', 'stockage public', 'acces public', 'expose sur internet', 'pare feu'] },
  { id: 'acces', label: 'Comptes et droits d’accès mal maîtrisés',
    kw: ['droit d acces', 'droits d acces', 'gestion des acces', 'privileg', 'identifiant', 'mot de passe', 'mots de passe', 'mfa', 'authentification', 'compte admin', 'comptes admin', 'compte partage', 'comptes partages'] },
  { id: 'indispo', label: 'Interruption de service pour les clients',
    kw: ['interruption', 'indisponib', 'panne', 'coupure', 'downtime', 'arret de service', 'arret du service', 'service indisponible', 'sla', 'disponibilite', 'continuite'] },
  { id: 'perte', label: 'Perte de données ou sauvegardes inutilisables',
    kw: ['perte de donnees', 'perte des donnees', 'sauvegarde', 'backup', 'restaur', 'corruption', 'donnees perdues', 'donnees corrompues', 'plan de reprise'] },
  { id: 'migration', label: 'Échec ou retard de la migration',
    kw: ['migration', 'migrer', 'bascule', 'incompatib', ['projet', 'retard'], ['migration', 'retard'], '12 semaines', 'douze semaines', 'delai', 'deadline', 'planning', 'fermeture du datacenter'] },
  { id: 'competences', label: 'Manque de compétences cloud et sécurité',
    kw: ['competence', 'formation', 'pas forme', 'pas formes', 'penurie', 'expertise', 'manque de profil', 'recrut', 'montee en competence', 'inexperience', 'inexperiment'] },
  { id: 'cle', label: 'Dépendance à une personne clé',
    kw: ['un seul administrateur', 'seul administrateur', 'personne cle', 'depart d', 'dependance a une personne', 'pas documente', 'non documente', 'documentation', 'connaissance'] },
  { id: 'fournisseur', label: 'Dépendance au fournisseur cloud',
    kw: ['fournisseur cloud', 'dependance au fournisseur', 'lock in', 'hebergeur', 'prestataire', 'sous traitant', 'fournisseur', 'aws', 'azure', 'google cloud', 'cloud provider'] },
  { id: 'conformite', label: 'Non-conformité réglementaire (loi 09-08, ISO 27001)',
    kw: ['conformite', 'non conform', 'iso 27001', '27001', '09 08', 'cndp', 'rgpd', 'audit', 'certification', 'reglementation', 'reglementaire', 'juridique', 'transfert de donnees', 'donnees personnelles'] },
  { id: 'vulnerabilite', label: 'Vulnérabilités non corrigées',
    kw: ['vulnerabilit', 'faille', 'patch', 'correctif', 'mise a jour', 'mises a jour', 'zero day', 'obsolete', 'cve', 'pas a jour', 'non a jour'] },
  { id: 'ddos', label: 'Attaque par déni de service',
    kw: ['ddos', 'deni de service', 'saturation', 'flood', 'attaque reseau'] },
  { id: 'budget', label: 'Dépassement du budget cloud',
    kw: ['budget', 'cout', 'couts', 'facture', 'depassement', 'surcout', 'finops', ['frais', 'cloud']] },
  { id: 'interne', label: 'Erreur humaine ou menace interne',
    kw: ['erreur humaine', 'erreur de manipulation', 'mauvaise manipulation', 'negligence', 'menace interne', 'employe malveillant', 'malveillance interne', 'sabotage', 'erreur d un administrateur'] },
  { id: 'reputation', label: 'Atteinte à la réputation et perte de clients',
    kw: ['reputation', 'image', 'perte de clients', 'perte de client', 'perte de confiance', 'confiance', 'resiliation', 'depart des clients', 'depart de clients'] },
  { id: 'chaine', label: 'Compromission par un tiers ou un logiciel externe',
    kw: ['chaine d approvisionnement', 'supply chain', 'logiciel tiers', 'librairie', 'bibliotheque', 'dependance logicielle', 'mise a jour compromise', 'composant tiers', 'acces des prestataires'] },
  { id: 'penalites', label: 'Pénalités contractuelles',
    kw: ['penalite', 'penalites', 'sanction', 'amende', 'clause', 'dommages et interets'] },
];

// Réponses des participants fictifs (mode démo), par département
export const IT_BOT_LINES = {
  infra: {
    q1: ['Retard de la migration vers le cloud', 'Mauvaise configuration du cloud', 'Interruption de service pendant la bascule', 'Dépendance à un seul administrateur', 'Sauvegardes non testées', 'Chiffrement des serveurs par un rançongiciel'],
    q2: ['Planning de 12 semaines trop serré', 'Ancienne infrastructure pas documentée', 'Équipe peu formée au cloud', 'Incompatibilité de certaines applications'],
    q3: ['Clients sans service pendant plusieurs heures', 'Pénalités de disponibilité', 'Perte de données lors de la bascule'],
    q4: ['Bascule progressive client par client', 'Documenter l’infrastructure avant la migration', 'Tester la restauration des sauvegardes chaque semaine'],
  },
  soc: {
    q1: ['Attaque par rançongiciel', 'Hameçonnage des employés', 'Comptes administrateurs sans MFA', 'Vulnérabilités non corrigées', 'Attaque par déni de service'],
    q2: ['Surface d’attaque élargie pendant la migration', 'Correctifs reportés à cause du projet', 'Mots de passe partagés entre administrateurs', 'Pas de supervision pendant la bascule'],
    q3: ['Chiffrement des serveurs clients', 'Vol de données bancaires', 'Arrêt total de l’activité'],
    q4: ['MFA obligatoire sur tous les comptes à privilèges', 'Sauvegardes hors ligne et immuables', 'Campagne de sensibilisation au phishing'],
  },
  dev: {
    q1: ['Applications incompatibles avec le cloud', 'Secrets et clés exposés dans le code', 'Bibliothèques tierces vulnérables', 'Erreur de configuration des environnements cloud', 'Retard de la migration des applications'],
    q2: ['Pas de tests automatisés', 'Configuration manuelle des environnements', 'Dépendances logicielles non suivies'],
    q3: ['Régression chez les clients', 'Fuite de données par une clé exposée', 'Retour arrière impossible'],
    q4: ['Pipeline CI/CD avec analyse de sécurité', 'Coffre-fort pour les secrets', 'Environnement de recette identique à la production'],
  },
  support: {
    q1: ['Interruption de service pour les clients', 'Perte de confiance des clients', 'Rançongiciel qui bloque les applications des clients', 'Fraude au président par téléphone'],
    q2: ['Clients mal informés du calendrier', 'Équipe support non formée aux nouveaux outils', 'Pas de procédure d’escalade'],
    q3: ['Résiliation de contrats', 'Atteinte à la réputation', 'Pénalités contractuelles'],
    q4: ['Plan de communication client avant chaque bascule', 'Cellule de crise joignable 24 h sur 24', 'Former le support aux nouveaux outils'],
  },
  grc: {
    q1: ['Non-conformité à la loi 09-08', 'Échec de l’audit ISO 27001', 'Transfert de données hors du Maroc sans autorisation', 'Fuite de données bancaires des clients'],
    q2: ['Hébergeur cloud situé à l’étranger', 'Registre des traitements incomplet', 'Contrats clients non mis à jour'],
    q3: ['Sanctions de la CNDP', 'Perte de la certification', 'Pénalités et litiges avec les banques'],
    q4: ['Demander l’autorisation de transfert à la CNDP', 'Audit blanc ISO 27001 avant la migration', 'Revoir les contrats avec le fournisseur cloud'],
  },
};

export const IT_BOT_ARGS = {
  up: ['Le secteur bancaire est déjà ciblé par ces attaques', 'Nous avons déjà eu un incident similaire l’an dernier', 'Une seule erreur pendant la bascule touche les 40 clients', 'Les banques ne toléreront aucune interruption'],
  down: ['Une procédure de secours existe déjà', 'Le fournisseur cloud gère déjà ce risque', 'Ce scénario est rare chez nous', 'Nos outils actuels détectent déjà ce cas'],
};

export const IT_BOT_MEASURES = {
  ransomware: 'Sauvegardes hors ligne et exercice de restauration',
  phishing: 'Sensibilisation et simulations de phishing trimestrielles',
  fuite: 'Chiffrement des données et prévention des fuites',
  config: 'Revue de configuration et durcissement avant chaque bascule',
  acces: 'MFA et revue mensuelle des comptes à privilèges',
  indispo: 'Bascule progressive avec retour arrière testé',
  perte: 'Test de restauration hebdomadaire',
  migration: 'Comité de pilotage hebdomadaire et lots de migration',
  competences: 'Formation cloud et accompagnement par un expert externe',
  cle: 'Documenter l’infrastructure et former un binôme',
  fournisseur: 'Clause de réversibilité dans le contrat cloud',
  conformite: 'Audit blanc et autorisation de transfert CNDP',
  vulnerabilite: 'Gestion des correctifs sous 15 jours',
  ddos: 'Service anti-DDoS du fournisseur',
  budget: 'Suivi mensuel des coûts cloud',
  interne: 'Double validation des changements critiques',
  reputation: 'Plan de communication de crise',
  chaine: 'Inventaire et analyse des composants tiers',
  penalites: 'Renégocier les fenêtres de maintenance avec les clients',
};
