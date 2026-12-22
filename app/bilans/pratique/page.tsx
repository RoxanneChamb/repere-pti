"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  AlertTriangle,
  ClipboardList,
  HeartPulse,
  CheckCircle,
  XCircle,
  Stethoscope,
  ShieldCheck,
  ExternalLink,
  RefreshCw,
  MessageSquare,
  BookOpen,
  UserRound,
} from "lucide-react";

type Classification =
  | "Bas"
  | "Dans le repère"
  | "Élevé";

type Resultat = {
  nom: string;
  actuel: string;
  precedent: string;
  reference: string;
  classe: Classification;
  explication: string;
};

type Choix = {
  texte: string;
  correct: boolean;
  raison: string;
  essentiel?: boolean;
};

type CasClinique = {
  id: string;
  titre: string;
  unite: string;
  patient: string;
  age: number;
  motif: string;
  contexte: string;
  antecedents: string[];
  medicaments: string[];
  allergies: string;
  vitaux: {
    nom: string;
    valeur: string;
  }[];
  observations: string[];
  bilans: Resultat[];
  priorites: Choix[];
  actions: Choix[];
  evolution: string;
  reevaluation: Choix[];
  saer: {
    situation: string;
    antecedents: string;
    evaluation: string;
    recommandation: string;
  };
  retenir: string;
  source: string;
};

// CONSTRUCTEUR DE CHOIX

function choix(
  texte: string,
  correct: boolean,
  raison: string,
  essentiel = false
): Choix {
  return {
    texte,
    correct,
    raison,
    essentiel,
  };
}

// BANQUE DE CAS CLINIQUES

