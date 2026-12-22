import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Brain,
  CheckCircle,
  ClipboardList,
  FileText,
  GraduationCap,
  ShieldCheck,
  Stethoscope,
  BookOpen,
  ExternalLink,
  ChevronDown,
  UserRound,
  Activity,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Exemples de PTI en soins infirmiers",
  description:
    "Banque de situations cliniques fictives, exemples de constats et de directives infirmières, raisonnement clinique et ajustement du PTI.",
};

const chapitres = [
  { label: "Comprendre le PTI", href: "#comprendre" },
  { label: "Formuler les directives", href: "#directives" },
  { label: "Banque d’exemples", href: "#exemples" },
  { label: "Cas clinique complet", href: "#cas-clinique" },
  { label: "Ajuster le PTI", href: "#ajustement" },
  { label: "Exercices", href: "#exercices" },
  { label: "Références", href: "#references" },
];

const etapes = [
  {
    titre: "Évaluer",
    texte:
      "Recueillir les données subjectives et objectives pertinentes selon la condition du patient.",
  },
  {
    titre: "Analyser",
    texte:
      "Identifier les liens entre les manifestations cliniques, les antécédents, les traitements et les risques.",
  },
  {
    titre: "Déterminer les constats",
    texte:
      "Identifier les problèmes ou besoins qui nécessitent un suivi clinique infirmier particulier ou qui influencent ce suivi.",
  },
  {
    titre: "Déterminer les directives",
    texte:
      "Formuler des indications de suivi adaptées au patient et suffisamment précises pour les personnes concernées.",
  },
  {
    titre: "Réévaluer et ajuster",
    texte:
      "Apprécier l’efficacité du suivi et modifier les constats ou les directives lorsque la condition évolue.",
  },
];

type Directive = {
  intervention: string;
  moment: string;
  cible: string;
};

type Exemple = {
  id: string;
  titre: string;
  domaine: string;
  patient: string;
  contexte: string;
  antecedents: string[];
  medicaments: string[];
  donnees: string[];
  constat: string;
  directives: Directive[];
  justification: string;
  reevaluation: string;
};

