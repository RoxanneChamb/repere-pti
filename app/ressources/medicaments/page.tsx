"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Activity,
  ClipboardCheck,
  CheckCircle,
  GraduationCap,
  HeartPulse,
  Pill,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Search,
  BookOpen,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  XCircle,
  Lightbulb,
} from "lucide-react";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const card =
  "rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] transition hover:bg-[#f3edf7] disabled:cursor-not-allowed disabled:opacity-40";

/* =========================================
   BIBLIOTHÈQUE PHARMACOLOGIQUE
========================================= */

type Medicament = {
  nom: string;
  commercial: string;
  categorie: string;
  classe: string;
  indication: string;
  avant: string[];
  apres: string[];
  effets: string[];
  alerte: string;
  enseignement: string;
  astuce: string;
  hautRisque?: boolean;
};

const medicaments: Medicament[] = [
  {
    nom: "Furosémide",
    commercial: "Lasix",
    categorie: "Cardiologie",
    classe: "Diurétique de l’anse",
    indication:
      "Diminution de la congestion et des œdèmes, notamment en insuffisance cardiaque.",
    avant: [
      "Tension artérielle",
      "Poids et état d’hydratation",
      "Potassium et sodium",
      "Créatinine et fonction rénale",
    ],
    apres: [
      "Diurèse",
      "Bilan liquidien",
      "Évolution des œdèmes et de la dyspnée",
      "Tension artérielle et électrolytes",
    ],
    effets: [
      "Hypokaliémie",
      "Hypotension",
      "Déshydratation",
      "Hypomagnésémie",
    ],
    alerte:
      "Hypotension symptomatique, diminution importante du potassium ou détérioration de la fonction rénale.",
    enseignement:
      "Expliquer l’augmentation des mictions et l’importance de respecter le plan de traitement.",
    astuce:
      "Furosémide = élimination d’eau et risque de perte de potassium.",
  },
  {
    nom: "Métoprolol",
    commercial: "Lopressor",
    categorie: "Cardiologie",
    classe: "Bêtabloquant",
    indication:
      "Hypertension, contrôle de la fréquence cardiaque et certaines maladies cardiovasculaires selon la formulation.",
    avant: [
      "Fréquence cardiaque",
      "Tension artérielle",
      "Étourdissements",
      "Paramètres spécifiques de l’ordonnance",
    ],
    apres: [
      "Fréquence cardiaque",
      "Tension artérielle",
      "Tolérance au traitement",
    ],
    effets: [
      "Bradycardie",
      "Hypotension",
      "Fatigue",
      "Étourdissements",
    ],
    alerte:
      "Bradycardie symptomatique ou signes d’instabilité hémodynamique.",
    enseignement:
      "Ne pas interrompre brusquement le traitement sans avis professionnel.",
    astuce:
      "Bêtabloquant = pense au pouls et à la tension artérielle.",
  },
  {
    nom: "Ramipril",
    commercial: "Altace",
    categorie: "Cardiologie",
    classe: "Inhibiteur de l’enzyme de conversion — IECA",
    indication:
      "Hypertension, insuffisance cardiaque et certaines indications cardiovasculaires.",
    avant: [
      "Tension artérielle",
      "Potassium",
      "Fonction rénale",
      "Antécédent d’angio-œdème",
    ],
    apres: [
      "Tension artérielle",
      "Potassium et créatinine",
      "Tolérance au traitement",
    ],
    effets: [
      "Toux sèche",
      "Hypotension",
      "Hyperkaliémie",
      "Angio-œdème",
    ],
    alerte:
      "Gonflement du visage, des lèvres ou de la langue, particulièrement avec difficulté respiratoire.",
    enseignement:
      "Signaler une toux persistante ou des étourdissements. Un gonflement de la langue ou une difficulté respiratoire constitue une urgence.",
    astuce:
      "IECA = tension, potassium, reins et toux sèche.",
  },
  {
    nom: "Spironolactone",
    commercial: "Aldactone",
    categorie: "Cardiologie",
    classe: "Antagoniste des minéralocorticoïdes",
    indication:
      "Insuffisance cardiaque et certaines situations de rétention liquidienne.",
    avant: [
      "Potassium",
      "Créatinine",
      "Tension artérielle",
    ],
    apres: [
      "Électrolytes",
      "Fonction rénale",
      "Équilibre liquidien",
    ],
    effets: [
      "Hyperkaliémie",
      "Hypotension",
      "Gynécomastie",
    ],
    alerte:
      "Hyperkaliémie importante ou apparition de manifestations compatibles avec un trouble électrolytique.",
    enseignement:
      "Vérifier avec un professionnel avant d’utiliser des suppléments de potassium.",
    astuce:
      "Contrairement au furosémide, la spironolactone peut faire augmenter le potassium.",
  },
  {
    nom: "Digoxine",
    commercial: "Lanoxin",
    categorie: "Cardiologie",
    classe: "Glycoside cardiotonique",
    indication:
      "Certaines situations d’insuffisance cardiaque ou de contrôle de la fréquence cardiaque.",
    avant: [
      "Fréquence et rythme cardiaques",
      "Potassium et autres électrolytes pertinents",
      "Fonction rénale",
      "Signes de toxicité",
      "Digoxinémie si indiquée",
    ],
    apres: [
      "Fréquence cardiaque",
      "Réponse clinique",
      "Nausées ou troubles visuels inhabituels",
    ],
    effets: [
      "Bradycardie",
      "Arythmies",
      "Nausées et vomissements",
      "Troubles visuels",
    ],
    alerte:
      "Association de bradycardie, troubles digestifs ou visuels pouvant évoquer une toxicité.",
    enseignement:
      "Signaler toute modification inhabituelle du rythme cardiaque ou de la vision.",
    astuce:
      "Digoxine + hypokaliémie = vigilance accrue concernant la toxicité.",
  },
  {
    nom: "Insuline lispro",
    commercial: "Humalog",
    categorie: "Diabète",
    classe: "Insuline à action rapide",
    indication:
      "Contrôle de la glycémie, notamment en lien avec les repas ou une ordonnance de correction.",
    avant: [
      "Glycémie capillaire",
      "Type et concentration de l’insuline",
      "Ordonnance et dose",
      "Apport alimentaire et disponibilité du repas",
      "Signes d’hypoglycémie",
    ],
    apres: [
      "Glycémie selon le suivi prescrit",
      "Signes d’hypoglycémie",
      "Apport alimentaire",
    ],
    effets: [
      "Hypoglycémie",
      "Réaction au site d’injection",
      "Lipohypertrophie",
    ],
    alerte:
      "Glycémie basse, confusion, diaphorèse ou diminution de l’état de conscience.",
    enseignement:
      "Reconnaître les signes d’hypoglycémie et connaître son plan de traitement.",
    astuce:
      "Insuline rapide = glycémie + ordonnance + contexte alimentaire.",
    hautRisque: true,
  },
  {
    nom: "Insuline glargine",
    commercial: "Lantus, Basaglar, Toujeo",
    categorie: "Diabète",
    classe: "Insuline basale à action prolongée",
    indication:
      "Assurer une couverture insulinique basale.",
    avant: [
      "Glycémie",
      "Type, concentration et dispositif",
      "Ordonnance",
      "Apports alimentaires et état clinique",
    ],
    apres: [
      "Évolution glycémique",
      "Signes d’hypoglycémie",
      "Tolérance",
    ],
    effets: [
      "Hypoglycémie",
      "Réactions locales",
      "Lipohypertrophie",
    ],
    alerte:
      "Ne jamais supposer qu’une insuline basale doit être automatiquement omise parce que le patient est à jeun.",
    enseignement:
      "Respecter l’horaire et la formulation prescrits.",
    astuce:
      "L’insuline basale et l’insuline prandiale ne répondent pas au même besoin.",
    hautRisque: true,
  },
  {
    nom: "Metformine",
    commercial: "Glucophage",
    categorie: "Diabète",
    classe: "Biguanide",
    indication:
      "Traitement du diabète de type 2.",
    avant: [
      "Fonction rénale",
      "Glycémie",
      "État d’hydratation",
      "Présence d’une maladie aiguë importante",
    ],
    apres: [
      "Évolution glycémique",
      "Tolérance digestive",
      "Fonction rénale lorsque requise",
    ],
    effets: [
      "Diarrhée",
      "Nausées",
      "Inconfort abdominal",
      "Acidose lactique, rare",
    ],
    alerte:
      "Détérioration rénale aiguë, déshydratation importante ou hypoxie sévère nécessitant une réévaluation du traitement.",
    enseignement:
      "Respecter les modalités de prise prescrites et signaler les symptômes digestifs importants.",
    astuce:
      "Metformine seule : faible risque d’hypoglycémie, mais attention à la fonction rénale.",
  },
  {
    nom: "Morphine",
    commercial: "MS Contin, Statex",
    categorie: "Analgésie",
    classe: "Opioïde",
    indication:
      "Soulagement de certaines douleurs modérées à sévères.",
    avant: [
      "Intensité et caractéristiques de la douleur",
      "Fréquence et qualité respiratoires",
      "Niveau de sédation",
      "État de conscience",
      "Doses récentes et autres sédatifs",
      "Tension artérielle et facteurs de risque",
    ],
    apres: [
      "Soulagement de la douleur",
      "Niveau de sédation",
      "Fréquence et qualité respiratoires",
      "Nausées et transit intestinal",
    ],
    effets: [
      "Somnolence",
      "Dépression respiratoire",
      "Constipation",
      "Nausées",
      "Hypotension",
    ],
    alerte:
      "Patient difficile à éveiller ou présentant une respiration lente, superficielle ou irrégulière.",
    enseignement:
      "Demander de l’aide lors des déplacements si somnolence ou étourdissements.",
    astuce:
      "Opioïde = douleur ET surveillance respiratoire et neurologique.",
    hautRisque: true,
  },
  {
    nom: "Acétaminophène",
    commercial: "Tylenol",
    categorie: "Analgésie",
    classe: "Analgésique et antipyrétique",
    indication:
      "Soulagement de la douleur et diminution de la fièvre.",
    avant: [
      "Douleur ou température",
      "Dose cumulative sur 24 heures",
      "Présence d’autres produits contenant de l’acétaminophène",
      "Facteurs de risque hépatiques",
    ],
    apres: [
      "Soulagement de la douleur",
      "Évolution de la température",
      "Tolérance",
    ],
    effets: [
      "Réactions cutanées possibles",
      "Toxicité hépatique en cas de surdose",
    ],
    alerte:
      "Dose cumulative dépassant la limite applicable au patient ou suspicion de surdose.",
    enseignement:
      "Vérifier les ingrédients des médicaments contre le rhume et des analgésiques combinés.",
    astuce:
      "Ne vérifie pas seulement la dose actuelle : vérifie aussi le total reçu.",
  },
  {
    nom: "Héparine non fractionnée",
    commercial: "Héparine",
    categorie: "Anticoagulants",
    classe: "Anticoagulant injectable",
    indication:
      "Prévention ou traitement de certaines thromboses selon l’ordonnance.",
    avant: [
      "Indication prophylactique ou thérapeutique",
      "Concentration, dose et voie",
      "Signes de saignement",
      "Plaquettes",
      "TCA ou anti-Xa si indiqué",
    ],
    apres: [
      "Saignements",
      "Évolution des plaquettes",
      "Paramètres de coagulation selon le protocole",
    ],
    effets: [
      "Hémorragie",
      "Hématomes",
      "Thrombocytopénie induite par l’héparine",
    ],
    alerte:
      "Saignement actif ou chute significative des plaquettes.",
    enseignement:
      "Signaler les saignements inhabituels et les ecchymoses importantes.",
    astuce:
      "Le monitorage dépend de l’indication et du protocole d’héparine.",
    hautRisque: true,
  },
  {
    nom: "Warfarine",
    commercial: "Coumadin",
    categorie: "Anticoagulants",
    classe: "Antagoniste de la vitamine K",
    indication:
      "Prévention ou traitement de certaines complications thromboemboliques.",
    avant: [
      "INR et cible individualisée",
      "Ordonnance actualisée",
      "Signes de saignement",
      "Interactions médicamenteuses",
    ],
    apres: [
      "Saignements",
      "Évolution de l’INR",
      "Tolérance au traitement",
    ],
    effets: [
      "Hémorragie",
      "Ecchymoses",
      "Interactions médicamenteuses multiples",
    ],
    alerte:
      "INR très élevé, particulièrement s’il est accompagné d’un saignement.",
    enseignement:
      "Maintenir des apports relativement constants en vitamine K et respecter les suivis d’INR.",
    astuce:
      "Warfarine = INR. La cible dépend de l’indication.",
    hautRisque: true,
  },
  {
    nom: "Apixaban",
    commercial: "Eliquis",
    categorie: "Anticoagulants",
    classe: "Anticoagulant oral direct — inhibiteur du facteur Xa",
    indication:
      "Prévention de certains AVC emboliques et traitement ou prévention de thromboses selon indication.",
    avant: [
      "Signes de saignement",
      "Fonction rénale",
      "Ordonnance et indication",
      "Interactions et procédures prévues",
    ],
    apres: [
      "Signes de saignement",
      "Hémoglobine et fonction rénale selon le suivi",
      "Tolérance",
    ],
    effets: [
      "Hémorragie",
      "Ecchymoses",
      "Anémie",
    ],
    alerte:
      "Méléna, hématémèse, traumatisme crânien ou signes d’hémorragie importante.",
    enseignement:
      "Ne pas interrompre ou modifier soi-même le traitement.",
    astuce:
      "Apixaban : l’INR ne sert pas à ajuster la dose comme avec la warfarine.",
    hautRisque: true,
  },
  {
    nom: "Salbutamol",
    commercial: "Ventolin",
    categorie: "Respiratoire",
    classe: "Bêta-2 agoniste à courte durée d’action",
    indication:
      "Soulagement du bronchospasme.",
    avant: [
      "Fréquence respiratoire",
      "SpO₂",
      "Auscultation",
      "Travail respiratoire",
      "Fréquence cardiaque",
    ],
    apres: [
      "Amélioration de la respiration",
      "Auscultation",
      "Travail respiratoire",
      "Fréquence cardiaque",
    ],
    effets: [
      "Tremblements",
      "Tachycardie",
      "Palpitations",
      "Hypokaliémie possible",
    ],
    alerte:
      "Absence d’amélioration ou aggravation de la détresse respiratoire.",
    enseignement:
      "Vérifier la technique d’inhalation et la compréhension du plan d’action.",
    astuce:
      "Bronchodilatateur = comparer l’évaluation respiratoire avant et après.",
  },
  {
    nom: "Ceftriaxone",
    commercial: "Rocephin",
    categorie: "Antibiotiques",
    classe: "Céphalosporine de troisième génération",
    indication:
      "Traitement de certaines infections bactériennes.",
    avant: [
      "Allergies et type de réaction antérieure",
      "Ordonnance",
      "Prélèvements prescrits lorsque requis",
      "Compatibilité IV et modalités d’administration",
    ],
    apres: [
      "Signes de réaction allergique",
      "Température",
      "Évolution des manifestations infectieuses",
      "Tolérance digestive",
    ],
    effets: [
      "Diarrhée",
      "Éruption cutanée",
      "Réaction allergique",
      "Réaction au site d’administration",
    ],
    alerte:
      "Signes d’anaphylaxie ou diarrhée importante inhabituelle.",
    enseignement:
      "Signaler toute réaction cutanée, difficulté respiratoire ou diarrhée importante.",
    astuce:
      "Antibiotique = allergies, indication, tolérance et réponse clinique.",
  },
  {
    nom: "Chlorure de potassium",
    commercial: "KCl",
    categorie: "Électrolytes",
    classe: "Supplément électrolytique",
    indication:
      "Correction ou prévention de certaines hypokaliémies.",
    avant: [
      "Potassium récent",
      "Fonction rénale et diurèse",
      "Concentration et voie prescrites",
      "Dilution et modalités de perfusion si IV",
    ],
    apres: [
      "Potassium de contrôle selon ordonnance",
      "Tolérance",
      "Rythme cardiaque lorsque requis",
      "Site de perfusion si IV",
    ],
    effets: [
      "Hyperkaliémie",
      "Irritation digestive",
      "Irritation veineuse",
      "Troubles du rythme",
    ],
    alerte:
      "Le potassium IV concentré ne doit jamais être administré en injection IV directe.",
    enseignement:
      "Respecter les modalités d’administration propres à la formulation.",
    astuce:
      "Potassium = résultat biologique, fonction rénale, concentration et sécurité de la voie.",
    hautRisque: true,
  },
];

