"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Activity,
  Brain,
  ClipboardList,
  Droplets,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wind,
  Pill,
  BookOpen,
  GraduationCap,
  CheckCircle,
  XCircle,
  Lightbulb,
  RotateCcw,
  ChevronDown,
  ExternalLink,
} from "lucide-react";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const card =
  "rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8";

const primary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const secondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] transition hover:bg-[#f3edf7] disabled:cursor-not-allowed disabled:opacity-40";

/* =====================================
   PHYSIOPATHOLOGIE
===================================== */

const definitions = [
  {
    titre: "Infection",
    texte:
      "Présence d’un processus infectieux pouvant être localisé ou systémique, sans nécessairement entraîner une dysfonction aiguë des organes.",
    exemple:
      "Infection urinaire accompagnée de dysurie et de fièvre, avec une condition générale relativement stable.",
    couleur: "bg-[#e0e8ee] text-[#496675]",
  },
  {
    titre: "Sepsis",
    texte:
      "Dysfonction aiguë d’un ou de plusieurs organes liée à une réponse dérégulée de l’organisme à une infection.",
    exemple:
      "Infection urinaire accompagnée d’une confusion nouvelle, d’une atteinte rénale aiguë et d’une hypotension.",
    couleur: "bg-[#eee6d8] text-[#78664b]",
  },
  {
    titre: "Choc septique",
    texte:
      "Forme particulièrement grave de sepsis comportant des anomalies circulatoires et métaboliques importantes.",
    exemple:
      "Besoin de vasopresseurs pour maintenir une pression artérielle moyenne adéquate et lactate supérieur à 2 mmol/L malgré une réanimation liquidienne adéquate, selon les critères Sepsis-3.",
    couleur: "bg-[#f1dfe2] text-[#854557]",
  },
];

const physiopathologie = [
  {
    titre: "Infection",
    texte:
      "Une infection déclenche une réponse immunitaire.",
  },
  {
    titre: "Réponse dérégulée",
    texte:
      "La réponse de l’organisme devient inadaptée et peut endommager les tissus.",
  },
  {
    titre: "Altération circulatoire",
    texte:
      "Vasodilatation, fuite capillaire et perturbation de la microcirculation peuvent survenir.",
  },
  {
    titre: "Hypoperfusion",
    texte:
      "La circulation et l’utilisation de l’oxygène par les tissus peuvent devenir insuffisantes.",
  },
  {
    titre: "Dysfonction d’organes",
    texte:
      "Les reins, le cerveau, les poumons et les autres organes peuvent être atteints.",
  },
];

const manifestations = [
  {
    titre: "Neurologique",
    icon: Brain,
    items: [
      "Confusion nouvelle",
      "Agitation inhabituelle",
      "Somnolence",
      "Modification de l’état de conscience",
    ],
    pourquoi:
      "Une modification neurologique peut être une manifestation précoce de dysfonction d’organe.",
    couleur: "bg-[#e4d9ed] text-[#493056]",
  },
  {
    titre: "Cardiovasculaire",
    icon: HeartPulse,
    items: [
      "Tachycardie",
      "Hypotension",
      "Pouls faible",
      "Temps de recoloration capillaire prolongé",
      "Peau marbrée ou extrémités froides",
    ],
    pourquoi:
      "Ces manifestations peuvent traduire une altération circulatoire et de la perfusion.",
    couleur: "bg-[#f1dfe2] text-[#854557]",
  },
  {
    titre: "Respiratoire",
    icon: Wind,
    items: [
      "Tachypnée",
      "Dyspnée",
      "Désaturation",
      "Augmentation du travail respiratoire",
    ],
    pourquoi:
      "L’augmentation de la fréquence respiratoire peut être liée à plusieurs mécanismes, dont l’hypoxémie et les perturbations métaboliques.",
    couleur: "bg-[#e0e8ee] text-[#496675]",
  },
  {
    titre: "Rénal",
    icon: Droplets,
    items: [
      "Diminution de la diurèse",
      "Augmentation de la créatinine",
      "Perturbations de l’équilibre liquidien",
    ],
    pourquoi:
      "Une atteinte rénale aiguë peut être associée au sepsis, à l’hypoperfusion et à d’autres facteurs.",
    couleur: "bg-[#dfe9e2] text-[#4c6855]",
  },
  {
    titre: "Thermorégulation",
    icon: Thermometer,
    items: [
      "Fièvre",
      "Hypothermie",
      "Frissons",
      "Diaphorèse",
    ],
    pourquoi:
      "L’absence de fièvre ne permet pas d’exclure le sepsis.",
    couleur: "bg-[#eee6d8] text-[#78664b]",
  },
  {
    titre: "État général",
    icon: Activity,
    items: [
      "Faiblesse inhabituelle",
      "Fatigue marquée",
      "Perte rapide d’autonomie",
      "Impression de détérioration",
    ],
    pourquoi:
      "Un changement par rapport à l’état habituel est une donnée clinique importante.",
    couleur: "bg-[#f3edf7] text-[#765383]",
  },
];

const facteurs = [
  "Âge avancé",
  "Immunosuppression",
  "Cancer ou traitements immunosuppresseurs",
  "Diabète",
  "Maladie rénale chronique",
  "Chirurgie récente",
  "Hospitalisation",
  "Dispositifs invasifs",
];

/* =====================================
   LABORATOIRES
===================================== */

const laboratoires = [
  {
    nom: "Lactate",
    resultat: "4,1 mmol/L",
    interpretation:
      "Élevé. Peut être associé à une hypoperfusion ou à d’autres perturbations métaboliques. Son évolution est importante, mais il ne suffit pas à diagnostiquer le sepsis.",
  },
  {
    nom: "Leucocytes",
    resultat: "19,2 × 10⁹/L",
    interpretation:
      "Leucocytose compatible avec une réponse inflammatoire ou infectieuse. Une valeur normale n’exclurait pas le sepsis.",
  },
  {
    nom: "Créatinine",
    resultat: "155 µmol/L",
    interpretation:
      "Augmentation importante par rapport à la valeur habituelle de 85 µmol/L, compatible avec une atteinte rénale aiguë.",
  },
  {
    nom: "Plaquettes",
    resultat: "125 × 10⁹/L",
    interpretation:
      "Diminution pouvant être associée à l’infection et aux perturbations de la coagulation. La tendance doit être surveillée.",
  },
  {
    nom: "CRP",
    resultat: "186 mg/L",
    interpretation:
      "Marqueur inflammatoire élevé, mais non spécifique du sepsis.",
  },
  {
    nom: "Bicarbonates",
    resultat: "18 mmol/L",
    interpretation:
      "Valeur diminuée suggérant une perturbation acidobasique à interpréter avec les gaz sanguins.",
  },
  {
    nom: "Glycémie",
    resultat: "13,8 mmol/L",
    interpretation:
      "Hyperglycémie pouvant être influencée par le diabète et la réponse au stress aigu.",
  },
  {
    nom: "Hémocultures",
    resultat: "E. coli, résultat ultérieur",
    interpretation:
      "Identifient une bactériémie dans ce scénario et contribuent à orienter le traitement antimicrobien.",
  },
  {
    nom: "Culture urinaire",
    resultat: "E. coli, résultat ultérieur",
    interpretation:
      "Soutient l’origine urinaire de l’infection avec les autres données cliniques.",
  },
];

/* =====================================
   TRAITEMENTS ET SURVEILLANCES
===================================== */

const traitements = [
  {
    titre: "Antibiothérapie IV",
    role:
      "Traiter rapidement l’infection bactérienne suspectée ou confirmée.",
    exemples:
      "Antibiothérapie empirique déterminée selon la source présumée, puis ajustée selon les cultures et l’antibiogramme. Dans ce cas fictif, ceftriaxone après confirmation de la sensibilité.",
    surveillances: [
      "Allergies et réactions antérieures",
      "Moment de l’administration",
      "Compatibilité et modalités IV",
      "Fonction rénale selon le médicament",
      "Tolérance et évolution clinique",
    ],
    vigilance:
      "Dans un sepsis probable ou confirmé, ou en présence d’un choc septique possible, l’antibiothérapie doit être entreprise rapidement selon les recommandations et les ordonnances.",
  },
  {
    titre: "Cristalloïdes IV",
    role:
      "Contribuer à restaurer le volume circulant et la perfusion.",
    exemples:
      "Cristalloïdes équilibrés, comme le Ringer lactate, selon prescription et contexte.",
    surveillances: [
      "Pression artérielle",
      "Fréquence cardiaque",
      "Recoloration capillaire",
      "Diurèse",
      "Auscultation pulmonaire",
      "Signes de surcharge",
    ],
    vigilance:
      "Les volumes sont individualisés. Réévaluer régulièrement la réponse et rechercher les signes de surcharge plutôt que poursuivre automatiquement les liquides.",
  },
  {
    titre: "Noradrénaline",
    role:
      "Soutenir la pression artérielle lorsque le choc nécessite un vasopresseur.",
    exemples:
      "Vasopresseur de première intention en choc septique, selon prescription et environnement de soins approprié.",
    surveillances: [
      "Pression artérielle moyenne",
      "Fréquence et rythme cardiaques",
      "Perfusion périphérique",
      "Site d’administration",
      "État neurologique",
      "Réponse au traitement",
    ],
    vigilance:
      "Médicament à niveau d’alerte élevé nécessitant un monitorage, des modalités d’administration sécuritaires et une surveillance adaptée.",
  },
  {
    titre: "Oxygénothérapie",
    role:
      "Corriger l’hypoxémie et soutenir l’oxygénation.",
    exemples:
      "Dispositif et débit déterminés selon la condition et les ordonnances ou protocoles.",
    surveillances: [
      "Saturation en oxygène",
      "Fréquence respiratoire",
      "Travail respiratoire",
      "Niveau de conscience",
      "Réponse clinique",
    ],
    vigilance:
      "Une saturation satisfaisante ne garantit pas une perfusion tissulaire adéquate.",
  },
];

const soins = [
  {
    titre: "Reconnaissance et prise en charge",
    icon: AlertTriangle,
    items: [
      "Identifier rapidement les changements préoccupants.",
      "Effectuer une évaluation ABCDE adaptée à l’urgence.",
      "Activer les mécanismes de réponse urgente du milieu si nécessaire.",
      "Communiquer les données significatives sans attendre tous les laboratoires.",
    ],
    justification:
      "La détérioration associée au sepsis peut progresser rapidement. La prise en charge ne doit pas être retardée par une collecte exhaustive des données.",
  },
  {
    titre: "Perfusion et état circulatoire",
    icon: HeartPulse,
    items: [
      "Surveiller la tension artérielle, la PAM et la fréquence cardiaque.",
      "Évaluer la couleur et la température des extrémités.",
      "Évaluer la recoloration capillaire.",
      "Comparer la réponse aux interventions.",
    ],
    justification:
      "La tension artérielle seule ne suffit pas à déterminer si les organes sont correctement perfusés.",
  },
  {
    titre: "Surveillance respiratoire",
    icon: Wind,
    items: [
      "Surveiller la SpO₂.",
      "Évaluer la fréquence et le travail respiratoires.",
      "Auscultation pulmonaire.",
      "Surveiller les changements après les liquides IV.",
    ],
    justification:
      "Le sepsis peut compromettre l’oxygénation et les échanges gazeux. Une surcharge liquidienne peut aussi aggraver la condition respiratoire.",
  },
  {
    titre: "État neurologique",
    icon: Brain,
    items: [
      "Comparer l’état de conscience à l’état habituel.",
      "Évaluer l’orientation et les réponses du patient.",
      "Rechercher les causes possibles d’une confusion.",
      "Communiquer immédiatement les changements préoccupants.",
    ],
    justification:
      "Une altération neurologique aiguë peut être un signe de dysfonction d’organe nécessitant une évaluation urgente.",
  },
  {
    titre: "Élimination et fonction rénale",
    icon: Droplets,
    items: [
      "Mesurer les ingesta et excreta.",
      "Surveiller la diurèse selon la condition.",
      "Interpréter la créatinine avec les valeurs antérieures.",
      "Évaluer les causes possibles de diminution de la diurèse.",
    ],
    justification:
      "Une diminution des urines peut refléter une atteinte rénale, une perfusion insuffisante ou un autre problème, notamment une obstruction.",
  },
  {
    titre: "Traitements et suivi infectieux",
    icon: Pill,
    items: [
      "Vérifier les allergies et les ordonnances.",
      "Effectuer les prélèvements prescrits sans retarder dangereusement les traitements.",
      "Administrer les traitements prescrits dans les délais appropriés.",
      "Communiquer les résultats et réévaluer la réponse.",
    ],
    justification:
      "La prise en charge rapide de l’infection et la surveillance des traitements contribuent à limiter la progression du sepsis.",
  },
];

/* =====================================
   SIMULATION CLINIQUE ÉVOLUTIVE
===================================== */

type SigneVital = {
  nom: string;
  valeur: string;
  unite: string;
  alerte?: boolean;
};

type Situation = {
  moment: string;
  titre: string;
  contexte: string;
  signes: SigneVital[];
  donnees: string[];
  question: string;
  choix: string[];
  bonneReponse: number;
  explication: string;
  reflexe: string;
};

const simulation: Situation[] = [
  {
    moment: "08 h 00",
    titre: "Début de ton quart de travail",
    contexte:
      "M. Michel Tremblay est hospitalisé pour une infection urinaire fébrile. Il est orienté, répond adéquatement aux questions et rapporte une douleur lombaire droite. Son état hémodynamique est relativement stable.",
    signes: [
      { nom: "TA", valeur: "118/72", unite: "mmHg" },
      { nom: "FC", valeur: "102", unite: "bpm", alerte: true },
      { nom: "FR", valeur: "20", unite: "/min" },
      { nom: "SpO₂", valeur: "96", unite: "% AA" },
      { nom: "T°", valeur: "38,5", unite: "°C", alerte: true },
    ],
    donnees: [
      "Douleur lombaire droite",
      "Dysurie depuis trois jours",
      "Conscient et orienté",
      "Antibiothérapie empirique IV débutée selon ordonnance",
    ],
    question:
      "Quelle est l’approche appropriée à ce moment ?",
    choix: [
      "Conclure immédiatement à un choc septique uniquement à cause de la fièvre.",
      "Effectuer l’évaluation clinique, vérifier les traitements et établir une surveillance adaptée au risque de détérioration.",
      "Ne plus surveiller le patient puisque les antibiotiques sont commencés.",
      "Attendre la fin de la journée avant de reprendre les signes vitaux.",
    ],
    bonneReponse: 1,
    explication:
      "Le patient présente une infection et certains signes inflammatoires, mais les données actuelles ne permettent pas d’affirmer qu’il est en choc. Une évaluation structurée et une surveillance adaptée à son risque sont nécessaires.",
    reflexe:
      "Une infection n’est pas automatiquement un sepsis, mais elle peut évoluer rapidement.",
  },
  {
    moment: "10 h 00",
    titre: "Un changement préoccupant",
    contexte:
      "Le patient semble plus faible. Il répond lentement aux questions, ne sait plus quelle journée nous sommes et présente une respiration rapide. Sa conjointe mentionne qu’il n’est pas comme d’habitude.",
    signes: [
      { nom: "TA", valeur: "88/48", unite: "mmHg", alerte: true },
      { nom: "FC", valeur: "122", unite: "bpm", alerte: true },
      { nom: "FR", valeur: "30", unite: "/min", alerte: true },
      { nom: "SpO₂", valeur: "90", unite: "% AA", alerte: true },
      { nom: "T°", valeur: "39,1", unite: "°C", alerte: true },
    ],
    donnees: [
      "Confusion nouvelle",
      "Peau froide et moite",
      "Faiblesse importante",
      "Diminution de la diurèse",
    ],
    question:
      "Quelle est ta priorité immédiate ?",
    choix: [
      "Terminer d’abord ta tournée médicamenteuse.",
      "Donner uniquement un antipyrétique.",
      "Reconnaître la détérioration, demander immédiatement de l’aide et entreprendre l’évaluation et les mesures urgentes appropriées.",
      "Attendre le résultat des cultures urinaires.",
    ],
    bonneReponse: 2,
    explication:
      "Le patient présente une infection associée à plusieurs signes de dysfonction et d’instabilité. Un sepsis avec hypoperfusion est fortement suspecté. L’évaluation urgente, la mobilisation de l’équipe et la prise en charge doivent débuter sans attendre les résultats microbiologiques.",
    reflexe:
      "Devant une détérioration aiguë, la sécurité et la stabilisation passent avant la documentation exhaustive ou le PTI.",
  },
  {
    moment: "10 h 10",
    titre: "Évaluer la perfusion",
    contexte:
      "L’équipe est auprès du patient. Les premières mesures d’oxygénation et de prise en charge circulatoire sont entreprises selon les ordonnances et protocoles applicables. Tu analyses les données hémodynamiques.",
    signes: [
      { nom: "TA", valeur: "88/48", unite: "mmHg", alerte: true },
      { nom: "FC", valeur: "120", unite: "bpm", alerte: true },
      { nom: "FR", valeur: "28", unite: "/min", alerte: true },
      { nom: "SpO₂", valeur: "95", unite: "% sous O₂" },
      { nom: "PAM", valeur: "?", unite: "mmHg" },
    ],
    donnees: [
      "Recoloration capillaire prolongée",
      "Extrémités froides",
      "Confusion persistante",
    ],
    question:
      "Quelle est la pression artérielle moyenne approximative pour une TA de 88/48 mmHg ?",
    choix: [
      "48 mmHg",
      "61 mmHg",
      "78 mmHg",
      "88 mmHg",
    ],
    bonneReponse: 1,
    explication:
      "PAM ≈ (TAS + 2 × TAD) ÷ 3. Ainsi, (88 + 2 × 48) ÷ 3 donne environ 61 mmHg. Associée à la confusion et aux signes périphériques, cette pression est préoccupante dans ce contexte.",
    reflexe:
      "Interprète toujours la PAM avec les autres signes de perfusion.",
  },
  {
    moment: "10 h 25",
    titre: "Les premiers résultats",
    contexte:
      "Les prélèvements sanguins sont analysés. L’équipe poursuit la prise en charge du sepsis présumé et réévalue rapidement le traitement antibiotique.",
    signes: [
      { nom: "TA", valeur: "92/54", unite: "mmHg", alerte: true },
      { nom: "FC", valeur: "116", unite: "bpm", alerte: true },
      { nom: "FR", valeur: "28", unite: "/min", alerte: true },
      { nom: "SpO₂", valeur: "95", unite: "% sous O₂" },
      { nom: "Lactate", valeur: "4,1", unite: "mmol/L", alerte: true },
    ],
    donnees: [
      "Créatinine : 155 µmol/L",
      "Créatinine habituelle : 85 µmol/L",
      "Diurèse : 35 mL en deux heures",
      "Poids : 72 kg",
    ],
    question:
      "Comment interpréter l’ensemble de ces résultats ?",
    choix: [
      "Le lactate élevé confirme à lui seul un choc septique.",
      "La créatinine est sans importance puisque le patient urine encore.",
      "Une culture positive est nécessaire avant toute intervention.",
      "Les résultats sont préoccupants pour une altération de la perfusion et une dysfonction d’organe, à interpréter avec l’ensemble de la condition.",
    ],
    bonneReponse: 3,
    explication:
      "Le lactate élevé, la diminution de la diurèse, l’augmentation de la créatinine et la confusion appuient l’hypothèse de dysfonction d’organe dans ce contexte infectieux. Aucun de ces paramètres ne suffit seul à établir tous les éléments du diagnostic.",
    reflexe:
      "Raisonne à partir d’un ensemble de données, et non d’une valeur isolée.",
  },
  {
    moment: "11 h 00",
    titre: "Suivi de la diurèse",
    contexte:
      "Tu dois communiquer le débit urinaire du patient à l’équipe. Il a uriné 35 mL au cours des deux dernières heures et son poids est de 72 kg.",
    signes: [
      { nom: "Poids", valeur: "72", unite: "kg" },
      { nom: "Urines", valeur: "35", unite: "mL", alerte: true },
      { nom: "Durée", valeur: "2", unite: "heures" },
    ],
    donnees: [
      "Fonction rénale en détérioration",
      "Hypotension récente",
      "Surveillance liquidienne rapprochée",
    ],
    question:
      "Quel est son débit urinaire approximatif ?",
    choix: [
      "0,24 mL/kg/h",
      "0,49 mL/kg/h",
      "1,2 mL/kg/h",
      "2,4 mL/kg/h",
    ],
    bonneReponse: 0,
    explication:
      "Débit urinaire = volume ÷ poids ÷ durée. Donc 35 ÷ 72 ÷ 2 = environ 0,24 mL/kg/h. Cette diminution est préoccupante dans le contexte et doit être communiquée et évaluée, sans poser un diagnostic d’atteinte rénale à partir de cette courte période isolée.",
    reflexe:
      "Le débit urinaire fournit une information importante sur la condition rénale et circulatoire.",
  },
  {
    moment: "12 h 00",
    titre: "Persistance de l’instabilité",
    contexte:
      "Malgré la réanimation liquidienne jugée adéquate par l’équipe, l’hypotension persiste. La noradrénaline est prescrite et instaurée dans un environnement de soins critiques approprié.",
    signes: [
      { nom: "TA", valeur: "96/54", unite: "mmHg sous vasopresseur" },
      { nom: "PAM", valeur: "68", unite: "mmHg" },
      { nom: "FC", valeur: "110", unite: "bpm", alerte: true },
      { nom: "FR", valeur: "26", unite: "/min", alerte: true },
      { nom: "Lactate", valeur: "3,8", unite: "mmol/L", alerte: true },
    ],
    donnees: [
      "Vasopresseur nécessaire après réanimation liquidienne",
      "Lactate toujours supérieur à 2 mmol/L",
      "Surveillance en soins critiques",
    ],
    question:
      "Quelle situation ces données illustrent-elles ?",
    choix: [
      "Une infection simple.",
      "Une guérison complète puisque la pression a augmenté.",
      "Un tableau compatible avec les critères classiques du choc septique.",
      "Une hypotension sans lien possible avec l’infection.",
    ],
    bonneReponse: 2,
    explication:
      "La nécessité d’un vasopresseur pour maintenir une PAM adéquate et la persistance d’un lactate supérieur à 2 mmol/L malgré une réanimation liquidienne adéquate correspondent au tableau classique du choc septique selon Sepsis-3.",
    reflexe:
      "Une pression artérielle améliorée sous vasopresseur ne signifie pas que le choc est résolu.",
  },
  {
    moment: "Après l’imagerie",
    titre: "Contrôler la source",
    contexte:
      "L’imagerie révèle une obstruction urétérale associée à l’infection. L’équipe d’urologie est mobilisée pour effectuer un drainage urgent de la voie urinaire.",
    signes: [
      { nom: "PAM", valeur: "69", unite: "mmHg sous vasopresseur" },
      { nom: "FC", valeur: "108", unite: "bpm", alerte: true },
      { nom: "T°", valeur: "38,8", unite: "°C", alerte: true },
    ],
    donnees: [
      "Infection urinaire haute",
      "Obstacle à l’écoulement urinaire",
      "Antibiothérapie IV en cours",
      "Drainage spécialisé prévu",
    ],
    question:
      "Pourquoi le contrôle de la source infectieuse est-il important ?",
    choix: [
      "Parce que les antibiotiques ne sont jamais efficaces dans une infection urinaire.",
      "Parce qu’un foyer infectieux nécessitant une intervention peut entretenir le sepsis malgré les traitements.",
      "Parce que la température doit être normalisée avant tout traitement.",
      "Parce que le drainage remplace automatiquement l’antibiothérapie.",
    ],
    bonneReponse: 1,
    explication:
      "Certains foyers infectieux exigent un geste de contrôle de la source, comme un drainage. Dans ce scénario, l’obstruction infectée nécessite une intervention spécialisée urgente en complément du traitement antimicrobien.",
    reflexe:
      "Traiter le sepsis signifie également rechercher et contrôler la source de l’infection.",
  },
  {
    moment: "Jour 2",
    titre: "Amélioration clinique",
    contexte:
      "Après le drainage et les traitements, le patient ne nécessite plus de vasopresseur. Il est plus alerte, sa diurèse s’améliore et son lactate diminue.",
    signes: [
      { nom: "TA", valeur: "112/68", unite: "mmHg" },
      { nom: "FC", valeur: "86", unite: "bpm" },
      { nom: "FR", valeur: "20", unite: "/min" },
      { nom: "SpO₂", valeur: "96", unite: "% AA" },
      { nom: "Lactate", valeur: "1,8", unite: "mmol/L" },
    ],
    donnees: [
      "État neurologique amélioré",
      "Diurèse : 55 mL/h",
      "Créatinine en diminution",
      "Antibiothérapie ajustée selon les cultures",
    ],
    question:
      "Quelle décision est la plus appropriée ?",
    choix: [
      "Cesser immédiatement toutes les surveillances et les traitements.",
      "Considérer que le patient a nécessairement retrouvé toutes ses fonctions habituelles.",
      "Maintenir indéfiniment les mêmes interventions de réanimation.",
      "Réévaluer les besoins actuels, ajuster la surveillance et le PTI lorsque requis, et poursuivre les traitements indiqués.",
    ],
    bonneReponse: 3,
    explication:
      "L’amélioration permet d’adapter le suivi clinique, mais ne signifie pas que toutes les complications ou tous les besoins sont résolus. La fonction rénale, la condition générale, les traitements et la récupération restent à évaluer.",
    reflexe:
      "Réévaluer signifie ajuster les soins à l’évolution réelle du patient.",
  },
];

/* =====================================
   EXEMPLE DE PTI
===================================== */

const pti = [
  {
    constat:
      "Altération de la perfusion associée à une instabilité hémodynamique dans un contexte de sepsis.",
    directives: [
      "Communiquer immédiatement toute pression inférieure à la cible individualisée ou apparition de signes d’hypoperfusion.",
      "Réévaluer la perfusion périphérique et l’état neurologique après les interventions hémodynamiques selon le plan de surveillance établi.",
    ],
  },
  {
    constat:
      "Altération aiguë de l’état de conscience manifestée par une confusion nouvelle.",
    directives: [
      "Aviser immédiatement l’infirmière de toute aggravation de l’état de conscience.",
      "Accompagner les mobilisations tant que la confusion compromet la sécurité.",
    ],
  },
  {
    constat:
      "Diminution de la diurèse accompagnée d’une détérioration de la fonction rénale.",
    directives: [
      "Assurer le relevé de la diurèse horaire pendant la période d’instabilité lorsque ce suivi est requis.",
      "Communiquer rapidement toute diminution persistante de la diurèse selon les paramètres individualisés.",
    ],
  },
];

/* =====================================
   QUESTIONS DE RÉVISION
===================================== */

const questions = [
  {
    question:
      "Le sepsis est-il synonyme de bactériémie ?",
    reponse:
      "Non. La bactériémie correspond à la présence de bactéries dans le sang. Le sepsis correspond à une dysfonction d’organe associée à une infection et peut survenir même si les hémocultures sont négatives.",
  },
  {
    question:
      "Un patient peut-il présenter un sepsis sans fièvre ?",
    reponse:
      "Oui. Une température normale ou basse est possible. Il faut tenir compte de la condition générale et des manifestations de dysfonction d’organe.",
  },
  {
    question:
      "Pourquoi le patient devient-il confus ?",
    reponse:
      "Le sepsis peut affecter les fonctions cérébrales par différents mécanismes, dont les perturbations inflammatoires et circulatoires. D’autres causes de confusion aiguë doivent également être considérées.",
  },
  {
    question:
      "Pourquoi la tension artérielle peut-elle diminuer ?",
    reponse:
      "La vasodilatation, les modifications de la perméabilité capillaire et parfois une dysfonction cardiaque peuvent contribuer à une diminution de la pression et de la perfusion.",
  },
  {
    question:
      "Pourquoi mesure-t-on le lactate ?",
    reponse:
      "Le lactate apporte une information sur les perturbations métaboliques et peut refléter une hypoperfusion. Il doit être interprété avec les autres données et son évolution.",
  },
  {
    question:
      "Peut-on exclure le sepsis si le qSOFA est faible ?",
    reponse:
      "Non. Le qSOFA ne suffit pas à exclure le sepsis. Les recommandations 2026 privilégient d’autres outils de dépistage hospitalier comme NEWS, NEWS2, MEWS ou SIRS lorsqu’un outil unique est utilisé. Aucun score ne remplace l’évaluation clinique.",
  },
  {
    question:
      "Faut-il attendre les résultats des hémocultures avant les antibiotiques ?",
    reponse:
      "Non. Les prélèvements devraient être effectués rapidement, idéalement avant les antimicrobiens lorsque cela ne retarde pas dangereusement le traitement. Il ne faut pas attendre les résultats des cultures pour amorcer un traitement urgent indiqué.",
  },
  {
    question:
      "Pourquoi surveiller les poumons pendant la réanimation liquidienne ?",
    reponse:
      "Les liquides peuvent améliorer la circulation, mais aussi contribuer à une surcharge dans certains contextes. L’évaluation respiratoire permet de rechercher des signes de mauvaise tolérance.",
  },
  {
    question:
      "Quelle est la différence entre une pression adéquate et une perfusion adéquate ?",
    reponse:
      "Une pression artérielle satisfaisante contribue à la perfusion, mais ne garantit pas à elle seule l’oxygénation et le fonctionnement adéquats des organes.",
  },
  {
    question:
      "Quel est le rôle de la noradrénaline ?",
    reponse:
      "Elle augmente principalement le tonus vasculaire et contribue au maintien de la pression artérielle lorsque le choc nécessite un vasopresseur.",
  },
  {
    question:
      "Le sepsis peut-il entraîner des complications à long terme ?",
    reponse:
      "Oui. Certains survivants présentent une faiblesse, de la fatigue, des difficultés cognitives ou psychologiques et des besoins de réadaptation ou de suivi prolongé.",
  },
  {
    question:
      "Faut-il terminer le PTI avant d’intervenir auprès d’un patient instable ?",
    reponse:
      "Non. L’évaluation urgente et les interventions nécessaires à la sécurité du patient sont prioritaires. Le PTI est ensuite déterminé ou ajusté selon le suivi particulier requis.",
  },
];

const ressources = [
  {
    titre: "Organisation mondiale de la Santé",
    description:
      "Comprendre le sepsis, ses manifestations, les facteurs de risque et la prévention.",
    lien: "https://www.who.int/fr/news-room/fact-sheets/detail/sepsis",
    tag: "En français",
  },
  {
    titre: "Surviving Sepsis Campaign 2026",
    description:
      "Recommandations internationales actualisées sur le sepsis et le choc septique chez l’adulte.",
    lien: "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026",
    tag: "Lignes directrices",
  },
  {
    titre: "Sepsis Canada",
    description:
      "Réseau canadien de recherche, de sensibilisation et de ressources sur le sepsis.",
    lien: "https://sepsiscanada.ca/about-sepsis",
    tag: "Canada",
  },
  {
    titre: "OIIQ",
    description:
      "Référence professionnelle concernant la détermination et l’ajustement du PTI.",
    lien: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
    tag: "Québec",
  },
];

/* =====================================
   COMPOSANTS RÉUTILISABLES
===================================== */

function SectionTitle({
  titre,
  description,
}: {
  titre: string;
  description?: string;
}) {
  return (
    <div className="mb-7">
      <h2
        className="text-4xl font-medium tracking-tight sm:text-5xl"
        style={serif}
      >
        {titre}
      </h2>

      {description && (
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#64566d] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function Liste({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-7 text-[#64566d]"
        >
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#987ba5]" />

          {item}
        </li>
      ))}
    </ul>
  );
}

