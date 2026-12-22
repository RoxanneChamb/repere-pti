"use client";

import { useState } from "react";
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
  Lightbulb,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  BookOpen,
  RotateCcw,
  ChevronDown,
  ExternalLink,
  XCircle,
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

/* ======================================
   CONCEPTS THÉORIQUES
====================================== */

const concepts = [
  {
    titre: "Donnée clinique",
    description:
      "Information observée, mesurée ou rapportée pendant l’évaluation.",
    exemple:
      "Le patient présente des étourdissements au lever.",
    couleur: "bg-[#e0e8ee] text-[#496675]",
  },
  {
    titre: "Constat d’évaluation",
    description:
      "Problème, besoin ou risque identifié à partir de l’évaluation infirmière.",
    exemple:
      "Risque de chute associé aux étourdissements lors des transferts.",
    couleur: "bg-[#e4d9ed] text-[#493056]",
  },
  {
    titre: "Directive infirmière",
    description:
      "Action particulière déterminée pour assurer le suivi clinique requis.",
    exemple:
      "Accompagner les transferts jusqu’à réévaluation de la tolérance au lever.",
    couleur: "bg-[#dfe9e2] text-[#4c6855]",
  },
  {
    titre: "Ajustement du PTI",
    description:
      "Modification du suivi clinique lorsque la condition du patient évolue.",
    exemple:
      "Cesser la directive d’accompagnement lorsque le suivi particulier n’est plus nécessaire.",
    couleur: "bg-[#eee6d8] text-[#78664b]",
  },
];

const etapesRaisonnement = [
  {
    titre: "Recueillir",
    texte:
      "Identifier les données subjectives, objectives, antécédents, résultats et éléments contextuels.",
    question:
      "Qu’est-ce que je sais de la situation actuelle ?",
  },
  {
    titre: "Analyser",
    texte:
      "Faire des liens entre les symptômes, les traitements, les risques et les changements observés.",
    question:
      "Qu’est-ce qui est significatif pour ce patient ?",
  },
  {
    titre: "Prioriser",
    texte:
      "Reconnaître les problèmes nécessitant une intervention immédiate et ceux exigeant un suivi particulier.",
    question:
      "Qu’est-ce qui mérite mon attention maintenant ?",
  },
  {
    titre: "Déterminer",
    texte:
      "Formuler les constats et les directives nécessaires au suivi clinique individualisé.",
    question:
      "Que doit savoir ou faire l’équipe pour assurer ce suivi ?",
  },
  {
    titre: "Réévaluer",
    texte:
      "Observer les changements et déterminer si le suivi doit être poursuivi, modifié, ajouté ou cessé.",
    question:
      "Les directives sont-elles encore pertinentes ?",
  },
];

const comparaisons = [
  {
    vague: "Surveiller l’état général.",
    precise:
      "Aviser immédiatement l’infirmière si apparition d’une confusion nouvelle, d’une somnolence inhabituelle ou d’une diminution de la capacité à répondre.",
    raison:
      "La directive précise les changements attendus et la personne à aviser.",
  },
  {
    vague: "Prévenir les chutes.",
    precise:
      "Accompagner chaque transfert jusqu’à réévaluation infirmière de la tolérance au lever.",
    raison:
      "Elle indique une action individualisée et le moment où le suivi doit être réévalué.",
  },
  {
    vague: "Surveiller la glycémie.",
    precise:
      "Aviser immédiatement l’infirmière en présence de tremblements, de diaphorèse ou de confusion et mesurer la glycémie selon le contexte et le protocole applicable.",
    raison:
      "Elle établit un lien avec les manifestations de l’hypoglycémie et la conduite attendue.",
  },
  {
    vague: "Favoriser l’alimentation.",
    precise:
      "Maintenir la restriction orale établie jusqu’à la réévaluation de la déglutition et la communication du plan d’alimentation sécuritaire.",
    raison:
      "La directive répond à un problème particulier de sécurité lié à la déglutition.",
  },
];

/* ======================================
   CAS CLINIQUES INTERACTIFS
====================================== */

type Option = {
  texte: string;
  correcte: boolean;
  explication: string;
};

type Phase = {
  titre: string;
  question: string;
  multiple: boolean;
  information?: string;
  options: Option[];
};

type ExemplePTI = {
  constat: string;
  directives: string[];
};

type CasClinique = {
  titre: string;
  patient: string;
  age: string;
  contexte: string;
  antecedents: string[];
  medicaments: string[];
  donnees: string[];
  phases: Phase[];
  modele: ExemplePTI[];
  ajustement: string;
};

function option(
  texte: string,
  correcte: boolean,
  explication: string
): Option {
  return { texte, correcte, explication };
}