const exemples: Exemple[] = [
  {
    id: "chute",
    titre: "Risque de chute",
    domaine: "Gériatrie",
    patient: "Madame L., 83 ans",
    contexte:
      "Patiente hospitalisée à la suite d’une infection urinaire. Elle présente une faiblesse généralisée et des étourdissements lors des changements de position.",
    antecedents: [
      "Hypertension artérielle",
      "Arthrose",
      "Antécédent de chute récente",
    ],
    medicaments: [
      "Amlodipine",
      "Acétaminophène",
      "Antibiothérapie prescrite",
    ],
    donnees: [
      "Utilise habituellement une canne.",
      "Étourdissements rapportés au lever.",
      "Déséquilibre observé lors des transferts.",
      "Nécessite actuellement une marchette et l’aide d’une personne selon l’évaluation.",
    ],
    constat:
      "Risque de chute en contexte de faiblesse, d’étourdissements et de diminution de la mobilité.",
    directives: [
      {
        intervention:
          "Accompagner les transferts et les déplacements avec la marchette et l’assistance d’une personne.",
        moment:
          "À chaque transfert ou déplacement, jusqu’à réévaluation.",
        cible: "Équipe de soins / PAB",
      },
      {
        intervention:
          "Évaluer les étourdissements et la tolérance aux changements de position avant de modifier le niveau d’assistance.",
        moment:
          "Lors de symptômes nouveaux ou d’un changement de mobilité.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Rapporter toute chute, quasi-chute, faiblesse nouvelle ou apparition d’étourdissements.",
        moment: "Immédiatement.",
        cible: "Équipe de soins",
      },
    ],
    justification:
      "Le risque est individualisé par les antécédents de chute, les étourdissements et la nécessité d’assistance. Les directives précisent le niveau d’aide requis et les changements à rapporter.",
    reevaluation:
      "Réévaluer la mobilité, les étourdissements et le niveau d’assistance après une amélioration ou un changement de condition.",
  },
  {
    id: "respiration",
    titre: "Altération de l’oxygénation",
    domaine: "Respiratoire",
    patient: "Monsieur B., 70 ans",
    contexte:
      "Patient hospitalisé pour une exacerbation de MPOC. Après la prise en charge initiale, sa condition s’est stabilisée, mais il nécessite toujours de l’oxygène et présente une dyspnée à la mobilisation.",
    antecedents: [
      "MPOC",
      "Ancien tabagisme",
      "Hypertension artérielle",
    ],
    medicaments: [
      "Salbutamol",
      "Tiotropium",
      "Prednisone",
      "Oxygénothérapie prescrite",
    ],
    donnees: [
      "SpO₂ initialement diminuée à l’arrivée.",
      "SpO₂ actuellement à 91 % sous oxygène, dans la cible prescrite du scénario.",
      "Dyspnée à la mobilisation.",
      "Fatigue et diminution de la tolérance aux activités.",
    ],
    constat:
      "Altération de l’oxygénation associée à une exacerbation de MPOC.",
    directives: [
      {
        intervention:
          "Surveiller la saturation, la fréquence respiratoire, le travail respiratoire et l’état de conscience.",
        moment:
          "Selon la fréquence individualisée établie et lors de tout changement clinique.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Réévaluer la dyspnée et la tolérance respiratoire lors des déplacements.",
        moment:
          "Lors de la mobilisation, selon le plan de soins.",
        cible: "Personnel infirmier",
      },
      {
        intervention:
          "Signaler toute augmentation de la dyspnée, désaturation hors cible, somnolence nouvelle ou fatigue respiratoire.",
        moment: "Immédiatement.",
        cible: "Équipe de soins",
      },
    ],
    justification:
      "La condition respiratoire nécessite un suivi individualisé après l’épisode aigu. Une détérioration exige une réévaluation immédiate sans attendre la prochaine surveillance planifiée.",
    reevaluation:
      "Comparer la tolérance respiratoire, les besoins en oxygène et la réponse aux traitements.",
  },
  {
    id: "douleur",
    titre: "Douleur aiguë postopératoire",
    domaine: "Chirurgie",
    patient: "Madame C., 52 ans",
    contexte:
      "Patiente au premier jour postopératoire d’une chirurgie abdominale. Une douleur incisionnelle importante limite ses déplacements. Les autres données de son évaluation ne suggèrent pas de complication aiguë au moment du scénario.",
    antecedents: [
      "Chirurgie abdominale récente",
      "Hypertension artérielle",
    ],
    medicaments: [
      "Acétaminophène",
      "Hydromorphone PRN prescrite",
      "Antinauséeux PRN",
    ],
    donnees: [
      "Douleur incisionnelle à 5/10 au repos.",
      "Douleur augmentée à 8/10 lors de la mobilisation.",
      "Grimaces aux changements de position.",
      "Refuse certains déplacements en raison de la douleur.",
    ],
    constat:
      "Douleur incisionnelle postopératoire limitant la mobilisation.",
    directives: [
      {
        intervention:
          "Évaluer la douleur au repos et au mouvement ainsi que son impact fonctionnel.",
        moment:
          "Avant la mobilisation et lors d’une modification de la douleur.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Réévaluer l’efficacité de l’analgésie et les effets indésirables, notamment la sédation et les paramètres respiratoires si un opioïde est administré.",
        moment:
          "Selon le médicament, la voie d’administration et le plan de surveillance applicable.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Coordonner les activités et les soins avec le soulagement de la douleur.",
        moment:
          "Avant les mobilisations planifiées.",
        cible: "Équipe de soins",
      },
    ],
    justification:
      "Le constat met l’accent sur l’impact fonctionnel de la douleur. Le suivi doit permettre d’évaluer les bénéfices et les risques de l’analgésie, sans négliger une douleur nouvelle ou inhabituelle.",
    reevaluation:
      "Comparer l’intensité de la douleur, la mobilité, la tolérance aux soins et les effets du traitement.",
  },
  {
    id: "glycemie",
    titre: "Risque de déséquilibre glycémique",
    domaine: "Endocrinien",
    patient: "Monsieur D., 64 ans",
    contexte:
      "Patient diabétique hospitalisé pour une infection. Son insulinothérapie a été révisée durant l’hospitalisation, mais ses apports alimentaires demeurent variables.",
    antecedents: [
      "Diabète de type 2",
      "Hypertension artérielle",
      "Neuropathie diabétique",
    ],
    medicaments: [
      "Insuline glargine",
      "Insuline lispro",
      "Antibiothérapie prescrite",
    ],
    donnees: [
      "Glycémies variables pendant l’hospitalisation.",
      "Nausées intermittentes.",
      "Quantité consommée très variable aux repas.",
      "Insulinothérapie basale et prandiale.",
    ],
    constat:
      "Risque de déséquilibre glycémique associé à des apports alimentaires variables sous insulinothérapie.",
    directives: [
      {
        intervention:
          "Mettre en relation les glycémies, les apports alimentaires et les traitements prescrits avant l’administration de l’insuline prandiale.",
        moment:
          "À chaque administration d’insuline prandiale.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Rapporter les refus alimentaires, les vomissements et les repas partiellement consommés.",
        moment:
          "Dès leur constatation.",
        cible: "Équipe de soins / PAB",
      },
      {
        intervention:
          "Évaluer immédiatement les manifestations compatibles avec une hypoglycémie et appliquer le protocole si elle est confirmée.",
        moment:
          "Lors de symptômes ou de résultats préoccupants.",
        cible: "Infirmière",
      },
    ],
    justification:
      "L’irrégularité des apports augmente le risque de décalage entre l’action de l’insuline et les besoins du patient.",
    reevaluation:
      "Analyser les tendances glycémiques, les apports réellement consommés et les épisodes d’hypoglycémie ou d’hyperglycémie.",
  },
  {
    id: "plaie",
    titre: "Plaie diabétique infectée",
    domaine: "Soins de plaies",
    patient: "Monsieur E., 66 ans",
    contexte:
      "Patient hospitalisé pour une plaie plantaire infectée. Une évaluation de la plaie et un plan de traitement ont été établis par les professionnels concernés.",
    antecedents: [
      "Diabète de type 2",
      "Neuropathie périphérique",
      "Dyslipidémie",
    ],
    medicaments: [
      "Antibiothérapie prescrite",
      "Insulinothérapie hospitalière",
      "Atorvastatine",
    ],
    donnees: [
      "Ulcère plantaire droit.",
      "Exsudat purulent.",
      "Rougeur périlésionnelle.",
      "Sensibilité protectrice diminuée.",
      "Dispositif de décharge recommandé.",
    ],
    constat:
      "Altération de l’intégrité tissulaire du pied droit, en contexte de plaie infectée et de neuropathie diabétique.",
    directives: [
      {
        intervention:
          "Évaluer la plaie, l’exsudat, la peau périlésionnelle et l’évolution des signes infectieux.",
        moment:
          "Lors des soins planifiés et en présence d’un changement clinique.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Effectuer les soins conformément au plan de traitement de la plaie en vigueur.",
        moment:
          "Selon la fréquence déterminée au plan de traitement.",
        cible: "Personnel autorisé",
      },
      {
        intervention:
          "Respecter la décharge et les restrictions d’appui prévues au plan de mobilité.",
        moment:
          "Lors de chaque déplacement.",
        cible: "Équipe de soins",
      },
    ],
    justification:
      "Les signes locaux sont déjà présents. Il est plus pertinent de reconnaître le problème tissulaire réel et le suivi infectieux que de formuler uniquement un risque d’infection.",
    reevaluation:
      "Comparer les dimensions, les tissus, l’exsudat, la peau environnante et l’évolution clinique de l’infection.",
  },
  {
    id: "dysphagie",
    titre: "Risque d’aspiration",
    domaine: "Neurologie",
    patient: "Madame F., 73 ans",
    contexte:
      "Patiente admise pour un AVC. Le dépistage initial de la déglutition est anormal et une évaluation spécialisée est demandée.",
    antecedents: [
      "Hypertension artérielle",
      "Dyslipidémie",
      "AVC ischémique récent",
    ],
    medicaments: [
      "Atorvastatine habituelle",
      "Traitements antithrombotiques selon l’évaluation médicale",
    ],
    donnees: [
      "Déficit neurologique récent.",
      "Dépistage de la déglutition anormal.",
      "Évaluation spécialisée en attente.",
      "Restric​tion orale établie.",
    ],
    constat:
      "Risque d’aspiration associé à une dysphagie post-AVC suspectée.",
    directives: [
      {
        intervention:
          "Maintenir la patiente sans prise orale, incluant les liquides, les aliments et les médicaments oraux.",
        moment:
          "Jusqu’à la validation spécialisée et à l’ajustement du plan.",
        cible: "Équipe de soins",
      },
      {
        intervention:
          "Collaborer à la validation d’une voie d’administration sécuritaire pour les médicaments nécessaires.",
        moment:
          "Avant toute administration concernée.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Surveiller la gestion des sécrétions, l’état respiratoire et les manifestations de difficulté à avaler.",
        moment:
          "Selon la condition et lors de tout changement clinique.",
        cible: "Infirmière",
      },
    ],
    justification:
      "Le dépistage anormal nécessite une restriction précise du suivi oral jusqu’à l’établissement de recommandations individualisées.",
    reevaluation:
      "Réévaluer le suivi après les résultats de l’évaluation spécialisée et lors de toute modification de la déglutition.",
  },
  {
    id: "confusion",
    titre: "Confusion aiguë",
    domaine: "Gériatrie et neurologie",
    patient: "Monsieur G., 81 ans",
    contexte:
      "Patient habituellement orienté qui présente un changement cognitif fluctuant pendant son hospitalisation. Une évaluation des causes possibles est en cours.",
    antecedents: [
      "Diabète de type 2",
      "Déficit auditif",
      "Hypertension artérielle",
    ],
    medicaments: [
      "Insulinothérapie prescrite",
      "Antihypertenseur",
      "Médication hospitalière en cours de révision",
    ],
    donnees: [
      "Désorientation nouvelle.",
      "Attention fluctuante.",
      "Difficulté à suivre les consignes.",
      "Appareils auditifs non utilisés.",
      "Tente de se lever sans assistance.",
    ],
    constat:
      "Confusion aiguë avec diminution de la capacité à assurer sa sécurité.",
    directives: [
      {
        intervention:
          "Évaluer les changements de vigilance, d’attention et d’orientation en comparaison avec l’état de référence.",
        moment:
          "Selon le plan établi et immédiatement lors d’une aggravation.",
        cible: "Infirmière",
      },
      {
        intervention:
          "Favoriser les repères temporels et spatiaux et rendre accessibles les lunettes et appareils auditifs habituels.",
        moment:
          "Lors des contacts et des soins.",
        cible: "Équipe de soins",
      },
      {
        intervention:
          "Rapporter les tentatives de mobilisation non sécuritaires ou les changements de comportement nouveaux.",
        moment:
          "Dès leur observation.",
        cible: "Équipe de soins / PAB",
      },
    ],
    justification:
      "Une confusion nouvelle ne doit pas être attribuée automatiquement à l’âge ou à une démence. Elle peut signaler une condition aiguë nécessitant une évaluation.",
    reevaluation:
      "Comparer le comportement, l’attention, l’orientation et l’évolution des causes possibles identifiées.",
  },
  {
    id: "peau",
    titre: "Risque de lésion de pression",
    domaine: "Soins de longue durée",
    patient: "Madame H., 86 ans",
    contexte:
      "Patiente présentant une autonomie très limitée. Elle demeure au lit pendant de longues périodes et nécessite une assistance pour les changements de position.",
    antecedents: [
      "Mobilité réduite",
      "Arthrose",
      "Incontinence urinaire",
    ],
    medicaments: [
      "Analgésie prescrite",
      "Autres traitements selon le dossier",
    ],
    donnees: [
      "Ne change pas seule de position.",
      "Apports alimentaires diminués.",
      "Incontinence avec humidité cutanée.",
      "Peau intacte lors de l’évaluation initiale.",
      "Zones sacrum et talons particulièrement à risque.",
    ],
    constat:
      "Risque de lésion de pression associé à l’immobilité, à l’humidité et à la diminution des apports.",
    directives: [
      {
        intervention:
          "Assister les changements de position selon l’horaire individualisé et utiliser le matériel de décharge prévu.",
        moment:
          "Selon le plan de positionnement établi après évaluation.",
        cible: "Équipe de soins / PAB",
      },
      {
        intervention:
          "Inspecter les zones à risque, notamment le sacrum et les talons, et réévaluer les mesures préventives.",
        moment:
          "Selon le plan de surveillance et en présence d’une anomalie.",
        cible: "Personnel infirmier",
      },
      {
        intervention:
          "Rapporter toute rougeur persistante, douleur localisée ou modification de l’intégrité cutanée.",
        moment:
          "Dès sa constatation.",
        cible: "Équipe de soins",
      },
    ],
    justification:
      "La peau est intacte dans ce scénario. Le constat porte donc sur un risque et sur la nécessité de mesures individualisées de prévention.",
    reevaluation:
      "Vérifier l’intégrité cutanée, la tolérance au positionnement, l’exposition à l’humidité et l’évolution de la mobilité.",
  },
];