/* =========================================
   CHECKLIST D’ADMINISTRATION
========================================= */

const checklistGroupes = [
  {
    titre: "Avant l’administration",
    items: [
      "J’ai vérifié l’ordonnance active.",
      "J’ai vérifié l’identité avec les identifiants requis.",
      "J’ai vérifié les allergies et réactions antérieures.",
      "Je connais l’indication du médicament.",
      "J’ai évalué les paramètres cliniques pertinents.",
      "J’ai vérifié les résultats de laboratoire nécessaires.",
      "J’ai vérifié la dose, la concentration, la voie et le moment.",
      "J’ai vérifié les contre-indications et interactions pertinentes.",
      "J’ai effectué les vérifications supplémentaires exigées pour les médicaments à risque.",
    ],
  },
  {
    titre: "Pendant l’administration",
    items: [
      "J’ai expliqué le médicament au patient.",
      "J’ai respecté son droit de refus.",
      "J’ai respecté les règles d’hygiène et d’asepsie.",
      "J’ai respecté la voie et les modalités d’administration.",
      "Je n’ai pas ignoré une inquiétude ou une anomalie soulevée.",
    ],
  },
  {
    titre: "Après l’administration",
    items: [
      "J’ai documenté l’administration.",
      "J’ai évalué ou planifié l’évaluation de l’efficacité.",
      "J’ai prévu la surveillance des effets indésirables.",
      "J’ai transmis les données importantes à l’équipe.",
      "J’ai documenté les refus, omissions ou anomalies selon la situation.",
    ],
  },
];