const casCliniques: CasClinique[] = [
  {
    titre: "Chirurgie et risque de chute",
    patient: "Mme Gagnon",
    age: "74 ans",
    contexte:
      "Première journée postopératoire après une arthroplastie de la hanche. Habituellement autonome à domicile. Lors de son premier lever, elle présente des étourdissements et doit être raccompagnée en position assise. Ses symptômes diminuent au repos. L’infirmière poursuit son évaluation.",
    antecedents: [
      "Hypertension artérielle",
      "Arthrose de la hanche",
      "Une chute dans la dernière année",
    ],
    medicaments: [
      "Analgésique opioïde PRN",
      "Acétaminophène",
      "Antihypertenseur habituel",
      "Thromboprophylaxie prescrite",
    ],
    donnees: [
      "TA couchée : 126/72 mmHg",
      "TA debout : 96/58 mmHg",
      "Étourdissements lors du lever",
      "Douleur à la mobilisation : 6/10",
      "Besoin d’assistance aux transferts",
      "Pansement propre et sec",
    ],
    phases: [
      {
        titre: "Analyser les données",
        question:
          "Quelles données sont particulièrement pertinentes pour le suivi de la mobilité de cette patiente ?",
        multiple: true,
        options: [
          option(
            "Diminution de la tension artérielle au lever.",
            true,
            "Cette variation est pertinente pour comprendre les symptômes posturaux et le risque lors des déplacements."
          ),
          option(
            "Étourdissements en position debout.",
            true,
            "Les symptômes compromettent la sécurité de la mobilisation."
          ),
          option(
            "Besoin d’assistance aux transferts.",
            true,
            "Cette donnée influence les interventions de sécurité individualisées."
          ),
          option(
            "Pansement propre et sec.",
            false,
            "Cette donnée est pertinente au suivi postopératoire, mais ne contribue pas directement à expliquer le problème de mobilité présenté."
          ),
        ],
      },
      {
        titre: "Déterminer les constats",
        question:
          "Quels constats sont justifiés par cette évaluation et pourraient nécessiter un suivi particulier ?",
        multiple: true,
        options: [
          option(
            "Risque de chute associé aux étourdissements lors des transferts.",
            true,
            "Le risque est appuyé par les symptômes et le besoin d’assistance."
          ),
          option(
            "Douleur postopératoire limitant la mobilisation.",
            true,
            "La douleur affecte directement la récupération et la capacité fonctionnelle."
          ),
          option(
            "Infection confirmée de la plaie chirurgicale.",
            false,
            "Aucune donnée présentée ne confirme une infection."
          ),
          option(
            "Hypoglycémie sévère.",
            false,
            "Aucune donnée glycémique ni autre information ne soutient ce constat."
          ),
        ],
      },
      {
        titre: "Choisir les directives",
        question:
          "Quelles directives sont adaptées aux constats retenus ?",
        multiple: true,
        options: [
          option(
            "Risque de chute : accompagner les transferts jusqu’à réévaluation infirmière de la tolérance au lever.",
            true,
            "La directive précise une mesure de sécurité individualisée."
          ),
          option(
            "Risque de chute : aviser immédiatement l’infirmière si réapparition d’étourdissements, faiblesse ou quasi-chute.",
            true,
            "Elle permet de repérer un changement significatif."
          ),
          option(
            "Douleur : évaluer la douleur liée à la mobilisation avant les activités et réévaluer après les mesures antalgiques selon leur délai d’action.",
            true,
            "Le suivi est relié à la limitation fonctionnelle particulière."
          ),
          option(
            "Laisser la patiente se lever seule pour favoriser son autonomie.",
            false,
            "Cette intervention ne tient pas compte des symptômes et du risque actuel."
          ),
          option(
            "Surveiller tout.",
            false,
            "La formulation est trop imprécise pour guider le suivi clinique."
          ),
        ],
      },
      {
        titre: "Ajuster le PTI",
        information:
          "Le lendemain, après réévaluation et prise en charge, la patiente ne présente plus d’étourdissements. Sa tension demeure stable lors des mobilisations, mais elle nécessite toujours une assistance physique en raison de sa récupération chirurgicale.",
        question:
          "Comment le suivi devrait-il être ajusté ?",
        multiple: false,
        options: [
          option(
            "Retirer systématiquement tout le PTI.",
            false,
            "Certains besoins de suivi particulier peuvent être encore présents."
          ),
          option(
            "Maintenir toutes les directives sans réévaluer leur pertinence.",
            false,
            "Le PTI doit refléter la condition actuelle."
          ),
          option(
            "Réévaluer le constat de chute et adapter les directives aux besoins actuels, notamment l’assistance à la mobilité.",
            true,
            "La résolution des étourdissements ne signifie pas automatiquement que tous les risques ou besoins de suivi sont résolus."
          ),
        ],
      },
    ],
    modele: [
      {
        constat:
          "Risque de chute associé aux étourdissements lors des transferts.",
        directives: [
          "Accompagner chaque transfert jusqu’à réévaluation infirmière de la tolérance au lever.",
          "Aviser immédiatement l’infirmière si étourdissements, faiblesse nouvelle ou quasi-chute.",
        ],
      },
      {
        constat:
          "Douleur postopératoire limitant la mobilisation.",
        directives: [
          "Évaluer la douleur associée à la mobilisation avant les activités.",
          "Réévaluer l’efficacité des mesures antalgiques et leur effet sur la mobilisation.",
        ],
      },
    ],
    ajustement:
      "Réévaluer la pertinence du constat et des mesures relatives aux étourdissements. Maintenir ou adapter les mesures de mobilité nécessaires selon les limitations persistantes.",
  },

  {
    titre: "AVC et déglutition",
    patient: "M. Bouchard",
    age: "69 ans",
    contexte:
      "Hospitalisé à la suite d’un AVC ischémique. Sa condition neurologique est actuellement stable. Un dépistage de la déglutition a révélé une difficulté à avaler. Une restriction orale a été instaurée en attendant l’évaluation spécialisée.",
    antecedents: [
      "Hypertension artérielle",
      "Fibrillation auriculaire",
      "Dyslipidémie",
    ],
    medicaments: [
      "Atorvastatine habituelle",
      "Antihypertenseur habituel",
      "Traitement antithrombotique à réévaluer par l’équipe",
    ],
    donnees: [
      "SpO₂ : 96 % à l’air ambiant",
      "Faiblesse du côté droit",
      "Dysarthrie",
      "Dépistage de déglutition échoué",
      "Déplacements avec assistance",
      "Restriction orale établie",
    ],
    phases: [
      {
        titre: "Analyser les données",
        question:
          "Quelles données doivent guider le suivi de la déglutition et de la mobilité ?",
        multiple: true,
        options: [
          option(
            "Échec du dépistage de la déglutition.",
            true,
            "Ce résultat indique la nécessité d’une prise en charge de la déglutition."
          ),
          option(
            "Faiblesse du côté droit.",
            true,
            "Le déficit moteur influence la sécurité des transferts et des déplacements."
          ),
          option(
            "Restriction orale établie.",
            true,
            "Cette information doit être communiquée clairement à toutes les personnes concernées."
          ),
          option(
            "SpO₂ à 96 % prouvant l’absence de risque d’aspiration.",
            false,
            "Une saturation normale n’exclut pas un risque d’aspiration."
          ),
        ],
      },
      {
        titre: "Déterminer les constats",
        question:
          "Quels constats individualisés sont les plus pertinents ?",
        multiple: true,
        options: [
          option(
            "Pneumonie d’aspiration confirmée.",
            false,
            "Les données ne confirment pas une pneumonie."
          ),
          option(
            "Difficulté de déglutition nécessitant un suivi particulier.",
            true,
            "Le problème est présent et demande des mesures spécifiques."
          ),
          option(
            "Mobilité réduite associée au déficit moteur.",
            true,
            "Le patient nécessite de l’assistance pour se déplacer."
          ),
          option(
            "Hyperglycémie non contrôlée.",
            false,
            "Aucune donnée glycémique ne justifie ce constat."
          ),
        ],
      },
      {
        titre: "Choisir les directives",
        question:
          "Quelles directives correspondent aux besoins actuels ?",
        multiple: true,
        options: [
          option(
            "Déglutition : offrir de petites gorgées d’eau pour vérifier si le patient s’améliore.",
            false,
            "Une reprise orale ne doit pas être effectuée en contradiction avec la restriction et le plan spécialisé."
          ),
          option(
            "Déglutition : maintenir la restriction orale établie, incluant les médicaments oraux, jusqu’à réévaluation et plan sécuritaire.",
            true,
            "La directive communique une mesure particulière essentielle à la sécurité."
          ),
          option(
            "Mobilité : accompagner les transferts selon le niveau d’assistance établi et aviser si diminution nouvelle des capacités motrices.",
            true,
            "La directive concerne la limitation fonctionnelle et les changements significatifs."
          ),
          option(
            "Déglutition : communiquer immédiatement toute difficulté respiratoire ou modification neurologique préoccupante et assurer la prise en charge appropriée.",
            true,
            "Ces modifications nécessitent une évaluation rapide."
          ),
        ],
      },
      {
        titre: "Ajuster le PTI",
        information:
          "L’évaluation spécialisée permet maintenant une reprise de l’alimentation avec une texture individualisée et une supervision déterminée par l’équipe.",
        question:
          "Quelle modification est appropriée ?",
        multiple: false,
        options: [
          option(
            "Maintenir la restriction orale malgré le nouveau plan.",
            false,
            "La directive antérieure doit être réévaluée puisqu’un nouveau plan a été déterminé."
          ),
          option(
            "Cesser la directive de restriction devenue inapplicable et ajouter les directives particulières correspondant au nouveau plan.",
            true,
            "Le suivi est ajusté selon les nouvelles capacités et recommandations cliniques."
          ),
          option(
            "Retirer toutes les mesures liées à la déglutition.",
            false,
            "Le patient nécessite toujours un suivi particulier pendant l’alimentation."
          ),
        ],
      },
    ],
    modele: [
      {
        constat:
          "Difficulté de déglutition nécessitant un suivi particulier.",
        directives: [
          "Maintenir la restriction orale établie jusqu’à communication du plan de déglutition actualisé.",
          "Communiquer rapidement toute modification respiratoire ou neurologique préoccupante.",
        ],
      },
      {
        constat:
          "Mobilité réduite associée au déficit moteur droit.",
        directives: [
          "Accompagner les transferts selon le niveau d’assistance déterminé.",
          "Aviser immédiatement l’infirmière d’une diminution motrice nouvelle ou aggravée.",
        ],
      },
    ],
    ajustement:
      "Cesser la directive de restriction orale lorsqu’elle n’est plus applicable et déterminer les directives particulières nécessaires à l’alimentation sécuritaire selon le plan spécialisé.",
  },

  {
    titre: "Diabète et hypoglycémie",
    patient: "Mme Roy",
    age: "63 ans",
    contexte:
      "Hospitalisée pour une infection urinaire. Elle reçoit de l’insuline selon prescription et présente une diminution de ses apports alimentaires depuis son admission. En matinée, elle devient tremblante et diaphorétique. L’hypoglycémie est prise en charge immédiatement selon le protocole applicable.",
    antecedents: [
      "Diabète de type 2",
      "Hypertension artérielle",
      "Insuffisance rénale chronique",
    ],
    medicaments: [
      "Insuline basale",
      "Insuline rapide selon ordonnance",
      "Antibiotique prescrit",
    ],
    donnees: [
      "Glycémie initiale : 3,1 mmol/L",
      "Tremblements et diaphorèse",
      "Apport alimentaire diminué",
      "Insulinothérapie en cours",
      "Glycémie après traitement : 5,2 mmol/L",
      "Résolution des symptômes",
    ],
    phases: [
      {
        titre: "Analyser les données",
        question:
          "Quels éléments justifient une surveillance particulière après la correction de l’hypoglycémie ?",
        multiple: true,
        options: [
          option(
            "Épisode d’hypoglycémie symptomatique récent.",
            true,
            "Un nouvel épisode peut survenir selon les facteurs de risque persistants."
          ),
          option(
            "Apports alimentaires diminués.",
            true,
            "Les apports peuvent être insuffisants ou variables par rapport au traitement."
          ),
          option(
            "Insulinothérapie en cours.",
            true,
            "La sécurité du traitement doit être réévaluée avec les autres données."
          ),
          option(
            "Glycémie corrigée excluant toute récidive.",
            false,
            "La correction de l’épisode ne garantit pas l’absence de récidive."
          ),
        ],
      },
      {
        titre: "Déterminer les constats",
        question:
          "Quel constat décrit le mieux le besoin actuel de suivi ?",
        multiple: false,
        options: [
          option(
            "Hypoglycémie sévère toujours présente.",
            false,
            "L’épisode a été corrigé dans ce scénario."
          ),
          option(
            "Risque de récidive d’hypoglycémie associé aux apports réduits et à l’insulinothérapie.",
            true,
            "Cette formulation tient compte de la résolution de l’épisode et des facteurs persistants."
          ),
          option(
            "Hyperglycémie persistante.",
            false,
            "Les données ne démontrent pas une hyperglycémie persistante."
          ),
        ],
      },
      {
        titre: "Choisir les directives",
        question:
          "Quelles directives particulières seraient pertinentes ?",
        multiple: true,
        options: [
          option(
            "Rapporter immédiatement à l’infirmière toute réapparition de tremblements, de diaphorèse ou de confusion.",
            true,
            "Permet une réévaluation précoce en cas de récidive possible."
          ),
          option(
            "Documenter les apports alimentaires à chaque repas et signaler les apports insuffisants avant l’insuline prandiale prescrite.",
            true,
            "Cette directive relie les apports au risque particulier identifié."
          ),
          option(
            "Assurer le suivi glycémique supplémentaire déterminé après l’épisode, selon le plan individualisé.",
            true,
            "La surveillance doit tenir compte du risque de récidive."
          ),
          option(
            "Supprimer définitivement toutes les doses d’insuline.",
            false,
            "Une modification non autorisée du traitement ne constitue pas une directive infirmière appropriée."
          ),
        ],
      },
      {
        titre: "Ajuster le PTI",
        information:
          "Après réévaluation médicale du traitement, les apports alimentaires redeviennent habituels. Les glycémies sont stables et aucune récidive n’est observée.",
        question:
          "Quelle décision est appropriée ?",
        multiple: false,
        options: [
          option(
            "Réévaluer le risque et cesser les directives particulières si elles ne sont plus nécessaires, tout en maintenant le suivi diabétique habituel.",
            true,
            "La fin d’un suivi particulier ne signifie pas la fin des soins ou de la surveillance courante."
          ),
          option(
            "Cesser toutes les glycémies et tous les soins liés au diabète.",
            false,
            "Le diabète continue de nécessiter les soins prescrits."
          ),
          option(
            "Conserver le constat indéfiniment sans réévaluation.",
            false,
            "La pertinence du PTI doit être réévaluée lorsque la condition change."
          ),
        ],
      },
    ],
    modele: [
      {
        constat:
          "Risque de récidive d’hypoglycémie associé aux apports alimentaires diminués et à l’insulinothérapie.",
        directives: [
          "Rapporter immédiatement toute réapparition de manifestations compatibles avec une hypoglycémie.",
          "Consigner les apports à chaque repas et communiquer les apports insuffisants avant l’insuline prandiale prescrite.",
          "Assurer le suivi glycémique particulier déterminé à la suite de l’épisode.",
        ],
      },
    ],
    ajustement:
      "Après réévaluation, cesser les directives particulières devenues inutiles si les facteurs de risque ont suffisamment diminué. Maintenir les soins diabétiques habituels.",
  },
];