const constatsCasClinique = [
  {
    numero: 1,
    constat:
      "Risque d’aspiration associé à un trouble de la déglutition post-AVC suspecté.",
    statut: "Actif",
  },
  {
    numero: 2,
    constat:
      "Mobilité réduite et risque de chute en lien avec l’hémiparésie droite.",
    statut: "Actif",
  },
  {
    numero: 3,
    constat:
      "Communication verbale altérée en contexte d’aphasie.",
    statut: "Actif",
  },
];

const directivesCasClinique = [
  {
    numero: "1.1",
    intervention:
      "Maintenir sans prise orale, incluant les médicaments oraux, jusqu’à l’évaluation spécialisée.",
    cible: "Équipe de soins",
  },
  {
    numero: "1.2",
    intervention:
      "Surveiller l’état respiratoire et la capacité à gérer les sécrétions; rapporter tout changement préoccupant.",
    cible: "Personnel infirmier",
  },
  {
    numero: "2.1",
    intervention:
      "Effectuer les transferts avec l’assistance de deux personnes selon le niveau d’aide établi à l’évaluation initiale.",
    cible: "Équipe de soins",
  },
  {
    numero: "2.2",
    intervention:
      "Soutenir le membre supérieur droit lors des soins et des transferts, sans traction sur l’épaule.",
    cible: "Équipe de soins / PAB",
  },
  {
    numero: "3.1",
    intervention:
      "Utiliser une consigne à la fois et laisser à la patiente le temps nécessaire pour répondre.",
    cible: "Équipe de soins",
  },
  {
    numero: "3.2",
    intervention:
      "Utiliser les moyens de communication adaptés et vérifier la compréhension de la patiente.",
    cible: "Équipe de soins",
  },
];