/* =====================================
   PAGE
===================================== */

export default function SepsisPage() {
  const [indexSimulation, setIndexSimulation] =
    useState(0);

  const [reponses, setReponses] = useState<
    Record<number, number>
  >({});

  const [simulationTerminee, setSimulationTerminee] =
    useState(false);

  const situation = simulation[indexSimulation];

  const reponseActuelle = reponses[indexSimulation];

  const aRepondu = reponseActuelle !== undefined;

  const nombreReponses = Object.keys(reponses).length;

  const score = simulation.reduce(
    (total, item, index) =>
      total +
      (reponses[index] === item.bonneReponse ? 1 : 0),
    0
  );

  const progression = Math.round(
    (nombreReponses / simulation.length) * 100
  );

  const pourcentage = Math.round(
    (score / simulation.length) * 100
  );

  function choisirReponse(index: number) {
    setReponses((anciennes) => {
      if (anciennes[indexSimulation] !== undefined) {
        return anciennes;
      }

      return {
        ...anciennes,
        [indexSimulation]: index,
      };
    });
  }

  function continuer() {
    if (!aRepondu) return;

    if (indexSimulation === simulation.length - 1) {
      setSimulationTerminee(true);
    } else {
      setIndexSimulation((ancien) => ancien + 1);
    }
  }

  function recommencer() {
    setIndexSimulation(0);
    setReponses({});
    setSimulationTerminee(false);
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-10">

        {/* RETOUR */}

        <Link
          href="/ressources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] transition hover:text-[#33213e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux ressources
        </Link>

        {/* HERO */}

        <header className="mt-6 overflow-hidden rounded-[28px] bg-[#f1dfe2]">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr]">
            <div className="p-7 sm:p-12 lg:p-14">

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#854557]">
                <AlertTriangle className="h-4 w-4" />
                Urgence clinique
              </p>

              <h1
                className="mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={serif}
              >
                Le sepsis.
                <span className="block italic">
                  Chaque minute compte.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#854557] sm:text-lg">
                Reconnais les premiers signes de détérioration,
                comprends les manifestations cliniques et
                exerce ton jugement infirmier dans une
                situation évolutive.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#simulation" className={primary}>
                  Commencer la simulation
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a href="#comprendre" className={secondary}>
                  Réviser la théorie
                </a>
              </div>
            </div>

            <aside className="flex flex-col justify-between bg-[#854557] p-8 text-white sm:p-10">
              <HeartPulse
                className="h-20 w-20 text-[#f1dfe2]"
                strokeWidth={1}
              />

              <div className="mt-10">
                <h2
                  className="text-4xl leading-tight"
                  style={serif}
                >
                  Reconnaître.
                  <br />
                  Intervenir.
                  <br />
                  Réévaluer.
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#f1dfe2]">
                  L’infirmière joue un rôle essentiel dans
                  la reconnaissance précoce des changements
                  associés au sepsis.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* NAVIGATION */}

        <nav
          aria-label="Sections de la ressource"
          className="mt-6 flex flex-wrap gap-2 border-b border-[#ded4e1] pb-6"
        >
          {[
            ["comprendre", "Comprendre"],
            ["reconnaitre", "Signes cliniques"],
            ["simulation", "Simulation"],
            ["laboratoires", "Laboratoires"],
            ["traitements", "Traitements"],
            ["soins", "Soins infirmiers"],
            ["calculs", "Calculs cliniques"],
            ["pti", "PTI"],
            ["revision", "Révision"],
            ["references", "Références"],
          ].map(([id, titre]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-[#ded4e1] bg-white px-4 py-2.5 text-xs font-semibold text-[#64566d] transition hover:bg-[#493056] hover:text-white"
            >
              {titre}
            </a>
          ))}
        </nav>

        {/* COMPRENDRE */}

        <section
          id="comprendre"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Comprendre avant d’intervenir."
            description="Il est important de distinguer une infection d’un sepsis et d’un choc septique."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {definitions.map((item) => (
              <article
                key={item.titre}
                className={`rounded-2xl p-6 ${item.couleur}`}
              >
                <h3
                  className="text-3xl"
                  style={serif}
                >
                  {item.titre}
                </h3>

                <p className="mt-5 text-sm leading-7">
                  {item.texte}
                </p>

                <div className="mt-6 rounded-xl bg-white/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Exemple clinique
                  </p>

                  <p className="mt-3 text-sm leading-7">
                    {item.exemple}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className={`mt-6 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Que se passe-t-il dans l’organisme ?
            </h3>

            <div className="mt-7 grid gap-4 lg:grid-cols-5">
              {physiopathologie.map((item, index) => (
                <div
                  key={item.titre}
                  className="rounded-xl bg-[#f3edf7] p-5"
                >
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#493056] text-white"
                    style={serif}
                  >
                    {index + 1}
                  </span>

                  <h4 className="mt-4 font-semibold">
                    {item.titre}
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-[#64566d]">
                    {item.texte}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#765383]">
              Schéma simplifié. Ces phénomènes peuvent
              se chevaucher et leur intensité varie selon
              les patients.
            </p>
          </div>

          <div className={`mt-5 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Qui est particulièrement à risque ?
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facteurs.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-[#eee6d8] p-4 text-sm font-medium text-[#78664b]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RECONNAISSANCE */}

        <section
          id="reconnaitre"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Reconnaître les signes."
            description="Une modification subtile de la condition habituelle peut être aussi importante qu’un résultat biologique anormal."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {manifestations.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.titre}
                  className={card}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.couleur}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3
                    className="mt-5 text-2xl"
                    style={serif}
                  >
                    {item.titre}
                  </h3>

                  <div className="mt-5">
                    <Liste items={item.items} />
                  </div>

                  <p className="mt-5 rounded-xl bg-[#f3edf7] p-4 text-xs leading-6 text-[#64566d]">
                    {item.pourquoi}
                  </p>
                </article>
              );
            })}
          </div>

          {/* DÉPISTAGE */}

          <div className="mt-6 rounded-2xl bg-[#e4d9ed] p-7">
            <h3
              className="text-3xl"
              style={serif}
            >
              Et le qSOFA ?
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#493056]">
              Le qSOFA est un outil historique d’évaluation
              du risque associé à trois critères cliniques.
              Il ne constitue pas un test diagnostique.
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                ["FR ≥ 22/min", "Tachypnée"],
                ["TAS ≤ 100 mmHg", "Pression réduite"],
                ["État mental altéré", "Modification neurologique"],
              ].map(([valeur, titre]) => (
                <div
                  key={valeur}
                  className="rounded-xl bg-white p-5"
                >
                  <p
                    className="text-2xl"
                    style={serif}
                  >
                    {valeur}
                  </p>

                  <p className="mt-2 text-sm text-[#765383]">
                    {titre}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-white/80 p-5">
              <p className="font-semibold">
                Mise à jour importante
              </p>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Les recommandations de 2026 privilégient
                NEWS, NEWS2, MEWS ou SIRS plutôt que le
                qSOFA utilisé seul pour le dépistage en
                milieu hospitalier. Un score faible
                n’exclut pas le sepsis.
              </p>
            </div>
          </div>

          {/* URGENCE */}

          <div className="mt-6 rounded-[24px] bg-[#854557] p-7 text-white sm:p-9">
            <AlertTriangle className="h-9 w-9" />

            <h3
              className="mt-5 text-4xl"
              style={serif}
            >
              N’attends pas que tous les signes soient présents.
            </h3>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#f1dfe2]">
              Une infection accompagnée d’une détérioration
              aiguë, notamment d’hypotension, de confusion
              nouvelle ou de difficulté respiratoire,
              nécessite une évaluation urgente et une
              réponse adaptée à la condition du patient.
            </p>
          </div>
        </section>

        {/* SIMULATION */}

        <section
          id="simulation"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Ton patient se détériore."
            description="Prends en charge M. Tremblay pendant son hospitalisation. Chaque étape présente de nouvelles informations que tu dois interpréter."
          />

          {/* DOSSIER INITIAL */}

          <div className="overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white">
            <div className="bg-[#493056] p-7 text-white">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Stethoscope className="h-7 w-7" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#dfd4ee]">
                    Dossier clinique fictif
                  </p>

                  <h3
                    className="mt-2 text-3xl"
                    style={serif}
                  >
                    Michel Tremblay
                  </h3>

                  <p className="mt-1 text-sm text-[#dfd4ee]">
                    62 ans · 72 kg · Médecine
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 p-6 md:grid-cols-3">
              <div className="rounded-xl bg-[#f3edf7] p-5">
                <h4 className="font-semibold">
                  Motif d’hospitalisation
                </h4>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  Infection urinaire fébrile avec douleur
                  lombaire et diminution des apports.
                </p>
              </div>

              <div className="rounded-xl bg-[#f3edf7] p-5">
                <h4 className="mb-3 font-semibold">
                  Antécédents
                </h4>

                <Liste
                  items={[
                    "Diabète de type 2",
                    "Hypertension",
                    "Antécédent de lithiase urinaire",
                  ]}
                />
              </div>

              <div className="rounded-xl bg-[#f3edf7] p-5">
                <h4 className="mb-3 font-semibold">
                  Médication habituelle
                </h4>

                <Liste
                  items={[
                    "Metformine",
                    "Ramipril",
                    "Atorvastatine",
                    "Aucune allergie connue",
                  ]}
                />
              </div>
            </div>
          </div>

          {!simulationTerminee ? (
            <div className="mt-5 overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">

              {/* PROGRESSION */}

              <div className="bg-[#493056] p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">
                    Situation {indexSimulation + 1} / {simulation.length}
                  </p>

                  <p className="text-sm text-[#dfd4ee]">
                    Score : {score} / {nombreReponses}
                  </p>
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-[#dfd4ee] transition-all"
                    style={{
                      width: `${progression}%`,
                    }}
                  />
                </div>
              </div>

              <div className="p-5 sm:p-8">

                <div className="mb-6">
                  <span className="rounded-full bg-[#f1dfe2] px-4 py-2 text-xs font-semibold text-[#854557]">
                    {situation.moment}
                  </span>

                  <h3
                    className="mt-5 text-4xl"
                    style={serif}
                  >
                    {situation.titre}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#64566d]">
                    {situation.contexte}
                  </p>
                </div>

                {/* MONITEUR SIMULÉ */}

                <div className="rounded-2xl bg-[#29312f] p-5 text-white sm:p-6">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#b8ccc0]">
                    <Activity className="h-4 w-4" />
                    Paramètres cliniques simulés
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {situation.signes.map((signe) => (
                      <div
                        key={signe.nom}
                        className="rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <p className="text-xs font-semibold text-white/70">
                          {signe.nom}
                        </p>

                        <p
                          className={`mt-3 text-2xl font-semibold tabular-nums sm:text-3xl ${
                            signe.alerte
                              ? "text-[#f3a6a6]"
                              : "text-[#bce3c4]"
                          }`}
                        >
                          {signe.valeur}
                        </p>

                        <p className="mt-1 text-xs leading-5 text-white/60">
                          {signe.unite}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.65fr_1.35fr]">

                  {/* NOTES */}

                  <aside className="rounded-2xl bg-[#f3edf7] p-6">
                    <h4 className="flex items-center gap-2 font-semibold">
                      <ClipboardList className="h-5 w-5 text-[#765383]" />
                      Données disponibles
                    </h4>

                    <div className="mt-5">
                      <Liste items={situation.donnees} />
                    </div>
                  </aside>

                  {/* QUESTION */}

                  <div>
                    <h4
                      className="text-2xl leading-tight sm:text-3xl"
                      style={serif}
                    >
                      {situation.question}
                    </h4>

                    <div className="mt-5 space-y-3">
                      {situation.choix.map((choix, index) => {
                        const correct =
                          aRepondu &&
                          index === situation.bonneReponse;

                        const incorrect =
                          aRepondu &&
                          reponseActuelle === index &&
                          index !== situation.bonneReponse;

                        return (
                          <button
                            key={`${indexSimulation}-${index}`}
                            type="button"
                            disabled={aRepondu}
                            onClick={() =>
                              choisirReponse(index)
                            }
                            className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-7 transition ${
                              correct
                                ? "border-[#a1c2aa] bg-[#e3efe6] text-[#4c6855]"
                                : incorrect
                                  ? "border-[#d7a1ac] bg-[#f7e5e8] text-[#854557]"
                                  : "border-[#ded4e1] bg-[#fbf9f6] text-[#64566d]"
                            } ${
                              !aRepondu
                                ? "hover:border-[#987ba5] hover:bg-[#f3edf7]"
                                : "cursor-default"
                            }`}
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                              {String.fromCharCode(65 + index)}
                            </span>

                            <span className="flex-1">
                              {choix}
                            </span>

                            {correct && (
                              <CheckCircle className="mt-1 h-5 w-5 shrink-0" />
                            )}

                            {incorrect && (
                              <XCircle className="mt-1 h-5 w-5 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* CORRECTION */}

                    {aRepondu && (
                      <div
                        aria-live="polite"
                        className={`mt-6 rounded-2xl p-6 ${
                          reponseActuelle === situation.bonneReponse
                            ? "bg-[#e3efe6]"
                            : "bg-[#f3edf7]"
                        }`}
                      >
                        <p className="flex items-center gap-2 font-semibold">
                          {reponseActuelle === situation.bonneReponse ? (
                            <>
                              <CheckCircle className="h-5 w-5 text-[#4c6855]" />
                              Bonne réponse !
                            </>
                          ) : (
                            <>
                              <Lightbulb className="h-5 w-5 text-[#765383]" />
                              Analyse cette situation
                            </>
                          )}
                        </p>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {situation.explication}
                        </p>

                        <div className="mt-5 rounded-xl bg-white/80 p-4">
                          <p className="text-xs font-semibold text-[#765383]">
                            Réflexe clinique
                          </p>

                          <p className="mt-2 text-sm font-medium leading-7">
                            {situation.reflexe}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap justify-between gap-3">
                      <button
                        type="button"
                        disabled={indexSimulation === 0}
                        onClick={() =>
                          setIndexSimulation((ancien) =>
                            Math.max(0, ancien - 1)
                          )
                        }
                        className={secondary}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Précédente
                      </button>

                      <button
                        type="button"
                        disabled={!aRepondu}
                        onClick={continuer}
                        className={primary}
                      >
                        {indexSimulation === simulation.length - 1
                          ? "Voir mes résultats"
                          : "Suivre l’évolution"}

                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (

            /* RÉSULTATS */

            <div className="mt-5 overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">
              <div className="bg-[#493056] p-10 text-center text-white">
                <GraduationCap
                  className="mx-auto h-14 w-14 text-[#dfd4ee]"
                  strokeWidth={1.2}
                />

                <h3
                  className="mt-5 text-4xl"
                  style={serif}
                >
                  Simulation terminée.
                </h3>

                <p
                  className="mt-5 text-7xl"
                  style={serif}
                >
                  {pourcentage} %
                </p>

                <p className="mt-4 text-sm text-[#dfd4ee]">
                  {score} bonnes réponses sur {simulation.length}
                </p>

                <p className="mt-5 text-sm leading-7 text-[#e4d9ed]">
                  {pourcentage === 100
                    ? "Excellent ! Tu as correctement interprété chacune des situations."
                    : "Révise les situations difficiles afin de consolider tes réflexes cliniques."}
                </p>
              </div>

              <div className="p-6 sm:p-9">
                <h3
                  className="text-3xl"
                  style={serif}
                >
                  Ton bilan de raisonnement
                </h3>

                <div className="mt-6 space-y-4">
                  {simulation.map((item, index) => {
                    const reussie =
                      reponses[index] === item.bonneReponse;

                    return (
                      <details
                        key={item.moment}
                        className="rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5"
                      >
                        <summary className="cursor-pointer list-none">
                          <div className="flex items-center gap-3">
                            {reussie ? (
                              <CheckCircle className="h-5 w-5 shrink-0 text-[#4c6855]" />
                            ) : (
                              <XCircle className="h-5 w-5 shrink-0 text-[#854557]" />
                            )}

                            <span className="flex-1 text-sm font-semibold">
                              {item.titre}
                            </span>

                            <ChevronDown className="h-4 w-4" />
                          </div>
                        </summary>

                        <p className="mt-4 text-sm font-semibold">
                          {item.question}
                        </p>

                        <p className="mt-3 text-sm font-medium text-[#4c6855]">
                          Bonne réponse :{" "}
                          {item.choix[item.bonneReponse]}
                        </p>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {item.explication}
                        </p>
                      </details>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={recommencer}
                  className={`mt-6 ${primary}`}
                >
                  <RotateCcw className="h-4 w-4" />
                  Recommencer la simulation
                </button>

                <p className="mt-4 text-xs leading-6 text-[#765383]">
                  Ce résultat est un indicateur de révision
                  éducatif et non une attestation de compétence.
                </p>
              </div>
            </div>
          )}

          <p className="mt-4 text-xs leading-6 text-[#765383]">
            L’évolution clinique est prédéfinie pour les
            besoins de l’enseignement. Les réponses modifient
            le score, mais ne simulent pas les conséquences
            physiologiques réelles des interventions.
          </p>
        </section>

        {/* LABORATOIRES */}

        <section
          id="laboratoires"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Que nous disent les laboratoires ?"
            description="Les résultats doivent toujours être interprétés avec la condition du patient et leur évolution dans le temps."
          />

          <div className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-[#493056] text-white">
                  <tr>
                    <th className="p-5 font-semibold">
                      Analyse
                    </th>

                    <th className="p-5 font-semibold">
                      Résultat
                    </th>

                    <th className="p-5 font-semibold">
                      Interprétation
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {laboratoires.map((item) => (
                    <tr
                      key={item.nom}
                      className="border-b border-[#ded4e1] last:border-0"
                    >
                      <td className="p-5 font-semibold">
                        {item.nom}
                      </td>

                      <td className="p-5 font-semibold text-[#854557]">
                        {item.resultat}
                      </td>

                      <td className="p-5 leading-7 text-[#64566d]">
                        {item.interpretation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-[#765383]">
            Valeurs fictives. Les intervalles de référence
            varient selon le laboratoire et les caractéristiques
            du patient.
          </p>

          {/* LACTATE */}

          <div className="mt-5 rounded-2xl bg-[#e4d9ed] p-7">
            <h3
              className="text-3xl"
              style={serif}
            >
              Comprendre le lactate
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                ["4,1", "Reconnaissance de la détérioration"],
                ["3,8", "Après la prise en charge initiale"],
                ["1,8", "Jour 2"],
              ].map(([valeur, titre]) => (
                <div
                  key={titre}
                  className="rounded-xl bg-white p-6"
                >
                  <p
                    className="text-4xl text-[#493056]"
                    style={serif}
                  >
                    {valeur}
                  </p>

                  <p className="text-xs text-[#765383]">
                    mmol/L
                  </p>

                  <p className="mt-4 text-sm font-semibold">
                    {titre}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#493056]">
              La diminution du lactate accompagne ici
              l’amélioration clinique. Toutefois, un lactate
              normal n’exclut pas le sepsis et un lactate
              élevé peut avoir d’autres causes.
            </p>
          </div>
        </section>

        {/* TRAITEMENTS */}

        <section
          id="traitements"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Comprendre les traitements."
            description="L’objectif est de traiter l’infection, soutenir les fonctions vitales et limiter les complications."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {traitements.map((item) => (
              <article
                key={item.titre}
                className={card}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">
                  <Pill className="h-6 w-6" />
                </div>

                <h3
                  className="mt-5 text-3xl"
                  style={serif}
                >
                  {item.titre}
                </h3>

                <p className="mt-4 text-sm font-semibold">
                  Rôle du traitement
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  {item.role}
                </p>

                <div className="mt-5 rounded-xl bg-[#f3edf7] p-4">
                  <p className="text-sm leading-7 text-[#64566d]">
                    {item.exemples}
                  </p>
                </div>

                <p className="mb-3 mt-5 text-sm font-semibold">
                  Surveillances infirmières
                </p>

                <Liste items={item.surveillances} />

                <div className="mt-5 rounded-xl bg-[#f1dfe2] p-5">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#854557]">
                    <AlertTriangle className="h-4 w-4" />
                    Vigilance
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#854557]">
                    {item.vigilance}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className={`mt-6 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Les premières mesures de prise en charge
            </h3>

            <div className="mt-5 space-y-4">
              {[
                {
                  titre: "Évaluation et stabilisation",
                  texte:
                    "Reconnaître l’urgence, mobiliser l’équipe et entreprendre la prise en charge appropriée.",
                },
                {
                  titre: "Prélèvements",
                  texte:
                    "Obtenir rapidement les prélèvements pertinents, dont les hémocultures et le lactate selon les indications. Ne pas retarder dangereusement le traitement.",
                },
                {
                  titre: "Antimicrobiens",
                  texte:
                    "Pour un sepsis probable ou confirmé, ou un choc septique possible, les recommandations privilégient une administration immédiate, idéalement dans l’heure suivant la reconnaissance.",
                },
                {
                  titre: "Réanimation liquidienne",
                  texte:
                    "Pour l’hypoperfusion liée au sepsis ou le choc septique, les recommandations 2026 suggèrent un volume initial d’au moins 30 mL/kg de cristalloïdes IV dans les trois premières heures. Cette recommandation conditionnelle exige une prescription individualisée et des réévaluations fréquentes.",
                },
                {
                  titre: "Soutien hémodynamique",
                  texte:
                    "Un vasopresseur peut être nécessaire si l’hypotension persiste ou plus précocement dans certains chocs instables. La cible de PAM est déterminée selon la condition et le plan thérapeutique.",
                },
                {
                  titre: "Contrôle de la source",
                  texte:
                    "Rechercher un foyer infectieux nécessitant une intervention, comme le drainage d’une obstruction infectée ou d’un abcès.",
                },
              ].map((item) => (
                <div
                  key={item.titre}
                  className="rounded-xl bg-[#f3edf7] p-5"
                >
                  <p className="font-semibold">
                    {item.titre}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.texte}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#765383]">
              Plusieurs mesures sont réalisées simultanément.
              Cette présentation éducative ne constitue pas
              une séquence universelle ni un protocole
              d’administration autonome.
            </p>
          </div>
        </section>

        {/* SOINS INFIRMIERS */}

        <section
          id="soins"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Tes surveillances infirmières."
            description="Pour chaque intervention, demande-toi quelle complication tu cherches à reconnaître ou à prévenir."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {soins.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.titre}
                  className={card}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-xl font-semibold">
                      {item.titre}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <Liste items={item.items} />
                  </div>

                  <div className="mt-6 rounded-xl bg-[#f3edf7] p-5">
                    <p className="text-sm font-semibold text-[#765383]">
                      Justification clinique
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#64566d]">
                      {item.justification}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CALCULS CLINIQUES */}

        <section
          id="calculs"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Les calculs à connaître."
            description="Deux calculs utiles dans l’interprétation des paramètres du patient présentant une détérioration."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <article className={card}>
              <HeartPulse className="h-8 w-8 text-[#765383]" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Pression artérielle moyenne
              </h3>

              <div className="mt-5 rounded-xl bg-[#493056] p-5 text-center text-white">
                <p className="text-sm text-[#dfd4ee]">
                  Formule approximative
                </p>

                <p className="mt-3 text-xl font-semibold">
                  PAM = (TAS + 2 × TAD) ÷ 3
                </p>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64566d]">
                La cible initiale habituelle en choc septique
                est autour de 65 mmHg. Les recommandations
                récentes permettent certaines cibles
                individualisées selon les caractéristiques
                du patient, notamment chez les personnes
                âgées.
              </p>

              <details className="mt-5 rounded-xl bg-[#f3edf7] p-5">
                <summary className="cursor-pointer text-sm font-semibold">
                  Exercice : TA à 84/42 mmHg
                </summary>

                <div className="mt-4 space-y-2 text-sm leading-7">
                  <p>PAM = (84 + 2 × 42) ÷ 3</p>
                  <p>PAM = 168 ÷ 3</p>

                  <p className="font-semibold text-[#854557]">
                    Réponse : 56 mmHg
                  </p>
                </div>
              </details>
            </article>

            <article className={card}>
              <Droplets className="h-8 w-8 text-[#765383]" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Débit urinaire
              </h3>

              <div className="mt-5 rounded-xl bg-[#493056] p-5 text-center text-white">
                <p className="text-sm text-[#dfd4ee]">
                  Formule en mL/kg/h
                </p>

                <p className="mt-3 text-xl font-semibold">
                  Volume ÷ poids ÷ durée
                </p>
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64566d]">
                Un débit urinaire inférieur à 0,5 mL/kg/h
                chez un adulte est un signal à interpréter
                avec la durée, la situation clinique, la
                fonction rénale et les autres données.
              </p>

              <details className="mt-5 rounded-xl bg-[#f3edf7] p-5">
                <summary className="cursor-pointer text-sm font-semibold">
                  Exercice : 60 mL en 4 heures, 80 kg
                </summary>

                <div className="mt-4 space-y-2 text-sm leading-7">
                  <p>Débit = 60 ÷ 80 ÷ 4</p>

                  <p className="font-semibold text-[#854557]">
                    Réponse : 0,19 mL/kg/h environ
                  </p>
                </div>
              </details>
            </article>
          </div>
        </section>

        {/* SBAR */}

        <section className="mt-16">
          <SectionTitle
            titre="Communiquer une détérioration."
            description="Exemple de transmission SBAR lors du changement aigu de condition de M. Tremblay."
          />

          <div className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">
            {[
              {
                lettre: "S",
                titre: "Situation",
                texte:
                  "M. Tremblay présente une détérioration aiguë. Il est nouvellement confus, hypotendu et tachypnéique. Je suspecte un sepsis avec instabilité hémodynamique.",
              },
              {
                lettre: "B",
                titre: "Background — Contexte",
                texte:
                  "Patient de 62 ans hospitalisé pour une infection urinaire fébrile. Antécédents de diabète et de lithiase urinaire. Il reçoit une antibiothérapie IV.",
              },
              {
                lettre: "A",
                titre: "Assessment — Évaluation",
                texte:
                  "TA à 88/48 mmHg, FC à 122 bpm, FR à 30/min, SpO₂ à 90 % à l’air ambiant et température à 39,1 °C. Confusion nouvelle et extrémités froides. Je suis auprès du patient et les mesures urgentes sont entreprises.",
              },
              {
                lettre: "R",
                titre: "Recommendation — Demande",
                texte:
                  "J’ai besoin d’une évaluation immédiate et de la prise en charge urgente de cette détérioration. Je poursuis la surveillance et les interventions autorisées en attendant l’équipe.",
              },
            ].map((item) => (
              <div
                key={item.lettre}
                className="flex gap-4 border-b border-[#ded4e1] p-6 last:border-0 sm:p-8"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#493056] text-3xl text-white"
                  style={serif}
                >
                  {item.lettre}
                </span>

                <div>
                  <h3 className="font-semibold">
                    {item.titre}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {item.texte}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PTI */}

        <section
          id="pti"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Du sepsis au PTI."
            description="Une fois les interventions urgentes entreprises, déterminer les besoins particuliers de suivi clinique."
          />

          <div className="space-y-5">
            {pti.map((item, index) => (
              <article
                key={item.constat}
                className={card}
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#493056] text-2xl text-white"
                    style={serif}
                  >
                    {index + 1}
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#765383]">
                      Constat
                    </p>

                    <h3 className="mt-2 text-xl font-semibold leading-8">
                      {item.constat}
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {item.directives.map((directive, i) => (
                    <div
                      key={directive}
                      className="flex gap-3 rounded-xl bg-[#f3edf7] p-4 text-sm leading-7"
                    >
                      <span className="shrink-0 font-semibold text-[#765383]">
                        {index + 1}.{i + 1}
                      </span>

                      {directive}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-[#dfe9e2] p-6">
            <h3
              className="text-3xl text-[#4c6855]"
              style={serif}
            >
              Ajustement après stabilisation
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#4c6855]">
              Au deuxième jour, le patient est plus stable,
              ne reçoit plus de vasopresseur et retrouve
              progressivement ses capacités habituelles.
              L’infirmière réévalue les constats et cesse
              ou adapte les directives particulières
              devenues inutiles. La fonction rénale peut
              encore nécessiter un suivi.
            </p>
          </div>

          <p className="mt-4 text-xs leading-6 text-[#765383]">
            Ces directives sont des exemples éducatifs. Le PTI
            ne remplace ni le monitorage de soins critiques,
            ni les ordonnances, ni les protocoles de prise
            en charge urgente.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/generer" className={primary}>
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link href="/corriger" className={secondary}>
              Corriger mon PTI
            </Link>
          </div>
        </section>

        {/* RÉCUPÉRATION */}

        <section className="mt-16 rounded-[28px] bg-[#e4d9ed] p-7 sm:p-10">
          <h2
            className="text-4xl"
            style={serif}
          >
            Après le sepsis.
          </h2>

          <p className="mt-4 max-w-3xl text-sm leading-7 text-[#493056]">
            La récupération ne se limite pas à la résolution
            de l’infection. Certains patients présentent
            des difficultés physiques, cognitives ou
            psychologiques qui nécessitent un suivi.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                titre: "Récupération physique",
                texte:
                  "Évaluer la fatigue, la faiblesse, l’autonomie et les besoins de réadaptation.",
              },
              {
                titre: "État cognitif",
                texte:
                  "Surveiller les difficultés persistantes de mémoire, d’orientation ou de concentration.",
              },
              {
                titre: "Santé psychologique",
                texte:
                  "Reconnaître l’anxiété, les troubles du sommeil et les besoins de soutien.",
              },
              {
                titre: "Préparation au congé",
                texte:
                  "Réviser les traitements, les signes d’infection ou de détérioration et le plan de suivi personnalisé.",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-xl bg-white p-5"
              >
                <h3 className="font-semibold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RÉVISION */}

        <section
          id="revision"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Prête pour ton examen ?"
            description="Teste ta compréhension avant de consulter les explications."
          />

          <div className="space-y-3">
            {questions.map((item, index) => (
              <details
                key={item.question}
                className="group overflow-hidden rounded-2xl border border-[#ded4e1] bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] text-xs font-semibold text-[#493056]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 text-sm font-semibold leading-7 sm:text-base">
                    {item.question}
                  </span>

                  <ChevronDown className="h-5 w-5 shrink-0 text-[#765383] transition group-open:rotate-180" />
                </summary>

                <div className="border-t border-[#ded4e1] bg-[#f3edf7] p-6">
                  <p className="flex items-center gap-2 font-semibold">
                    <Lightbulb className="h-5 w-5 text-[#765383]" />
                    Réponse et justification
                  </p>

                  <p className="mt-3 text-sm leading-8 text-[#64566d]">
                    {item.reponse}
                  </p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Link href="/quiz" className={primary}>
              Continuer avec les quiz cliniques
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* RÉSUMÉ */}

        <section className="mt-16 rounded-[28px] bg-[#493056] p-8 text-white sm:p-10">
          <h2
            className="text-4xl"
            style={serif}
          >
            Les réflexes à retenir.
          </h2>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {[
              "Une infection avec une nouvelle dysfonction d’organe doit faire suspecter un sepsis.",
              "Une confusion nouvelle peut révéler une détérioration importante.",
              "Le lactate, la pression artérielle et la diurèse doivent être interprétés ensemble.",
              "L’absence de fièvre n’exclut pas le sepsis.",
              "Les interventions urgentes ne doivent pas attendre tous les résultats.",
              "La réévaluation permet d’ajuster le traitement et les surveillances.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-white/10 p-5"
              >
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#dfd4ee]" />

                <p className="text-sm leading-7">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RÉFÉRENCES */}

        <section
          id="references"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Pour aller plus loin."
            description="Des références reconnues pour approfondir ta compréhension du sepsis."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {ressources.map((item) => (
              <a
                key={item.lien}
                href={item.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#987ba5] hover:bg-[#f3edf7]"
              >
                <div className="flex items-start justify-between gap-3">
                  <BookOpen className="h-6 w-6 text-[#765383]" />

                  <span className="rounded-full bg-[#e4d9ed] px-3 py-1.5 text-xs font-semibold text-[#493056]">
                    {item.tag}
                  </span>
                </div>

                <h3
                  className="mt-5 text-2xl"
                  style={serif}
                >
                  {item.titre}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                  {item.description}
                </p>

                <p className="mt-5 flex items-center gap-2 border-t border-[#ded4e1] pt-4 text-sm font-semibold text-[#765383]">
                  Consulter la ressource
                  <ExternalLink className="h-4 w-4" />
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* AVERTISSEMENT */}

        <footer className="mt-12 rounded-2xl border border-[#ded4e1] bg-white p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <p className="font-semibold">
                Ressource éducative
              </p>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Le cas clinique est entièrement fictif et
                destiné à l’enseignement des soins infirmiers
                chez l’adulte. Cette page ne constitue pas
                un protocole de traitement du sepsis et
                ne remplace pas le jugement clinique,
                les ordonnances, les normes professionnelles
                ou la supervision clinique.
              </p>

              <p className="mt-3 text-xs text-[#765383]">
                Repère PTI · Ressources cliniques
              </p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}