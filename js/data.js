/* ==========================================================================
   TOUT LE CONTENU DU SITE EST ICI.
   "tags" relie les éléments entre eux : cliquer une compétence met en
   évidence les missions / expériences / projets qui portent le même tag.
   Les noms doivent donc être écrits exactement pareil partout.
   Les passages entre [crochets] sont à compléter ou à confirmer.
   ========================================================================== */
window.SITE = {
  profile: {
    name: 'Virgile Guglielmi',
    roles: ['Gestionnaire applicatif SI', 'Support N1 / N2 & TMA', 'Développeur web', 'Musicien'],
    tagline:
      "Je fais le lien entre les applications métier et celles et ceux qui les utilisent : support, paramétrage, développement et accompagnement au changement.",
    location: 'Lyon',
    email: 'virgile.gug@gmail.com',
    linkedin: 'https://www.linkedin.com/in/virgileguglielmi/',
    github: 'https://github.com/VGMSoft',
    google: 'https://share.google/gf0IU2IL313CeSfef',
    cvPdf: '', // ex. 'assets/cv-virgile-guglielmi.pdf'
    availability: 'En poste chez implid Partners',
    stats: [
      { value: 4, suffix: '+', label: "années d'expérience en applicatif" },
      { value: 150, suffix: '+', label: 'clients accompagnés sur un SIRH SaaS' },
      { value: 3, label: 'intégrateurs partenaires suivis' },
      { value: 3, label: 'langues parlées' },
    ],
  },

  about: [
    "Gestionnaire applicatif SI chez implid Partners à Lyon, j'accompagne les équipes dans l'usage de leurs outils métier : veille sur les mises à jour, promotion des évolutions et conduite du changement.",
    "Auparavant, j'ai passé près de quatre ans chez Septeo HR Solutions sur le support et la maintenance d'un SIRH SaaS : support N1/N2, corrections de code, TMA/TME, formation des utilisateurs et suivi des partenaires intégrateurs.",
    "Ancien musicien formé au CNSMD de Lyon, reconverti dans le développement web, j'apporte à l'IT la rigueur et l'écoute du métier d'interprète.",
  ],

  languages: [
    { name: 'Français', level: 'Natif' },
    { name: 'Espagnol', level: 'Bilingue' },
    { name: 'Anglais', level: 'Conversationnel' },
  ],

  interests: ['Musique (musicien professionnel)', 'Vélo', 'Natation', 'Course à pied'],

  experience: [
    {
      period: 'Oct. 2025 — aujourd’hui',
      role: 'Gestionnaire applicatif SI',
      org: 'implid Partners · Lyon',
      summary:
        "Société pluridisciplinaire et entreprise à mission qui réunit plusieurs professions au service des entreprises : expertise comptable, paie, avocats, commissaires de justice, commissaires aux comptes, conseil.",
      sections: [
        {
          title: 'Veille et conduite du changement',
          items: [
            'Veille applicative active pour anticiper les mises à jour',
            'Promotion des évolutions auprès des utilisateurs',
            'Accompagnement à l’adoption des outils',
          ],
        },
      ],
      tags: ['Silae', 'Secib', 'Kleos', 'Polyacte', 'Caseware Working Papers', 'DocuSign', 'Administration IAM', 'SSO', 'MFA', 'Zero Trust'],
    },
    {
      period: 'Janv. 2022 — Sept. 2025',
      role: 'Technicien support et maintenance applicative',
      org: 'Septeo HR Solutions · Dardilly',
      summary: 'Support d’une solution SIRH en mode SaaS déployée chez plus de 150 clients.',
      sections: [
        {
          title: 'Support',
          items: [
            'Relation client (écoute, conseil, résolution) et gestion des appels entrants et du ticketing',
            'Support N1 (fonctionnel) et N2 (développement) : analyse des demandes et débogage',
            'Accompagnement des clients (formation, guides pas à pas) et participation aux COPIL / COSUI',
            'Corrections de code (HTML, CSS, JS, jQuery, SQL), optimisation et amélioration continue',
            'Vente de prestations : TMA/TME, réversibilité, interfaces, reprise de données',
          ],
        },
        {
          title: 'Accompagnement des partenaires',
          items: [
            'Suivi de 3 sociétés intégratrices (Altahys, Fortify, Alpha 3i) et des temps passés pour facturation',
            'Contact privilégié pour les tickets d’anomalie N2 et les irritants clients / partenaires',
          ],
        },
        {
          title: 'TMA / TME',
          items: [
            'Évolutions de paramétrage selon les changements de process des clients',
            'Recueil du besoin, analyse de faisabilité, chiffrage et devis',
            'Développement de la demande et suivi de la recette client',
          ],
        },
        {
          title: 'Formation des utilisateurs',
          items: [
            'Formations à distance ou sur site (sessions de 5 personnes en moyenne)',
            'Création de supports de formation, documentations techniques et fiches procédures',
          ],
        },
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'SQL', 'Support N1/N2', 'Ticketing', 'TMA/TME', 'COPIL/COSUI', 'Rédaction de procédures'],
    },
  ],

  education: [
    {
      period: 'Oct. 2026',
      role: 'Sauveteur Secouriste du Travail (SST)',
      org: 'Certification',
      summary: '',
      sections: [],
      tags: [],
    },
    {
      period: '2020 — 2021',
      role: 'Développeur web, certification RNCP niveau 5',
      org: 'OpenClassrooms',
      summary: 'Six projets, de l’intégration HTML/CSS à une application full stack : Reservia, Ohmyfood, La chouette agence, Orinoco, So Pekocko et Groupomania (voir le Portfolio).',
      sections: [],
      tags: ['HTML', 'CSS', 'Sass', 'JavaScript', 'SEO', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'Vue.js', 'Angular'],
    },
    {
      period: '2011 — 2016',
      role: 'Master de performance instrumentale',
      org: 'Conservatoire National Supérieur de Musique et de Danse de Lyon',
      summary: '',
      sections: [],
      tags: [],
    },
  ],

  missionsIntro:
    "Depuis octobre 2025, je suis gestionnaire applicatif SI chez implid Partners, un groupe qui réunit experts-comptables, gestionnaires de paie, avocats, commissaires de justice et commissaires aux comptes. Chaque métier a ses outils ; mon rôle est de les faire vivre.",

  // Missions chez implid : la 1re vient du CV, les 2 suivantes sont déduites
  // des applications listées dans le CV. Vérifie-les et complète les [crochets].
  missions: [
    {
      client: 'Veille applicative et conduite du changement',
      role: 'Tous les métiers du groupe',
      period: 'Depuis oct. 2025',
      summary: 'Anticiper les mises à jour des outils métier et en faire adopter les évolutions.',
      context:
        "Avec plusieurs professions réglementées et autant d'applications métier, chaque mise à jour peut perturber le quotidien des équipes. La veille permet de préparer ces changements en amont.",
      achievements: [
        'Veille active sur les mises à jour des éditeurs',
        'Promotion des nouvelles fonctionnalités auprès des utilisateurs',
        'Accompagnement à l’adoption des outils',
        '[Résultat concret à ajouter, ex. nombre de déploiements ou d’utilisateurs formés]',
      ],
      tags: ['Silae', 'Secib', 'Kleos', 'Polyacte', 'Caseware Working Papers', 'DocuSign'],
    },
    {
      client: 'Gestion du parc d’applications métier',
      role: '[Paie, avocats, commissaires de justice, audit]',
      period: 'Depuis oct. 2025',
      summary: '[À confirmer] Administration et support des logiciels propres à chaque métier du groupe.',
      context:
        '[À préciser : ton rôle sur Silae (paie), Secib et Kleos (avocats), Polyacte (commissaires de justice), Caseware Working Papers (audit / expertise comptable) et DocuSign (signature électronique).]',
      achievements: ['[Réalisation 1]', '[Réalisation 2]'],
      tags: ['Silae', 'Secib', 'Kleos', 'Polyacte', 'Caseware Working Papers', 'DocuSign'],
    },
    {
      client: 'Gestion des identités et des accès (IAM)',
      role: '[Sécurité des accès]',
      period: 'Depuis oct. 2025',
      summary: '[À confirmer] Administration des accès aux applications : SSO, MFA, approche Zero Trust.',
      context: '[À préciser : périmètre, nombre d’utilisateurs, outils utilisés.]',
      achievements: ['[Réalisation 1]', '[Réalisation 2]'],
      tags: ['Administration IAM', 'SSO', 'MFA', 'Zero Trust'],
    },
  ],

  // Projets réels (github.com/VGMSoft). image : capture ou logo dans assets/ ;
  // imageFit: 'contain' pour un logo (affiché entier sur fond clair).
  portfolio: [
    {
      title: 'In Tempo Arts',
      category: 'Client',
      description:
        "Site de l'association In Tempo Arts, que j'ai conçu et réalisé seul : présentation des ensembles musicaux et de leur répertoire, des valeurs de l'association, et contact pour des prestations artistiques sur mesure.",
      tags: ['WordPress'],
      link: 'https://intempoarts.fr',
      image: 'assets/intempoarts.jpg',
      repo: '',
    },
    {
      title: "Cabinet d'ostéopathie et allaitement",
      category: 'Client',
      description:
        "Site vitrine d'un cabinet d'ostéopathie et de conseil en allaitement : présentation du cabinet, parcours des praticiennes, tarifs et prise de rendez-vous.",
      tags: ['HTML', 'Sass', 'JavaScript'],
      link: 'https://vgmsoft.github.io/Ostheopathie_Allaitement/',
      image: 'assets/osteopathie.jpg',
      repo: 'https://github.com/VGMSoft/Ostheopathie_Allaitement',
    },
    {
      title: 'Groupomania',
      category: 'OpenClassrooms',
      description:
        "Réseau social d'entreprise full stack : front en Vue 3 et Bootstrap, API Node.js / Express en TypeScript, authentification Passport, base MySQL gérée avec Sequelize.",
      tags: ['Vue.js', 'TypeScript', 'Node.js', 'Express', 'SQL', 'MySQL', 'Bootstrap'],
      link: '',
      image: 'assets/groupomania-logo.png',
      imageFit: 'contain',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_7_26062021',
    },
    {
      title: 'So Pekocko',
      category: 'OpenClassrooms',
      description:
        "API sécurisée d'un site de notation de sauces : CRUD complet, authentification JWT, mots de passe chiffrés avec bcrypt, en-têtes de sécurité avec Helmet, données dans MongoDB. Front en Angular.",
      tags: ['Node.js', 'Express', 'MongoDB', 'TypeScript', 'Angular'],
      link: '',
      image: 'assets/sopekocko-logo.png',
      imageFit: 'contain',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_6_27042021',
    },
    {
      title: 'Orinoco',
      category: 'OpenClassrooms',
      description:
        "Site e-commerce codé de zéro en JavaScript : appels à une API, panier, validation des données du formulaire de commande et plan de tests.",
      tags: ['JavaScript', 'HTML', 'Sass'],
      link: '',
      image: 'assets/orinoco-logo.png',
      imageFit: 'contain',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_5_04032021',
    },
    {
      title: 'La chouette agence',
      category: 'OpenClassrooms',
      description:
        "Optimisation d'un site existant : référencement naturel (SEO), performances et accessibilité.",
      tags: ['SEO', 'HTML', 'CSS', 'JavaScript'],
      link: 'https://vgmsoft.github.io/VirgileGuglielmi_4_28012021/',
      image: 'assets/chouette-agence.jpg',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_4_28012021',
    },
    {
      title: 'Ohmyfood',
      category: 'OpenClassrooms',
      description:
        "Site de réservation de menus dans des restaurants gastronomiques, conçu mobile-first. Animations en CSS pur (@keyframes) et Sass, sans JavaScript, validé W3C.",
      tags: ['HTML', 'Sass', 'CSS'],
      link: 'https://vgmsoft.github.io/VirgileGuglielmi_3_13122020/',
      image: 'assets/ohmyfood.jpg',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_3_13122020',
    },
    {
      title: 'Reservia',
      category: 'OpenClassrooms',
      description: "Intégration responsive de la maquette d'un site de réservation d'hébergements.",
      tags: ['HTML', 'CSS'],
      link: 'https://vgmsoft.github.io/VirgileGuglielmi_2_17112020/',
      image: 'assets/reservia.jpg',
      repo: 'https://github.com/VGMSoft/VirgileGuglielmi_2_17112020',
    },
    {
      title: 'Ce site',
      category: 'Perso',
      description:
        "Portfolio sur une seule page, sans framework : fond de circuit imprimé généré et animé en Canvas, CV interactif et filtrage par compétence.",
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://vgmsoft.github.io/portfolio/',
      repo: 'https://github.com/VGMSoft/portfolio',
    },
  ],

  // level : de 1 à 5 (affiché en LED). Ces niveaux sont une première estimation : ajuste-les.
  skills: [
    {
      category: 'Applications métier',
      items: [
        { name: 'Silae', level: 3 },
        { name: 'Secib', level: 3 },
        { name: 'Kleos', level: 3 },
        { name: 'Polyacte', level: 3 },
        { name: 'Caseware Working Papers', level: 3 },
        { name: 'DocuSign', level: 4 },
      ],
    },
    {
      category: 'Identités et accès',
      items: [
        { name: 'Administration IAM', level: 3 },
        { name: 'SSO', level: 3 },
        { name: 'MFA', level: 3 },
        { name: 'Zero Trust', level: 2 },
      ],
    },
    {
      category: 'Langages',
      items: [
        { name: 'HTML', level: 4 },
        { name: 'CSS', level: 4 },
        { name: 'Sass', level: 3 },
        { name: 'JavaScript', level: 3 },
        { name: 'TypeScript', level: 3 },
        { name: 'jQuery', level: 3 },
        { name: 'SQL', level: 3 },
      ],
    },
    {
      category: 'Frameworks et back-end',
      items: [
        { name: 'Vue.js', level: 3 },
        { name: 'Angular', level: 2 },
        { name: 'Bootstrap', level: 3 },
        { name: 'Node.js', level: 3 },
        { name: 'Express', level: 3 },
        { name: 'MySQL', level: 3 },
        { name: 'MongoDB', level: 2 },
      ],
    },
    {
      category: 'Sites web',
      items: [
        { name: 'WordPress', level: 3 },
        { name: 'SEO', level: 2 },
      ],
    },
    {
      category: 'Méthodes et outils',
      items: [
        { name: 'Support N1/N2', level: 5 },
        { name: 'Ticketing', level: 5 },
        { name: 'TMA/TME', level: 4 },
        { name: 'COPIL/COSUI', level: 3 },
        { name: 'Rédaction de procédures', level: 4 },
      ],
    },
  ],
};