const ajustements = [
  {
    moment: "Jour 2 — 10 h",
    evenement:
      "L’évaluation spécialisée de la déglutition autorise une alimentation orale adaptée, avec assistance.",
    modification:
      "Cesser la directive de restriction orale complète et la remplacer par une directive précisant le plan d’alimentation validé.",
    precision:
      "Le constat de risque d’aspiration demeure pertinent tant que le suivi particulier reste nécessaire.",
  },
  {
    moment: "Jour 2 — 14 h",
    evenement:
      "La patiente améliore sa capacité de transfert. La réévaluation en collaboration avec la physiothérapie autorise désormais l’assistance d’une personne.",
    modification:
      "Cesser la directive exigeant deux personnes et inscrire le nouveau niveau d’assistance.",
    precision:
      "La diminution du niveau d’aide ne signifie pas automatiquement que le risque de chute est résolu.",
  },
  {
    moment: "Jour 3 — 12 h",
    evenement:
      "La consommation des repas devient insuffisante et un épisode d’hypoglycémie survient sous insulinothérapie prescrite.",
    modification:
      "Après le traitement immédiat de l’hypoglycémie et la réévaluation, ajouter un constat de déséquilibre glycémique nécessitant un suivi individualisé.",
    precision:
      "Coordonner les glycémies, les apports alimentaires et l’insulinothérapie. Collaborer à la révision du traitement.",
  },
];

const exercices = [
  {
    question:
      "Un patient présente une plaie avec rougeur, chaleur et écoulement purulent. Est-il suffisant d’inscrire seulement un risque d’infection?",
    reponse:
      "Non. Les manifestations présentes suggèrent un problème actuel qui doit être évalué. Le constat peut reconnaître l’altération de l’intégrité tissulaire et les signes infectieux observés, selon les conclusions de l’évaluation.",
  },
  {
    question:
      "La directive « Surveiller le patient » est-elle suffisamment précise?",
    reponse:
      "Non. Il faut préciser les éléments du suivi nécessaires au patient et, lorsque pertinent, les moments ou conditions de surveillance ainsi que les changements à rapporter.",
  },
  {
    question:
      "Faut-il inscrire toutes les interventions de routine au PTI?",
    reponse:
      "Non. Le PTI porte sur le suivi clinique infirmier requis par la situation individualisée. Il n’est pas une retranscription exhaustive des soins de routine ou de toutes les ordonnances.",
  },
  {
    question:
      "Quelle est la différence entre un objectif et une directive?",
    reponse:
      "Un objectif décrit un résultat souhaité, par exemple une amélioration de la mobilité. Une directive indique une action concrète permettant d’assurer le suivi clinique nécessaire.",
  },
  {
    question:
      "Faut-il modifier un PTI chaque jour?",
    reponse:
      "Pas nécessairement. Le PTI est ajusté lorsque l’évolution du patient ou l’efficacité du suivi justifie un changement.",
  },
  {
    question:
      "Un constat doit-il toujours être accompagné d’une directive?",
    reponse:
      "Pas obligatoirement. Un problème ou besoin peut influencer le suivi clinique sans nécessiter une directive propre à ce moment.",
  },
  {
    question:
      "Plusieurs directives peuvent-elles être liées à un seul constat?",
    reponse:
      "Oui. Une même situation peut nécessiter plusieurs indications de surveillance, de soins ou de communication.",
  },
  {
    question:
      "Une directive peut-elle concerner plusieurs constats?",
    reponse:
      "Oui, lorsqu’elle permet réellement d’assurer le suivi de plusieurs problèmes ou besoins. Les liens doivent demeurer compréhensibles et pertinents.",
  },
  {
    question:
      "Peut-on inscrire un diagnostic médical dans un PTI?",
    reponse:
      "Un diagnostic médical peut être pertinent comme constat s’il est établi et influence le suivi clinique infirmier. Il n’est pas nécessaire de retranscrire tous les diagnostics du dossier.",
  },
  {
    question:
      "Que faire lorsqu’un problème est résolu?",
    reponse:
      "Réévaluer le besoin de suivi et consigner la cessation du constat ou des directives qui ne sont plus nécessaires, selon l’outil de documentation utilisé.",
  },
];

const erreurs = [
  {
    mauvais: "Surveiller le patient.",
    meilleur:
      "Surveiller les changements de vigilance, de respiration et de saturation selon le suivi individualisé requis.",
  },
  {
    mauvais: "Le patient ne fera pas de chute.",
    meilleur:
      "Accompagner chaque transfert avec la marchette et l’assistance d’une personne jusqu’à réévaluation.",
  },
  {
    mauvais: "Faire les soins de plaie.",
    meilleur:
      "Effectuer le pansement conformément au plan de traitement de la plaie et signaler une augmentation de l’exsudat ou de la rougeur.",
  },
  {
    mauvais: "Glycémie normale.",
    meilleur:
      "Mettre en relation les glycémies, les apports alimentaires et les traitements lors de l’administration de l’insuline prandiale.",
  },
];