/* ======================================
   EXERCICES DE RAISONNEMENT
====================================== */

const miniQuestions = [
  {
    question:
      "Tous les patients hospitalisés doivent-ils avoir un PTI ?",
    reponse:
      "Non. Un PTI est requis lorsque l’évaluation infirmière permet d’identifier un besoin particulier de suivi clinique. Les soins habituels peuvent être planifiés et documentés autrement.",
  },
  {
    question:
      "Un patient dont les signes vitaux sont stables et qui reçoit uniquement des soins postopératoires usuels nécessite-t-il automatiquement un PTI ?",
    reponse:
      "Non. Il faut déterminer si des constats ou directives particulières sont nécessaires, plutôt que créer automatiquement un PTI en raison de son hospitalisation.",
  },
  {
    question:
      "Une saturation de 88 % constitue-t-elle un constat complet ?",
    reponse:
      "La saturation est d’abord une donnée clinique. L’évaluation permet de déterminer le problème pertinent. Une hypoxémie présente doit être prise en charge selon sa gravité et ne doit pas être décrite uniquement comme un risque futur.",
  },
  {
    question:
      "Est-ce que « administrer les médicaments prescrits » est une bonne directive de PTI ?",
    reponse:
      "Cette formulation générale ne décrit pas un suivi particulier. Elle relève habituellement des activités courantes de soins. Une directive peut toutefois préciser une surveillance individuelle liée à l’administration d’un traitement.",
  },
  {
    question:
      "Une directive doit-elle toujours contenir une fréquence ?",
    reponse:
      "Non. Une fréquence, une durée ou un moment précis sont indiqués lorsque nécessaires pour permettre l’application correcte de la directive.",
  },
  {
    question:
      "Un constat doit-il toujours être accompagné immédiatement d’une directive ?",
    reponse:
      "Pas nécessairement. Un constat pertinent peut notamment être documenté lorsque le suivi particulier n’a pas encore été déterminé. La démarche clinique doit se poursuivre selon la situation.",
  },
  {
    question:
      "Peut-on inscrire un diagnostic médical au PTI ?",
    reponse:
      "Un diagnostic médical peut être pertinent s’il représente un problème ou un besoin ayant une incidence sur le suivi clinique infirmier. Une simple liste de diagnostics ne suffit pas à constituer un PTI.",
  },
  {
    question:
      "Lorsqu’un problème est résolu, doit-on effacer l’ancien constat ?",
    reponse:
      "Non. Il faut documenter sa cessation ou son ajustement selon l’outil du milieu, en assurant la traçabilité de l’évolution.",
  },
  {
    question:
      "Une étudiante peut-elle ajuster de façon autonome le PTI d’un vrai patient en stage ?",
    reponse:
      "Non. L’étudiante peut exercer son raisonnement, préparer des propositions et les discuter avec l’infirmière responsable, mais l’ajustement du PTI est exclu des activités qu’elle peut exercer à titre d’étudiante.",
  },
  {
    question:
      "Peut-on utiliser le PTI pour remplacer une évaluation urgente ?",
    reponse:
      "Non. Les interventions immédiates nécessaires à la sécurité du patient sont prioritaires. Le PTI sert ensuite à orienter le suivi clinique particulier.",
  },
];

