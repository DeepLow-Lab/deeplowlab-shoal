import type { Translation } from "./en";

export const fr = {
  nav: {
    localeToggleLabel: "Changer la langue du site",
    switchToFrench: "Passer en français",
    switchToEnglish: "Passer en anglais",
    homeLinks: {
      core: "CORE",
      shoal: "SHOAL",
      contact: "CONTACT",
    },
    shoalLinks: {
      home: "DEEPLOW LAB",
      pricing: "TARIFS",
      contact: "CONTACT",
    },
  },
  home: {
    seo: {
      title: "DeepLow Lab — Construire depuis le silicium",
      description:
        "DeepLow Lab conçoit du matériel embarqué, de la vision par ordinateur et de l'IA embarquée pour des systèmes physiques, plus des produits web via Shoal.",
      ogTitle: "DeepLow Lab — Construire depuis le silicium",
      ogDescription:
        "Matériel embarqué, vision par ordinateur et IA embarquée, réunis en un seul pipeline pour des problèmes du monde physique.",
      ogAlt: "DeepLow Lab — Construire depuis le silicium",
    },
    hero: {
      eyebrow: "DEEPLOW LAB",
      title1: "CONSTRUIRE À PARTIR",
      title2: "DU SILICIUM.",
      body:
        "Matériel embarqué, vision par ordinateur et IA embarquée pour des systèmes physiques — pensés comme une seule pile, pas comme une liste de services séparés.",
      viewWork: "VOIR LE TRAVAIL",
      startProject: "DÉMARRER UN PROJET",
    },
    capabilities: {
      eyebrow: "01 / CAPACITÉS",
      title1: "Un pipeline unique pour les systèmes physiques.",
      title2: "Du capteur au déploiement.",
      body:
        "DeepLow Lab conçoit des systèmes pour le monde physique — en réunissant matériel embarqué, vision par ordinateur et IA embarquée dans un seul pipeline opérationnel, pas dans des services isolés.",
      stages: [
        {
          title: "Détection",
          body: "Caméras et capteurs transforment l'environnement physique en signaux exploitables.",
        },
        {
          title: "Embarqué + PCB sur mesure",
          body: "Le matériel personnalisé et la conception de cartes maîtrisent l'alimentation, les timings et les interfaces.",
        },
        {
          title: "Vision par ordinateur",
          body: "Les modèles de perception détectent, suivent et extraient du sens en temps réel.",
        },
        {
          title: "IA embarquée / décision",
          body: "L'intelligence embarquée transforme la perception en décisions à faible latence.",
        },
        {
          title: "Action / déploiement",
          body: "Les systèmes passent sur le terrain et produisent l'effet attendu.",
        },
      ],
    },
    viaTransition: {
      label: "SIGNAUX RÉORIENTÉS VERS LA SURFACE",
    },
    shoalSection: {
      eyebrow: "02 / DÉPARTEMENT",
      badge: "SHOAL / PAR DEEPLOW LAB",
      title1: "Quand le travail profond",
      title2: "devient visible.",
      body:
        "Shoal est la branche web de DeepLow Lab — des sites rapides et propres, ainsi que des produits web pour les entreprises qui doivent être trouvées, vite.",
      services: [
        { name: "Sites d'entreprise et portfolios", meta: "À PARTIR DE 2 SEMAINES" },
        { name: "Applications web", meta: "PÉRIMÈTRE SUR MESURE" },
        { name: "Maintenance continue", meta: "MENSUEL" },
      ],
      button: "PARLER À SHOAL",
    },
    workModal: {
      title: "TRAVAIL / STATUT",
      body:
        "Projet en cours — pas encore consultable. Les études de cas sont toujours en fabrication. Revenez bientôt.",
      close: "FERMER",
    },
    startModal: {
      title: "DÉMARRER UN PROJET",
      body: "Dites-nous ce que vous voulez construire.",
    },
  },
  shoalPage: {
    seo: {
      title: "Shoal — Développement web par DeepLow Lab",
      description:
        "Shoal propose des réalisations Surface, Systems, Automation et Custom — de la présence web aux applications et à l'automatisation.",
      ogTitle: "Shoal — Développement web par DeepLow Lab",
      ogDescription:
        "Réalisations web Surface, Systems, Automation et Custom, livrées par DeepLow Lab.",
      ogAlt: "Shoal — Développement web par DeepLow Lab",
    },
    hero: {
      eyebrow: "SHOAL / PAR DEEPLOW LAB",
      title1: "DU WEB,",
      title2: "MIS EN SURFACE.",
      body:
        "Shoal est le département développement web de DeepLow Lab. Il transforme la présence numérique, les applications web opérationnelles et l'automatisation des flux en une seule échelle de valeur claire.",
      seePricing: "VOIR LES TARIFS",
      seeShoalProducts: "VOIR LES PRODUITS SHOAL",
      backToDeepLowLab: "RETOUR À DEEPLOW LAB",
    },
    servicesIntro: {
      eyebrow: "01 / SERVICES",
      title: "Choisissez le bon point de départ.",
      body: "Cliquez sur une carte pour ouvrir une demande de projet — le type est rempli pour vous.",
      ariaPrefix: "Demander des informations sur",
    },
    services: {
      surface: {
        blurb: "Une présence numérique simple et professionnelle.",
        features: ["Réalisation HTML / CSS / JavaScript", "Déploiement", "Configuration du nom de domaine"],
      },
      systems: {
        blurb: "Des applications web qui ne se contentent pas d'informer — elles opèrent.",
        features: [
          "Tableaux de bord",
          "Systèmes de réservation",
          "Portails inventaire / clients",
          "Boutiques e-commerce",
          "Plateformes de formation en ligne",
          "Base de données",
          "Front-end",
          "Back-end",
          "Déploiement",
          "Configuration du nom de domaine",
        ],
      },
      automation: {
        blurb: "Une infrastructure métier, pas seulement un site.",
        features: [
          "Site / formulaire → base de données",
          "CRM / notifications",
          "Analyse / reporting",
          "Flux de travail connectés",
        ],
      },
      custom: {
        blurb: "Vous avez autre chose en tête ? Parlez-nous-en.",
        features: [],
      },
    },
    maintenance: {
      eyebrow: "/ MAINTENANCE",
      note:
        "La maintenance continue est incluse pendant les 3 premiers mois après le déploiement. Ensuite, elle se poursuit sous forme de service mensuel payant.",
    },
    inquiry: {
      titlePrefix: "DEMANDE / ",
      body: "Parlez-nous du projet. Nous répondons sous quelques jours.",
      productsTitle: "PRODUITS SHOAL",
      productsBody: "Pas encore de produit — revenez bientôt.",
      close: "FERMER",
    },
  },
  inquiry: {
    labels: {
      name: "NOM",
      email: "E-MAIL",
      projectType: "TYPE DE PROJET",
      description: "DESCRIPTION DU PROJET",
    },
    placeholders: {
      name: "Votre nom",
      email: "vous@exemple.com",
      projectType: "Surface, Systems, Automation ou Custom",
      description: "Dites-nous ce que vous voulez construire.",
    },
    buttons: {
      submit: "ENVOYER",
      sending: "ENVOI…",
    },
    messages: {
      sent: "Envoyé. Nous reviendrons vers vous rapidement.",
      error: "Impossible d'envoyer pour le moment. Réessayez ou écrivez-nous directement.",
      configurationError: "Le formulaire n'est pas configuré. Veuillez réessayer plus tard.",
      captchaRequired: "Terminez la vérification de sécurité avant l'envoi.",
      captchaUnavailable:
        "La vérification de sécurité n'a pas pu se charger. Actualisez la page et réessayez.",
      invalidProjectType: "Choisissez Surface, Systems, Automation, Custom ou RD.",
      rateLimited: "Trop de demandes. Veuillez attendre 15 minutes avant de réessayer.",
      notificationError:
        "Votre demande a été reçue, mais l'e-mail de notification a échoué. Ne la soumettez pas à nouveau.",
    },
  },
  footer: {
    blurb:
      "Construire depuis le silicium. Matériel embarqué, perception et IA embarquée — plus du web via Shoal.",
    navigate: "/ NAVIGUER",
    signalOut: "/ SORTIE DU SIGNAL",
    city: "PORT-AU-PRINCE, HT",
    copyright: "© 2026 DEEPLOW LAB — PORT-AU-PRINCE, HT",
    footerTag: "CORE + SHOAL",
    shoalLink: "SHOAL / TARIFS",
    socials: {
      github: "GitHub",
      linkedin: "LinkedIn",
      x: "X",
      instagram: "Instagram",
      email: "E-mail",
    },
  },
  modals: {
    closeAriaLabel: "Fermer la boîte de dialogue",
  },
} satisfies Translation;