const ressources = [
  {
    nom: "OIIQ",
    titre: "Plan thérapeutique infirmier",
    description:
      "Référence professionnelle sur la détermination, l’utilisation et l’ajustement du PTI.",
    url: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
  },
  {
    nom: "OIIQ",
    titre: "Le PTI : de l’évaluation à l’action",
    description:
      "Aide-mémoire officiel pour les constats, les directives et les ajustements.",
    url: "https://www.oiiq.org/documents/20147/1306047/pti-francais.pdf/a16537df-027c-9d54-7323-c44484cd418e",
  },
  {
    nom: "OIIQ",
    titre: "Documentation des soins infirmiers",
    description:
      "Norme d’exercice portant sur les évaluations, les interventions et le suivi clinique.",
    url: "https://www.oiiq.org/norme-exercice-documentation",
  },
  {
    nom: "Diabète Québec",
    titre: "Comprendre l’hypoglycémie",
    description:
      "Information sur les manifestations, la prévention et le traitement de l’hypoglycémie.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/hypoglycemie-comprendre-traiter/",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Dysphagie et alimentation",
    description:
      "Recommandations canadiennes sur l’évaluation et le suivi de la déglutition après un AVC.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prestation-de-soins-de-readaptation-post-avc/6-deglutition-alimentation-et-soins-buccodentaires",
  },
  {
    nom: "Diabète Québec",
    titre: "Soins des pieds",
    description:
      "Prévention des blessures et complications du pied diabétique.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/soins-du-corps/limportance-du-soin-des-pieds/",
  },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function ExemplePTIPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      {/* EN-TÊTE */}

      <section className="bg-[#e4d9ed]">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-12 md:py-16">

          <Link
            href="/ressources"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux ressources
          </Link>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#765383]">
                Plan thérapeutique infirmier
              </p>

              <h1
                style={serif}
                className="mt-5 text-5xl leading-[1.05] md:text-7xl"
              >
                Le PTI,
                <span className="block italic text-[#765383]">
                  en pratique.
                </span>
              </h1>

              <p className="mt-6 max-w-xl leading-8 text-[#64566d]">
                Apprends à transformer une évaluation
                clinique en constats pertinents, à formuler
                des directives individualisées et à ajuster
                le suivi selon l’évolution du patient.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#exemples"
                  className="inline-flex items-center gap-3 rounded-full bg-[#493056] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
                >
                  Explorer les exemples
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#cas-clinique"
                  className="rounded-full border border-[#493056] px-7 py-4 text-sm font-bold transition hover:bg-white"
                >
                  Cas clinique complet
                </a>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#493056] p-8 text-white md:p-10">
              <ClipboardList className="h-12 w-12 text-[#e4d9ed]" />

              <h2 style={serif} className="mt-8 text-4xl">
                Le raisonnement
                avant la rédaction.
              </h2>

              <p className="mt-5 leading-7 text-[#e4d9ed]">
                Un PTI pertinent découle de l’évaluation
                infirmière. Il permet d’organiser les décisions
                nécessaires au suivi clinique du patient.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
                <div>
                  <p className="text-3xl font-bold">
                    {exemples.length}
                  </p>

                  <p className="mt-1 text-sm text-[#e4d9ed]">
                    Situations cliniques
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">
                    {exercices.length}
                  </p>

                  <p className="mt-1 text-sm text-[#e4d9ed]">
                    Questions de révision
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        {/* NAVIGATION */}

        <nav
          aria-label="Chapitres des exemples de PTI"
          className="mb-12 flex flex-wrap gap-2"
        >
          {chapitres.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full border border-[#ded4e1] bg-white px-4 py-2 text-sm font-semibold transition hover:bg-[#e4d9ed]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* COMPRENDRE LE PTI */}

        <section id="comprendre" className="scroll-mt-32">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Comprendre avant de rédiger
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#64566d]">
            Le PTI contient des constats d’évaluation et des
            directives infirmières nécessaires au suivi clinique.
            Il est individualisé et ajusté lorsque la situation
            du patient le requiert.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {etapes.map((item, index) => (
              <article
                key={item.titre}
                className="rounded-[24px] border border-[#ded4e1] bg-white p-5"
              >
                <p style={serif} className="text-5xl text-[#765383]">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-lg font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-2xl font-bold">
                Un constat
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Un problème ou un besoin identifié à partir
                de l’évaluation qui nécessite un suivi clinique
                ou qui influence celui-ci.
              </p>

              <div className="mt-5 rounded-xl bg-[#e4d9ed] p-5">
                <p className="text-xs font-bold uppercase tracking-wider">
                  Exemple
                </p>

                <p className="mt-2 font-bold">
                  Risque de chute associé à une mobilité
                  réduite et à des étourdissements au lever.
                </p>
              </div>
            </div>

            <div className={card}>
              <h3 className="text-2xl font-bold">
                Une directive
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Une indication concrète permettant
                d’assurer le suivi clinique requis
                par le constat.
              </p>

              <div className="mt-5 rounded-xl bg-[#e4d9ed] p-5">
                <p className="text-xs font-bold uppercase tracking-wider">
                  Exemple
                </p>

                <p className="mt-2 font-bold">
                  Accompagner chaque transfert avec
                  la marchette et l’assistance d’une personne
                  jusqu’à réévaluation.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="flex items-start gap-3 font-bold text-amber-900">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              Attention à la différence entre une intervention
              et un objectif.
            </p>

            <p className="mt-3 text-sm leading-7 text-amber-900">
              « Le patient demeurera en sécurité » représente
              un résultat souhaité. Une directive doit plutôt
              indiquer ce qui doit être réalisé pour assurer
              le suivi clinique.
            </p>
          </div>
        </section>

        {/* FORMULATION DES DIRECTIVES */}

        <section
          id="directives"
          className="mt-16 scroll-mt-32"
        >
          <h2 style={serif} className="text-4xl md:text-5xl">
            Comment formuler une bonne directive?
          </h2>

          <div className="mt-6 rounded-[28px] bg-[#493056] p-7 text-white md:p-10">

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  titre: "Quoi?",
                  texte:
                    "Préciser l’intervention ou la surveillance requise.",
                },
                {
                  titre: "Quand?",
                  texte:
                    "Déterminer la fréquence, la durée ou les conditions lorsque pertinent.",
                },
                {
                  titre: "Qui?",
                  texte:
                    "Identifier le destinataire lorsque nécessaire, selon les activités autorisées.",
                },
              ].map((item) => (
                <div
                  key={item.titre}
                  className="rounded-2xl bg-white/10 p-6"
                >
                  <h3 style={serif} className="text-4xl">
                    {item.titre}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
                    {item.texte}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-white p-6 text-[#33213e]">
              <p className="text-sm font-bold text-[#765383]">
                Exemple de directive individualisée
              </p>

              <p className="mt-3 text-lg font-semibold leading-8">
                Accompagner le patient lors de chaque transfert
                avec la marchette et l’assistance d’une personne,
                jusqu’à réévaluation — équipe de soins.
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-[#64566d]">
            Les fréquences et conditions des exemples suivants
            correspondent uniquement aux situations fictives.
            Elles ne constituent pas des recommandations
            universelles ni des ordonnances.
          </p>
        </section>

        {/* BANQUE D’EXEMPLES */}

        <section id="exemples" className="mt-16 scroll-mt-32">
          <BookOpen className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            La banque d’exemples
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Chaque situation présente le contexte, les
            antécédents, la médication et les données
            significatives. Essaie de formuler ton propre
            constat avant de consulter la proposition de PTI.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {exemples.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group rounded-2xl border border-[#ded4e1] bg-white p-5 transition hover:bg-[#e4d9ed]"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                  {item.domaine}
                </p>

                <h3 className="mt-3 font-bold">
                  {item.titre}
                </h3>

                <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold">
                  Voir la situation
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </a>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            {exemples.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="scroll-mt-32 overflow-hidden rounded-[30px] border border-[#ded4e1] bg-white"
              >

                {/* EN-TÊTE DU CAS */}

                <div className="bg-[#e4d9ed] p-6 md:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#765383]">
                    {item.domaine}
                  </p>

                  <h3
                    style={serif}
                    className="mt-3 text-3xl md:text-4xl"
                  >
                    {item.titre}
                  </h3>

                  <p className="mt-2 text-sm font-semibold">
                    {item.patient} — Situation fictive
                  </p>
                </div>

                <div className="p-5 md:p-8">

                  <h4 className="text-lg font-bold">
                    Situation clinique
                  </h4>

                  <p className="mt-3 leading-8 text-[#64566d]">
                    {item.contexte}
                  </p>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl bg-[#f6f1f8] p-5">
                      <h4 className="font-bold">
                        Antécédents médicaux
                      </h4>

                      <ul className="mt-3 space-y-2">
                        {item.antecedents.map((antecedent) => (
                          <li
                            key={antecedent}
                            className="text-sm leading-6 text-[#64566d]"
                          >
                            • {antecedent}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#f6f1f8] p-5">
                      <h4 className="font-bold">
                        Médication pertinente
                      </h4>

                      <ul className="mt-3 space-y-2">
                        {item.medicaments.map((medicament) => (
                          <li
                            key={medicament}
                            className="text-sm leading-6 text-[#64566d]"
                          >
                            • {medicament}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <h4 className="mt-7 text-xl font-bold">
                    Données significatives
                  </h4>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    {item.donnees.map((donnee) => (
                      <div
                        key={donnee}
                        className="flex gap-3 rounded-xl border border-[#ded4e1] p-4 text-sm leading-7"
                      >
                        <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#765383]" />
                        {donnee}
                      </div>
                    ))}
                  </div>

                  {/* CORRECTION À DÉVOILER */}

                  <details className="group mt-7 overflow-hidden rounded-2xl border border-[#ded4e1]">
                    <summary className="flex cursor-pointer list-none items-center gap-3 bg-[#493056] p-5 font-bold text-white [&::-webkit-details-marker]:hidden">
                      <Brain className="h-6 w-6 shrink-0 text-[#e4d9ed]" />

                      <span className="flex-1">
                        Dévoiler la proposition de PTI
                      </span>

                      <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>

                    <div className="p-5 md:p-7">
                      <div className="rounded-2xl bg-[#e4d9ed] p-5">
                        <p className="text-xs font-bold uppercase tracking-wider">
                          Constat d’évaluation
                        </p>

                        <p className="mt-3 text-lg font-bold leading-7">
                          {item.constat}
                        </p>
                      </div>

                      <h4 className="mt-7 text-xl font-bold">
                        Directives infirmières possibles
                      </h4>

                      <div className="mt-4 space-y-3">
                        {item.directives.map((directive, index) => (
                          <div
                            key={directive.intervention}
                            className="rounded-2xl border border-[#ded4e1] p-5"
                          >
                            <div className="flex items-start gap-3">
                              <span className="mt-1 rounded-lg bg-[#e4d9ed] px-3 py-1 text-sm font-bold">
                                1.{index + 1}
                              </span>

                              <p className="font-semibold leading-7">
                                {directive.intervention}
                              </p>
                            </div>

                            <div className="mt-4 grid gap-3 md:grid-cols-2">
                              <div className="rounded-xl bg-[#f6f1f8] p-3">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                                  Quand
                                </p>

                                <p className="mt-1 text-sm leading-6">
                                  {directive.moment}
                                </p>
                              </div>

                              <div className="rounded-xl bg-[#f6f1f8] p-3">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                                  Destinataire
                                </p>

                                <p className="mt-1 text-sm leading-6">
                                  {directive.cible}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 rounded-2xl bg-[#f3edf7] p-5">
                        <h4 className="font-bold">
                          Justification clinique
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {item.justification}
                        </p>
                      </div>

                      <div className="mt-4 rounded-2xl border border-[#ded4e1] p-5">
                        <h4 className="flex items-center gap-2 font-bold">
                          <Activity className="h-5 w-5 text-[#765383]" />
                          Réévaluation
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {item.reevaluation}
                        </p>
                      </div>
                    </div>
                  </details>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CAS CLINIQUE COMPLET */}

        <section
          id="cas-clinique"
          className="mt-16 scroll-mt-32"
        >
          <div className="overflow-hidden rounded-[30px] border border-[#ded4e1] bg-white">

            <div className="bg-[#493056] p-7 text-white md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e4d9ed]">
                Étude de cas complète
              </p>

              <h2
                style={serif}
                className="mt-4 text-4xl md:text-5xl"
              >
                Un PTI qui évolue.
              </h2>

              <p className="mt-4 leading-7 text-[#e4d9ed]">
                Unité de neurologie · De l’admission
                à la réadaptation
              </p>
            </div>

            <div className="p-6 md:p-10">

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed]">
                  <UserRound className="h-8 w-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Madame R.
                  </h3>

                  <p className="text-[#64566d]">
                    72 ans · Patiente fictive
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-[#f6f1f8] p-6">
                <h3 className="text-xl font-bold">
                  Histoire de la maladie actuelle
                </h3>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Madame R. est hospitalisée à la suite
                  d’un AVC ischémique du territoire de
                  l’hémisphère gauche.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Après la prise en charge de la phase aiguë,
                  elle présente une hémiparésie droite et
                  une aphasie à prédominance expressive.
                  Le dépistage de la déglutition est anormal.
                  Elle nécessite l’assistance de deux personnes
                  pour les transferts.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Sa condition hémodynamique est maintenant
                  stable. L’équipe poursuit les surveillances
                  neurologiques et prépare la réadaptation.
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h4 className="font-bold">
                    Antécédents
                  </h4>

                  <ul className="mt-3 space-y-2 text-sm leading-7 text-[#64566d]">
                    <li>• Hypertension artérielle</li>
                    <li>• Diabète de type 2</li>
                    <li>• Dyslipidémie</li>
                    <li>• Autonome avant l’AVC</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h4 className="font-bold">
                    Médication hospitalière
                  </h4>

                  <ul className="mt-3 space-y-2 text-sm leading-7 text-[#64566d]">
                    <li>• AAS après validation médicale</li>
                    <li>• Atorvastatine prescrite</li>
                    <li>• Insulinothérapie selon ordonnance</li>
                    <li>• Antihypertenseurs réévalués</li>
                  </ul>

                  <p className="mt-3 text-xs leading-6 text-[#64566d]">
                    Les voies et modalités d’administration
                    sont validées selon la déglutition,
                    la condition et les ordonnances.
                  </p>
                </div>
              </div>

              <h3 className="mt-10 text-2xl font-bold">
                Évaluation du jour 1
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  { titre: "TA", valeur: "146/82" },
                  { titre: "FC", valeur: "82/min" },
                  { titre: "FR", valeur: "18/min" },
                  { titre: "SpO₂", valeur: "97 % AA" },
                  { titre: "Force bras droit", valeur: "2/5" },
                  { titre: "Force jambe droite", valeur: "3/5" },
                  { titre: "Déglutition", valeur: "À risque" },
                  { titre: "Langage", valeur: "Aphasie" },
                ].map((item) => (
                  <div
                    key={item.titre}
                    className="rounded-xl bg-[#f3edf7] p-4"
                  >
                    <p className="text-xs font-bold text-[#765383]">
                      {item.titre}
                    </p>

                    <p className="mt-3 text-xl font-bold">
                      {item.valeur}
                    </p>
                  </div>
                ))}
              </div>

              {/* CONSTATS */}

              <h3 className="mt-10 text-2xl font-bold">
                Détermination du PTI
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Dans cet exemple simplifié, l’évaluation
                permet notamment de retenir trois constats
                nécessitant un suivi particulier. Les autres
                besoins et surveillances demeurent à prendre
                en charge selon le dossier clinique complet.
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded4e1]">
                <div className="grid grid-cols-[45px_1fr_65px] gap-2 bg-[#493056] p-4 text-xs font-bold text-white sm:text-sm">
                  <p>No</p>
                  <p>Constat d’évaluation</p>
                  <p>Statut</p>
                </div>

                {constatsCasClinique.map((item) => (
                  <div
                    key={item.numero}
                    className="grid grid-cols-[45px_1fr_65px] items-start gap-2 border-t border-[#ded4e1] p-4 text-sm leading-6"
                  >
                    <p className="font-bold text-[#765383]">
                      {item.numero}
                    </p>

                    <p>{item.constat}</p>

                    <p className="text-xs font-bold text-emerald-700">
                      {item.statut}
                    </p>
                  </div>
                ))}
              </div>

              {/* DIRECTIVES */}

              <h3 className="mt-8 text-2xl font-bold">
                Directives liées aux constats
              </h3>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded4e1]">
                {directivesCasClinique.map((item) => (
                  <div
                    key={item.numero}
                    className="grid gap-3 border-b border-[#ded4e1] p-5 last:border-b-0 sm:grid-cols-[60px_1fr]"
                  >
                    <div>
                      <span className="rounded-lg bg-[#e4d9ed] px-3 py-2 text-sm font-bold">
                        {item.numero}
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold leading-7">
                        {item.intervention}
                      </p>

                      <p className="mt-2 text-xs font-semibold text-[#765383]">
                        Destinataire : {item.cible}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs leading-6 text-[#64566d]">
                Représentation pédagogique simplifiée,
                et non une reproduction du formulaire officiel.
                La numérotation sert à illustrer les liens
                entre constats et directives.
              </p>
            </div>
          </div>
        </section>

        {/* AJUSTEMENT DU PTI */}

        <section
          id="ajustement"
          className="mt-16 scroll-mt-32"
        >
          <Activity className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Que faire lorsque la condition évolue?
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Poursuivons avec Madame R. Pendant son
            hospitalisation, de nouvelles évaluations
            modifient les indications de suivi clinique.
          </p>

          <div className="mt-6 space-y-5">
            {ajustements.map((item) => (
              <article
                key={item.moment}
                className="overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white"
              >
                <div className="bg-[#e4d9ed] p-5">
                  <p className="font-bold">
                    {item.moment}
                  </p>
                </div>

                <div className="p-6">
                  <p className="text-sm font-bold text-[#765383]">
                    Nouvelle donnée clinique
                  </p>

                  <p className="mt-3 leading-7">
                    {item.evenement}
                  </p>

                  <details className="group mt-5 rounded-2xl bg-[#f6f1f8] p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                      Quel ajustement du PTI proposes-tu?
                      <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                    </summary>

                    <p className="mt-4 font-semibold leading-7">
                      {item.modification}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#64566d]">
                      {item.precision}
                    </p>
                  </details>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                titre: "Ajouter",
                texte:
                  "Lorsqu’un nouveau problème ou besoin nécessite un suivi clinique.",
              },
              {
                titre: "Modifier",
                texte:
                  "Lorsqu’un changement significatif nécessite d’adapter le constat ou les indications de suivi.",
              },
              {
                titre: "Cesser",
                texte:
                  "Lorsqu’un problème est résolu ou qu’une directive n’est plus nécessaire.",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-2xl bg-[#e4d9ed] p-6"
              >
                <h3 style={serif} className="text-3xl">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7">
                  {item.texte}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ERREURS FRÉQUENTES */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Améliore tes formulations
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Compare ces formulations générales à des
            directives plus concrètes et adaptées à
            une situation clinique.
          </p>

          <div className="mt-6 space-y-4">
            {erreurs.map((item) => (
              <div
                key={item.mauvais}
                className="grid gap-4 md:grid-cols-2"
              >
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800">
                    <AlertTriangle className="h-4 w-4" />
                    Formulation à améliorer
                  </p>

                  <p className="mt-3 leading-7 text-rose-900">
                    {item.mauvais}
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                    <CheckCircle className="h-4 w-4" />
                    Formulation plus précise
                  </p>

                  <p className="mt-3 leading-7 text-emerald-900">
                    {item.meilleur}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXERCICES */}

        <section
          id="exercices"
          className="mt-16 scroll-mt-32 rounded-[30px] bg-[#493056] p-6 text-white md:p-10"
        >
          <Brain className="h-9 w-9 text-[#e4d9ed]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            À toi de raisonner.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#e4d9ed]">
            Vérifie ta compréhension du PTI à l’aide de
            questions portant sur les constats, les directives
            et les ajustements du suivi clinique.
          </p>

          <div className="mt-8 space-y-3">
            {exercices.map((item, index) => (
              <details
                key={item.question}
                className="group overflow-hidden rounded-2xl bg-white text-[#33213e]"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 font-bold md:p-6 [&::-webkit-details-marker]:hidden">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] text-sm">
                    {index + 1}
                  </span>

                  <span className="flex-1">
                    {item.question}
                  </span>

                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>

                <div className="border-t border-[#ded4e1] bg-[#fbf9f6] p-5 md:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    Réponse expliquée
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {item.reponse}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* LIENS VERS LES OUTILS */}

        <section className="mt-16 grid gap-5 md:grid-cols-2">
          <div className="rounded-[28px] bg-[#e4d9ed] p-7 md:p-10">
            <ClipboardList className="h-9 w-9" />

            <h2 style={serif} className="mt-5 text-4xl">
              Crée ton propre PTI.
            </h2>

            <p className="mt-4 leading-7">
              Utilise une situation clinique fictive pour
              mettre en pratique tes connaissances et
              structurer tes constats et tes directives.
            </p>

            <Link
              href="/generer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white"
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[28px] border border-[#ded4e1] bg-white p-7 md:p-10">
            <GraduationCap className="h-9 w-9 text-[#765383]" />

            <h2 style={serif} className="mt-5 text-4xl">
              Améliore ton raisonnement.
            </h2>

            <p className="mt-4 leading-7 text-[#64566d]">
              Soumets ton PTI éducatif à l’outil de correction
              pour obtenir une rétroaction et identifier
              les éléments à approfondir.
            </p>

            <Link
              href="/corriger"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#493056] px-6 py-4 text-sm font-bold"
            >
              Corriger mon PTI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* RESSOURCES */}

        <section
          id="references"
          className="mt-16 scroll-mt-32"
        >
          <BookOpen className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Aller plus loin.
          </h2>

          <p className="mt-4 leading-7 text-[#64566d]">
            Consulte les références officielles sur le PTI
            et les recommandations cliniques liées aux
            situations présentées.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ressources.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-[24px] border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#765383] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    {item.nom}
                  </p>

                  <ExternalLink className="h-4 w-4 shrink-0 text-[#765383]" />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                  {item.description}
                </p>

                <p className="mt-5 flex items-center gap-2 text-sm font-bold">
                  Consulter la ressource
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* AVERTISSEMENT */}

        <section className="mt-12 rounded-[24px] border border-[#ded4e1] bg-[#f3edf7] p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <h2 className="font-bold">
                Exemples à des fins pédagogiques
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#64566d]">
                Toutes les situations cliniques sont fictives.
                Les constats et directives présentés ne sont
                pas des PTI officiels ni des ordonnances.
                Ils ne doivent pas être copiés directement
                au dossier d’un patient réel. Le PTI doit
                être individualisé selon l’évaluation,
                la condition clinique, les responsabilités
                professionnelles et les politiques du milieu.
                Repère PTI n’est pas affilié à l’OIIQ.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#ded4e1] py-8 sm:flex-row">
          <Link
            href="/ressources"
            className="inline-flex items-center gap-2 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" />
            Toutes les ressources
          </Link>

          <p className="text-xs text-[#64566d]">
            © 2026 Repère PTI
          </p>
        </footer>

      </div>
    </main>
  );
}