const dixBons = [
  ["Bon patient", "Vérifier son identité."],
  ["Bon médicament", "Comparer avec l’ordonnance."],
  ["Bonne dose", "Valider le calcul et la concentration."],
  ["Bonne voie", "Respecter la voie et la formulation."],
  ["Bon moment", "Vérifier l’horaire et les doses précédentes."],
  ["Bonne raison", "Comprendre l’indication clinique."],
  ["Bonne documentation", "Consigner ce qui a réellement été fait."],
  ["Bonne réponse", "Évaluer les effets obtenus."],
  ["Bonne éducation", "Informer le patient."],
  ["Droit de refus", "Respecter la décision du patient."],
];

/* =========================================
   DOSSIERS DE SIMULATION
========================================= */

type Situation = {
  patient: string;
  age: string;
  contexte: string;
  medicament: string;
  donnees: string[];
  question: string;
  choix: string[];
  bonneReponse: number;
  explication: string;
  reflexe: string;
};

const situations: Situation[] = [
  {
    patient: "M. Tremblay",
    age: "72 ans",
    contexte:
      "Hospitalisé pour insuffisance cardiaque. Il reçoit du furosémide depuis son admission.",
    medicament: "Furosémide IV",
    donnees: [
      "TA : 108/64 mmHg",
      "FC : 88 bpm",
      "Potassium : 2,8 mmol/L",
      "Faiblesse nouvelle",
      "Diminution des œdèmes",
    ],
    question:
      "Quelle intervention est la plus appropriée avant la prochaine dose ?",
    choix: [
      "Administrer le médicament puisque les œdèmes sont encore présents.",
      "Différer l’administration, évaluer le patient et communiquer rapidement l’hypokaliémie pour réévaluation.",
      "Administrer seulement la moitié de la dose de façon autonome.",
      "Attendre le prochain bilan sanguin sans intervenir.",
    ],
    bonneReponse: 1,
    explication:
      "Le potassium est significativement diminué et le patient présente une faiblesse nouvelle. Une évaluation rapide et une réévaluation du traitement sont nécessaires avant l’administration. Il ne faut pas modifier arbitrairement la dose.",
    reflexe:
      "Diurétiques de l’anse : surveiller particulièrement les électrolytes et l’équilibre liquidien.",
  },
  {
    patient: "Mme Gagnon",
    age: "68 ans",
    contexte:
      "Hospitalisée en cardiologie. Elle reçoit un bêtabloquant quotidiennement.",
    medicament: "Métoprolol PO",
    donnees: [
      "TA : 88/52 mmHg",
      "FC : 44 bpm",
      "Étourdissements",
      "Faiblesse importante",
    ],
    question:
      "Quelle est ta priorité ?",
    choix: [
      "Administrer le médicament pour stabiliser la fréquence cardiaque.",
      "Faire marcher la patiente.",
      "Différer la dose, évaluer immédiatement son instabilité et obtenir l’aide clinique appropriée.",
      "Administrer le médicament et reprendre les signes vitaux demain.",
    ],
    bonneReponse: 2,
    explication:
      "La bradycardie et l’hypotension sont accompagnées de symptômes. Le métoprolol pourrait accentuer ces problèmes. La priorité est l’évaluation immédiate de la condition clinique et la prise en charge de l’instabilité.",
    reflexe:
      "Un paramètre anormal accompagné de symptômes est particulièrement préoccupant.",
  },
  {
    patient: "Mme Bouchard",
    age: "56 ans",
    contexte:
      "Diabète de type 2. Une dose d’insuline rapide est prévue avant le repas.",
    medicament: "Insuline lispro SC",
    donnees: [
      "Glycémie : 3,2 mmol/L",
      "Diaphorèse",
      "Tremblements",
      "Consciente et capable d’avaler",
      "Repas non disponible",
    ],
    question:
      "Que dois-tu faire en premier ?",
    choix: [
      "Traiter rapidement l’hypoglycémie selon le protocole applicable, réévaluer et faire clarifier l’insuline prévue.",
      "Administrer l’insuline rapide comme prévu.",
      "Attendre simplement le repas.",
      "Faire marcher la patiente pour augmenter sa glycémie.",
    ],
    bonneReponse: 0,
    explication:
      "La patiente présente une hypoglycémie symptomatique. Il faut la traiter sans délai selon le protocole approprié, puis réévaluer la glycémie et la conduite concernant l’insuline.",
    reflexe:
      "Une insuline ne doit pas être administrée mécaniquement sans évaluation du contexte glycémique.",
  },
  {
    patient: "M. Roy",
    age: "64 ans",
    contexte:
      "Première journée postopératoire. Une dose d’opioïde a été administrée récemment.",
    medicament: "Morphine",
    donnees: [
      "FR : 7/min",
      "SpO₂ : 89 %",
      "Difficile à éveiller",
      "Respiration superficielle",
    ],
    question:
      "Quelle est la priorité infirmière ?",
    choix: [
      "Le laisser dormir puisque la douleur est soulagée.",
      "Documenter uniquement la somnolence.",
      "Attendre la prochaine surveillance prévue.",
      "Activer immédiatement l’aide d’urgence, soutenir la respiration et appliquer les mesures autorisées, dont la naloxone si indiquée.",
    ],
    bonneReponse: 3,
    explication:
      "Le patient présente des signes compatibles avec une dépression respiratoire grave associée aux opioïdes. Une prise en charge urgente est requise. Il faut éviter toute dose supplémentaire et intervenir selon les protocoles et ordonnances applicables.",
    reflexe:
      "La sédation et la ventilation sont essentielles dans la surveillance des opioïdes.",
  },
  {
    patient: "Mme Pelletier",
    age: "79 ans",
    contexte:
      "Fibrillation auriculaire traitée par anticoagulant oral.",
    medicament: "Warfarine",
    donnees: [
      "INR : 6,2",
      "Selles noires",
      "TA : 92/58 mmHg",
      "FC : 116 bpm",
      "Étourdissements",
    ],
    question:
      "Quelle intervention est prioritaire ?",
    choix: [
      "Administrer la warfarine à l’heure prévue.",
      "Reconnaître un saignement potentiellement grave, évaluer immédiatement et activer la réponse urgente appropriée.",
      "Conseiller de manger davantage de légumes verts.",
      "Attendre un autre INR avant d’évaluer la patiente.",
    ],
    bonneReponse: 1,
    explication:
      "Le méléna, l’hypotension et la tachycardie suggèrent une hémorragie potentiellement importante. La priorité est la prise en charge urgente de la patiente, sans administrer la dose prévue avant réévaluation.",
    reflexe:
      "Le résultat de laboratoire doit être interprété avec la condition clinique.",
  },
  {
    patient: "M. Beaulieu",
    age: "81 ans",
    contexte:
      "Insuffisance cardiaque et traitement par digoxine.",
    medicament: "Digoxine PO",
    donnees: [
      "FC : 48 bpm",
      "Potassium : 3,0 mmol/L",
      "Nausées",
      "Vision jaunâtre inhabituelle",
    ],
    question:
      "Quel problème dois-tu suspecter ?",
    choix: [
      "Un effet thérapeutique normal.",
      "Une hypoglycémie certaine.",
      "Une toxicité possible à la digoxine nécessitant une évaluation rapide.",
      "Un manque d’efficacité du médicament.",
    ],
    bonneReponse: 2,
    explication:
      "Les symptômes digestifs et visuels, associés à une bradycardie et à l’hypokaliémie, sont préoccupants pour une toxicité possible à la digoxine. La prochaine dose doit être réévaluée.",
    reflexe:
      "Digoxine : rythme cardiaque, fonction rénale, électrolytes et signes de toxicité.",
  },
  {
    patient: "Mme Lavoie",
    age: "45 ans",
    contexte:
      "Pneumonie. Une première dose d’antibiotique IV a été prescrite.",
    medicament: "Ceftriaxone IV",
    donnees: [
      "Dossier : allergie à la ceftriaxone",
      "Réaction antérieure : anaphylaxie",
      "Ordonnance active",
      "Dose non administrée",
    ],
    question:
      "Que dois-tu faire ?",
    choix: [
      "Ne pas administrer et faire clarifier immédiatement l’ordonnance.",
      "Administrer lentement pour réduire le risque.",
      "Donner une demi-dose.",
      "Administrer puisque le médecin l’a prescrit.",
    ],
    bonneReponse: 0,
    explication:
      "Une anaphylaxie antérieure au médicament constitue un élément critique. Une ordonnance active ne dispense pas de vérifier les allergies et les contre-indications.",
    reflexe:
      "Toujours clarifier une ordonnance incompatible avec une allergie connue.",
  },
  {
    patient: "M. Desjardins",
    age: "70 ans",
    contexte:
      "Hospitalisé pour exacerbation respiratoire avec bronchospasme.",
    medicament: "Salbutamol inhalé",
    donnees: [
      "FR avant : 26/min",
      "FR après : 20/min",
      "SpO₂ avant : 90 %",
      "SpO₂ après : 94 %",
      "Même apport en oxygène",
      "Diminution du travail respiratoire",
    ],
    question:
      "Que suggèrent ces données ?",
    choix: [
      "Le médicament n’a eu aucun effet.",
      "Une amélioration clinique de la respiration, à confirmer avec l’évaluation complète.",
      "Le patient présente nécessairement une toxicité.",
      "Il faut automatiquement répéter la dose.",
    ],
    bonneReponse: 1,
    explication:
      "La diminution de la fréquence et du travail respiratoires ainsi que l’amélioration de la saturation sont compatibles avec une réponse favorable. La surveillance doit néanmoins se poursuivre selon la condition.",
    reflexe:
      "Évaluer l’efficacité d’un médicament fait partie de l’administration sécuritaire.",
  },
  {
    patient: "Mme Fortin",
    age: "62 ans",
    contexte:
      "Hospitalisée pour infection et vomissements importants.",
    medicament: "Metformine PO",
    donnees: [
      "Créatinine habituelle : 80 µmol/L",
      "Créatinine actuelle : 210 µmol/L",
      "Apports diminués",
      "Déshydratation",
    ],
    question:
      "Quel élément est particulièrement préoccupant ?",
    choix: [
      "La couleur du comprimé.",
      "Le fait que le médicament soit administré oralement.",
      "La possibilité d’une hypoglycémie systématique.",
      "La détérioration rénale aiguë nécessitant une réévaluation rapide du traitement.",
    ],
    bonneReponse: 3,
    explication:
      "L’atteinte rénale aiguë et la déshydratation peuvent compromettre la sécurité du traitement par metformine. Il faut faire réévaluer la dose prévue selon la condition et les ordonnances applicables.",
    reflexe:
      "La fonction rénale influence la sécurité de nombreux médicaments.",
  },
  {
    patient: "M. Morin",
    age: "74 ans",
    contexte:
      "Une supplémentation IV en potassium est prescrite.",
    medicament: "Chlorure de potassium IV",
    donnees: [
      "Potassium : 2,9 mmol/L",
      "Ampoule de potassium concentré",
      "Modalités de dilution non précisées",
    ],
    question:
      "Quelle conduite est sécuritaire ?",
    choix: [
      "Administrer le produit concentré directement en IV.",
      "Injecter le produit dans une perfusion sans vérifier sa concentration finale.",
      "Clarifier les modalités et utiliser une préparation et une perfusion conformes aux règles du milieu.",
      "Choisir arbitrairement une vitesse d’administration.",
    ],
    bonneReponse: 2,
    explication:
      "Le potassium IV est un médicament à risque élevé. Sa concentration, sa dilution, sa compatibilité et son administration doivent être vérifiées. Il ne doit jamais être administré en injection IV directe.",
    reflexe:
      "Une ordonnance incomplète concernant un médicament à haut risque doit être clarifiée.",
  },
  {
    patient: "Mme Girard",
    age: "59 ans",
    contexte:
      "Elle reçoit de l’acétaminophène et un analgésique combiné.",
    medicament: "Acétaminophène PO",
    donnees: [
      "Douleur : 5/10",
      "Plusieurs administrations dans les dernières heures",
      "L’analgésique combiné contient aussi de l’acétaminophène",
    ],
    question:
      "Que dois-tu vérifier avant la prochaine dose ?",
    choix: [
      "La dose cumulative provenant de tous les produits et la limite applicable à cette patiente.",
      "Seulement l’heure de la dernière dose de Tylenol.",
      "Seulement la température.",
      "La couleur de chaque comprimé.",
    ],
    bonneReponse: 0,
    explication:
      "Les produits combinés peuvent contribuer à une surdose involontaire. La dose cumulative doit être vérifiée, en tenant compte des facteurs de risque et des paramètres propres à la patiente.",
    reflexe:
      "Vérifier le principe actif, pas seulement le nom commercial.",
  },
  {
    patient: "Mme Bernier",
    age: "83 ans",
    contexte:
      "Elle refuse son médicament du matin et dit ne pas comprendre pourquoi elle le reçoit.",
    medicament: "Médicament antihypertenseur",
    donnees: [
      "Patiente apte à consentir",
      "Refus verbal",
      "Aucune urgence immédiate",
    ],
    question:
      "Quelle approche est appropriée ?",
    choix: [
      "Cacher le médicament dans son déjeuner.",
      "Explorer ses préoccupations, expliquer le traitement, respecter son refus et assurer le suivi nécessaire.",
      "Insister jusqu’à ce qu’elle accepte.",
      "Documenter que le médicament a été administré.",
    ],
    bonneReponse: 1,
    explication:
      "La patiente a le droit de refuser un traitement. L’infirmière explore les raisons, fournit l’information pertinente, respecte la décision et documente le refus avec le suivi approprié.",
    reflexe:
      "L’enseignement et le consentement font partie des soins sécuritaires.",
  },
  {
    patient: "M. Caron",
    age: "51 ans",
    contexte:
      "Diabète de type 1. Il doit demeurer à jeun pour un examen.",
    medicament: "Insuline glargine",
    donnees: [
      "Patient à jeun",
      "Insuline basale prescrite",
      "Glycémie : 7,4 mmol/L",
      "Aucune directive particulière concernant le jeûne",
    ],
    question:
      "Quelle intervention est la plus appropriée ?",
    choix: [
      "Omettre automatiquement toutes les insulines.",
      "Remplacer la glargine par une insuline rapide.",
      "Doubler la prochaine dose.",
      "Vérifier le plan d’insuline pendant le jeûne et obtenir les directives appropriées sans omettre automatiquement la couverture basale.",
    ],
    bonneReponse: 3,
    explication:
      "En diabète de type 1, une couverture insulinique basale demeure généralement nécessaire même à jeun. La dose et les modalités doivent être individualisées selon le plan prescrit et le protocole.",
    reflexe:
      "Insuline basale et insuline prandiale ne sont pas interchangeables.",
  },
  {
    patient: "Mme Mercier",
    age: "76 ans",
    contexte:
      "Hospitalisée après une chirurgie. Elle reçoit de l’héparine.",
    medicament: "Héparine",
    donnees: [
      "Plaquettes initiales : 240 × 10⁹/L",
      "Plaquettes actuelles : 105 × 10⁹/L",
      "Sixième jour d’exposition",
    ],
    question:
      "Quel problème faut-il considérer ?",
    choix: [
      "Une réponse attendue à l’héparine.",
      "Une indication pour augmenter automatiquement la dose.",
      "Une thrombocytopénie induite par l’héparine possible nécessitant une prise en charge rapide.",
      "Une situation sans pertinence clinique.",
    ],
    bonneReponse: 2,
    explication:
      "Une chute importante des plaquettes durant une exposition à l’héparine doit faire envisager une thrombocytopénie induite par l’héparine. Il faut communiquer rapidement avec l’équipe et faire réévaluer les produits contenant de l’héparine.",
    reflexe:
      "Les plaquettes sont importantes dans la surveillance d’un patient sous héparine.",
  },
  {
    patient: "M. Lefebvre",
    age: "73 ans",
    contexte:
      "Fibrillation auriculaire traitée par apixaban.",
    medicament: "Apixaban PO",
    donnees: [
      "Aucun saignement rapporté",
      "Fonction rénale stable",
      "INR : 1,1",
    ],
    question:
      "Comment interpréter cet INR ?",
    choix: [
      "L’INR n’est pas le test utilisé pour ajuster couramment la dose d’apixaban.",
      "Il démontre que l’apixaban est inefficace.",
      "Il faut doubler la dose.",
      "L’apixaban doit être remplacé par de la warfarine.",
    ],
    bonneReponse: 0,
    explication:
      "L’apixaban et la warfarine ont des mécanismes différents. L’INR ne permet pas de déterminer la dose thérapeutique d’apixaban de la même manière que pour la warfarine.",
    reflexe:
      "Tous les anticoagulants ne nécessitent pas le même monitorage.",
  },
];