const checklistRevision = [
  "Mon constat repose sur des données significatives.",
  "Le problème nécessite un suivi clinique particulier.",
  "Je distingue un problème présent d’un risque potentiel.",
  "Mes directives sont liées à mes constats.",
  "Les actions demandées sont précises et réalisables.",
  "La fréquence ou le moment sont indiqués lorsque pertinents.",
  "Les personnes concernées peuvent comprendre les directives.",
  "Les changements nécessitant une communication sont précisés.",
  "Je n’ai pas ajouté inutilement tous les soins courants.",
  "Je peux justifier mes décisions à partir du cas clinique.",
];

const ressources = [
  {
    titre: "Plan thérapeutique infirmier — OIIQ",
    description:
      "Les explications officielles sur la détermination du PTI.",
    lien: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
  },
  {
    titre: "Le PTI : de l’évaluation à l’action",
    description:
      "Schémas et outils de réflexion clinique de l’OIIQ.",
    lien: "https://www.oiiq.org/documents/20147/1306047/pti-francais.pdf",
  },
  {
    titre: "Norme de documentation — OIIQ",
    description:
      "Exigences professionnelles relatives à la documentation et au suivi des soins.",
    lien: "https://www.oiiq.org/norme-exercice-documentation",
  },
  {
    titre: "Qui peut ajuster le PTI ?",
    description:
      "Précisions sur le rôle des étudiantes, externes, CEPI et infirmières.",
    lien: "https://www.oiiq.org/pratique-professionnelle/developpement-professionnel/articles-cliniques/-/asset_publisher/QooWe3yldfsp/content/lieux-d-exercice-des-cepi-des-externes-et-des-etudiantes",
  },
  {
    titre: "Exemples de PTI",
    description:
      "Découvre d’autres exemples de constats et de directives.",
    lien: "/ressources/exemple-pti",
  },
  {
    titre: "Évaluation clinique",
    description:
      "Révise ton évaluation avant de déterminer les constats.",
    lien: "/ressources/evaluation-clinique",
  },
];

/* ======================================
   COMPOSANTS
====================================== */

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

/* ======================================
   PAGE PRINCIPALE
====================================== */