const casCliniques: CasClinique[] = [

  // CAS 1

  {
    id: "cardio",
    titre: "Une faiblesse inhabituelle",
    unite: "Médecine · Cardiologie",
    patient: "Mme Lavoie",
    age: 72,
    motif: "Décompensation d’insuffisance cardiaque",
    contexte:
      "Mme Lavoie est hospitalisée depuis deux jours. Elle reçoit un traitement diurétique. Ce matin, elle dit se sentir plus faible et rapporte des palpitations nouvelles.",
    antecedents: [
      "Insuffisance cardiaque",
      "Hypertension artérielle",
      "Dyslipidémie",
    ],
    medicaments: [
      "Furosémide IV prescrit",
      "Ramipril",
      "Métoprolol",
      "Atorvastatine",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "106/64 mmHg" },
      { nom: "FC", valeur: "108/min" },
      { nom: "FR", valeur: "22/min" },
      { nom: "SpO₂", valeur: "95 % à l’air ambiant" },
      { nom: "Température", valeur: "36,8 °C" },
      { nom: "Douleur", valeur: "0/10" },
    ],
    observations: [
      "Faiblesse musculaire nouvelle.",
      "Palpitations intermittentes.",
      "Diurèse importante depuis le début du diurétique.",
      "Diminution des œdèmes aux chevilles.",
      "Patiente consciente et orientée.",
    ],
    bilans: [
      {
        nom: "Potassium",
        actuel: "2,9 mmol/L",
        precedent: "4,0 mmol/L",
        reference: "3,5–5,2 mmol/L",
        classe: "Bas",
        explication:
          "Le potassium est diminué. Le traitement diurétique peut contribuer aux pertes et l’anomalie est pertinente devant les palpitations.",
      },
      {
        nom: "Magnésium",
        actuel: "0,65 mmol/L",
        precedent: "0,82 mmol/L",
        reference: "0,73–1,00 mmol/L",
        classe: "Bas",
        explication:
          "Une hypomagnésémie peut aggraver les perturbations électriques cardiaques et contribuer à une hypokaliémie persistante.",
      },
      {
        nom: "Sodium",
        actuel: "138 mmol/L",
        precedent: "139 mmol/L",
        reference: "135–145 mmol/L",
        classe: "Dans le repère",
        explication:
          "Le sodium est dans l’intervalle fourni.",
      },
      {
        nom: "Créatinine",
        actuel: "83 µmol/L",
        precedent: "76 µmol/L",
        reference: "47–87 µmol/L",
        classe: "Dans le repère",
        explication:
          "La créatinine demeure dans l’intervalle fourni, mais sa tendance doit être considérée avec le bilan liquidien.",
      },
    ],
    priorites: [
      choix(
        "Poursuivre la mobilisation sans évaluation supplémentaire.",
        false,
        "La faiblesse et les palpitations nécessitent une évaluation avant la mobilisation."
      ),
      choix(
        "Évaluer rapidement l’état cardiovasculaire et le risque de trouble du rythme.",
        true,
        "Les symptômes nouveaux et les anomalies du potassium et du magnésium rendent cette priorité pertinente."
      ),
      choix(
        "Effectuer uniquement l’enseignement concernant le régime faible en sodium.",
        false,
        "L’enseignement est utile, mais ne répond pas à la priorité immédiate."
      ),
    ],
    actions: [
      choix(
        "Aviser rapidement l’infirmière responsable et l’équipe selon les procédures.",
        true,
        "Une anomalie électrolytique symptomatique nécessite une communication rapide.",
        true
      ),
      choix(
        "Évaluer les palpitations, les signes vitaux et le rythme cardiaque; obtenir un ECG selon les directives.",
        true,
        "Il faut rechercher une perturbation cardiovasculaire.",
        true
      ),
      choix(
        "Vérifier les doses de diurétiques reçues, la diurèse et les autres résultats électrolytiques.",
        true,
        "Ces données contribuent à identifier le contexte des pertes électrolytiques."
      ),
      choix(
        "Administrer un supplément de potassium sans ordonnance ni protocole applicable.",
        false,
        "La supplémentation doit respecter les ordonnances et les règles de sécurité du milieu."
      ),
      choix(
        "Surveiller la réponse aux interventions prescrites et les résultats de contrôle.",
        true,
        "La réévaluation permet d’identifier une amélioration ou une détérioration."
      ),
      choix(
        "Attendre le prochain bilan de routine avant d’aviser.",
        false,
        "Les manifestations nouvelles justifient une évaluation et une communication sans attendre."
      ),
    ],
    evolution:
      "L’équipe est avisée. Pendant la surveillance, Mme Lavoie rapporte des étourdissements et son pouls devient irrégulier à 128/min.",
    reevaluation: [
      choix(
        "Considérer que la situation est résolue puisque l’équipe a déjà été avisée.",
        false,
        "Une communication précédente ne dispense pas de signaler une détérioration nouvelle."
      ),
      choix(
        "Réévaluer immédiatement, solliciter de l’aide et activer les ressources d’urgence selon le protocole.",
        true,
        "La nouvelle irrégularité du pouls et les étourdissements constituent une détérioration préoccupante."
      ),
      choix(
        "Inviter la patiente à marcher pour vérifier sa tolérance.",
        false,
        "La mobilisation est inappropriée devant cette instabilité possible."
      ),
    ],
    saer: {
      situation:
        "Mme Lavoie, 72 ans, présente des palpitations et une faiblesse nouvelle.",
      antecedents:
        "Hospitalisée pour insuffisance cardiaque, sous furosémide IV.",
      evaluation:
        "Potassium 2,9 mmol/L et magnésium 0,65 mmol/L. Le pouls est maintenant irrégulier à 128/min avec étourdissements.",
      recommandation:
        "Je demande une évaluation immédiate et les directives appropriées. Je poursuis la surveillance rapprochée et sollicite l’aide nécessaire.",
    },
    retenir:
      "Faire les liens entre diurétiques, électrolytes et manifestations cardiovasculaires. Ne jamais se fier uniquement à la valeur du laboratoire.",
    source: "https://medlineplus.gov/lab-tests/potassium-blood-test/",
  },

  // CAS 2

  {
    id: "diabete",
    titre: "Un malaise avant le dîner",
    unite: "Médecine · Endocrinologie",
    patient: "M. Gagnon",
    age: 64,
    motif: "Hospitalisation pour pneumonie",
    contexte:
      "M. Gagnon est diabétique de type 2. Il a reçu son insuline prandiale prescrite, mais n’a finalement mangé qu’une petite partie de son repas. Il devient tremblant, pâle et diaphorétique.",
    antecedents: [
      "Diabète de type 2",
      "Hypertension artérielle",
      "Hypoglycémie antérieure",
    ],
    medicaments: [
      "Insuline glargine",
      "Insuline lispro prandiale",
      "Ceftriaxone prescrite",
      "Amlodipine",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "126/74 mmHg" },
      { nom: "FC", valeur: "110/min" },
      { nom: "FR", valeur: "20/min" },
      { nom: "SpO₂", valeur: "95 %" },
      { nom: "Température", valeur: "37,4 °C" },
      { nom: "Glycémie", valeur: "3,1 mmol/L" },
    ],
    observations: [
      "Tremblements et diaphorèse.",
      "Patient conscient et orienté.",
      "Déglutition intacte à l’évaluation.",
      "Faible apport alimentaire.",
      "Insuline prandiale reçue avant le repas.",
    ],
    bilans: [
      {
        nom: "Glycémie capillaire",
        actuel: "3,1 mmol/L",
        precedent: "6,8 mmol/L",
        reference: "Seuil d’hypoglycémie : < 4,0 mmol/L",
        classe: "Bas",
        explication:
          "La glycémie est sous le seuil d’hypoglycémie et des symptômes concordants sont présents.",
      },
      {
        nom: "Potassium",
        actuel: "4,1 mmol/L",
        precedent: "4,2 mmol/L",
        reference: "3,5–5,2 mmol/L",
        classe: "Dans le repère",
        explication:
          "Le potassium est dans l’intervalle fourni.",
      },
      {
        nom: "Créatinine",
        actuel: "94 µmol/L",
        precedent: "91 µmol/L",
        reference: "62–112 µmol/L",
        classe: "Dans le repère",
        explication:
          "La créatinine se situe dans l’intervalle du scénario.",
      },
    ],
    priorites: [
      choix(
        "Traiter l’hypoglycémie selon le protocole applicable et réévaluer.",
        true,
        "La glycémie basse associée aux symptômes nécessite une intervention rapide."
      ),
      choix(
        "Attendre le prochain résultat d’HbA1c.",
        false,
        "L’HbA1c ne permet pas de prendre en charge cet épisode aigu."
      ),
      choix(
        "Administrer de l’insuline supplémentaire.",
        false,
        "Cela pourrait aggraver l’hypoglycémie."
      ),
    ],
    actions: [
      choix(
        "Évaluer l’état de conscience et la capacité à avaler.",
        true,
        "Ces éléments déterminent la sécurité de la voie d’administration.",
        true
      ),
      choix(
        "Appliquer le protocole d’hypoglycémie avec l’infirmière responsable.",
        true,
        "Le choix du traitement dépend notamment de l’état clinique et du protocole.",
        true
      ),
      choix(
        "Contrôler la glycémie après l’intervention au délai du protocole.",
        true,
        "Il faut vérifier que l’hypoglycémie est corrigée et rechercher une récidive."
      ),
      choix(
        "Laisser le patient seul jusqu’à ce que les tremblements cessent.",
        false,
        "Une détérioration neurologique est possible."
      ),
      choix(
        "Vérifier l’insuline reçue, les apports alimentaires et communiquer la situation.",
        true,
        "Ces renseignements contribuent à prévenir une récidive."
      ),
      choix(
        "Encourager le patient à faire de l’exercice immédiatement.",
        false,
        "L’activité physique peut aggraver une hypoglycémie non corrigée."
      ),
    ],
    evolution:
      "Après l’intervention prévue au protocole et la réévaluation, la glycémie est maintenant à 4,8 mmol/L. Les tremblements ont cessé et le patient est alerte.",
    reevaluation: [
      choix(
        "Conclure que toute surveillance supplémentaire est inutile.",
        false,
        "Une récidive demeure possible selon l’insuline active et les apports."
      ),
      choix(
        "Administrer automatiquement une dose supplémentaire d’insuline.",
        false,
        "Une dose supplémentaire sans indication ou ordonnance adaptée pourrait provoquer une récidive."
      ),
      choix(
        "Vérifier les apports, poursuivre la surveillance selon le protocole et communiquer l’épisode.",
        true,
        "La prévention d’une récidive demeure importante après la correction."
      ),
    ],
    saer: {
      situation:
        "M. Gagnon, 64 ans, a présenté une hypoglycémie symptomatique à 3,1 mmol/L.",
      antecedents:
        "Diabète de type 2 sous insuline. Insuline prandiale reçue, avec faible apport alimentaire.",
      evaluation:
        "Tremblements et diaphorèse initialement. Après intervention selon le protocole, glycémie à 4,8 mmol/L et symptômes résolus.",
      recommandation:
        "Poursuivre la surveillance selon le protocole et valider le plan concernant les apports et les prochaines administrations d’insuline.",
    },
    retenir:
      "Toujours faire le lien entre l’insuline administrée, la glycémie, le moment du repas et les apports réels.",
    source:
      "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/hypoglycemia",
  },

  // CAS 3

  {
    id: "sepsis",
    titre: "Une confusion nouvelle",
    unite: "Médecine · Infectiologie",
    patient: "Mme Tremblay",
    age: 78,
    motif: "Infection urinaire",
    contexte:
      "Mme Tremblay est hospitalisée depuis la veille. Habituellement autonome et orientée, elle est maintenant confuse, frissonne et répond plus lentement aux questions.",
    antecedents: [
      "Diabète de type 2",
      "Hypertension",
      "Infections urinaires antérieures",
    ],
    medicaments: [
      "Antibiothérapie IV prescrite",
      "Metformine à domicile",
      "Amlodipine",
      "Acétaminophène au besoin",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "86/48 mmHg" },
      { nom: "FC", valeur: "124/min" },
      { nom: "FR", valeur: "30/min" },
      { nom: "SpO₂", valeur: "93 % à l’air ambiant" },
      { nom: "Température", valeur: "39,1 °C" },
      { nom: "Conscience", valeur: "Confusion nouvelle" },
    ],
    observations: [
      "Détérioration rapide de l’état général.",
      "Frissons et peau moite.",
      "Confusion inhabituelle.",
      "Diminution de la diurèse.",
      "Infection urinaire connue.",
    ],
    bilans: [
      {
        nom: "Leucocytes",
        actuel: "18,5 × 10⁹/L",
        precedent: "12,0 × 10⁹/L",
        reference: "4,0–11,0 × 10⁹/L",
        classe: "Élevé",
        explication:
          "Une leucocytose est présente et doit être interprétée avec le contexte infectieux.",
      },
      {
        nom: "Lactate",
        actuel: "4,1 mmol/L",
        precedent: "1,6 mmol/L",
        reference: "0,5–2,2 mmol/L",
        classe: "Élevé",
        explication:
          "Le lactate élevé associé à l’hypotension et à la détérioration clinique fait craindre une atteinte de la perfusion.",
      },
      {
        nom: "Créatinine",
        actuel: "148 µmol/L",
        precedent: "72 µmol/L",
        reference: "47–87 µmol/L",
        classe: "Élevé",
        explication:
          "L’augmentation importante par rapport au résultat précédent évoque une atteinte rénale aiguë possible.",
      },
      {
        nom: "Plaquettes",
        actuel: "125 × 10⁹/L",
        precedent: "210 × 10⁹/L",
        reference: "150–400 × 10⁹/L",
        classe: "Bas",
        explication:
          "La diminution des plaquettes constitue une anomalie supplémentaire à considérer dans ce contexte.",
      },
    ],
    priorites: [
      choix(
        "Effectuer l’enseignement sur la prévention des infections urinaires.",
        false,
        "La patiente présente actuellement des signes d’instabilité."
      ),
      choix(
        "Administrer uniquement l’antipyrétique prescrit et attendre.",
        false,
        "La fièvre n’est pas le seul problème. L’hypotension et la confusion sont particulièrement préoccupantes."
      ),
      choix(
        "Reconnaître une détérioration compatible avec un sepsis possible et demander une prise en charge urgente.",
        true,
        "L’infection connue, l’hypotension, la tachypnée et la confusion nécessitent une intervention urgente."
      ),
    ],
    actions: [
      choix(
        "Solliciter immédiatement l’aide de l’infirmière responsable et activer les ressources d’urgence selon le milieu.",
        true,
        "La situation est potentiellement grave et nécessite une prise en charge immédiate.",
        true
      ),
      choix(
        "Évaluer les fonctions vitales, la perfusion et l’état neurologique.",
        true,
        "Ces données permettent de caractériser l’instabilité et son évolution.",
        true
      ),
      choix(
        "Attendre une nouvelle CRP avant de communiquer avec l’équipe.",
        false,
        "L’instabilité clinique justifie une prise en charge sans attendre un autre résultat."
      ),
      choix(
        "Collaborer aux interventions de prise en charge du sepsis selon les ordonnances et le protocole.",
        true,
        "Le traitement doit être rapide et coordonné."
      ),
      choix(
        "Surveiller la diurèse, les signes vitaux et la réponse clinique.",
        true,
        "La perfusion et l’évolution des fonctions organiques sont particulièrement importantes."
      ),
      choix(
        "Faire marcher la patiente pour vérifier son autonomie.",
        false,
        "L’état hémodynamique rend cette mobilisation dangereuse."
      ),
    ],
    evolution:
      "Malgré les premières interventions de l’équipe, la TA demeure à 82/46 mmHg. La patiente devient somnolente et sa perfusion périphérique se détériore.",
    reevaluation: [
      choix(
        "Communiquer immédiatement la persistance de l’instabilité et poursuivre la prise en charge urgente avec l’équipe.",
        true,
        "L’hypotension persistante et la diminution de vigilance signalent une détérioration majeure."
      ),
      choix(
        "Attendre le prochain changement de quart.",
        false,
        "Cette situation ne peut pas être reportée."
      ),
      choix(
        "Conclure que la somnolence est attribuable à l’âge.",
        false,
        "Une altération nouvelle de l’état de conscience est un signe d’alarme."
      ),
    ],
    saer: {
      situation:
        "Mme Tremblay, hospitalisée pour infection urinaire, présente une instabilité hémodynamique et neurologique.",
      antecedents:
        "78 ans, diabète de type 2, antibiothérapie IV prescrite.",
      evaluation:
        "TA maintenant 82/46 mmHg, tachycardie, tachypnée, somnolence, lactate 4,1 mmol/L et créatinine augmentée.",
      recommandation:
        "Je demande une prise en charge immédiate pour détérioration compatible avec un sepsis ou un état de choc possible.",
    },
    retenir:
      "Devant une infection et une détérioration multisystémique, la rapidité de reconnaissance et de communication est essentielle.",
    source:
      "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026",
  },

  // CAS 4

  {
    id: "renal",
    titre: "Des reins en difficulté",
    unite: "Médecine · Néphrologie",
    patient: "M. Bouchard",
    age: 68,
    motif: "Vomissements et déshydratation",
    contexte:
      "M. Bouchard présente des vomissements depuis trois jours et boit peu. Il rapporte une diminution importante de ses urines. Ses résultats sanguins se sont détériorés depuis son admission.",
    antecedents: [
      "Hypertension artérielle",
      "Diabète de type 2",
      "Arthrose",
    ],
    medicaments: [
      "Ramipril à domicile",
      "Hydrochlorothiazide",
      "Metformine",
      "Ibuprofène pris à domicile",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "96/60 mmHg" },
      { nom: "FC", valeur: "105/min" },
      { nom: "FR", valeur: "20/min" },
      { nom: "SpO₂", valeur: "97 %" },
      { nom: "Température", valeur: "36,7 °C" },
      { nom: "Poids", valeur: "78 kg" },
    ],
    observations: [
      "Muqueuses sèches.",
      "Apports liquidiens diminués.",
      "Urines peu abondantes : 150 mL en 8 heures.",
      "Faiblesse générale.",
      "Prise récente d’AINS rapportée.",
    ],
    bilans: [
      {
        nom: "Créatinine",
        actuel: "184 µmol/L",
        precedent: "85 µmol/L",
        reference: "62–112 µmol/L",
        classe: "Élevé",
        explication:
          "La hausse de créatinine associée à la diminution de diurèse est préoccupante pour une atteinte rénale aiguë.",
      },
      {
        nom: "Potassium",
        actuel: "5,8 mmol/L",
        precedent: "4,2 mmol/L",
        reference: "3,5–5,2 mmol/L",
        classe: "Élevé",
        explication:
          "Une diminution de l’élimination rénale et certains médicaments peuvent contribuer à l’hyperkaliémie.",
      },
      {
        nom: "Sodium",
        actuel: "147 mmol/L",
        precedent: "140 mmol/L",
        reference: "135–145 mmol/L",
        classe: "Élevé",
        explication:
          "Le sodium augmenté peut être compatible avec un déficit relatif en eau.",
      },
      {
        nom: "Hémoglobine",
        actuel: "163 g/L",
        precedent: "145 g/L",
        reference: "130–180 g/L",
        classe: "Dans le repère",
        explication:
          "L’Hb demeure dans l’intervalle fourni. L’augmentation peut notamment être associée à l’hémoconcentration.",
      },
    ],
    priorites: [
      choix(
        "Considérer une atteinte rénale aiguë possible avec hyperkaliémie et demander une évaluation rapide.",
        true,
        "La tendance de créatinine, l’oligurie et le potassium élevé doivent être évalués ensemble."
      ),
      choix(
        "Encourager uniquement une alimentation riche en potassium.",
        false,
        "Le patient présente déjà une hyperkaliémie."
      ),
      choix(
        "Conclure à une insuffisance rénale chronique à partir de ce seul bilan.",
        false,
        "Le changement rapide suggère une atteinte aiguë possible."
      ),
    ],
    actions: [
      choix(
        "Communiquer rapidement les résultats et la diminution de diurèse à l’équipe.",
        true,
        "L’hyperkaliémie et la détérioration rénale nécessitent un suivi rapide.",
        true
      ),
      choix(
        "Évaluer les signes vitaux, la perfusion et le rythme cardiaque; collaborer à l’ECG selon le protocole.",
        true,
        "L’hyperkaliémie peut affecter la conduction cardiaque.",
        true
      ),
      choix(
        "Documenter les apports, les pertes et la diurèse.",
        true,
        "Le bilan liquidien contribue à l’évaluation de la perfusion rénale."
      ),
      choix(
        "Administrer les prochaines doses de tous les médicaments sans réviser les résultats préoccupants.",
        false,
        "Il faut valider la sécurité des traitements avec l’équipe et les ordonnances."
      ),
      choix(
        "Vérifier la prise d’AINS, d’IECA et des autres médicaments pouvant affecter la fonction rénale.",
        true,
        "Le contexte médicamenteux est important dans le raisonnement clinique."
      ),
      choix(
        "Administrer un supplément de potassium pour prévenir les crampes.",
        false,
        "Un supplément non indiqué pourrait aggraver l’hyperkaliémie."
      ),
    ],
    evolution:
      "Après les interventions prescrites, la tension artérielle s’améliore. Cependant, le potassium de contrôle est maintenant à 6,2 mmol/L.",
    reevaluation: [
      choix(
        "Considérer le patient comme stable puisque sa tension s’est améliorée.",
        false,
        "L’augmentation du potassium reste préoccupante malgré l’amélioration de la tension."
      ),
      choix(
        "Communiquer immédiatement le nouveau potassium, réévaluer l’état cardiaque et collaborer à la prise en charge urgente.",
        true,
        "L’aggravation de l’hyperkaliémie nécessite une réponse rapide."
      ),
      choix(
        "Attendre le bilan du lendemain.",
        false,
        "Une hyperkaliémie qui s’aggrave ne peut pas être ignorée."
      ),
    ],
    saer: {
      situation:
        "M. Bouchard, 68 ans, présente une détérioration de la fonction rénale avec hyperkaliémie qui augmente.",
      antecedents:
        "Vomissements depuis trois jours, faibles apports, ramipril, diurétique et consommation récente d’ibuprofène.",
      evaluation:
        "Créatinine 184 µmol/L contre 85 auparavant, diurèse diminuée et potassium de contrôle à 6,2 mmol/L.",
      recommandation:
        "Demande d’évaluation immédiate, surveillance cardiaque et révision des traitements selon les directives de l’équipe.",
    },
    retenir:
      "Une atteinte rénale aiguë s’apprécie notamment avec les tendances de créatinine, la diurèse, les électrolytes et le contexte médicamenteux.",
    source:
      "https://kdigo.org/wp-content/uploads/2019/01/KDIGO-2012-AKI-Guideline-English.pdf",
  },

  // CAS 5

  {
    id: "postop",
    titre: "Un malaise en postopératoire",
    unite: "Chirurgie",
    patient: "Mme Roy",
    age: 59,
    motif: "Chirurgie abdominale, jour 1 postopératoire",
    contexte:
      "Mme Roy se plaint d’étourdissements lorsqu’elle tente de se lever. Elle paraît pâle et dit se sentir beaucoup plus faible qu’auparavant.",
    antecedents: [
      "Hypertension artérielle",
      "Anémie ancienne",
      "Chirurgie abdominale récente",
    ],
    medicaments: [
      "Analgésie prescrite",
      "Énoxaparine prophylactique prescrite",
      "Acétaminophène",
      "Soluté IV prescrit",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "88/54 mmHg" },
      { nom: "FC", valeur: "116/min" },
      { nom: "FR", valeur: "24/min" },
      { nom: "SpO₂", valeur: "97 %" },
      { nom: "Température", valeur: "36,3 °C" },
      { nom: "Douleur", valeur: "5/10" },
    ],
    observations: [
      "Pâleur et diaphorèse.",
      "Étourdissements au lever.",
      "Faiblesse inhabituelle.",
      "Quantité croissante de liquide sanguinolent dans le drain.",
      "TA habituelle autour de 125/75 mmHg.",
    ],
    bilans: [
      {
        nom: "Hémoglobine",
        actuel: "78 g/L",
        precedent: "122 g/L",
        reference: "115–165 g/L",
        classe: "Bas",
        explication:
          "La diminution importante de l’Hb, associée aux signes vitaux et aux pertes possibles, fait craindre une hémorragie.",
      },
      {
        nom: "Hématocrite",
        actuel: "24 %",
        precedent: "37 %",
        reference: "37–47 %",
        classe: "Bas",
        explication:
          "La diminution concorde avec celle de l’hémoglobine."
      },
      {
        nom: "Plaquettes",
        actuel: "185 × 10⁹/L",
        precedent: "216 × 10⁹/L",
        reference: "150–400 × 10⁹/L",
        classe: "Dans le repère",
        explication:
          "Des plaquettes dans l’intervalle n’excluent pas un saignement.",
      },
      {
        nom: "Leucocytes",
        actuel: "12,2 × 10⁹/L",
        precedent: "8,4 × 10⁹/L",
        reference: "4,0–11,0 × 10⁹/L",
        classe: "Élevé",
        explication:
          "Une leucocytose postopératoire est possible, mais elle ne constitue pas ici la priorité clinique.",
      },
    ],
    priorites: [
      choix(
        "Poursuivre la mobilisation postopératoire.",
        false,
        "La mobilisation n’est pas sécuritaire devant cette instabilité."
      ),
      choix(
        "Rechercher une hémorragie et une altération de la perfusion, avec prise en charge urgente.",
        true,
        "La chute d’Hb, l’hypotension et la tachycardie sont particulièrement préoccupantes."
      ),
      choix(
        "Administrer uniquement l’analgésie prévue.",
        false,
        "La douleur doit être évaluée, mais l’instabilité hémodynamique est prioritaire."
      ),
    ],
    actions: [
      choix(
        "Solliciter immédiatement de l’aide et assurer la sécurité de la patiente.",
        true,
        "Les manifestations sont compatibles avec une détérioration circulatoire.",
        true
      ),
      choix(
        "Évaluer les fonctions vitales, la conscience, la perfusion et les signes de saignement.",
        true,
        "Il faut caractériser l’instabilité et son évolution.",
        true
      ),
      choix(
        "Inspecter le pansement, le drain et les pertes visibles sans retirer inutilement les dispositifs.",
        true,
        "Les données concernant les pertes peuvent guider l’évaluation."
      ),
      choix(
        "Faire marcher la patiente jusqu’à la salle de bain.",
        false,
        "L’hypotension et les étourdissements augmentent le risque de chute et de détérioration."
      ),
      choix(
        "Communiquer la tendance de l’Hb et les médicaments reçus; collaborer aux interventions prescrites.",
        true,
        "L’équipe doit disposer des renseignements pertinents concernant le risque hémorragique."
      ),
      choix(
        "Se rassurer uniquement parce que la SpO₂ est à 97 %.",
        false,
        "Une saturation normale n’exclut ni une anémie, ni une hypovolémie importante."
      ),
    ],
    evolution:
      "La quantité de liquide sanguinolent continue d’augmenter. La patiente devient plus somnolente et sa TA diminue à 80/48 mmHg.",
    reevaluation: [
      choix(
        "Attendre le résultat d’une nouvelle hémoglobine avant de réagir.",
        false,
        "Les signes cliniques imposent une prise en charge immédiate."
      ),
      choix(
        "Favoriser la mobilisation précoce pour prévenir les complications.",
        false,
        "La patiente est actuellement instable."
      ),
      choix(
        "Renforcer immédiatement l’alerte et poursuivre la surveillance et les interventions urgentes avec l’équipe.",
        true,
        "L’aggravation de l’hypotension et de la vigilance indique une détérioration préoccupante."
      ),
    ],
    saer: {
      situation:
        "Mme Roy, jour 1 postopératoire, présente une détérioration compatible avec une hémorragie possible.",
      antecedents:
        "Chirurgie abdominale récente, énoxaparine prophylactique prescrite.",
      evaluation:
        "Hb passée de 122 à 78 g/L, tachycardie, TA maintenant 80/48 mmHg, somnolence et pertes sanguinolentes croissantes au drain.",
      recommandation:
        "Demande de prise en charge urgente et d’évaluation médicale immédiate. Poursuivre les mesures de sécurité et la surveillance avec l’équipe.",
    },
    retenir:
      "En postopératoire, interpréter les bilans avec les signes vitaux, les pertes, la perfusion et l’évolution clinique.",
    source:
      "https://medlineplus.gov/ency/article/000167.htm",
  },

  // CAS 6

  {
    id: "coagulation",
    titre: "Un anticoagulant à surveiller",
    unite: "Médecine · Hématologie",
    patient: "M. Fortin",
    age: 76,
    motif: "Faiblesse et selles noires",
    contexte:
      "M. Fortin reçoit de la warfarine pour une fibrillation auriculaire. Il rapporte des selles noires depuis hier et une fatigue inhabituelle. Il a récemment reçu une antibiothérapie.",
    antecedents: [
      "Fibrillation auriculaire",
      "Hypertension artérielle",
      "Antécédent d’ulcère gastrique",
    ],
    medicaments: [
      "Warfarine",
      "Métoprolol",
      "Pantoprazole",
      "Antibiothérapie récente",
    ],
    allergies: "Aucune allergie connue au dossier.",
    vitaux: [
      { nom: "TA", valeur: "104/62 mmHg" },
      { nom: "FC", valeur: "105/min" },
      { nom: "FR", valeur: "21/min" },
      { nom: "SpO₂", valeur: "96 %" },
      { nom: "Température", valeur: "36,8 °C" },
      { nom: "Douleur", valeur: "2/10" },
    ],
    observations: [
      "Selles noires et goudronneuses rapportées.",
      "Fatigue et pâleur.",
      "Ecchymoses aux avant-bras.",
      "Pas de traumatisme récent rapporté.",
      "Cible d’INR prescrite : 2,0 à 3,0.",
    ],
    bilans: [
      {
        nom: "INR",
        actuel: "5,8",
        precedent: "2,5",
        reference: "Cible prescrite : 2,0–3,0",
        classe: "Élevé",
        explication:
          "L’INR est supérieur à la cible prescrite et un saignement digestif est possible.",
      },
      {
        nom: "Hémoglobine",
        actuel: "92 g/L",
        precedent: "135 g/L",
        reference: "130–180 g/L",
        classe: "Bas",
        explication:
          "Une diminution importante de l’Hb associée aux selles noires est préoccupante.",
      },
      {
        nom: "Plaquettes",
        actuel: "220 × 10⁹/L",
        precedent: "235 × 10⁹/L",
        reference: "150–400 × 10⁹/L",
        classe: "Dans le repère",
        explication:
          "Un décompte plaquettaire normal n’exclut pas un saignement lié à l’anticoagulation.",
      },
      {
        nom: "Créatinine",
        actuel: "105 µmol/L",
        precedent: "98 µmol/L",
        reference: "62–112 µmol/L",
        classe: "Dans le repère",
        explication:
          "La créatinine est dans l’intervalle fourni.",
      },
    ],
    priorites: [
      choix(
        "Considérer les selles noires comme une variation normale sans évaluation.",
        false,
        "Des selles noires goudronneuses peuvent correspondre à un saignement digestif."
      ),
      choix(
        "Effectuer uniquement l’enseignement alimentaire concernant la vitamine K.",
        false,
        "L’enseignement ne répond pas à la suspicion de saignement actif."
      ),
      choix(
        "Évaluer et signaler rapidement un saignement digestif possible sous anticoagulant.",
        true,
        "Les selles noires, la baisse de l’Hb et l’INR élevé constituent un ensemble préoccupant."
      ),
    ],
    actions: [
      choix(
        "Évaluer les signes vitaux, la perfusion, l’état de conscience et les saignements.",
        true,
        "Il faut rechercher des signes d’instabilité et caractériser le saignement possible.",
        true
      ),
      choix(
        "Communiquer rapidement l’INR, la diminution de l’Hb et les symptômes à l’équipe.",
        true,
        "Ces données guident la prise en charge.",
        true
      ),
      choix(
        "Administrer la prochaine dose de warfarine automatiquement.",
        false,
        "La sécurité de cette administration doit être validée avec les ordonnances et l’équipe."
      ),
      choix(
        "Vérifier les médicaments récents et les interactions potentielles.",
        true,
        "Certains médicaments peuvent modifier l’effet de la warfarine."
      ),
      choix(
        "Collaborer aux investigations et interventions prescrites, puis réévaluer.",
        true,
        "L’évolution clinique et biologique demeure importante."
      ),
      choix(
        "Modifier soi-même la dose de warfarine ou administrer un antidote sans directive applicable.",
        false,
        "La prise en charge de l’anticoagulation doit respecter les ordonnances et protocoles."
      ),
    ],
    evolution:
      "M. Fortin rapporte maintenant des étourdissements au repos. Sa TA est à 84/50 mmHg et sa FC à 120/min.",
    reevaluation: [
      choix(
        "Solliciter immédiatement de l’aide et activer la prise en charge urgente du saignement possible.",
        true,
        "L’hypotension et la tachycardie nouvelles indiquent une détérioration circulatoire."
      ),
      choix(
        "Attendre que le patient termine son repas.",
        false,
        "Cette détérioration exige une évaluation immédiate."
      ),
      choix(
        "Se fier au décompte plaquettaire normal pour exclure un saignement.",
        false,
        "Un décompte normal n’exclut pas une hémorragie."
      ),
    ],
    saer: {
      situation:
        "M. Fortin, 76 ans, anticoagulé par warfarine, présente des selles noires et une instabilité nouvelle.",
      antecedents:
        "Fibrillation auriculaire, antécédent d’ulcère gastrique et antibiothérapie récente.",
      evaluation:
        "INR 5,8 pour une cible de 2 à 3. Hb passée de 135 à 92 g/L. TA maintenant à 84/50 mmHg et FC à 120/min.",
      recommandation:
        "Demande de prise en charge urgente pour hémorragie digestive possible, avec poursuite de la surveillance et validation des traitements.",
    },
    retenir:
      "Un résultat d’INR doit être interprété avec la cible individuelle, les manifestations hémorragiques et les médicaments concomitants.",
    source:
      "https://thrombosiscanada.ca/hcp/practice/clinical_guides?guideID=WARFARIN&language=en-ca",
  },
];