/* =========================================
   SOURCES
========================================= */

const sources = [
  {
    titre: "OIIQ",
    description:
      "Norme d’exercice sur l’administration sécuritaire des médicaments.",
    lien: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/normes-exercices/administration-securitaire-medicaments",
  },
  {
    titre: "Santé Canada",
    description:
      "Base de données des produits pharmaceutiques et monographies officielles.",
    lien: "https://www.canada.ca/fr/sante-canada/services/medicaments-produits-sante/medicaments/base-donnees-produits-pharmaceutiques.html",
  },
  {
    titre: "ISMP Canada",
    description:
      "Liste canadienne des médicaments de niveau d’alerte élevé.",
    lien: "https://ismpcanada.ca/wp-content/uploads/ISMPCanada-NiveauAlerteEleve-2024-8x11-1.pdf",
  },
  {
    titre: "Diabète Canada",
    description:
      "Outil clinique en français concernant l’hypoglycémie chez l’adulte.",
    lien: "https://guidelines.diabetes.ca/GuideLines/media/Docs/french/Hypoglycemie-glycemie-trop-basse-chez-l-adulte.pdf",
  },
];

const categories = [
  "Tous",
  ...Array.from(
    new Set(medicaments.map((med) => med.categorie))
  ),
];

const sections = [
  ["bibliotheque", "Bibliothèque"],
  ["flashcards", "Flashcards"],
  ["checklist", "Checklist"],
  ["simulation", "Simulation clinique"],
  ["securite", "Sécurité"],
  ["references", "Références"],
];