export default function PTIPage() {
  const [casIndex, setCasIndex] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);

  const [selections, setSelections] = useState<
    Record<number, number[]>
  >({});

  const [phasesValidees, setPhasesValidees] =
    useState<number[]>([]);

  const [termine, setTermine] = useState(false);

  const [brouillonConstat, setBrouillonConstat] =
    useState("");

  const [brouillonDirectives, setBrouillonDirectives] =
    useState("");

  const [justification, setJustification] =
    useState("");

  const [checklist, setChecklist] = useState<
    number[]
  >([]);

  const cas = casCliniques[casIndex];

  const phase = cas.phases[phaseIndex];

  const choixActuels = selections[phaseIndex] || [];

  const validee =
    phasesValidees.includes(phaseIndex);

  function phaseReussie(index: number) {
    const choisies = selections[index] || [];

    const bonnes = cas.phases[index].options
      .map((item, i) =>
        item.correcte ? i : -1
      )
      .filter((i) => i !== -1);

    return (
      choisies.length === bonnes.length &&
      bonnes.every((i) => choisies.includes(i))
    );
  }

  const score = phasesValidees.filter(
    (index) => phaseReussie(index)
  ).length;

  const progression = Math.round(
    (phasesValidees.length / cas.phases.length) * 100
  );

  const progressionRevision = Math.round(
    (checklist.length / checklistRevision.length) * 100
  );

  function resetAtelier(nouveauCas: number) {
    setCasIndex(nouveauCas);
    setPhaseIndex(0);
    setSelections({});
    setPhasesValidees([]);
    setTermine(false);
    setBrouillonConstat("");
    setBrouillonDirectives("");
    setJustification("");
    setChecklist([]);
  }

  function choisirOption(index: number) {
    if (validee) return;

    setSelections((ancien) => {
      const valeurs = ancien[phaseIndex] || [];

      if (!phase.multiple) {
        return {
          ...ancien,
          [phaseIndex]: [index],
        };
      }

      return {
        ...ancien,
        [phaseIndex]: valeurs.includes(index)
          ? valeurs.filter((i) => i !== index)
          : [...valeurs, index],
      };
    });
  }

  function validerPhase() {
    if (choixActuels.length === 0 || validee) return;

    setPhasesValidees((anciennes) => [
      ...anciennes,
      phaseIndex,
    ]);
  }

  function phaseSuivante() {
    if (!validee) return;

    if (phaseIndex === cas.phases.length - 1) {
      setTermine(true);
    } else {
      setPhaseIndex((ancien) => ancien + 1);
    }
  }

  function toggleChecklist(index: number) {
    setChecklist((ancien) =>
      ancien.includes(index)
        ? ancien.filter((i) => i !== index)
        : [...ancien, index]
    );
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
                <Brain className="h-4 w-4" />
                Raisonnement clinique infirmier
              </p>

              <h1
                className="mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={serif}
              >
                Apprendre à penser
                <span className="block italic">
                  comme une infirmière.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[#493056] sm:text-lg">
                Développe ton raisonnement clinique,
                comprends le plan thérapeutique infirmier
                et apprends à transformer tes observations
                en décisions de suivi pertinentes.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#atelier" className={primary}>
                  Construire un PTI
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a href="#comprendre" className={secondary}>
                  Comprendre les bases
                </a>
              </div>
            </div>

            <aside className="flex flex-col justify-between bg-[#493056] p-8 text-white sm:p-10">
              <Brain
                className="h-20 w-20 text-[#dfd4ee]"
                strokeWidth={1}
              />

              <div className="mt-10">
                <h2
                  className="text-4xl leading-tight"
                  style={serif}
                >
                  Observer.
                  <br />
                  Comprendre.
                  <br />
                  Décider.
                  <br />
                  Réévaluer.
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#e4d9ed]">
                  Le PTI témoigne du raisonnement clinique
                  infirmier et oriente le suivi particulier
                  de la personne.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* NAVIGATION */}

        <nav
          aria-label="Sections de la page"
          className="mt-6 flex flex-wrap gap-2 border-b border-[#ded4e1] pb-6"
        >
          {[
            ["comprendre", "Comprendre"],
            ["raisonnement", "Raisonnement"],
            ["formulation", "Formulation"],
            ["atelier", "Atelier interactif"],
            ["redaction", "Rédaction"],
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
            titre="Qu’est-ce qu’un PTI ?"
            description="Le plan thérapeutique infirmier est un outil de suivi clinique individualisé, et non une simple liste de soins à effectuer."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            <article className={card}>
              <ClipboardList className="h-8 w-8 text-[#765383]" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Ce qu’il contient
              </h3>

              <div className="mt-5">
                <Liste
                  items={[
                    "Des constats d’évaluation infirmière pertinents.",
                    "Des directives particulières nécessaires au suivi clinique.",
                    "Les ajustements requis lorsque la condition évolue.",
                    "Des informations accessibles à l’équipe concernée.",
                  ]}
                />
              </div>
            </article>

            <article className="rounded-2xl bg-[#eee6d8] p-7">
              <AlertTriangle className="h-8 w-8 text-[#78664b]" />

              <h3
                className="mt-5 text-3xl"
                style={serif}
              >
                Ce qu’il ne remplace pas
              </h3>

              <div className="mt-5">
                <Liste
                  items={[
                    "L’évaluation infirmière complète.",
                    "Les notes d’évolution.",
                    "Les ordonnances médicales.",
                    "Les protocoles et soins courants.",
                    "Le plan de soins et l’organisation du travail.",
                  ]}
                />
              </div>
            </article>
          </div>

          <div className="mt-5 rounded-2xl bg-[#493056] p-7 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#dfd4ee]">
              La question centrale
            </p>

            <h3
              className="mt-4 max-w-4xl text-3xl leading-tight sm:text-4xl"
              style={serif}
            >
              Ce patient nécessite-t-il un suivi
              clinique particulier déterminé à partir
              de mon évaluation ?
            </h3>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-white/10 p-5">
                <p className="font-semibold text-[#dfe9e2]">
                  Oui
                </p>

                <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
                  Déterminer ou ajuster les constats
                  et directives pertinents.
                </p>
              </div>

              <div className="rounded-xl bg-white/10 p-5">
                <p className="font-semibold text-[#dfd4ee]">
                  Non
                </p>

                <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
                  Poursuivre les soins et la documentation
                  appropriés sans créer inutilement un PTI.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {concepts.map((concept) => (
              <article
                key={concept.titre}
                className={`rounded-2xl p-6 ${concept.couleur}`}
              >
                <h3
                  className="text-2xl"
                  style={serif}
                >
                  {concept.titre}
                </h3>

                <p className="mt-4 text-sm leading-7">
                  {concept.description}
                </p>

                <div className="mt-5 rounded-xl bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Exemple
                  </p>

                  <p className="mt-2 text-sm leading-6">
                    {concept.exemple}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* RAISONNEMENT */}

        <section
          id="raisonnement"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Du raisonnement à la décision."
            description="Utilise ces cinq étapes pour organiser ta réflexion pendant un stage ou un examen."
          />

          <div className="space-y-4">
            {etapesRaisonnement.map((etape, index) => (
              <article
                key={etape.titre}
                className="flex flex-col gap-5 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:flex-row sm:p-8"
              >
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] text-3xl text-[#493056]"
                  style={serif}
                >
                  {index + 1}
                </div>

                <div className="flex-1">
                  <h3
                    className="text-3xl"
                    style={serif}
                  >
                    {etape.titre}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {etape.texte}
                  </p>

                  <p className="mt-4 rounded-xl bg-[#f3edf7] p-4 text-sm font-semibold text-[#493056]">
                    {etape.question}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FORMULATION */}

        <section
          id="formulation"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Apprends à mieux formuler."
            description="Une directive précise permet à l’équipe de comprendre le suivi particulier attendu."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {comparaisons.map((item) => (
              <article
                key={item.vague}
                className={card}
              >
                <div className="rounded-xl bg-[#f7e5e8] p-5 text-[#854557]">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
                    <XCircle className="h-4 w-4" />
                    Trop vague
                  </p>

                  <p className="mt-3 text-base font-semibold">
                    {item.vague}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-[#e3efe6] p-5 text-[#4c6855]">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
                    <CheckCircle className="h-4 w-4" />
                    Plus précise
                  </p>

                  <p className="mt-3 text-sm font-medium leading-7">
                    {item.precise}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#64566d]">
                  <strong>Pourquoi ?</strong> {item.raison}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ATELIER INTERACTIF */}

        <section
          id="atelier"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="L’atelier PTI."
            description="Choisis un patient, analyse son dossier et construis progressivement son PTI. Chaque étape te permet de vérifier ton raisonnement."
          />

          {/* CHOIX DU PATIENT */}

          <div className="grid gap-4 md:grid-cols-3">
            {casCliniques.map((item, index) => (
              <button
                key={item.titre}
                type="button"
                aria-pressed={casIndex === index}
                onClick={() => {
                  if (casIndex !== index) {
                    resetAtelier(index);
                  }
                }}
                className={`rounded-2xl border p-6 text-left transition ${
                  casIndex === index
                    ? "border-[#493056] bg-[#493056] text-white"
                    : "border-[#ded4e1] bg-white hover:bg-[#f3edf7]"
                }`}
              >
                <Stethoscope className="h-7 w-7" />

                <h3
                  className="mt-5 text-2xl leading-tight"
                  style={serif}
                >
                  {item.titre}
                </h3>

                <p
                  className={`mt-3 text-sm ${
                    casIndex === index
                      ? "text-[#dfd4ee]"
                      : "text-[#765383]"
                  }`}
                >
                  {item.patient} · {item.age}
                </p>

                {casIndex === index && (
                  <p className="mt-4 flex items-center gap-2 text-xs font-semibold">
                    <CheckCircle className="h-4 w-4" />
                    Cas sélectionné
                  </p>
                )}
              </button>
            ))}
          </div>

          <p className="mt-3 text-xs text-[#765383]">
            Changer de patient réinitialise l’exercice et
            l’espace de rédaction.
          </p>

          {/* SIMULATION */}

          <div className="mt-6 overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">

            {!termine ? (
              <>
                <div className="bg-[#493056] p-6 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold">
                      Étape {phaseIndex + 1} sur {cas.phases.length}
                    </p>

                    <p className="text-sm text-[#dfd4ee]">
                      {progression} % complété
                    </p>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-[#dfd4ee] transition-all"
                      style={{
                        width: `${progression}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="grid items-start gap-6 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">

                  {/* DOSSIER */}

                  <aside className="rounded-2xl bg-[#f3edf7] p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#493056] text-white">
                        <Stethoscope className="h-6 w-6" />
                      </div>

                      <div>
                        <h3
                          className="text-2xl"
                          style={serif}
                        >
                          {cas.patient}
                        </h3>

                        <p className="text-xs text-[#765383]">
                          {cas.age} · Dossier fictif
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-[#64566d]">
                      {cas.contexte}
                    </p>

                    <h4 className="mt-6 font-semibold">
                      Antécédents
                    </h4>

                    <div className="mt-3">
                      <Liste items={cas.antecedents} />
                    </div>

                    <h4 className="mt-6 font-semibold">
                      Médication pertinente
                    </h4>

                    <div className="mt-3">
                      <Liste items={cas.medicaments} />
                    </div>

                    <h4 className="mt-6 font-semibold">
                      Données cliniques initiales
                    </h4>

                    <div className="mt-3 space-y-2">
                      {cas.donnees.map((donnee) => (
                        <div
                          key={donnee}
                          className="rounded-xl bg-white p-3.5 text-sm leading-6"
                        >
                          {donnee}
                        </div>
                      ))}
                    </div>
                  </aside>

                  {/* QUESTION */}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                      {phase.titre}
                    </p>

                    {phase.information && (
                      <div className="mt-4 rounded-xl bg-[#eee6d8] p-5">
                        <p className="font-semibold text-[#78664b]">
                          Nouvelle information
                        </p>

                        <p className="mt-2 text-sm leading-7 text-[#78664b]">
                          {phase.information}
                        </p>
                      </div>
                    )}

                    <h3
                      className="mt-4 text-2xl leading-tight sm:text-3xl"
                      style={serif}
                    >
                      {phase.question}
                    </h3>

                    <p className="mt-3 text-xs font-medium text-[#765383]">
                      {phase.multiple
                        ? "Sélectionne toutes les réponses pertinentes."
                        : "Choisis la meilleure réponse."}
                    </p>

                    <div className="mt-6 space-y-3">
                      {phase.options.map((item, index) => {
                        const choisi =
                          choixActuels.includes(index);

                        const correcte =
                          validee && item.correcte;

                        const incorrecte =
                          validee &&
                          choisi &&
                          !item.correcte;

                        return (
                          <div
                            key={`${phaseIndex}-${index}`}
                            className={`overflow-hidden rounded-xl border transition ${
                              correcte
                                ? "border-[#a1c2aa] bg-[#e3efe6]"
                                : incorrecte
                                  ? "border-[#d7a1ac] bg-[#f7e5e8]"
                                  : choisi
                                    ? "border-[#987ba5] bg-[#e4d9ed]"
                                    : "border-[#ded4e1] bg-[#fbf9f6]"
                            }`}
                          >
                            <button
                              type="button"
                              aria-pressed={choisi}
                              disabled={validee}
                              onClick={() =>
                                choisirOption(index)
                              }
                              className="flex w-full items-start gap-3 p-4 text-left text-sm leading-7"
                            >
                              <span
                                className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border ${
                                  phase.multiple
                                    ? "rounded"
                                    : "rounded-full"
                                } ${
                                  choisi
                                    ? "border-[#493056] bg-[#493056] text-white"
                                    : "border-[#b49fbf]"
                                }`}
                              >
                                {choisi && (
                                  <span className="text-xs">
                                    ✓
                                  </span>
                                )}
                              </span>

                              <span className="flex-1">
                                {item.texte}
                              </span>

                              {correcte && (
                                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#4c6855]" />
                              )}

                              {incorrecte && (
                                <XCircle className="mt-1 h-5 w-5 shrink-0 text-[#854557]" />
                              )}
                            </button>

                            {validee && (
                              <div className="border-t border-current/10 px-5 pb-4 pt-3">
                                <p className="text-xs font-semibold">
                                  {item.correcte
                                    ? choisi
                                      ? "Bonne sélection"
                                      : "Réponse pertinente non sélectionnée"
                                    : choisi
                                      ? "Sélection à revoir"
                                      : "Réponse non retenue"}
                                </p>

                                <p className="mt-2 text-sm leading-6 text-[#64566d]">
                                  {item.explication}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* RÉTROACTION */}

                    {validee && (
                      <div
                        aria-live="polite"
                        className="mt-5 rounded-xl bg-[#f3edf7] p-5"
                      >
                        <p className="flex items-center gap-2 font-semibold">
                          {phaseReussie(phaseIndex) ? (
                            <>
                              <CheckCircle className="h-5 w-5 text-[#4c6855]" />
                              Étape réussie !
                            </>
                          ) : (
                            <>
                              <Lightbulb className="h-5 w-5 text-[#765383]" />
                              Une occasion d’apprendre
                            </>
                          )}
                        </p>

                        <p className="mt-2 text-sm leading-7 text-[#64566d]">
                          {phaseReussie(phaseIndex)
                            ? "Tes choix correspondent au corrigé proposé."
                            : "Compare tes choix aux explications avant de poursuivre."}
                        </p>
                      </div>
                    )}

                    {/* ACTIONS */}

                    <div className="mt-6 flex flex-wrap justify-between gap-3">
                      <button
                        type="button"
                        disabled={phaseIndex === 0}
                        onClick={() =>
                          setPhaseIndex((ancien) =>
                            Math.max(0, ancien - 1)
                          )
                        }
                        className={secondary}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                      </button>

                      {!validee ? (
                        <button
                          type="button"
                          disabled={choixActuels.length === 0}
                          onClick={validerPhase}
                          className={primary}
                        >
                          Valider mes choix
                          <CheckCircle className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={phaseSuivante}
                          className={primary}
                        >
                          {phaseIndex === cas.phases.length - 1
                            ? "Voir mon PTI"
                            : "Étape suivante"}

                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </>
            ) : (

              /* RÉSULTATS */

              <>
                <div className="bg-[#493056] p-9 text-center text-white">
                  <GraduationCap
                    className="mx-auto h-14 w-14 text-[#dfd4ee]"
                    strokeWidth={1.2}
                  />

                  <h3
                    className="mt-5 text-4xl"
                    style={serif}
                  >
                    Ton atelier est terminé.
                  </h3>

                  <p
                    className="mt-5 text-6xl"
                    style={serif}
                  >
                    {score} / {cas.phases.length}
                  </p>

                  <p className="mt-3 text-sm text-[#dfd4ee]">
                    Étapes entièrement réussies
                  </p>

                  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#e4d9ed]">
                    Une étape est réussie lorsque toutes
                    les bonnes réponses, et seulement
                    celles-ci, sont sélectionnées.
                    D’autres formulations cliniquement
                    pertinentes peuvent également être valides.
                  </p>
                </div>

                <div className="p-6 sm:p-9">

                  {/* CHOIX ÉTUDIANTE */}

                  <h3
                    className="text-3xl"
                    style={serif}
                  >
                    Tes choix
                  </h3>

                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {[1, 2].map((numero) => (
                      <div
                        key={numero}
                        className="rounded-xl bg-[#f3edf7] p-5"
                      >
                        <p className="font-semibold">
                          {numero === 1
                            ? "Constats sélectionnés"
                            : "Directives sélectionnées"}
                        </p>

                        <div className="mt-4 space-y-3">
                          {(selections[numero] || []).map(
                            (index) => {
                              const item =
                                cas.phases[numero].options[index];

                              return (
                                <div
                                  key={index}
                                  className="flex gap-3 rounded-lg bg-white p-4 text-sm leading-6"
                                >
                                  {item.correcte ? (
                                    <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#4c6855]" />
                                  ) : (
                                    <XCircle className="mt-1 h-4 w-4 shrink-0 text-[#854557]" />
                                  )}

                                  {item.texte}
                                </div>
                              );
                            }
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CORRIGÉ */}

                  <h3
                    className="mt-8 text-3xl"
                    style={serif}
                  >
                    Exemple de PTI corrigé
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    Voici une proposition pédagogique adaptée
                    au dossier initial de {cas.patient}.
                  </p>

                  <div className="mt-6 space-y-4">
                    {cas.modele.map((item, index) => (
                      <article
                        key={item.constat}
                        className="rounded-xl border border-[#ded4e1] p-5"
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#493056] text-xl text-white"
                            style={serif}
                          >
                            {index + 1}
                          </span>

                          <div>
                            <p className="text-xs font-semibold text-[#765383]">
                              Constat
                            </p>

                            <h4 className="mt-2 font-semibold leading-7">
                              {item.constat}
                            </h4>
                          </div>
                        </div>

                        <div className="mt-5 space-y-3">
                          {item.directives.map(
                            (directive, i) => (
                              <div
                                key={directive}
                                className="flex gap-3 rounded-lg bg-[#f3edf7] p-4 text-sm leading-7"
                              >
                                <span className="shrink-0 font-semibold text-[#765383]">
                                  {index + 1}.{i + 1}
                                </span>

                                {directive}
                              </div>
                            )
                          )}
                        </div>
                      </article>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl bg-[#dfe9e2] p-6">
                    <p className="font-semibold text-[#4c6855]">
                      Ajustement selon l’évolution
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#4c6855]">
                      {cas.ajustement}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => resetAtelier(casIndex)}
                      className={primary}
                    >
                      <RotateCcw className="h-4 w-4" />
                      Recommencer ce cas
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        resetAtelier(
                          (casIndex + 1) % casCliniques.length
                        )
                      }
                      className={secondary}
                    >
                      Essayer un autre cas
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* ATELIER DE RÉDACTION */}

        <section
          id="redaction"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="À toi de rédiger."
            description="Pratique la formulation avec tes propres mots, sans avoir recours immédiatement au générateur."
          />

          <div className="rounded-2xl bg-[#e4d9ed] p-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#765383]">
              Cas sélectionné
            </p>

            <h3
              className="mt-2 text-3xl"
              style={serif}
            >
              {cas.patient}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#493056]">
              {cas.contexte}
            </p>

            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-semibold">
                Revoir les données cliniques
              </summary>

              <div className="mt-4 rounded-xl bg-white/70 p-5">
                <Liste items={cas.donnees} />
              </div>
            </details>
          </div>

          <div className={`mt-5 ${card}`}>
            <label
              htmlFor="constat"
              className="block font-semibold"
            >
              Mon constat
            </label>

            <p className="mt-2 text-xs leading-6 text-[#765383]">
              Quel problème ou besoin particulier de suivi
              as-tu identifié ?
            </p>

            <textarea
              id="constat"
              value={brouillonConstat}
              onChange={(event) =>
                setBrouillonConstat(event.target.value)
              }
              placeholder="Formule ton constat ici..."
              rows={3}
              className="mt-3 w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-4 text-sm leading-7 outline-none focus:border-[#987ba5] focus:ring-2 focus:ring-[#e4d9ed]"
            />

            <label
              htmlFor="directives"
              className="mt-6 block font-semibold"
            >
              Mes directives infirmières
            </label>

            <p className="mt-2 text-xs leading-6 text-[#765383]">
              Indique les actions particulières nécessaires
              pour assurer le suivi de ce constat.
            </p>

            <textarea
              id="directives"
              value={brouillonDirectives}
              onChange={(event) =>
                setBrouillonDirectives(event.target.value)
              }
              placeholder="Une directive par ligne..."
              rows={6}
              className="mt-3 w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-4 text-sm leading-7 outline-none focus:border-[#987ba5] focus:ring-2 focus:ring-[#e4d9ed]"
            />

            <label
              htmlFor="justification"
              className="mt-6 block font-semibold"
            >
              Ma justification clinique
            </label>

            <p className="mt-2 text-xs leading-6 text-[#765383]">
              Explique pourquoi tu as choisi ce constat
              et ces directives. Cette justification est
              destinée à l’exercice pédagogique.
            </p>

            <textarea
              id="justification"
              value={justification}
              onChange={(event) =>
                setJustification(event.target.value)
              }
              placeholder="Quelles données soutiennent mes décisions ?"
              rows={4}
              className="mt-3 w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-4 text-sm leading-7 outline-none focus:border-[#987ba5] focus:ring-2 focus:ring-[#e4d9ed]"
            />

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setBrouillonConstat("");
                  setBrouillonDirectives("");
                  setJustification("");
                  setChecklist([]);
                }}
                className={secondary}
              >
                <RotateCcw className="h-4 w-4" />
                Effacer mon brouillon
              </button>

              <Link
                href="/corriger"
                className={primary}
              >
                Accéder au correcteur PTI
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <p className="mt-4 text-xs leading-6 text-[#765383]">
              Le brouillon reste sur cette page pendant
              ta consultation. Il n’est pas automatiquement
              transmis au correcteur ni enregistré dans ton
              compte. Utilise uniquement les cas fictifs.
            </p>

            <details className="mt-6 rounded-xl bg-[#f3edf7] p-5">
              <summary className="cursor-pointer font-semibold">
                Comparer avec une proposition de corrigé
              </summary>

              <div className="mt-5 space-y-5">
                {cas.modele.map((item) => (
                  <div
                    key={item.constat}
                    className="rounded-xl bg-white p-5"
                  >
                    <p className="font-semibold">
                      {item.constat}
                    </p>

                    <div className="mt-4">
                      <Liste items={item.directives} />
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>

          {/* AUTOÉVALUATION */}

          <div className={`mt-5 ${card}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3
                className="text-3xl"
                style={serif}
              >
                Vérifie ton propre PTI
              </h3>

              <span className="rounded-full bg-[#e4d9ed] px-4 py-2 text-sm font-semibold">
                {progressionRevision} %
              </span>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e4d9ed]">
              <div
                className="h-full rounded-full bg-[#789587] transition-all"
                style={{
                  width: `${progressionRevision}%`,
                }}
              />
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {checklistRevision.map((item, index) => (
                <label
                  key={item}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
                    checklist.includes(index)
                      ? "border-[#c7d8cc] bg-[#eaf0ea] text-[#4c6855]"
                      : "border-[#ded4e1] bg-[#fbf9f6] text-[#64566d]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checklist.includes(index)}
                    onChange={() => toggleChecklist(index)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#4c6855]"
                  />

                  {item}
                </label>
              ))}
            </div>

            {progressionRevision === 100 && (
              <div
                aria-live="polite"
                className="mt-5 rounded-xl bg-[#dfe9e2] p-4 text-sm font-semibold text-[#4c6855]"
              >
                Autoévaluation complétée ! Compare maintenant
                ta formulation avec le corrigé et discute
                de ton raisonnement avec ton enseignante.
              </div>
            )}

            <p className="mt-4 text-xs leading-6 text-[#765383]">
              La checklist représente ton autoévaluation.
              Elle ne valide pas automatiquement la qualité
              clinique du texte rédigé.
            </p>
          </div>
        </section>

        {/* RÉVISION */}

        <section
          id="revision"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Prête pour ton examen ?"
            description="Essaie de répondre avant d’ouvrir les explications."
          />

          <div className="space-y-3">
            {miniQuestions.map((item, index) => (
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
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <Lightbulb className="h-5 w-5 text-[#765383]" />
                    Explication
                  </p>

                  <p className="mt-3 text-sm leading-8 text-[#64566d]">
                    {item.reponse}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ERREURS FRÉQUENTES */}

        <section className="mt-16 rounded-[28px] bg-[#854557] p-8 text-white sm:p-10">
          <AlertTriangle className="h-9 w-9" />

          <h2
            className="mt-5 text-4xl"
            style={serif}
          >
            Les erreurs à éviter.
          </h2>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {[
              "Confondre une donnée avec un constat.",
              "Décrire un problème présent uniquement comme un risque futur.",
              "Écrire des directives générales et imprécises.",
              "Inscrire tous les antécédents sans lien avec le suivi particulier.",
              "Ajouter des fréquences arbitraires.",
              "Oublier les changements nécessitant une communication.",
              "Recopier les ordonnances sans déterminer le suivi infirmier.",
              "Maintenir des directives qui ne sont plus pertinentes.",
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-white/10 p-4 text-sm leading-7"
              >
                <XCircle className="mt-1 h-5 w-5 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* OUTILS REPÈRE PTI */}

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-[24px] bg-[#dfd4ee] p-7 sm:p-9">
            <FileText className="h-9 w-9 text-[#493056]" />

            <h2
              className="mt-5 text-4xl"
              style={serif}
            >
              Construis ton PTI.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#493056]">
              Utilise le générateur éducatif pour comparer
              différentes possibilités de constats et de
              directives infirmières.
            </p>

            <Link
              href="/generer"
              className={`mt-6 ${primary}`}
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          <article className="rounded-[24px] bg-[#493056] p-7 text-white sm:p-9">
            <GraduationCap className="h-9 w-9 text-[#dfd4ee]" />

            <h2
              className="mt-5 text-4xl"
              style={serif}
            >
              Améliore ton raisonnement.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#e4d9ed]">
              Obtiens une rétroaction éducative sur ton PTI
              et apprends à identifier les éléments à
              améliorer.
            </p>

            <Link
              href="/corriger"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#493056] transition hover:bg-[#dfd4ee]"
            >
              Corriger mon PTI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </section>

        {/* RÉFÉRENCES */}

        <section
          id="references"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Les références essentielles."
            description="Approfondis ta compréhension à partir des outils officiels et des autres ressources de Repère PTI."
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ressources.map((item) => {
              const externe =
                item.lien.startsWith("https://");

              return (
                <a
                  key={item.lien}
                  href={item.lien}
                  target={externe ? "_blank" : undefined}
                  rel={
                    externe
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#987ba5] hover:bg-[#f3edf7]"
                >
                  <BookOpen className="h-6 w-6 text-[#765383]" />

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
                    Consulter
                    {externe ? (
                      <ExternalLink className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </p>
                </a>
              );
            })}
          </div>
        </section>

        {/* AVERTISSEMENT */}

        <footer className="mt-12 rounded-2xl border border-[#ded4e1] bg-white p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <h2 className="font-semibold">
                Une démarche éducative
              </h2>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Tous les dossiers sont fictifs. Les
                propositions de PTI sont des exemples
                pédagogiques et ne constituent pas des
                directives applicables à de vrais patients.
                Cette page ne remplace pas les normes
                professionnelles, les protocoles, les
                ordonnances ou la supervision clinique.
              </p>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Les étudiantes peuvent pratiquer la formulation
                du PTI et discuter de leurs propositions avec
                l’infirmière responsable. Elles ne peuvent pas
                ajuster de façon autonome le PTI au dossier
                clinique d’un patient.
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