const classifications: Classification[] = [
  "Bas",
  "Dans le repère",
  "Élevé",
];

const etapes = [
  "Priorité",
  "Bilans",
  "Interventions",
  "Réévaluation",
  "Transmission",
];

const policeTitre = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const bouton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] hover:bg-[#f2ecf5]";

type OptionProps = {
  option: Choix;
  selectionnee: boolean;
  corrigee: boolean;
  multiple?: boolean;
  onClick: () => void;
};

function OptionClinique({
  option,
  selectionnee,
  corrigee,
  multiple = false,
  onClick,
}: OptionProps) {

  const erreur = corrigee && selectionnee && !option.correct;

  const omission =
    corrigee && multiple && !selectionnee && option.correct;

  const reussite =
    corrigee && selectionnee && option.correct;

  return (
    <div
      className={`overflow-hidden rounded-xl border ${
        erreur
          ? "border-[#d5a7b5] bg-[#f1dfe2]"
          : omission
            ? "border-[#d8c3a1] bg-[#eee6d8]"
            : reussite
              ? "border-[#9eb8a5] bg-[#dfe9e2]"
              : corrigee && option.correct
                ? "border-[#9eb8a5] bg-[#dfe9e2]"
                : selectionnee
                  ? "border-[#79558b] bg-[#e4d9ed]"
                  : "border-[#ded4e1] bg-white"
      }`}
    >

      <button
        type="button"
        disabled={corrigee}
        aria-pressed={selectionnee}
        onClick={onClick}
        className="flex w-full items-start gap-3 p-4 text-left text-sm leading-7 sm:p-5 sm:text-base"
      >

        <span
          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border ${
            multiple ? "rounded" : "rounded-full"
          } ${
            selectionnee
              ? "border-[#493056] bg-[#493056] text-white"
              : "border-[#ad9bb5] bg-white"
          }`}
        >

          {selectionnee && (
            <span className="text-xs">✓</span>
          )}

        </span>

        <span className="flex-1">
          {option.texte}
        </span>

      </button>

      {corrigee && (

        <div className="border-t border-black/5 px-5 pb-4 pt-3">

          <p
            className={`flex items-center gap-2 text-sm font-bold ${
              option.correct
                ? "text-[#405c49]"
                : "text-[#854557]"
            }`}
          >

            {option.correct ? (
              <CheckCircle className="h-4 w-4 shrink-0" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0" />
            )}

            {option.correct
              ? "Pertinent dans ce contexte"
              : "Non pertinent dans ce contexte"}

            {omission ? " — action oubliée" : ""}

          </p>

          <p className="mt-2 text-sm leading-7 text-[#493056]">
            {option.raison}
          </p>

        </div>

      )}

    </div>
  );
}

export default function PratiqueBilansPage() {

  const [casActif, setCasActif] =
    useState<CasClinique | null>(null);

  const [etape, setEtape] =
    useState(0);

  const [corrige, setCorrige] =
    useState(false);

  const [termine, setTermine] =
    useState(false);

  const [priorite, setPriorite] =
    useState<number | null>(null);

  const [reponsesBilans, setReponsesBilans] =
    useState<Record<number, Classification>>({});

  const [actions, setActions] =
    useState<number[]>([]);

  const [reevaluation, setReevaluation] =
    useState<number | null>(null);

  const [transmission, setTransmission] =
    useState("");

  function commencerCas(cas: CasClinique) {
    setCasActif(cas);
    setEtape(0);
    setCorrige(false);
    setTermine(false);
    setPriorite(null);
    setReponsesBilans({});
    setActions([]);
    setReevaluation(null);
    setTransmission("");
  }

  function modifierAction(index: number) {
    if (corrige) return;

    setActions((anciennes) =>
      anciennes.includes(index)
        ? anciennes.filter((action) => action !== index)
        : [...anciennes, index]
    );
  }

  function avancer() {
    if (!corrige) return;

    setEtape((ancienne) => ancienne + 1);
    setCorrige(false);
  }

  function quitterCas() {

    if (
      termine ||
      window.confirm(
        "Quitter ce dossier ? Les réponses de cette simulation seront perdues."
      )
    ) {
      setCasActif(null);
    }

  }

  const scorePriorite =
    casActif &&
    priorite !== null &&
    casActif.priorites[priorite]?.correct
      ? 1
      : 0;

  const scoreBilans =
    casActif?.bilans.filter(
      (bilan, i) =>
        reponsesBilans[i] === bilan.classe
    ).length ?? 0;

  const scoreActions =
    casActif?.actions.filter(
      (action, i) =>
        action.correct === actions.includes(i)
    ).length ?? 0;

  const scoreReevaluation =
    casActif &&
    reevaluation !== null &&
    casActif.reevaluation[reevaluation]?.correct
      ? 1
      : 0;

  const score =
    scorePriorite +
    scoreBilans +
    scoreActions +
    scoreReevaluation;

  const total = casActif
    ? casActif.bilans.length +
      casActif.actions.length +
      2
    : 0;

  const pourcentage =
    total > 0
      ? Math.round((score / total) * 100)
      : 0;

  const actionsOubliees =
    casActif?.actions.filter(
      (action, i) =>
        action.correct && !actions.includes(i)
    ) ?? [];

  const actionsNonPertinentes =
    casActif?.actions.filter(
      (action, i) =>
        !action.correct && actions.includes(i)
    ) ?? [];

  const omissionsEssentielles =
    casActif?.actions.filter(
      (action, i) =>
        action.essentiel && !actions.includes(i)
    ) ?? [];

  const peutValider =

    (etape === 0 && priorite !== null) ||

    (
      etape === 1 &&
      casActif !== null &&
      Object.keys(reponsesBilans).length ===
        casActif.bilans.length
    ) ||

    (etape === 2 && actions.length > 0) ||

    (etape === 3 && reevaluation !== null);

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

        <Link
          href="/bilans"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à Repère Bilans
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 rounded-2xl bg-[#dfd4ee] p-7 sm:p-12">

          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
            <Stethoscope className="h-4 w-4" />
            Repère Bilans · Simulateur clinique
          </p>

          <h1
            style={policeTitre}
            className="mt-5 text-5xl font-medium leading-none tracking-tight sm:text-6xl lg:text-7xl"
          >
            Bienvenue sur
            <span className="italic"> ton unité.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#493056]">

            Consulte le dossier de ton patient, interprète
            ses bilans et développe tes réflexes cliniques
            à travers des situations réalistes de stage.

          </p>

        </header>

        {/* SÉLECTION DU CAS */}

        {!casActif && (

          <section className="mt-10">

            <h2
              style={policeTitre}
              className="text-4xl font-medium"
            >
              Choisis ton patient.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              {casCliniques.length} situations fictives
              pour exercer ton raisonnement clinique.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {casCliniques.map((cas) => (

                <button
                  key={cas.id}
                  type="button"
                  onClick={() => commencerCas(cas)}
                  className="group flex flex-col rounded-2xl border border-[#ded4e1] bg-white p-6 text-left transition hover:-translate-y-1 hover:border-[#b49fbf]"
                >

                  <div className="flex items-center justify-between gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">

                      <UserRound className="h-6 w-6" />

                    </div>

                    <span className="text-xs font-semibold text-[#765383]">
                      {cas.unite}
                    </span>

                  </div>

                  <h3 className="mt-5 text-xl font-bold">
                    {cas.titre}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#493056]">
                    {cas.patient}, {cas.age} ans
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                    {cas.motif}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e8dfe9] pt-4 text-sm font-bold text-[#493056]">

                    Ouvrir le dossier

                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />

                  </div>

                </button>

              ))}

            </div>

          </section>

        )}

        {/* SIMULATION */}

        {casActif && !termine && (

          <section className="mt-8">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <p className="font-semibold text-[#765383]">
                Simulation en cours
              </p>

              <button
                type="button"
                onClick={quitterCas}
                className={boutonSecondaire}
              >
                Quitter le dossier
              </button>

            </div>

            {/* ÉTAPES */}

            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">

              {etapes.map((item, i) => (

                <div
                  key={item}
                  aria-current={etape === i ? "step" : undefined}
                  className={`rounded-xl p-3 text-xs font-semibold ${
                    i === etape
                      ? "bg-[#493056] text-white"
                      : i < etape
                        ? "bg-[#dfe9e2] text-[#405c49]"
                        : "border border-[#ded4e1] bg-white text-[#64566d]"
                  }`}
                >

                  <div className="flex items-center gap-2">

                    {i < etape ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <span>{i + 1}.</span>
                    )}

                    {item}

                  </div>

                </div>

              ))}

            </div>

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">

              {/* DOSSIER DU PATIENT */}

              <aside className="space-y-4">

                <div className="rounded-2xl bg-[#e4d9ed] p-6">

                  <div className="flex items-center gap-3">

                    <UserRound className="h-7 w-7 text-[#493056]" />

                    <div>

                      <p className="text-xs font-semibold text-[#765383]">
                        {casActif.unite}
                      </p>

                      <h2 className="mt-1 text-2xl font-bold">
                        {casActif.patient}, {casActif.age} ans
                      </h2>

                    </div>

                  </div>

                  <p className="mt-5 text-sm font-semibold">
                    Motif d’hospitalisation
                  </p>

                  <p className="mt-2 text-sm leading-7">
                    {casActif.motif}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#493056]">
                    {casActif.contexte}
                  </p>

                </div>

                {/* ATCD ET MÉDICAMENTS */}

                <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

                  <h3 className="text-lg font-bold">
                    Antécédents
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">

                    {casActif.antecedents.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}

                  </ul>

                  <h3 className="mt-6 text-lg font-bold">
                    Médicaments
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">

                    {casActif.medicaments.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}

                  </ul>

                  <p className="mt-5 text-xs font-semibold">
                    Allergies
                  </p>

                  <p className="mt-1 text-sm text-[#64566d]">
                    {casActif.allergies}
                  </p>

                </div>

                {/* SIGNES VITAUX */}

                <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <HeartPulse className="h-5 w-5 text-[#765383]" />
                    Signes vitaux initiaux
                  </h3>

                  <div className="mt-4 grid grid-cols-2 gap-3">

                    {casActif.vitaux.map((vital) => (

                      <div
                        key={vital.nom}
                        className="rounded-xl bg-[#f2ecf5] p-3"
                      >

                        <p className="text-xs text-[#765383]">
                          {vital.nom}
                        </p>

                        <p className="mt-1 text-sm font-bold">
                          {vital.valeur}
                        </p>

                      </div>

                    ))}

                  </div>

                </div>

                {/* OBSERVATIONS */}

                <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

                  <h3 className="text-lg font-bold">
                    Observations infirmières
                  </h3>

                  <ul className="mt-3 space-y-3 text-sm leading-6 text-[#64566d]">

                    {casActif.observations.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#b49fbf]" />
                        {item}
                      </li>
                    ))}

                  </ul>

                </div>

                {/* RÉSULTATS DISPONIBLES */}

                <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

                  <h3 className="flex items-center gap-2 text-lg font-bold">
                    <ClipboardList className="h-5 w-5 text-[#765383]" />
                    Bilans disponibles
                  </h3>

                  <div className="mt-4 overflow-x-auto">

                    <table className="w-full text-left text-xs">

                      <thead>
                        <tr className="border-b border-[#ded4e1] text-[#765383]">
                          <th className="pb-3 pr-3">Analyse</th>
                          <th className="pb-3 pr-3">Actuel</th>
                          <th className="pb-3">Précédent</th>
                        </tr>
                      </thead>

                      <tbody>

                        {casActif.bilans.map((bilan) => (

                          <tr
                            key={bilan.nom}
                            className="border-b border-[#eee7ef]"
                          >

                            <td className="py-3 pr-3 font-semibold">
                              {bilan.nom}
                            </td>

                            <td className="py-3 pr-3 font-bold">
                              {bilan.actuel}
                            </td>

                            <td className="py-3 text-[#64566d]">
                              {bilan.precedent}
                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                </div>

              </aside>

              {/* ZONE DE DÉCISION */}

              <div>

                {/* ALERTE PÉDAGOGIQUE */}

                <div className="mb-4 rounded-xl bg-[#eee6d8] p-4 text-xs leading-6 text-[#66543d]">

                  Cette simulation est fictive. En stage,
                  une détérioration réelle nécessite
                  une évaluation et une communication
                  immédiates avec l’infirmière responsable.
                  Il ne faut jamais attendre de compléter
                  une série de questions.

                </div>

                <div className="rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

                  {/* ÉTAPE 1 : PRIORITÉ */}

                  {etape === 0 && (

                    <>

                      <p className="text-xs font-bold uppercase tracking-widest text-[#765383]">
                        Priorité clinique
                      </p>

                      <h2
                        style={policeTitre}
                        className="mt-3 text-3xl font-medium"
                      >
                        Quelle est ta priorité ?
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#64566d]">

                        Lis le dossier, observe les signes
                        vitaux et sélectionne la priorité
                        qui correspond le mieux à l’état actuel.

                      </p>

                      <div className="mt-6 space-y-3">

                        {casActif.priorites.map((option, i) => (

                          <OptionClinique
                            key={i}
                            option={option}
                            selectionnee={priorite === i}
                            corrigee={corrige}
                            onClick={() => setPriorite(i)}
                          />

                        ))}

                      </div>

                    </>

                  )}

                  {/* ÉTAPE 2 : BILANS */}

                  {etape === 1 && (

                    <>

                      <p className="text-xs font-bold uppercase tracking-widest text-[#765383]">
                        Interprétation des résultats
                      </p>

                      <h2
                        style={policeTitre}
                        className="mt-3 text-3xl font-medium"
                      >
                        Analyse le bilan.
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#64566d]">

                        Compare chaque résultat à l’intervalle
                        ou à la cible fournie dans le scénario.
                        Observe aussi son évolution.

                      </p>

                      <div className="mt-6 space-y-5">

                        {casActif.bilans.map((bilan, i) => (

                          <div
                            key={bilan.nom}
                            className="rounded-xl border border-[#ded4e1] p-4 sm:p-5"
                          >

                            <h3 className="text-lg font-bold">
                              {bilan.nom}
                            </h3>

                            <div className="mt-3 grid grid-cols-2 gap-3">

                              <div className="rounded-lg bg-[#f2ecf5] p-3">

                                <p className="text-xs text-[#765383]">
                                  Actuel
                                </p>

                                <p className="mt-1 font-bold">
                                  {bilan.actuel}
                                </p>

                              </div>

                              <div className="rounded-lg bg-[#fbf9f6] p-3">

                                <p className="text-xs text-[#765383]">
                                  Précédent
                                </p>

                                <p className="mt-1 font-semibold">
                                  {bilan.precedent}
                                </p>

                              </div>

                            </div>

                            <p className="mt-3 text-xs leading-6 text-[#64566d]">
                              Repère du scénario : {bilan.reference}
                            </p>

                            <div className="mt-3 grid grid-cols-3 gap-2">

                              {classifications.map((item) => {

                                const selectionne =
                                  reponsesBilans[i] === item;

                                const estCorrect =
                                  corrige && item === bilan.classe;

                                const estErreur =
                                  corrige &&
                                  selectionne &&
                                  item !== bilan.classe;

                                return (

                                  <button
                                    key={item}
                                    type="button"
                                    disabled={corrige}
                                    aria-pressed={selectionne}
                                    onClick={() =>

                                      setReponsesBilans(
                                        (anciennes) => ({
                                          ...anciennes,
                                          [i]: item,
                                        })
                                      )

                                    }
                                    className={`rounded-lg border px-2 py-3 text-xs font-semibold sm:text-sm ${
                                      estCorrect
                                        ? "border-[#9eb8a5] bg-[#dfe9e2] text-[#405c49]"
                                        : estErreur
                                          ? "border-[#d5a7b5] bg-[#f1dfe2] text-[#854557]"
                                          : selectionne
                                            ? "border-[#79558b] bg-[#e4d9ed]"
                                            : "border-[#ded4e1] bg-white"
                                    }`}
                                  >
                                    {item}
                                  </button>

                                );

                              })}

                            </div>

                            {corrige && (

                              <div className="mt-4 rounded-lg bg-[#f2ecf5] p-4">

                                <p className="text-sm font-bold">
                                  Correction : {bilan.classe}
                                </p>

                                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                                  {bilan.explication}
                                </p>

                              </div>

                            )}

                          </div>

                        ))}

                      </div>

                    </>

                  )}

                  {/* ÉTAPE 3 : ACTIONS INFIRMIÈRES */}

                  {etape === 2 && (

                    <>

                      <p className="text-xs font-bold uppercase tracking-widest text-[#765383]">
                        Interventions infirmières
                      </p>

                      <h2
                        style={policeTitre}
                        className="mt-3 text-3xl font-medium"
                      >
                        Que fais-tu maintenant ?
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#64566d]">

                        Sélectionne toutes les actions
                        pertinentes dans cette situation.
                        Plusieurs réponses sont possibles.

                      </p>

                      <div className="mt-6 space-y-3">

                        {casActif.actions.map((option, i) => (

                          <OptionClinique
                            key={i}
                            option={option}
                            multiple
                            selectionnee={actions.includes(i)}
                            corrigee={corrige}
                            onClick={() => modifierAction(i)}
                          />

                        ))}

                      </div>

                      {corrige && omissionsEssentielles.length > 0 && (

                        <div className="mt-5 rounded-xl bg-[#f1dfe2] p-5 text-[#854557]">

                          <h3 className="flex items-center gap-2 font-bold">
                            <AlertTriangle className="h-5 w-5" />
                            Actions essentielles oubliées
                          </h3>

                          <ul className="mt-3 space-y-2 text-sm leading-7">

                            {omissionsEssentielles.map((action) => (
                              <li key={action.texte}>
                                • {action.texte}
                              </li>
                            ))}

                          </ul>

                        </div>

                      )}

                    </>

                  )}

                  {/* ÉTAPE 4 : ÉVOLUTION */}

                  {etape === 3 && (

                    <>

                      <p className="text-xs font-bold uppercase tracking-widest text-[#765383]">
                        Surveillance et réévaluation
                      </p>

                      <h2
                        style={policeTitre}
                        className="mt-3 text-3xl font-medium"
                      >
                        L’état du patient évolue.
                      </h2>

                      <div className="mt-5 rounded-xl bg-[#e0e8ee] p-5 text-[#405a69]">

                        <p className="flex items-center gap-2 font-bold">
                          <Activity className="h-5 w-5" />
                          Nouvelle observation
                        </p>

                        <p className="mt-3 text-sm leading-7">
                          {casActif.evolution}
                        </p>

                        <p className="mt-3 text-xs leading-6">
                          Cette évolution fictive est prédéfinie
                          et ne dépend pas de tes choix précédents.
                        </p>

                      </div>

                      <h3 className="mt-6 font-bold">
                        Quelle est ta prochaine action ?
                      </h3>

                      <div className="mt-4 space-y-3">

                        {casActif.reevaluation.map((option, i) => (

                          <OptionClinique
                            key={i}
                            option={option}
                            selectionnee={reevaluation === i}
                            corrigee={corrige}
                            onClick={() => setReevaluation(i)}
                          />

                        ))}

                      </div>

                    </>

                  )}

                  {/* ÉTAPE 5 : TRANSMISSION */}

                  {etape === 4 && (

                    <>

                      <p className="text-xs font-bold uppercase tracking-widest text-[#765383]">
                        Communication clinique
                      </p>

                      <h2
                        style={policeTitre}
                        className="mt-3 text-3xl font-medium"
                      >
                        Prépare ta transmission.
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#64566d]">

                        Imagine que tu communiques avec
                        ton infirmière responsable ou
                        l’équipe médicale. Résume les données
                        pertinentes selon une structure SAER.

                      </p>

                      <div className="mt-5 rounded-xl bg-[#f2ecf5] p-5 text-sm leading-7 text-[#493056]">

                        <p>
                          <strong>S — Situation :</strong>{" "}
                          Que se passe-t-il actuellement ?
                        </p>

                        <p className="mt-2">
                          <strong>A — Antécédents :</strong>{" "}
                          Pourquoi le patient est-il hospitalisé ?
                        </p>

                        <p className="mt-2">
                          <strong>E — Évaluation :</strong>{" "}
                          Quels sont les résultats et signes préoccupants ?
                        </p>

                        <p className="mt-2">
                          <strong>R — Recommandation :</strong>{" "}
                          Quelle aide ou quel suivi demandes-tu ?
                        </p>

                      </div>

                      <label
                        htmlFor="transmission"
                        className="mt-6 block text-sm font-bold"
                      >
                        Ta transmission clinique
                      </label>

                      <textarea
                        id="transmission"
                        value={transmission}
                        onChange={(event) =>
                          setTransmission(event.target.value)
                        }
                        rows={9}
                        placeholder={
                          "S : ...\n\nA : ...\n\nE : ...\n\nR : ..."
                        }
                        className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-4 text-sm leading-7 outline-none focus:border-[#79558b]"
                      />

                      <p className="mt-3 text-xs leading-6 text-[#64566d]">

                        Utilise uniquement les données fictives
                        de cette situation. Ta réponse sera
                        comparée manuellement à un exemple
                        de transmission à la fin.

                      </p>

                      <button
                        type="button"
                        onClick={() => setTermine(true)}
                        className={`${bouton} mt-6 w-full`}
                      >
                        Terminer la simulation
                        <CheckCircle className="h-4 w-4" />
                      </button>

                    </>

                  )}

                  {/* NAVIGATION ENTRE LES ÉTAPES */}

                  {etape < 4 && (

                    <div className="mt-6 border-t border-[#e8dfe9] pt-6">

                      {!corrige ? (

                        <button
                          type="button"
                          disabled={!peutValider}
                          onClick={() => setCorrige(true)}
                          className={`${bouton} w-full`}
                        >
                          Valider mes réponses
                          <CheckCircle className="h-4 w-4" />
                        </button>

                      ) : (

                        <button
                          type="button"
                          onClick={avancer}
                          className={`${bouton} w-full`}
                        >
                          Étape suivante
                          <ArrowRight className="h-4 w-4" />
                        </button>

                      )}

                    </div>

                  )}

                </div>

              </div>

            </div>

          </section>

        )}

        {/* BILAN DE PERFORMANCE */}

        {casActif && termine && (

          <section className="mx-auto mt-8 max-w-4xl">

            <div className="rounded-2xl bg-[#e4d9ed] p-8 text-center sm:p-12">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#493056]">

                <CheckCircle
                  className="h-10 w-10"
                  strokeWidth={1.6}
                />

              </div>

              <h2
                style={policeTitre}
                className="mt-6 text-4xl font-medium"
              >
                Dossier terminé.
              </h2>

              <p className="mt-3 text-sm text-[#493056]">
                {casActif.titre}
              </p>

              <p className="mt-6 text-6xl font-bold">
                {pourcentage} %
              </p>

              <p className="mt-2 font-semibold">
                {score} points sur {total}
              </p>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#64566d]">

                Ce résultat reflète tes réponses aux questions
                de la simulation. Il ne constitue pas une
                validation de compétence clinique.

              </p>

            </div>

            {/* RÉSULTATS DÉTAILLÉS */}

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {[
                {
                  titre: "Priorité",
                  valeur: `${scorePriorite}/1`,
                },
                {
                  titre: "Bilans",
                  valeur:
                    `${scoreBilans}/${casActif.bilans.length}`,
                },
                {
                  titre: "Interventions",
                  valeur:
                    `${scoreActions}/${casActif.actions.length}`,
                },
                {
                  titre: "Réévaluation",
                  valeur: `${scoreReevaluation}/1`,
                },
              ].map((item) => (

                <div
                  key={item.titre}
                  className="rounded-2xl border border-[#ded4e1] bg-white p-5"
                >

                  <p className="text-2xl font-bold">
                    {item.valeur}
                  </p>

                  <p className="mt-2 text-sm text-[#765383]">
                    {item.titre}
                  </p>

                </div>

              ))}

            </div>

            {/* POINTS DE VIGILANCE */}

            {omissionsEssentielles.length > 0 && (

              <div className="mt-6 rounded-2xl bg-[#f1dfe2] p-6 text-[#854557]">

                <h3 className="flex items-center gap-2 text-lg font-bold">
                  <AlertTriangle className="h-6 w-6" />
                  Points de sécurité à retravailler
                </h3>

                <ul className="mt-4 space-y-3 text-sm leading-7">

                  {omissionsEssentielles.map((action) => (

                    <li key={action.texte}>

                      <strong>{action.texte}</strong>

                      <p>{action.raison}</p>

                    </li>

                  ))}

                </ul>

              </div>

            )}

            {actionsOubliees.length > 0 && (

              <div className="mt-5 rounded-2xl bg-[#eee6d8] p-6 text-[#66543d]">

                <h3 className="text-lg font-bold">
                  Les interventions oubliées
                </h3>

                <ul className="mt-4 space-y-3 text-sm leading-7">

                  {actionsOubliees.map((action) => (

                    <li key={action.texte}>
                      • {action.texte}
                    </li>

                  ))}

                </ul>

              </div>

            )}

            {actionsNonPertinentes.length > 0 && (

              <div className="mt-5 rounded-2xl bg-[#f1dfe2] p-6 text-[#854557]">

                <h3 className="text-lg font-bold">
                  Les interventions à éviter
                </h3>

                <div className="mt-4 space-y-4">

                  {actionsNonPertinentes.map((action) => (

                    <div key={action.texte}>

                      <p className="text-sm font-bold">
                        {action.texte}
                      </p>

                      <p className="mt-1 text-sm leading-7">
                        {action.raison}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            )}

            {/* TRANSMISSION SAER */}

            <div className="mt-8 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

              <h2
                style={policeTitre}
                className="flex items-center gap-3 text-3xl font-medium"
              >
                <MessageSquare className="h-7 w-7 shrink-0 text-[#765383]" />
                La transmission clinique
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#64566d]">

                Compare ta transmission avec cette
                proposition. Ta réponse libre n’est
                pas corrigée automatiquement.

              </p>

              {transmission.trim() && (

                <div className="mt-5 rounded-xl bg-[#fbf9f6] p-5">

                  <p className="font-bold">
                    Ta transmission
                  </p>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                    {transmission}
                  </p>

                </div>

              )}

              <div className="mt-5 space-y-3">

                {[
                  {
                    titre: "S — Situation",
                    texte: casActif.saer.situation,
                  },
                  {
                    titre: "A — Antécédents",
                    texte: casActif.saer.antecedents,
                  },
                  {
                    titre: "E — Évaluation",
                    texte: casActif.saer.evaluation,
                  },
                  {
                    titre: "R — Recommandation",
                    texte: casActif.saer.recommandation,
                  },
                ].map((item) => (

                  <div
                    key={item.titre}
                    className="rounded-xl bg-[#e4d9ed] p-5"
                  >

                    <p className="font-bold">
                      {item.titre}
                    </p>

                    <p className="mt-2 text-sm leading-7 text-[#493056]">
                      {item.texte}
                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* SYNTHÈSE */}

            <div className="mt-6 rounded-2xl bg-[#dfe9e2] p-6 text-[#405c49]">

              <h3 className="flex items-center gap-2 text-lg font-bold">
                <BookOpen className="h-6 w-6" />
                À retenir pour ton prochain stage
              </h3>

              <p className="mt-3 text-sm leading-8">
                {casActif.retenir}
              </p>

              <a
                href={casActif.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold underline"
              >
                Consulter la référence clinique
                <ExternalLink className="h-4 w-4" />
              </a>

            </div>

            {/* RECOMMENCER */}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

              <button
                type="button"
                onClick={() => commencerCas(casActif)}
                className={bouton}
              >
                <RefreshCw className="h-4 w-4" />
                Refaire ce dossier
              </button>

              <button
                type="button"
                onClick={() => setCasActif(null)}
                className={boutonSecondaire}
              >
                Choisir un autre patient
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/bilans/comprendre"
                className={boutonSecondaire}
              >
                Revoir la théorie
              </Link>

            </div>

          </section>

        )}

        {/* AVERTISSEMENT */}

        <footer className="mt-10 rounded-2xl border border-[#ded4e1] bg-white p-5 sm:p-6">

          <div className="flex items-start gap-3">

            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#765383]" />

            <div>

              <p className="text-sm font-bold">
                Un espace pour apprendre en toute sécurité.
              </p>

              <p className="mt-2 text-xs leading-6 text-[#64566d]">

                Tous les patients, dossiers et résultats
                sont fictifs. Les valeurs de référence
                sont celles proposées dans les scénarios.

                Les décisions réelles doivent respecter
                le champ d’exercice, le niveau de formation,
                la supervision, les ordonnances et les
                protocoles du milieu.

                Aucun renseignement permettant
                d’identifier un patient réel ne doit être
                inscrit dans le simulateur.

              </p>

            </div>

          </div>

        </footer>

      </div>

    </main>
  );
}