/* =========================================
   COMPOSANTS RÉUTILISABLES
========================================= */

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
          className="flex items-start gap-2.5 text-sm leading-6 text-[#64566d]"
        >
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#987ba5]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function normaliser(texte: string) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* =========================================
   PAGE PRINCIPALE
========================================= */

export default function MedicamentsPage() {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Tous");
  const [hautRisqueSeulement, setHautRisqueSeulement] =
    useState(false);

  const [flashIndex, setFlashIndex] = useState(0);
  const [flashRetournee, setFlashRetournee] =
    useState(false);

  const [flashConnues, setFlashConnues] = useState<
    string[]
  >([]);

  const [checklist, setChecklist] = useState<string[]>(
    []
  );

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [reponses, setReponses] = useState<
    Record<number, number>
  >({});

  const [quizTermine, setQuizTermine] =
    useState(false);

  const medicamentsFiltres = medicaments.filter((med) => {
    const texte = normaliser(
      [
        med.nom,
        med.commercial,
        med.categorie,
        med.classe,
        med.indication,
      ].join(" ")
    );

    const rechercheValide = texte.includes(
      normaliser(recherche)
    );

    const categorieValide =
      categorie === "Tous" ||
      med.categorie === categorie;

    const risqueValide =
      !hautRisqueSeulement || med.hautRisque === true;

    return (
      rechercheValide &&
      categorieValide &&
      risqueValide
    );
  });

  const totalChecklist = checklistGroupes.reduce(
    (total, groupe) => total + groupe.items.length,
    0
  );

  const progressionChecklist = Math.round(
    (checklist.length / totalChecklist) * 100
  );

  const flashMedicament = medicaments[flashIndex];

  const situation = situations[questionIndex];

  const reponseActuelle = reponses[questionIndex];

  const questionRepondue = reponseActuelle !== undefined;

  const nombreReponses = Object.keys(reponses).length;

  const score = situations.reduce(
    (total, item, index) =>
      total + (reponses[index] === item.bonneReponse ? 1 : 0),
    0
  );

  const pourcentage = Math.round(
    (score / situations.length) * 100
  );

  const progressionQuiz = Math.round(
    (nombreReponses / situations.length) * 100
  );

  const erreurs = situations.filter(
    (item, index) =>
      reponses[index] !== item.bonneReponse
  );

  function toggleChecklist(item: string) {
    setChecklist((ancien) =>
      ancien.includes(item)
        ? ancien.filter((valeur) => valeur !== item)
        : [...ancien, item]
    );
  }

  function changerFlashcard(direction: number) {
    setFlashRetournee(false);

    setFlashIndex(
      (ancien) =>
        (ancien + direction + medicaments.length) %
        medicaments.length
    );
  }

  function memoriserFlashcard() {
    setFlashConnues((anciennes) =>
      anciennes.includes(flashMedicament.nom)
        ? anciennes
        : [...anciennes, flashMedicament.nom]
    );

    changerFlashcard(1);
  }

  function choisirReponse(index: number) {
    setReponses((anciennes) => {
      if (anciennes[questionIndex] !== undefined) {
        return anciennes;
      }

      return {
        ...anciennes,
        [questionIndex]: index,
      };
    });
  }

  function questionSuivante() {
    if (!questionRepondue) return;

    if (questionIndex === situations.length - 1) {
      setQuizTermine(true);
      return;
    }

    setQuestionIndex((ancien) => ancien + 1);
  }

  function recommencerQuiz() {
    setQuestionIndex(0);
    setReponses({});
    setQuizTermine(false);
  }

  function reinitialiserFiltres() {
    setRecherche("");
    setCategorie("Tous");
    setHautRisqueSeulement(false);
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

        <header className="mt-6 overflow-hidden rounded-[28px] bg-[#dfd4ee]">
          <div className="grid lg:grid-cols-[1.3fr_0.7fr]">

            <div className="p-7 sm:p-12 lg:p-14">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#493056]">
                <Pill className="h-4 w-4" />
                Pharmacologie infirmière
              </p>

              <h1
                className="mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={serif}
              >
                Les médicaments,
                <span className="block italic">
                  autrement.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#493056] sm:text-lg">
                Comprends ce que tu administres, développe
                tes réflexes cliniques et prépare-toi
                à ta prochaine tournée médicamenteuse.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#simulation"
                  className={primaryButton}
                >
                  Commencer la simulation
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#bibliotheque"
                  className={secondaryButton}
                >
                  Explorer les médicaments
                </a>
              </div>
            </div>

            <aside className="flex flex-col justify-between bg-[#493056] p-8 text-white sm:p-10">
              <Pill
                strokeWidth={1}
                className="h-20 w-20 text-[#dfd4ee]"
              />

              <div className="mt-10">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <p
                      className="text-5xl"
                      style={serif}
                    >
                      {medicaments.length}
                    </p>
                    <p className="mt-2 text-sm text-[#dfd4ee]">
                      Fiches de médicaments
                    </p>
                  </div>

                  <div>
                    <p
                      className="text-5xl"
                      style={serif}
                    >
                      {situations.length}
                    </p>
                    <p className="mt-2 text-sm text-[#dfd4ee]">
                      Situations cliniques
                    </p>
                  </div>
                </div>

                <p className="mt-8 border-t border-white/20 pt-6 text-sm leading-7 text-[#e4d9ed]">
                  Avant, pendant et après chaque
                  administration, ton jugement clinique
                  fait toute la différence.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* NAVIGATION */}

        <nav
          aria-label="Navigation de la fiche"
          className="mt-6 flex flex-wrap gap-2 border-b border-[#ded4e1] pb-6"
        >
          {sections.map(([id, titre]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border border-[#ded4e1] bg-white px-4 py-2.5 text-xs font-semibold text-[#64566d] transition hover:bg-[#493056] hover:text-white"
            >
              {titre}
            </a>
          ))}
        </nav>

        {/* ACCÈS RAPIDES */}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              titre: "Je prépare mon stage",
              texte:
                "Révise les vérifications et les surveillances essentielles.",
              lien: "#checklist",
              icon: ClipboardCheck,
              couleur: "bg-[#e4d9ed]",
            },
            {
              titre: "J’étudie pour mon examen",
              texte:
                "Mémorise les classes et entraîne ton raisonnement.",
              lien: "#flashcards",
              icon: GraduationCap,
              couleur: "bg-[#eee6d8]",
            },
            {
              titre: "Je teste mon jugement",
              texte:
                "Prends des décisions à partir de dossiers cliniques.",
              lien: "#simulation",
              icon: Stethoscope,
              couleur: "bg-[#dfe9e2]",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.titre}
                href={item.lien}
                className={`group flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 ${item.couleur}`}
              >
                <Icon
                  className="h-8 w-8"
                  strokeWidth={1.5}
                />

                <h2
                  className="mt-5 text-2xl"
                  style={serif}
                >
                  {item.titre}
                </h2>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>

                <ArrowRight className="mt-5 h-5 w-5 transition group-hover:translate-x-1" />
              </a>
            );
          })}
        </div>

        {/* BIBLIOTHÈQUE */}

        <section
          id="bibliotheque"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Ta bibliothèque pharmacologique."
            description="Retrouve rapidement les médicaments fréquemment rencontrés en médecine, chirurgie et stage clinique."
          />

          {/* RECHERCHE */}

          <div className={card}>
            <label
              htmlFor="recherche-medicament"
              className="text-sm font-semibold"
            >
              Rechercher un médicament
            </label>

            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#987ba5]" />

              <input
                id="recherche-medicament"
                type="search"
                value={recherche}
                onChange={(event) =>
                  setRecherche(event.target.value)
                }
                placeholder="Ex. Lasix, insuline, anticoagulant..."
                className="w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#987ba5] focus:ring-2 focus:ring-[#e4d9ed]"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={categorie === item}
                  onClick={() => setCategorie(item)}
                  className={`rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                    categorie === item
                      ? "bg-[#493056] text-white"
                      : "bg-[#f3edf7] text-[#64566d] hover:bg-[#e4d9ed]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm text-[#854557]">
              <input
                type="checkbox"
                checked={hautRisqueSeulement}
                onChange={(event) =>
                  setHautRisqueSeulement(
                    event.target.checked
                  )
                }
                className="h-4 w-4 accent-[#854557]"
              />

              Médicaments à haut risque seulement
            </label>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ded4e1] pt-4">
              <p
                aria-live="polite"
                className="text-xs font-semibold text-[#765383]"
              >
                {medicamentsFiltres.length} médicament(s)
              </p>

              <button
                type="button"
                onClick={reinitialiserFiltres}
                className="text-xs font-semibold text-[#765383] hover:underline"
              >
                Réinitialiser les filtres
              </button>
            </div>
          </div>

          {/* RÉSULTATS */}

          {medicamentsFiltres.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-dashed border-[#ded4e1] bg-white p-10 text-center">
              <Search className="mx-auto h-8 w-8 text-[#987ba5]" />

              <p className="mt-4 font-semibold">
                Aucun médicament trouvé
              </p>

              <p className="mt-2 text-sm text-[#64566d]">
                Essaie un autre nom ou modifie les filtres.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
              {medicamentsFiltres.map((med) => (
                <details
                  key={med.nom}
                  className="group overflow-hidden rounded-2xl border border-[#ded4e1] bg-white"
                >
                  <summary className="cursor-pointer list-none p-6 [&::-webkit-details-marker]:hidden">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">
                        <Pill className="h-6 w-6" />
                      </div>

                      <span className="rounded-full bg-[#f3edf7] px-3 py-1.5 text-xs font-semibold text-[#765383]">
                        {med.categorie}
                      </span>
                    </div>

                    <h3
                      className="mt-5 text-2xl"
                      style={serif}
                    >
                      {med.nom}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-[#765383]">
                      {med.commercial}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-[#64566d]">
                      {med.classe}
                    </p>

                    {med.hautRisque && (
                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f7e5e8] px-3 py-1.5 text-xs font-semibold text-[#854557]">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Vigilance élevée
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between border-t border-[#e8dfe9] pt-4 text-sm font-semibold">
                      Consulter la fiche
                      <ChevronRight className="h-5 w-5 transition group-open:rotate-90" />
                    </div>
                  </summary>

                  <div className="space-y-5 border-t border-[#ded4e1] p-6">
                    <div>
                      <h4 className="text-sm font-semibold">
                        Pourquoi est-il prescrit ?
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-[#64566d]">
                        {med.indication}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#f3edf7] p-4">
                      <h4 className="mb-3 text-sm font-semibold">
                        Avant l’administration
                      </h4>

                      <Liste items={med.avant} />
                    </div>

                    <div className="rounded-xl bg-[#eaf0ea] p-4">
                      <h4 className="mb-3 text-sm font-semibold">
                        Après l’administration
                      </h4>

                      <Liste items={med.apres} />
                    </div>

                    <div>
                      <h4 className="mb-3 text-sm font-semibold">
                        Effets indésirables
                      </h4>

                      <Liste items={med.effets} />
                    </div>

                    <div className="rounded-xl bg-[#f7e5e8] p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-[#854557]">
                        <AlertTriangle className="h-4 w-4 shrink-0" />
                        Situation à réévaluer
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#854557]">
                        {med.alerte}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold">
                        Enseignement au patient
                      </p>

                      <p className="mt-2 text-sm leading-7 text-[#64566d]">
                        {med.enseignement}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#eee6d8] p-4">
                      <p className="flex items-center gap-2 text-sm font-semibold text-[#78664b]">
                        <Lightbulb className="h-4 w-4" />
                        Astuce de mémorisation
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#78664b]">
                        {med.astuce}
                      </p>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          )}

          <div className="mt-5 rounded-xl bg-[#f3edf7] p-5">
            <p className="text-xs leading-6 text-[#64566d]">
              Ces fiches sont des résumés non exhaustifs.
              Consulte la monographie du produit, les
              ordonnances et les références de ton milieu
              pour les posologies, les contre-indications,
              les modalités d’administration et les
              surveillances spécifiques.
            </p>
          </div>
        </section>

        {/* FLASHCARDS */}

        <section
          id="flashcards"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Mémorise sans relire."
            description="Essaie de répondre aux questions mentalement, puis retourne la carte pour vérifier tes connaissances."
          />

          <div className="mx-auto max-w-3xl">

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#765383]">
                Carte {flashIndex + 1} sur {medicaments.length}
              </p>

              <p className="text-sm font-semibold text-[#4c6855]">
                {flashConnues.length} sur {medicaments.length} maîtrisées selon ton autoévaluation
              </p>
            </div>

            <div className="mb-5 h-2 overflow-hidden rounded-full bg-[#e4d9ed]">
              <div
                className="h-full rounded-full bg-[#789587] transition-all"
                style={{
                  width: `${
                    (flashConnues.length /
                      medicaments.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <button
              type="button"
              aria-pressed={flashRetournee}
              onClick={() =>
                setFlashRetournee(!flashRetournee)
              }
              className={`flex min-h-[360px] w-full flex-col rounded-[28px] p-7 text-left transition-colors sm:p-10 ${
                flashRetournee
                  ? "border border-[#ded4e1] bg-white text-[#33213e]"
                  : "bg-[#493056] text-white"
              }`}
            >
              {!flashRetournee ? (
                <>
                  <Pill
                    className="h-10 w-10 text-[#dfd4ee]"
                    strokeWidth={1.4}
                  />

                  <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                    <p className="text-sm text-[#dfd4ee]">
                      {flashMedicament.commercial}
                    </p>

                    <h3
                      className="mt-3 text-4xl sm:text-5xl"
                      style={serif}
                    >
                      {flashMedicament.nom}
                    </h3>

                    <p className="mt-6 max-w-md text-sm leading-7 text-[#e4d9ed]">
                      Quelle est sa classe ?
                      <br />
                      Quelles surveillances dois-tu effectuer ?
                      <br />
                      Quels sont ses principaux risques ?
                    </p>
                  </div>

                  <p className="text-center text-xs font-semibold text-[#dfd4ee]">
                    Clique pour retourner la carte
                  </p>
                </>
              ) : (
                <>
                  <h3
                    className="text-3xl"
                    style={serif}
                  >
                    {flashMedicament.nom}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#765383]">
                    {flashMedicament.classe}
                  </p>

                  <div className="mt-5">
                    <p className="mb-3 text-sm font-semibold">
                      Avant l’administration
                    </p>

                    <Liste items={flashMedicament.avant} />
                  </div>

                  <div className="mt-5">
                    <p className="mb-3 text-sm font-semibold">
                      Effets indésirables
                    </p>

                    <Liste items={flashMedicament.effets} />
                  </div>

                  <div className="mt-6 rounded-xl bg-[#eee6d8] p-4 text-sm leading-6 text-[#78664b]">
                    {flashMedicament.astuce}
                  </div>

                  <p className="mt-6 text-center text-xs font-semibold text-[#765383]">
                    Clique pour revoir la question
                  </p>
                </>
              )}
            </button>

            <div className="mt-5 flex flex-wrap justify-between gap-3">
              <button
                type="button"
                onClick={() => changerFlashcard(-1)}
                className={secondaryButton}
              >
                <ChevronLeft className="h-4 w-4" />
                Précédente
              </button>

              <button
                type="button"
                onClick={() => changerFlashcard(1)}
                className={secondaryButton}
              >
                Suivante
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {flashRetournee && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlashConnues((anciennes) =>
                      anciennes.filter(
                        (nom) =>
                          nom !== flashMedicament.nom
                      )
                    );

                    changerFlashcard(1);
                  }}
                  className="rounded-xl bg-[#eee6d8] px-5 py-4 text-sm font-semibold text-[#78664b]"
                >
                  À revoir
                </button>

                <button
                  type="button"
                  onClick={memoriserFlashcard}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#dfe9e2] px-5 py-4 text-sm font-semibold text-[#4c6855]"
                >
                  <CheckCircle className="h-4 w-4" />
                  Je connais ce médicament
                </button>
              </div>
            )}

            {flashConnues.length === medicaments.length && (
              <div className="mt-5 rounded-xl bg-[#dfe9e2] p-5 text-center text-sm font-semibold text-[#4c6855]">
                Bravo ! Tu as identifié toutes les cartes comme maîtrisées.
                Continue de les réviser régulièrement.
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setFlashIndex(0);
                setFlashRetournee(false);
                setFlashConnues([]);
              }}
              className="mx-auto mt-5 flex items-center gap-2 text-xs font-semibold text-[#765383]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Recommencer les flashcards
            </button>
          </div>
        </section>

        {/* CHECKLIST */}

        <section
          id="checklist"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Ta checklist de stage."
            description="Simule les vérifications d’une administration médicamenteuse et développe une routine sécuritaire."
          />

          <div className="rounded-2xl bg-[#493056] p-7 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#dfd4ee]">
                  Progression de l’exercice
                </p>

                <p
                  className="mt-2 text-4xl"
                  style={serif}
                >
                  {progressionChecklist} %
                </p>
              </div>

              <p className="text-sm text-[#e4d9ed]">
                {checklist.length} / {totalChecklist} vérifications
              </p>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[#dfe9e2] transition-all"
                style={{
                  width: `${progressionChecklist}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {checklistGroupes.map((groupe) => (
              <article
                key={groupe.titre}
                className={card}
              >
                <h3
                  className="text-2xl"
                  style={serif}
                >
                  {groupe.titre}
                </h3>

                <div className="mt-5 space-y-3">
                  {groupe.items.map((item) => {
                    const checked =
                      checklist.includes(item);

                    return (
                      <label
                        key={item}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm leading-6 transition ${
                          checked
                            ? "border-[#c7d8cc] bg-[#eaf0ea] text-[#4c6855]"
                            : "border-[#e8dfe9] bg-[#fbf9f6] text-[#64566d]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            toggleChecklist(item)
                          }
                          className="mt-1 h-4 w-4 shrink-0 accent-[#4c6855]"
                        />

                        <span>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          {progressionChecklist === 100 && (
            <div
              aria-live="polite"
              className="mt-5 flex items-center gap-3 rounded-xl bg-[#dfe9e2] p-5 text-sm font-semibold text-[#4c6855]"
            >
              <CheckCircle className="h-5 w-5 shrink-0" />
              Exercice terminé ! Ces vérifications doivent
              être adaptées à chaque patient et médicament.
            </div>
          )}

          <button
            type="button"
            onClick={() => setChecklist([])}
            className={`mt-5 ${secondaryButton}`}
          >
            <RotateCcw className="h-4 w-4" />
            Réinitialiser la checklist
          </button>

          {/* LES 10 BONS */}

          <div className="mt-10">
            <h3
              className="text-3xl"
              style={serif}
            >
              Les 10 bons
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              Un repère pédagogique utile qui ne remplace
              pas l’évaluation clinique ni les exigences
              de la norme professionnelle.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {dixBons.map(([titre, description]) => (
                <article
                  key={titre}
                  className="rounded-xl border border-[#ded4e1] bg-white p-5"
                >
                  <CheckCircle className="h-5 w-5 text-[#987ba5]" />

                  <p className="mt-3 text-sm font-semibold">
                    {titre}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-[#64566d]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SIMULATION CLINIQUE */}

        <section
          id="simulation"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Ta tournée médicamenteuse."
            description="Tu prends en charge différents patients hospitalisés. Analyse leur dossier et sélectionne l’intervention la plus appropriée."
          />

          {!quizTermine ? (
            <div className="overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">

              {/* PROGRESSION */}

              <div className="bg-[#493056] p-6 text-white sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold">
                    Situation {questionIndex + 1} sur {situations.length}
                  </p>

                  <p className="text-sm text-[#e4d9ed]">
                    Score : {score} / {nombreReponses}
                  </p>
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-[#dfd4ee] transition-all"
                    style={{
                      width: `${progressionQuiz}%`,
                    }}
                  />
                </div>
              </div>

              <div className="p-5 sm:p-8">
                <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">

                  {/* DOSSIER PATIENT */}

                  <aside className="rounded-2xl bg-[#f3edf7] p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#493056] text-white">
                        <Stethoscope className="h-5 w-5" />
                      </div>

                      <div>
                        <p
                          className="text-2xl"
                          style={serif}
                        >
                          {situation.patient}
                        </p>

                        <p className="text-xs text-[#765383]">
                          {situation.age} · Cas fictif
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-[#64566d]">
                      {situation.contexte}
                    </p>

                    <div className="mt-5 rounded-xl bg-white p-4">
                      <p className="flex items-center gap-2 text-xs font-semibold text-[#765383]">
                        <Pill className="h-4 w-4" />
                        Médicament concerné
                      </p>

                      <p className="mt-2 font-semibold">
                        {situation.medicament}
                      </p>
                    </div>

                    <h3 className="mt-6 text-sm font-semibold">
                      Données cliniques
                    </h3>

                    <div className="mt-3 space-y-2">
                      {situation.donnees.map((donnee) => (
                        <div
                          key={donnee}
                          className="rounded-lg bg-white px-4 py-3 text-sm font-medium"
                        >
                          {donnee}
                        </div>
                      ))}
                    </div>
                  </aside>

                  {/* QUESTION */}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                      Raisonnement clinique
                    </p>

                    <h3
                      className="mt-4 text-2xl leading-tight sm:text-3xl"
                      style={serif}
                    >
                      {situation.question}
                    </h3>

                    <div className="mt-6 space-y-3">
                      {situation.choix.map((choix, index) => {
                        const estCorrect =
                          questionRepondue &&
                          index === situation.bonneReponse;

                        const estIncorrect =
                          questionRepondue &&
                          reponseActuelle === index &&
                          index !== situation.bonneReponse;

                        return (
                          <button
                            key={`${questionIndex}-${index}`}
                            type="button"
                            disabled={questionRepondue}
                            onClick={() =>
                              choisirReponse(index)
                            }
                            className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-7 transition ${
                              estCorrect
                                ? "border-[#91b59d] bg-[#e3efe6] text-[#355941]"
                                : estIncorrect
                                  ? "border-[#d49aa5] bg-[#f7e5e8] text-[#854557]"
                                  : "border-[#ded4e1] bg-[#fbf9f6] text-[#64566d]"
                            } ${
                              !questionRepondue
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

                            {estCorrect && (
                              <CheckCircle className="mt-1 h-5 w-5 shrink-0" />
                            )}

                            {estIncorrect && (
                              <XCircle className="mt-1 h-5 w-5 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* CORRECTION IMMÉDIATE */}

                    {questionRepondue && (
                      <div
                        aria-live="polite"
                        className={`mt-6 rounded-2xl p-6 ${
                          reponseActuelle === situation.bonneReponse
                            ? "bg-[#e3efe6]"
                            : "bg-[#f3edf7]"
                        }`}
                      >
                        <h4 className="flex items-center gap-2 font-semibold">
                          {reponseActuelle === situation.bonneReponse ? (
                            <>
                              <CheckCircle className="h-5 w-5 text-[#4c6855]" />
                              Bonne réponse !
                            </>
                          ) : (
                            <>
                              <BookOpen className="h-5 w-5 text-[#765383]" />
                              Révisons cette situation
                            </>
                          )}
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {situation.explication}
                        </p>

                        <div className="mt-5 rounded-xl bg-white/80 p-4">
                          <p className="flex items-center gap-2 text-xs font-semibold text-[#765383]">
                            <Lightbulb className="h-4 w-4" />
                            Le réflexe à retenir
                          </p>

                          <p className="mt-2 text-sm font-medium leading-6">
                            {situation.reflexe}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 flex flex-wrap justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setQuestionIndex((ancien) =>
                            Math.max(0, ancien - 1)
                          )
                        }
                        disabled={questionIndex === 0}
                        className={secondaryButton}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Précédente
                      </button>

                      <button
                        type="button"
                        onClick={questionSuivante}
                        disabled={!questionRepondue}
                        className={primaryButton}
                      >
                        {questionIndex === situations.length - 1
                          ? "Voir mes résultats"
                          : "Patient suivant"}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (

            /* RÉSULTATS DU QUIZ */

            <div className="overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">
              <div className="bg-[#493056] p-10 text-center text-white">
                <GraduationCap
                  strokeWidth={1.2}
                  className="mx-auto h-14 w-14 text-[#dfd4ee]"
                />

                <h3
                  className="mt-5 text-4xl"
                  style={serif}
                >
                  Simulation terminée.
                </h3>

                <p
                  className="mt-7 text-7xl"
                  style={serif}
                >
                  {pourcentage} %
                </p>

                <p className="mt-3 text-[#dfd4ee]">
                  {score} bonnes réponses sur {situations.length}
                </p>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#e4d9ed]">
                  {pourcentage >= 90
                    ? "Excellent résultat ! Continue de consolider tes réflexes cliniques."
                    : pourcentage >= 70
                      ? "Bonne progression ! Révise les situations où tu as hésité."
                      : "Prends le temps de revoir les explications, puis recommence la simulation."}
                </p>

                <p className="mt-4 text-xs text-[#dfd4ee]">
                  Ce score est éducatif. Il ne constitue pas
                  une évaluation officielle de compétence.
                </p>
              </div>

              <div className="p-6 sm:p-9">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#e4d9ed] p-5 text-center">
                    <p className="text-3xl font-semibold">
                      {situations.length}
                    </p>

                    <p className="mt-2 text-sm">
                      Situations complétées
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#dfe9e2] p-5 text-center text-[#4c6855]">
                    <p className="text-3xl font-semibold">
                      {score}
                    </p>

                    <p className="mt-2 text-sm">
                      Bonnes réponses
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f1dfe2] p-5 text-center text-[#854557]">
                    <p className="text-3xl font-semibold">
                      {situations.length - score}
                    </p>

                    <p className="mt-2 text-sm">
                      Situations à revoir
                    </p>
                  </div>
                </div>

                {erreurs.length > 0 ? (
                  <div className="mt-8">
                    <h4
                      className="text-3xl"
                      style={serif}
                    >
                      Tes notions à consolider
                    </h4>

                    <div className="mt-5 space-y-3">
                      {erreurs.map((item) => (
                        <details
                          key={item.patient}
                          className="rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5"
                        >
                          <summary className="cursor-pointer text-sm font-semibold">
                            {item.medicament} — {item.patient}
                          </summary>

                          <p className="mt-4 text-sm font-semibold">
                            {item.question}
                          </p>

                          <p className="mt-3 text-sm font-medium text-[#4c6855]">
                            Bonne réponse : {item.choix[item.bonneReponse]}
                          </p>

                          <p className="mt-3 text-sm leading-7 text-[#64566d]">
                            {item.explication}
                          </p>

                          <p className="mt-3 text-xs font-semibold text-[#765383]">
                            À retenir : {item.reflexe}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl bg-[#dfe9e2] p-6 text-center text-sm font-semibold text-[#4c6855]">
                    Toutes les situations ont été réussies.
                    Bravo pour ton raisonnement !
                  </div>
                )}

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={recommencerQuiz}
                    className={primaryButton}
                  >
                    <RotateCcw className="h-4 w-4" />
                    Recommencer la simulation
                  </button>

                  <a
                    href="#bibliotheque"
                    className={secondaryButton}
                  >
                    Réviser les médicaments
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* SÉCURITÉ */}

        <section
          id="securite"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Développe tes réflexes de sécurité."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-[#854557] p-7 text-white">
              <AlertTriangle className="h-9 w-9" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Quand faut-il s’arrêter ?
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#f7e5e8]">
                {[
                  "Une ordonnance est ambiguë ou incomplète.",
                  "La dose semble inhabituelle.",
                  "Une allergie ou contre-indication est possible.",
                  "Les paramètres cliniques sont préoccupants.",
                  "Le patient présente une détérioration.",
                  "Le patient refuse le médicament.",
                  "Tu ignores comment administrer le produit de manière sécuritaire.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <AlertTriangle className="mt-1 h-4 w-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/20 pt-5 text-sm font-semibold leading-7">
                Évaluer, clarifier et obtenir l’aide
                nécessaire plutôt que poursuivre une
                administration dont la sécurité est incertaine.
              </p>
            </article>

            <article className={card}>
              <ShieldCheck className="h-9 w-9 text-[#765383]" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Médicaments à haut risque
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#64566d]">
                Certains médicaments peuvent causer des
                préjudices particulièrement graves s’ils
                sont utilisés de façon erronée.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Insulines",
                  "Anticoagulants",
                  "Opioïdes",
                  "Électrolytes IV concentrés",
                  "Antinéoplasiques",
                  "Certains anesthésiques et sédatifs",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-[#f1dfe2] p-4 text-sm font-semibold text-[#854557]"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <p className="mt-5 text-sm leading-7 text-[#64566d]">
                Appliquer les procédures propres au milieu,
                notamment les doubles vérifications
                indépendantes lorsqu’elles sont exigées.
              </p>
            </article>
          </div>

          {/* PARAMÈTRES */}

          <div className={`mt-6 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Tableau express avant ton stage
            </h3>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-[#493056] text-white">
                  <tr>
                    <th className="p-4 font-semibold">
                      Classe
                    </th>

                    <th className="p-4 font-semibold">
                      Paramètres importants
                    </th>

                    <th className="p-4 font-semibold">
                      Risque à reconnaître
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    ["Bêtabloquants", "FC, TA, symptômes", "Bradycardie, hypotension"],
                    ["IECA", "TA, potassium, créatinine", "Hyperkaliémie, angio-œdème"],
                    ["Diurétiques de l’anse", "Poids, diurèse, K+, TA", "Hypokaliémie, hypovolémie"],
                    ["Insulines", "Glycémie, ordonnance, apports", "Hypoglycémie"],
                    ["Opioïdes", "Douleur, respiration, sédation", "Dépression respiratoire"],
                    ["Warfarine", "INR, saignements", "Hémorragie"],
                    ["Apixaban", "Saignements, fonction rénale", "Hémorragie"],
                    ["Digoxine", "FC, rythme, K+, fonction rénale", "Toxicité, arythmie"],
                  ].map(([classe, parametres, risque]) => (
                    <tr
                      key={classe}
                      className="border-b border-[#e8dfe9]"
                    >
                      <td className="p-4 font-semibold">
                        {classe}
                      </td>

                      <td className="p-4 leading-6 text-[#64566d]">
                        {parametres}
                      </td>

                      <td className="p-4 leading-6 text-[#854557]">
                        {risque}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs leading-6 text-[#765383]">
              Il n’existe pas un seuil universel de suspension
              applicable à toutes les ordonnances. Les cibles
              et paramètres doivent être validés selon le
              médicament et la condition du patient.
            </p>
          </div>
        </section>

        {/* CALCULS DE MÉDICAMENTS */}

        <section className="mt-16 rounded-[28px] bg-[#dfd4ee] p-7 sm:p-10">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <Syringe
                className="h-9 w-9"
                strokeWidth={1.5}
              />

              <h2
                className="mt-5 text-4xl"
                style={serif}
              >
                Et si tu pratiquais tes calculs ?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#493056]">
                Poursuis ta préparation avec les exercices
                de calculs de doses, de concentrations,
                de perfusions et le simulateur de Repère PTI.
              </p>
            </div>

            <Link
              href="/calculs"
              className={primaryButton}
            >
              Pratiquer les calculs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* RESSOURCES */}

        <section
          id="references"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Les bonnes références."
            description="Des outils fiables à consulter lorsque tu prépares tes médicaments ou approfondis tes connaissances."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {sources.map((source) => (
              <a
                key={source.lien}
                href={source.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#987ba5] hover:bg-[#f3edf7]"
              >
                <BookOpen className="h-6 w-6 text-[#765383]" />

                <h3
                  className="mt-5 text-2xl"
                  style={serif}
                >
                  {source.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {source.description}
                </p>

                <p className="mt-5 flex items-center gap-2 border-t border-[#ded4e1] pt-4 text-sm font-semibold text-[#765383]">
                  Consulter la référence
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
                Outil pédagogique uniquement
              </p>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Les situations cliniques sont fictives.
                Cette page ne constitue pas une référence
                exhaustive de pharmacologie, une ordonnance
                ou un outil de décision clinique autonome.
                Elle ne remplace pas les monographies,
                le jugement clinique, les protocoles du
                milieu ou la supervision professionnelle.
              </p>

              <p className="mt-3 text-xs leading-6 text-[#765383]">
                La progression des exercices est conservée
                pendant la consultation de cette page
                uniquement. N’inscris aucune information
                réelle concernant un patient.
              </p>
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}