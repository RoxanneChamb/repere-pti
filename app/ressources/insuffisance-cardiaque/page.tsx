import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Activity,
  ClipboardList,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Wind,
  Scale,
  Droplets,
  Pill,
  BookOpen,
  ExternalLink,
  ChevronDown,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Insuffisance cardiaque",
  description:
    "Comprendre l’insuffisance cardiaque : physiopathologie, cas clinique, médicaments, surveillances infirmières, PTI et exercices de raisonnement clinique.",
};

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const card =
  "rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8";

const navigation = [
  { id: "comprendre", titre: "Comprendre" },
  { id: "cas-clinique", titre: "Cas clinique" },
  { id: "laboratoires", titre: "Laboratoires" },
  { id: "medicaments", titre: "Médicaments" },
  { id: "soins", titre: "Soins infirmiers" },
  { id: "evolution", titre: "Évolution" },
  { id: "pti", titre: "PTI" },
  { id: "conge", titre: "Congé" },
  { id: "quiz", titre: "Quiz" },
  { id: "sources", titre: "Références" },
];

const signesGauche = [
  "Dyspnée à l’effort ou au repos",
  "Orthopnée",
  "Dyspnée paroxystique nocturne",
  "Crépitants pulmonaires",
  "Toux",
  "Hypoxémie",
  "Fatigue et diminution de la tolérance à l’effort",
];

const signesDroite = [
  "Œdèmes des membres inférieurs",
  "Distension des veines jugulaires",
  "Gain de poids lié à la rétention liquidienne",
  "Ascite",
  "Congestion hépatique",
  "Inconfort abdominal",
  "Diminution de l’appétit",
];

const facteurs = [
  "Infarctus du myocarde ou ischémie",
  "Hypertension artérielle",
  "Infection",
  "Arythmie",
  "Apport élevé en sodium",
  "Interruption ou oubli du traitement",
  "Détérioration de la fonction rénale",
  "Certains médicaments, notamment les AINS",
];

const signesVitaux = [
  { nom: "TA", valeur: "152/88", unite: "mmHg", alerte: false },
  { nom: "FC", valeur: "112", unite: "bpm", alerte: true },
  { nom: "FR", valeur: "30", unite: "/min", alerte: true },
  { nom: "SpO₂", valeur: "88", unite: "% à l’air ambiant", alerte: true },
  { nom: "Température", valeur: "36,8", unite: "°C", alerte: false },
  { nom: "Poids", valeur: "82,0", unite: "kg", alerte: true },
];

const antecedents = [
  "Insuffisance cardiaque avec FEVG à 30 %.",
  "Infarctus du myocarde il y a quatre ans.",
  "Hypertension artérielle.",
  "Dyslipidémie.",
  "Diabète de type 2.",
  "Ancien tabagisme.",
];

const evaluation = [
  {
    titre: "Respiratoire",
    texte:
      "Dyspnée au repos, crépitants bilatéraux aux bases, tachypnée, difficulté à parler en phrases complètes et orthopnée.",
  },
  {
    titre: "Cardiovasculaire",
    texte:
      "Tachycardie régulière, œdèmes bilatéraux prenant le godet 2+ et distension jugulaire.",
  },
  {
    titre: "Neurologique",
    texte:
      "Alerte, orienté et anxieux en raison de sa difficulté respiratoire.",
  },
  {
    titre: "Élimination",
    texte:
      "Rapporte avoir uriné moins qu’à l’habitude durant les dernières 24 heures.",
  },
  {
    titre: "Fonctionnel",
    texte:
      "Fatigue importante et dyspnée lors de déplacements de quelques mètres.",
  },
  {
    titre: "Contexte psychosocial",
    texte:
      "Vit avec sa conjointe. Habituellement autonome. Compréhension partielle de son traitement et absence de pesée quotidienne.",
  },
];

const laboratoires = [
  {
    examen: "NT-proBNP",
    resultat: "3 800 ng/L",
    interpretation:
      "Élevé. Appuie l’hypothèse d’insuffisance cardiaque dans ce contexte, sans permettre à lui seul de confirmer le diagnostic.",
  },
  {
    examen: "Créatinine",
    resultat: "120 µmol/L",
    interpretation:
      "Valeur habituelle à 105 µmol/L. Surveiller l’évolution de la fonction rénale durant le traitement.",
  },
  {
    examen: "Sodium",
    resultat: "133 mmol/L",
    interpretation:
      "Hyponatrémie légère pouvant être associée à l’insuffisance cardiaque et aux perturbations de l’équilibre hydrique.",
  },
  {
    examen: "Potassium",
    resultat: "4,1 mmol/L",
    interpretation:
      "Dans les limites usuelles à l’admission. À surveiller pendant le traitement diurétique.",
  },
  {
    examen: "Magnésium",
    resultat: "0,82 mmol/L",
    interpretation:
      "Dans les limites usuelles. Surveillance pertinente en présence de diurétiques ou de troubles du rythme.",
  },
  {
    examen: "Hémoglobine",
    resultat: "128 g/L",
    interpretation:
      "Légèrement basse pour cet homme selon les valeurs de référence habituelles. À interpréter avec le contexte clinique.",
  },
  {
    examen: "Glycémie",
    resultat: "10,2 mmol/L",
    interpretation:
      "À interpréter selon l’alimentation, le stress aigu et le traitement du diabète.",
  },
];

const examens = [
  {
    titre: "Radiographie pulmonaire",
    resultat: "Congestion vasculaire pulmonaire et petits épanchements pleuraux.",
  },
  {
    titre: "Échocardiographie",
    resultat: "Fraction d’éjection ventriculaire gauche estimée à 30 %.",
  },
  {
    titre: "ECG",
    resultat: "Tachycardie sinusale, sans modification ischémique aiguë rapportée.",
  },
  {
    titre: "Troponines",
    resultat:
      "Mesures sériées sans variation significative dans ce scénario. À interpréter avec les symptômes et l’ECG.",
  },
];

const medicaments = [
  {
    nom: "Furosémide",
    commercial: "Lasix",
    classe: "Diurétique de l’anse",
    role: "Diminue la congestion en favorisant l’élimination de sodium et d’eau.",
    surveillances: [
      "Tension artérielle et symptômes d’hypotension",
      "Diurèse et bilan liquidien",
      "Poids, œdèmes et dyspnée",
      "Potassium, magnésium et fonction rénale",
    ],
    vigilance: "Déshydratation, hypotension et hypokaliémie.",
    couleur: "bg-[#e0e8ee] text-[#496675]",
  },
  {
    nom: "Sacubitril / valsartan",
    commercial: "Entresto",
    classe: "ARNI",
    role: "Contribue à réduire la morbidité et la mortalité en insuffisance cardiaque à fraction d’éjection réduite.",
    surveillances: [
      "Tension artérielle",
      "Potassium",
      "Créatinine et fonction rénale",
      "Signes d’angio-œdème",
    ],
    vigilance:
      "Ne doit pas être associé à un IECA. Le passage d’un IECA à un ARNI nécessite un délai approprié.",
    couleur: "bg-[#e4d9ed] text-[#493056]",
  },
  {
    nom: "Bisoprolol",
    commercial: "Monocor",
    classe: "Bêtabloquant",
    role: "Réduit la stimulation sympathique et contribue à améliorer le pronostic à long terme.",
    surveillances: [
      "Fréquence cardiaque",
      "Tension artérielle",
      "Étourdissements et faiblesse",
      "Signes d’intolérance hémodynamique",
    ],
    vigilance:
      "Bradycardie et hypotension. Réévaluer avec l’équipe en cas de décompensation ou d’instabilité.",
    couleur: "bg-[#f1dfe2] text-[#854557]",
  },
  {
    nom: "Spironolactone",
    commercial: "Aldactone",
    classe: "Antagoniste des minéralocorticoïdes",
    role: "Contribue à améliorer le pronostic de certains patients atteints d’insuffisance cardiaque.",
    surveillances: [
      "Potassium",
      "Fonction rénale",
      "Tension artérielle",
    ],
    vigilance: "Risque d’hyperkaliémie.",
    couleur: "bg-[#dfe9e2] text-[#4c6855]",
  },
  {
    nom: "Dapagliflozine",
    commercial: "Forxiga",
    classe: "Inhibiteur du SGLT2",
    role: "Procure des bénéfices cardiorénaux, notamment en insuffisance cardiaque, même en l’absence de diabète.",
    surveillances: [
      "État d’hydratation",
      "Fonction rénale",
      "Signes d’infection génitale",
      "Nausées, vomissements ou symptômes inhabituels",
    ],
    vigilance:
      "Risque de déplétion volémique et, rarement, d’acidocétose. Réévaluation nécessaire lors de certaines maladies aiguës.",
    couleur: "bg-[#eee6d8] text-[#78664b]",
  },
];

const soins = [
  {
    titre: "Évaluation respiratoire",
    icon: Wind,
    interventions: [
      "Évaluer la FR, la SpO₂, l’amplitude et le travail respiratoire.",
      "Auscultation pulmonaire et comparaison avec les évaluations précédentes.",
      "Évaluer l’orthopnée, la capacité de parler et l’état de conscience.",
      "Installer en position redressée selon la tolérance.",
      "Administrer et ajuster l’oxygène selon l’ordonnance ou le protocole applicable.",
    ],
    justification:
      "La congestion pulmonaire peut compromettre les échanges gazeux. Une augmentation du travail respiratoire peut annoncer une détérioration.",
  },
  {
    titre: "Équilibre liquidien",
    icon: Droplets,
    interventions: [
      "Mesurer les ingesta et excreta.",
      "Effectuer la pesée quotidienne dans des conditions comparables.",
      "Évaluer les œdèmes et leur évolution.",
      "Surveiller la réponse au traitement diurétique.",
      "Respecter les restrictions hydriques ou sodées individualisées lorsqu’elles sont prescrites.",
    ],
    justification:
      "Les tendances de poids, de diurèse et de symptômes aident à évaluer la congestion et la réponse au traitement.",
  },
  {
    titre: "Perfusion et circulation",
    icon: HeartPulse,
    interventions: [
      "Surveiller la tension artérielle et la fréquence cardiaque.",
      "Évaluer les signes d’hypoperfusion : extrémités froides, confusion et diminution de la diurèse.",
      "Évaluer toute douleur thoracique ou palpitation.",
      "Assurer le monitorage cardiaque lorsqu’il est indiqué.",
    ],
    justification:
      "Une circulation insuffisante peut compromettre la perfusion des organes et entraîner une instabilité clinique.",
  },
  {
    titre: "Surveillance pharmacologique",
    icon: Pill,
    interventions: [
      "Vérifier les médicaments habituels et les ordonnances hospitalières.",
      "Vérifier les paramètres cliniques pertinents avant l’administration.",
      "Surveiller la fonction rénale et les électrolytes.",
      "Évaluer l’efficacité et les effets indésirables des traitements.",
      "Communiquer les anomalies nécessitant une réévaluation du traitement.",
    ],
    justification:
      "Le traitement de l’insuffisance cardiaque peut modifier la tension artérielle, la fonction rénale et l’équilibre électrolytique.",
  },
  {
    titre: "Mobilisation et autonomie",
    icon: Activity,
    interventions: [
      "Évaluer la tolérance aux activités quotidiennes.",
      "Prévoir des périodes de repos.",
      "Accompagner les déplacements selon la condition clinique.",
      "Augmenter progressivement les activités après stabilisation.",
      "Surveiller la dyspnée et les symptômes orthostatiques.",
    ],
    justification:
      "L’alternance entre repos et activité adaptée aide à limiter les symptômes et à préserver l’autonomie.",
  },
  {
    titre: "Enseignement et préparation au congé",
    icon: GraduationCap,
    interventions: [
      "Explorer la compréhension de la maladie.",
      "Identifier les obstacles à l’adhésion au traitement.",
      "Enseigner les signes de décompensation.",
      "Réviser la technique de pesée quotidienne.",
      "Vérifier la compréhension par reformulation.",
    ],
    justification:
      "Un enseignement personnalisé favorise l’autogestion et la reconnaissance précoce des changements cliniques.",
  },
];

const evolution = [
  {
    jour: "Jour 1",
    titre: "Admission et stabilisation",
    poids: "82,0 kg",
    saturation: "88 % AA",
    potassium: "4,1 mmol/L",
    couleur: "bg-[#f1dfe2] text-[#854557]",
    texte:
      "Le patient présente une dyspnée au repos et une congestion pulmonaire. Il bénéficie d’une prise en charge rapide, d’oxygénothérapie selon ordonnance et de furosémide IV prescrit. Une surveillance respiratoire et hémodynamique rapprochée est instaurée.",
  },
  {
    jour: "Jour 2",
    titre: "Amélioration, mais nouvelle anomalie",
    poids: "80,7 kg",
    saturation: "95 % AA",
    potassium: "3,2 mmol/L",
    couleur: "bg-[#eee6d8] text-[#78664b]",
    texte:
      "La dyspnée au repos s’est résorbée. Le bilan des dernières 24 heures est de 1 200 mL d’ingesta et 2 500 mL d’excreta. Le potassium a diminué. L’infirmière évalue le patient, communique le résultat et assure le suivi du remplacement prescrit ainsi que du bilan de contrôle.",
  },
  {
    jour: "Jour 3",
    titre: "Préparation au congé",
    poids: "79,8 kg",
    saturation: "96 % AA",
    potassium: "3,9 mmol/L",
    couleur: "bg-[#dfe9e2] text-[#4c6855]",
    texte:
      "Le patient est stable au repos, les œdèmes ont diminué et la créatinine est à 111 µmol/L. Le passage à un diurétique oral est prescrit. La tolérance au traitement et les connaissances nécessaires au retour à domicile sont évaluées.",
  },
];

const pti = [
  {
    numero: "01",
    constat:
      "Dyspnée au repos et hypoxémie associées à une congestion pulmonaire.",
    directives: [
      "Informer immédiatement l’infirmière de toute augmentation de la dyspnée, désaturation ou modification de l’état de conscience.",
      "Réévaluer la condition respiratoire après les interventions et ajuster la surveillance selon la réponse clinique.",
      "Accompagner les déplacements tant que la dyspnée demeure présente au repos ou au moindre effort.",
    ],
  },
  {
    numero: "02",
    constat:
      "Surcharge liquidienne manifestée par des œdèmes, une congestion pulmonaire et un gain pondéral de 2,5 kg.",
    directives: [
      "Assurer la pesée chaque matin après la première miction, avant le déjeuner, dans des conditions comparables.",
      "Consigner les ingesta et excreta à chaque quart et communiquer toute diminution inhabituelle de la diurèse à l’infirmière.",
      "Réévaluer les signes de congestion après le traitement diurétique selon le plan de surveillance individualisé.",
    ],
  },
  {
    numero: "03",
    constat:
      "Besoin d’enseignement lié à l’autogestion de l’insuffisance cardiaque.",
    directives: [
      "Réviser avec le patient son plan d’action en cas de changement de poids ou de symptômes avant le congé.",
      "Faire verbaliser les signes d’alarme et les démarches à entreprendre.",
      "Vérifier la compréhension du traitement actualisé avant le retour à domicile.",
    ],
  },
];

const questions = [
  {
    question:
      "Quelle est ta priorité à l’arrivée de M. Tremblay?",
    reponse:
      "La respiration et l’oxygénation. Le patient présente une SpO₂ à 88 %, une tachypnée et une dyspnée au repos. Il nécessite une évaluation immédiate, une prise en charge de l’hypoxémie selon les ordonnances ou protocoles applicables et une mobilisation rapide de l’aide clinique.",
  },
  {
    question:
      "Pourquoi M. Tremblay doit-il dormir avec trois oreillers?",
    reponse:
      "Il présente une orthopnée. La position couchée peut accentuer la redistribution du volume sanguin vers le thorax et la congestion pulmonaire, ce qui aggrave sa dyspnée.",
  },
  {
    question:
      "Que représentent les crépitants pulmonaires dans ce contexte?",
    reponse:
      "Ils sont compatibles avec une congestion pulmonaire, en tenant compte des autres données cliniques. Ils ne sont toutefois pas spécifiques à l’insuffisance cardiaque.",
  },
  {
    question:
      "Pourquoi le gain de poids est-il pertinent?",
    reponse:
      "Un gain rapide de 2,5 kg associé à des œdèmes et à une dyspnée suggère une accumulation liquidienne plutôt qu’une simple modification de la masse corporelle.",
  },
  {
    question:
      "Quel est le rôle du furosémide IV durant cette hospitalisation?",
    reponse:
      "Favoriser la natriurèse et la diurèse afin de diminuer la congestion. Son efficacité doit être évaluée à partir des symptômes, du bilan liquidien, du poids et de l’examen clinique.",
  },
  {
    question:
      "Quel est le bilan liquidien des premières 24 heures?",
    reponse:
      "1 200 mL moins 2 500 mL donne un bilan négatif de 1 300 mL. Il faut l’interpréter avec les autres pertes, le poids, la perfusion et la condition clinique.",
  },
  {
    question:
      "Pourquoi le potassium est-il passé de 4,1 à 3,2 mmol/L?",
    reponse:
      "Le furosémide peut augmenter les pertes urinaires de potassium. Il faut considérer aussi les autres médicaments, les apports et la fonction rénale.",
  },
  {
    question:
      "Que fais-tu devant le potassium à 3,2 mmol/L?",
    reponse:
      "Évaluer le patient et rechercher notamment une faiblesse, des palpitations ou une modification du rythme. Communiquer rapidement le résultat selon le contexte, vérifier les ordonnances et assurer le suivi du traitement et du contrôle biologique prescrits.",
  },
  {
    question:
      "Pourquoi la créatinine doit-elle être surveillée?",
    reponse:
      "La congestion, la perfusion rénale et les traitements peuvent tous influencer la fonction rénale. Une variation doit être interprétée avec la diurèse, la tension artérielle et la réponse globale au traitement.",
  },
  {
    question:
      "Une fraction d’éjection à 30 % signifie-t-elle que le cœur fonctionne seulement à 30 %?",
    reponse:
      "Non. La FEVG représente la proportion de sang présente dans le ventricule gauche qui est éjectée à chaque contraction. Une valeur à 30 % indique une fraction d’éjection réduite.",
  },
  {
    question:
      "Comment savoir si le traitement est efficace?",
    reponse:
      "Rechercher une amélioration de la dyspnée, de l’oxygénation et de la tolérance aux activités, une diminution des signes de congestion et une perfusion adéquate, sans complication importante liée au traitement.",
  },
  {
    question:
      "Quel enseignement est essentiel avant le congé?",
    reponse:
      "Le patient doit comprendre ses médicaments, savoir effectuer une pesée quotidienne, reconnaître les signes de détérioration et connaître les personnes ou services à contacter selon son plan d’action personnalisé.",
  },
];

const ressources = [
  {
    titre: "Institut de cardiologie de Montréal",
    description:
      "Comprendre l’insuffisance cardiaque, les examens et les traitements. Une référence québécoise spécialisée.",
    lien: "https://icm-mhi.org/soins-et-services/insuffisance-cardiaque/",
    tag: "Québec",
  },
  {
    titre: "Cœur + AVC",
    description:
      "Information destinée aux patients, symptômes, autogestion et habitudes de vie.",
    lien: "https://www.coeuretavc.ca/maladies-du-coeur/conditions/insuffisance-cardiaque",
    tag: "Canada",
  },
  {
    titre: "Société cardiovasculaire du Canada",
    description:
      "Recommandations sur le traitement pharmacologique de l’insuffisance cardiaque à fraction d’éjection réduite.",
    lien: "https://ccs.ca/guideline/2021-heart-failure-reduced-ef/chapter-2-standard-therapies/",
    tag: "Lignes directrices",
  },
  {
    titre: "Guide canadien de poche",
    description:
      "Guide clinique en français : évaluation, traitement et suivi de l’insuffisance cardiaque.",
    lien: "https://ccs.ca/wp-content/uploads/2022/05/2021-HF-Gui-PG-FR-Web-v2.pdf",
    tag: "Guide clinique",
  },
  {
    titre: "Fraction d’éjection non réduite",
    description:
      "Guide canadien présentant la nomenclature récente et les recommandations pour cette population.",
    lien: "https://ccs.ca/wp-content/uploads/2026/04/CCS_Pocket_Guide_HFnrEF_FR.pdf",
    tag: "Guide clinique",
  },
  {
    titre: "Ordre des infirmières et infirmiers du Québec",
    description:
      "Référence officielle pour la détermination et l’ajustement du plan thérapeutique infirmier.",
    lien: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
    tag: "Pratique professionnelle",
  },
];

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
        className="text-4xl font-medium tracking-tight text-[#33213e] sm:text-5xl"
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 text-sm leading-7 text-[#64566d]"
        >
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#987ba5]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function InsuffisanceCardiaquePage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-10">

        {/* RETOUR AUX RESSOURCES */}

        <Link
          href="/ressources"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] transition hover:text-[#33213e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux ressources
        </Link>

        {/* HERO */}

        <header className="mt-6 overflow-hidden rounded-[28px] bg-[#dfd4ee]">
          <div className="grid lg:grid-cols-[1.35fr_0.65fr]">
            <div className="p-7 sm:p-12 lg:p-14">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#493056]">
                <HeartPulse className="h-4 w-4" />
                Cardiologie
              </p>

              <h1
                className="mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={serif}
              >
                Insuffisance
                <span className="block italic">cardiaque.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#493056] sm:text-lg">
                Comprendre la maladie, reconnaître les signes de
                décompensation et développer ton raisonnement
                clinique à partir d’une situation réelle simulée.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#cas-clinique"
                  className="inline-flex items-center gap-3 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f]"
                >
                  Explorer le cas clinique
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#quiz"
                  className="inline-flex items-center gap-2 rounded-full border border-[#ac96bc] px-6 py-4 text-sm font-semibold transition hover:bg-white/50"
                >
                  Tester mes connaissances
                </a>
              </div>
            </div>

            <aside className="flex flex-col justify-between bg-[#493056] p-8 text-white sm:p-10">
              <HeartPulse
                className="h-20 w-20 text-[#dfd4ee]"
                strokeWidth={1}
              />

              <div className="mt-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#d9c9e5]">
                  Le réflexe clinique
                </p>

                <h2
                  className="mt-4 text-4xl font-medium leading-tight"
                  style={serif}
                >
                  Respiration.
                  <br />
                  Congestion.
                  <br />
                  Perfusion.
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#e4d9ed]">
                  Trois éléments essentiels pour orienter
                  ton évaluation infirmière.
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* NAVIGATION RAPIDE */}

        <nav
          aria-label="Sections de la fiche"
          className="mt-6 flex flex-wrap gap-2 border-b border-[#ded4e1] pb-6"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-[#ded4e1] bg-white px-4 py-2.5 text-xs font-semibold text-[#64566d] transition hover:border-[#493056] hover:bg-[#493056] hover:text-white"
            >
              {item.titre}
            </a>
          ))}
        </nav>

        {/* PHYSIOPATHOLOGIE */}

        <section
          id="comprendre"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Comprendre la maladie."
            description="Avant de mémoriser les interventions, il faut comprendre pourquoi le patient présente ces symptômes."
          />

          <div className={card}>
            <h3 className="text-xl font-semibold">
              Qu’est-ce que l’insuffisance cardiaque ?
            </h3>

            <p className="mt-4 leading-8 text-[#64566d]">
              L’insuffisance cardiaque est un syndrome clinique
              associé à une anomalie de la structure ou du
              fonctionnement du cœur. Le cœur peut éprouver de
              la difficulté à assurer une circulation adéquate
              ou nécessiter des pressions de remplissage élevées.
            </p>

            <p className="mt-4 leading-8 text-[#64566d]">
              Des mécanismes compensatoires peuvent entraîner
              une rétention de sodium et d’eau, contribuant
              à la congestion et à l’apparition de symptômes.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Dysfonction cardiaque",
                "Activation neurohormonale",
                "Rétention hydrosodée",
                "Congestion et symptômes",
              ].map((item, index) => (
                <div
                  key={item}
                  className="relative rounded-xl bg-[#f3edf7] p-5"
                >
                  <p className="text-xs font-semibold text-[#987ba5]">
                    Étape {index + 1}
                  </p>

                  <p className="mt-2 font-semibold">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#765383]">
              Schéma simplifié : ces mécanismes ne se présentent
              pas nécessairement de manière identique chez tous
              les patients.
            </p>
          </div>

          {/* GAUCHE ET DROITE */}

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-[#e0e8ee] p-7">
              <Wind className="h-9 w-9 text-[#496675]" />

              <h3
                className="mt-4 text-3xl"
                style={serif}
              >
                Insuffisance gauche
              </h3>

              <p className="mb-5 mt-3 text-sm leading-7 text-[#496675]">
                L’augmentation des pressions en amont du
                ventricule gauche peut provoquer une congestion
                pulmonaire.
              </p>

              <BulletList items={signesGauche} />
            </article>

            <article className="rounded-2xl bg-[#f1dfe2] p-7">
              <Droplets className="h-9 w-9 text-[#854557]" />

              <h3
                className="mt-4 text-3xl"
                style={serif}
              >
                Insuffisance droite
              </h3>

              <p className="mb-5 mt-3 text-sm leading-7 text-[#854557]">
                L’augmentation des pressions veineuses
                systémiques favorise la congestion périphérique.
              </p>

              <BulletList items={signesDroite} />
            </article>
          </div>

          <div className="mt-5 rounded-2xl bg-[#e4d9ed] p-6">
            <p className="font-semibold">
              À retenir
            </p>

            <p className="mt-2 text-sm leading-7 text-[#493056]">
              Un patient peut présenter simultanément des
              manifestations d’insuffisance cardiaque gauche
              et droite. L’évaluation doit porter sur l’ensemble
              de sa condition clinique.
            </p>
          </div>

          {/* FRACTION D'ÉJECTION */}

          <div className={`mt-6 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              La fraction d’éjection
            </h3>

            <p className="mt-3 leading-7 text-[#64566d]">
              La fraction d’éjection ventriculaire gauche
              (FEVG) correspond à la proportion du volume
              sanguin ventriculaire éjectée lors d’une
              contraction.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-[#493056] p-6 text-white">
                <p className="text-4xl font-medium" style={serif}>
                  ≤ 40 %
                </p>

                <p className="mt-3 font-semibold">
                  FEVG réduite
                </p>

                <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
                  Insuffisance cardiaque à fraction d’éjection
                  réduite (ICFER).
                </p>
              </div>

              <div className="rounded-2xl bg-[#f3edf7] p-6">
                <p className="text-4xl" style={serif}>
                  &gt; 40 %
                </p>

                <p className="mt-3 font-semibold">
                  FEVG non réduite
                </p>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  Regroupe notamment les fractions d’éjection
                  légèrement réduites (41–49 %) et préservées
                  (50 % ou plus), selon la nomenclature
                  canadienne récente.
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-[#64566d]">
              Une fraction d’éjection préservée n’exclut pas
              l’insuffisance cardiaque. Le diagnostic repose
              sur un ensemble de données cliniques et
              paracliniques.
            </p>
          </div>

          {/* FACTEURS DE DÉCOMPENSATION */}

          <div className={`mt-5 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Pourquoi le patient décompense-t-il ?
            </h3>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {facteurs.map((facteur) => (
                <div
                  key={facteur}
                  className="flex items-start gap-3 rounded-xl bg-[#f6f1f8] p-4 text-sm leading-6"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#987ba5]" />
                  {facteur}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAS CLINIQUE */}

        <section
          id="cas-clinique"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Rencontre M. Tremblay."
            description="Un cas clinique fictif conçu pour pratiquer ton raisonnement infirmier en médecine."
          />

          <div className="overflow-hidden rounded-[28px] border border-[#ded4e1] bg-white">
            <div className="bg-[#493056] p-7 text-white sm:p-9">
              <div className="flex flex-wrap items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                  <Stethoscope className="h-8 w-8" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#dfd4ee]">
                    Dossier clinique fictif
                  </p>

                  <h3
                    className="mt-2 text-4xl"
                    style={serif}
                  >
                    Michel Tremblay
                  </h3>

                  <p className="mt-2 text-sm text-[#e4d9ed]">
                    72 ans · Hospitalisation en médecine
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Motif", "Dyspnée progressive"],
                  ["Diagnostic médical", "IC décompensée"],
                  ["Allergies", "Aucune connue"],
                  ["Poids habituel", "79,5 kg"],
                ].map(([label, valeur]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-[#f3edf7] p-4"
                  >
                    <p className="text-xs font-semibold text-[#765383]">
                      {label}
                    </p>

                    <p className="mt-2 font-semibold">
                      {valeur}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-8 text-xl font-semibold">
                Histoire de la maladie actuelle
              </h3>

              <p className="mt-4 leading-8 text-[#64566d]">
                M. Tremblay se présente à l’urgence pour une
                dyspnée progressive depuis cinq jours.
                Initialement présente lors des efforts, elle
                est maintenant présente au repos.
              </p>

              <p className="mt-4 leading-8 text-[#64566d]">
                Il rapporte dormir avec trois oreillers,
                se réveiller la nuit avec une sensation
                d’étouffement et constater une augmentation
                des œdèmes aux chevilles.
              </p>

              <p className="mt-4 leading-8 text-[#64566d]">
                Son poids a augmenté de 2,5 kg en quatre jours.
                Il mentionne avoir sauté plusieurs prises de
                furosémide au cours de la dernière semaine
                parce qu’il trouvait les mictions fréquentes
                incommodantes.
              </p>

              <p className="mt-4 leading-8 text-[#64566d]">
                Il rapporte également avoir consommé plusieurs
                repas préparés riches en sodium. Il ne présente
                pas de douleur thoracique au moment de
                l’évaluation.
              </p>

              <div className="mt-6 rounded-xl bg-[#eee6d8] p-5">
                <p className="font-semibold text-[#78664b]">
                  À toi de réfléchir
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Quels éléments de son histoire pourraient
                  avoir contribué à la décompensation ?
                  Quelles autres causes devrais-tu explorer ?
                </p>

                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-semibold">
                    Afficher la piste de réflexion
                  </summary>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    Les omissions du diurétique et l’apport
                    élevé en sodium sont des facteurs possibles.
                    Il faut aussi rechercher une infection,
                    une arythmie, une ischémie, une atteinte
                    rénale ou un autre facteur déclenchant.
                  </p>
                </details>
              </div>
            </div>
          </div>

          {/* ANTÉCÉDENTS */}

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <article className={card}>
              <ClipboardList className="h-7 w-7 text-[#765383]" />

              <h3 className="mb-5 mt-4 text-2xl font-semibold">
                Antécédents médicaux
              </h3>

              <BulletList items={antecedents} />
            </article>

            <article className={card}>
              <Pill className="h-7 w-7 text-[#765383]" />

              <h3 className="mb-5 mt-4 text-2xl font-semibold">
                Médication habituelle
              </h3>

              <BulletList
                items={[
                  "Furosémide PO.",
                  "Sacubitril / valsartan PO.",
                  "Bisoprolol PO.",
                  "Spironolactone PO.",
                  "Dapagliflozine PO.",
                  "Acide acétylsalicylique PO.",
                  "Atorvastatine PO.",
                  "Metformine PO.",
                ]}
              />

              <p className="mt-4 text-xs leading-6 text-[#765383]">
                Les posologies sont volontairement omises.
                Le scénario ne constitue pas une ordonnance.
              </p>
            </article>
          </div>

          {/* SIGNES VITAUX */}

          <div className={`mt-5 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Signes vitaux à l’admission
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-6">
              {signesVitaux.map((signe) => (
                <div
                  key={signe.nom}
                  className={`rounded-xl p-4 ${
                    signe.alerte
                      ? "bg-[#f7e5e5] text-[#963f4d]"
                      : "bg-[#f3edf7] text-[#493056]"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    {signe.nom}
                  </p>

                  <p className="mt-3 text-2xl font-bold sm:text-3xl">
                    {signe.valeur}
                  </p>

                  <p className="mt-1 text-xs leading-5">
                    {signe.unite}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-5">
              <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-red-700" />

              <div>
                <p className="font-semibold text-red-900">
                  Priorité immédiate : respiration
                </p>

                <p className="mt-2 text-sm leading-7 text-red-900">
                  L’association de l’hypoxémie, de la tachypnée
                  et de la dyspnée au repos nécessite une prise
                  en charge immédiate. Ne pas retarder les
                  interventions urgentes pour compléter
                  l’ensemble du questionnaire.
                </p>
              </div>
            </div>
          </div>

          {/* EXAMEN CLINIQUE */}

          <div className="mt-8">
            <h3
              className="text-3xl"
              style={serif}
            >
              Ton évaluation infirmière
            </h3>

            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {evaluation.map((item) => (
                <article
                  key={item.titre}
                  className="rounded-2xl border border-[#ded4e1] bg-white p-6"
                >
                  <h4 className="font-semibold">
                    {item.titre}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {item.texte}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LABORATOIRES */}

        <section
          id="laboratoires"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Interpréter les résultats."
            description="Ne mémorise pas seulement les valeurs : cherche à comprendre leur pertinence pour ce patient."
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
                      Interprétation clinique
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {laboratoires.map((lab) => (
                    <tr
                      key={lab.examen}
                      className="border-b border-[#e8dfe9] last:border-0"
                    >
                      <td className="p-5 font-semibold">
                        {lab.examen}
                      </td>

                      <td className="whitespace-nowrap p-5 font-semibold text-[#765383]">
                        {lab.resultat}
                      </td>

                      <td className="p-5 leading-7 text-[#64566d]">
                        {lab.interpretation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs leading-6 text-[#765383]">
            Les valeurs de référence varient selon les
            laboratoires, les méthodes utilisées et les
            caractéristiques du patient.
          </p>

          <h3
            className="mt-8 text-3xl"
            style={serif}
          >
            Examens diagnostiques
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {examens.map((examen) => (
              <article
                key={examen.titre}
                className="rounded-2xl border border-[#ded4e1] bg-white p-6"
              >
                <p className="font-semibold">
                  {examen.titre}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {examen.resultat}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* MÉDICAMENTS */}

        <section
          id="medicaments"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Comprendre les médicaments."
            description="Pourquoi sont-ils prescrits ? Quelles surveillances dois-tu effectuer ? Quels effets indésirables dois-tu reconnaître ?"
          />

          <div className="rounded-2xl bg-[#e4d9ed] p-7">
            <h3
              className="text-3xl"
              style={serif}
            >
              Les quatre piliers du traitement
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#493056]">
              Chez les patients atteints d’insuffisance
              cardiaque à fraction d’éjection réduite,
              quatre grandes classes de médicaments sont
              privilégiées en l’absence de contre-indications.
              Leur prescription est individualisée.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "ARNI ou IECA / ARA",
                "Bêtabloquant approprié",
                "Antagoniste des minéralocorticoïdes",
                "Inhibiteur du SGLT2",
              ].map((pilier) => (
                <div
                  key={pilier}
                  className="rounded-xl bg-white p-4 text-sm font-semibold"
                >
                  {pilier}
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#493056]">
              Les diurétiques de l’anse ont un rôle important
              pour soulager la congestion, mais ne constituent
              pas l’un de ces quatre piliers.
            </p>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {medicaments.map((medicament) => (
              <article
                key={medicament.nom}
                className={card}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${medicament.couleur}`}
                  >
                    <Pill className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      {medicament.nom}
                    </h3>

                    <p className="mt-1 text-sm text-[#765383]">
                      {medicament.commercial}
                    </p>
                  </div>
                </div>

                <p
                  className={`mt-4 inline-block rounded-full px-3 py-1.5 text-xs font-semibold ${medicament.couleur}`}
                >
                  {medicament.classe}
                </p>

                <p className="mt-5 text-sm font-semibold">
                  Pourquoi le patient le reçoit-il ?
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  {medicament.role}
                </p>

                <p className="mb-3 mt-5 text-sm font-semibold">
                  Surveillances infirmières
                </p>

                <BulletList items={medicament.surveillances} />

                <div className="mt-5 rounded-xl bg-[#f7f0e5] p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#78664b]">
                    <AlertTriangle className="h-4 w-4" />
                    Vigilance
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#78664b]">
                    {medicament.vigilance}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* TRAITEMENTS HOSPITALIERS */}

          <div className={`mt-5 ${card}`}>
            <h3
              className="text-3xl"
              style={serif}
            >
              Traitements durant son hospitalisation
            </h3>

            <div className="mt-5 space-y-4">
              {[
                {
                  titre: "Furosémide IV",
                  texte:
                    "Prescrit pour traiter la congestion aiguë. Surveillance de la réponse clinique, de la diurèse, des électrolytes et de la fonction rénale.",
                },
                {
                  titre: "Oxygénothérapie",
                  texte:
                    "Initiée en raison de l’hypoxémie et ajustée selon la cible prescrite et la réponse clinique.",
                },
                {
                  titre: "Remplacement du potassium",
                  texte:
                    "Prescrit au deuxième jour suivant la découverte d’une hypokaliémie. Contrôle biologique après le traitement selon ordonnance.",
                },
                {
                  titre: "Révision de la médication habituelle",
                  texte:
                    "L’équipe réévalue les médicaments cardiaques et antidiabétiques selon la stabilité clinique, les apports, la tension artérielle et la fonction rénale.",
                },
                {
                  titre: "Transition vers le traitement oral",
                  texte:
                    "Le diurétique oral est réintroduit selon ordonnance après amélioration clinique. La réponse et la tolérance sont évaluées avant le congé.",
                },
              ].map((traitement) => (
                <div
                  key={traitement.titre}
                  className="rounded-xl bg-[#f3edf7] p-5"
                >
                  <p className="font-semibold">
                    {traitement.titre}
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {traitement.texte}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SOINS INFIRMIERS */}

        <section
          id="soins"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Tes soins infirmiers."
            description="Les interventions ne sont pas isolées : chacune répond à un problème clinique ou à un risque identifié."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {soins.map((soin) => {
              const Icon = soin.icon;

              return (
                <article
                  key={soin.titre}
                  className={card}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="text-xl font-semibold">
                      {soin.titre}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <BulletList items={soin.interventions} />
                  </div>

                  <div className="mt-6 rounded-xl bg-[#f3edf7] p-5">
                    <p className="text-sm font-semibold text-[#765383]">
                      Pourquoi ?
                    </p>

                    <p className="mt-2 text-sm leading-7 text-[#64566d]">
                      {soin.justification}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* DÉTÉRIORATION */}

          <div className="mt-6 rounded-[24px] bg-[#854557] p-7 text-white sm:p-9">
            <AlertTriangle className="h-9 w-9" />

            <h3
              className="mt-4 text-4xl"
              style={serif}
            >
              Signes de détérioration
            </h3>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#f7e5e8]">
              Ces manifestations nécessitent une évaluation
              immédiate et une réponse adaptée à leur gravité.
              En présence d’instabilité, activer les mécanismes
              d’urgence du milieu sans délai.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Détresse respiratoire",
                "Diminution de la saturation malgré les interventions",
                "Expectorations mousseuses rosées",
                "Douleur thoracique nouvelle",
                "Hypotension avec signes d’hypoperfusion",
                "Confusion ou altération de la conscience",
                "Diminution importante de la diurèse",
                "Arythmie accompagnée de signes d’instabilité",
              ].map((signe) => (
                <div
                  key={signe}
                  className="flex items-start gap-3 rounded-xl bg-white/10 p-4 text-sm leading-6"
                >
                  <AlertTriangle className="mt-1 h-4 w-4 shrink-0" />
                  {signe}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÉVOLUTION */}

        <section
          id="evolution"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Suis son évolution."
            description="Un patient change d’un quart de travail à l’autre. Tes priorités et tes surveillances doivent évoluer avec lui."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {evolution.map((jour) => (
              <article
                key={jour.jour}
                className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white"
              >
                <div className={`p-5 ${jour.couleur}`}>
                  <p className="text-xs font-semibold uppercase tracking-widest">
                    {jour.jour}
                  </p>

                  <h3
                    className="mt-2 text-3xl leading-tight"
                    style={serif}
                  >
                    {jour.titre}
                  </h3>
                </div>

                <div className="p-6">
                  <div className="space-y-3">
                    {[
                      ["Poids", jour.poids],
                      ["SpO₂", jour.saturation],
                      ["Potassium", jour.potassium],
                    ].map(([label, valeur]) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-3 border-b border-[#e8dfe9] pb-3 text-sm"
                      >
                        <span className="text-[#64566d]">
                          {label}
                        </span>

                        <span className="font-semibold">
                          {valeur}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#64566d]">
                    {jour.texte}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* GRAPHIQUE DE POIDS */}

          <div className={`mt-5 ${card}`}>
            <div className="flex items-center gap-3">
              <Scale className="h-6 w-6 text-[#765383]" />

              <h3 className="text-xl font-semibold">
                Évolution du poids
              </h3>
            </div>

            <div className="mt-8 flex h-56 items-end justify-around gap-5 border-b border-[#ded4e1] px-2 sm:px-10">
              {[
                {
                  jour: "Jour 1",
                  poids: "82,0 kg",
                  hauteur: "100%",
                  couleur: "bg-[#854557]",
                },
                {
                  jour: "Jour 2",
                  poids: "80,7 kg",
                  hauteur: "67.5%",
                  couleur: "bg-[#987ba5]",
                },
                {
                  jour: "Jour 3",
                  poids: "79,8 kg",
                  hauteur: "45%",
                  couleur: "bg-[#789587]",
                },
              ].map((item) => (
                <div
                  key={item.jour}
                  className="flex h-full w-full max-w-32 flex-col justify-end"
                >
                  <div
                    className={`flex min-h-16 items-start justify-center rounded-t-xl pt-3 text-xs font-semibold text-white sm:text-sm ${item.couleur}`}
                    style={{ height: item.hauteur }}
                  >
                    {item.poids}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-3 text-center text-xs font-semibold text-[#765383]">
              <span>Jour 1</span>
              <span>Jour 2</span>
              <span>Jour 3</span>
            </div>

            <p className="mt-4 text-xs text-[#64566d]">
              Échelle de comparaison : 78 à 82 kg.
            </p>

            <div className="mt-6 rounded-xl bg-[#dfe9e2] p-5">
              <p className="text-lg font-semibold text-[#4c6855]">
                Variation totale : −2,2 kg
              </p>

              <p className="mt-2 text-sm leading-7 text-[#4c6855]">
                La diminution pondérale s’accompagne ici
                d’une amélioration respiratoire. Elle doit
                cependant être interprétée avec l’état de
                perfusion, la tension artérielle, la diurèse
                et les résultats biologiques.
              </p>
            </div>
          </div>
        </section>

        {/* PTI */}

        <section
          id="pti"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Construire son PTI."
            description="Exemple de constats et de directives individualisés à partir de l’évaluation de M. Tremblay."
          />

          <div className="space-y-4">
            {pti.map((item) => (
              <article
                key={item.numero}
                className={card}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#493056] text-xl text-white"
                    style={serif}
                  >
                    {item.numero}
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                      Constat
                    </p>

                    <h3 className="mt-2 text-xl font-semibold leading-8">
                      {item.constat}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {item.directives.map((directive, index) => (
                    <div
                      key={directive}
                      className="flex gap-3 rounded-xl bg-[#f3edf7] p-4"
                    >
                      <span className="shrink-0 text-xs font-semibold text-[#765383]">
                        {Number(item.numero)}.{index + 1}
                      </span>

                      <p className="text-sm leading-7 text-[#64566d]">
                        {directive}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-[#b49fbf] bg-[#e4d9ed] p-7">
            <h3
              className="text-3xl"
              style={serif}
            >
              Ajustement du PTI — Jour 2
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#493056]">
              Une nouvelle hypokaliémie est découverte.
              L’infirmière procède à une évaluation et
              détermine si un suivi clinique particulier
              doit être ajouté au PTI.
            </p>

            <div className="mt-5 rounded-xl bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                Nouveau constat possible
              </p>

              <p className="mt-2 font-semibold">
                Hypokaliémie à 3,2 mmol/L durant le traitement
                diurétique.
              </p>

              <p className="mb-3 mt-5 text-sm font-semibold">
                Directives possibles
              </p>

              <BulletList
                items={[
                  "Aviser immédiatement l’infirmière si apparition de palpitations, faiblesse inhabituelle ou modification du rythme cardiaque.",
                  "Assurer le suivi du résultat de potassium de contrôle après le remplacement prescrit et le communiquer à l’équipe concernée.",
                ]}
              />
            </div>

            <p className="mt-5 text-sm leading-7 text-[#493056]">
              Réévaluer également les constats précédents.
              Lorsque l’hypoxémie et la dyspnée au repos
              sont résolues, ajuster les directives devenues
              inutiles si la condition clinique le permet.
            </p>
          </div>

          <div className="mt-5 rounded-2xl bg-white p-6">
            <p className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-5 w-5 text-[#765383]" />
              Attention
            </p>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              Le PTI ne remplace pas le plan de soins, les
              ordonnances ou les protocoles. Il rassemble les
              constats et les directives particulières
              nécessaires au suivi clinique de la personne.
              Il doit être déterminé et ajusté par l’infirmière
              selon son évaluation.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/generer"
              className="inline-flex items-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white hover:bg-[#60406f]"
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/corriger"
              className="inline-flex items-center gap-2 rounded-full border border-[#ded4e1] bg-white px-6 py-4 text-sm font-semibold transition hover:bg-[#e4d9ed]"
            >
              Corriger mon PTI
            </Link>
          </div>
        </section>

        {/* SBAR */}

        <section className="mt-16">
          <SectionTitle
            titre="Communiquer efficacement."
            description="Exemple de transmission SBAR au deuxième jour de l’hospitalisation."
          />

          <div className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">
            {[
              {
                lettre: "S",
                titre: "Situation",
                texte:
                  "Je vous contacte concernant M. Tremblay, hospitalisé pour insuffisance cardiaque décompensée. Son potassium est maintenant à 3,2 mmol/L.",
              },
              {
                lettre: "B",
                titre: "Background — Antécédents",
                texte:
                  "Il présente une FEVG de 30 % et reçoit du furosémide IV. Son potassium était à 4,1 mmol/L à l’admission.",
              },
              {
                lettre: "A",
                titre: "Assessment — Évaluation",
                texte:
                  "Sa dyspnée s’est améliorée et son bilan liquidien est négatif de 1 300 mL. Il ne rapporte actuellement ni palpitations ni faiblesse inhabituelle. Je poursuis l’évaluation clinique.",
              },
              {
                lettre: "R",
                titre: "Recommendation — Demande",
                texte:
                  "Je souhaite obtenir une réévaluation du traitement et des ordonnances concernant la correction du potassium et le contrôle biologique.",
              },
            ].map((item) => (
              <div
                key={item.lettre}
                className="flex gap-5 border-b border-[#ded4e1] p-6 last:border-0 sm:p-8"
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

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.texte}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ENSEIGNEMENT ET CONGÉ */}

        <section
          id="conge"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Préparer le retour à domicile."
            description="Le congé est aussi un moment clé du suivi infirmier."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <article className={card}>
              <Scale className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-4 text-xl font-semibold">
                Pesée quotidienne
              </h3>

              <div className="mt-4">
                <BulletList
                  items={[
                    "Utiliser la même balance.",
                    "Se peser le matin après avoir uriné, avant de déjeuner.",
                    "Porter des vêtements similaires.",
                    "Noter les résultats.",
                    "Suivre les seuils du plan d’action convenu avec l’équipe.",
                  ]}
                />
              </div>
            </article>

            <article className={card}>
              <Pill className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-4 text-xl font-semibold">
                Adhésion aux médicaments
              </h3>

              <div className="mt-4">
                <BulletList
                  items={[
                    "Comprendre le rôle de chaque médicament.",
                    "Utiliser un pilulier si approprié.",
                    "Discuter des effets indésirables avec l’équipe.",
                    "Ne pas modifier soi-même les doses sans plan établi.",
                    "Vérifier la médication en vente libre avec le pharmacien.",
                  ]}
                />
              </div>
            </article>

            <article className={card}>
              <Droplets className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-4 text-xl font-semibold">
                Sodium et hydratation
              </h3>

              <div className="mt-4">
                <BulletList
                  items={[
                    "Reconnaître les aliments riches en sodium.",
                    "Apprendre à lire les étiquettes nutritionnelles.",
                    "Privilégier les recommandations nutritionnelles personnalisées.",
                    "Respecter une restriction hydrique seulement lorsqu’elle est indiquée.",
                    "Consulter la nutritionniste au besoin.",
                  ]}
                />
              </div>
            </article>

            <article className={card}>
              <Activity className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-4 text-xl font-semibold">
                Activités et suivi
              </h3>

              <div className="mt-4">
                <BulletList
                  items={[
                    "Reprendre progressivement les activités selon la tolérance.",
                    "Reconnaître les signes d’intolérance à l’effort.",
                    "Connaître les rendez-vous et suivis nécessaires.",
                    "Effectuer les prélèvements de contrôle prescrits.",
                    "Savoir comment joindre l’équipe traitante.",
                  ]}
                />
              </div>
            </article>
          </div>

          {/* PLAN D'ACTION */}

          <h3
            className="mt-10 text-3xl"
            style={serif}
          >
            Reconnaître les zones d’alerte
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#64566d]">
            Exemple de plan d’action éducatif, à personnaliser
            avec l’équipe traitante.
          </p>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <article className="rounded-2xl border border-[#c9dacf] bg-[#e2ece4] p-6">
              <div className="flex items-center gap-2 text-[#4c6855]">
                <span className="h-3 w-3 rounded-full bg-[#60866c]" />
                <p className="font-semibold">Zone verte</p>
              </div>

              <h4
                className="mt-4 text-3xl text-[#4c6855]"
                style={serif}
              >
                État stable
              </h4>

              <div className="mt-5">
                <BulletList
                  items={[
                    "Respiration habituelle.",
                    "Poids relativement stable.",
                    "Aucun nouvel œdème.",
                    "Activités habituelles tolérées.",
                  ]}
                />
              </div>

              <p className="mt-5 text-sm font-semibold text-[#4c6855]">
                Poursuivre le plan de soins.
              </p>
            </article>

            <article className="rounded-2xl border border-[#e4d4b7] bg-[#f7efdd] p-6">
              <div className="flex items-center gap-2 text-[#78664b]">
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <p className="font-semibold">Zone jaune</p>
              </div>

              <h4
                className="mt-4 text-3xl text-[#78664b]"
                style={serif}
              >
                Changements
              </h4>

              <div className="mt-5">
                <BulletList
                  items={[
                    "Gain rapide d’environ 1,5 kg en un à deux jours ou 2,5 kg en une semaine.",
                    "Augmentation des œdèmes.",
                    "Dyspnée à l’effort plus importante.",
                    "Besoin de plus d’oreillers pour dormir.",
                  ]}
                />
              </div>

              <p className="mt-5 text-sm font-semibold text-[#78664b]">
                Communiquer rapidement avec l’équipe traitante
                selon le plan d’action.
              </p>
            </article>

            <article className="rounded-2xl border border-[#e8c8ce] bg-[#f7e5e8] p-6">
              <div className="flex items-center gap-2 text-[#854557]">
                <span className="h-3 w-3 rounded-full bg-[#a94455]" />
                <p className="font-semibold">Zone rouge</p>
              </div>

              <h4
                className="mt-4 text-3xl text-[#854557]"
                style={serif}
              >
                Urgence
              </h4>

              <div className="mt-5">
                <BulletList
                  items={[
                    "Détresse respiratoire.",
                    "Douleur thoracique aiguë évocatrice d’une urgence.",
                    "Perte de conscience.",
                    "Dyspnée importante et soudaine.",
                  ]}
                />
              </div>

              <p className="mt-5 text-sm font-semibold text-[#854557]">
                Appeler immédiatement le 911.
              </p>
            </article>
          </div>
        </section>

        {/* QUIZ INTERACTIF */}

        <section
          id="quiz"
          className="mt-16 scroll-mt-28"
        >
          <div className="rounded-[28px] bg-[#dfd4ee] p-7 sm:p-10">
            <GraduationCap
              className="h-10 w-10 text-[#493056]"
              strokeWidth={1.5}
            />

            <h2
              className="mt-5 text-4xl leading-tight sm:text-5xl"
              style={serif}
            >
              À ton tour de raisonner.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#493056]">
              Réponds mentalement aux questions avant
              d’afficher les réponses. Concentre-toi sur
              la justification de tes décisions.
            </p>
          </div>

          <div className="mt-5 space-y-3">
            {questions.map((item, index) => (
              <details
                key={item.question}
                className="group overflow-hidden rounded-2xl border border-[#ded4e1] bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 transition hover:bg-[#f3edf7] sm:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] text-xs font-semibold text-[#493056]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="flex-1 text-sm font-semibold leading-7 sm:text-base">
                    {item.question}
                  </span>

                  <ChevronDown className="h-5 w-5 shrink-0 text-[#765383] transition group-open:rotate-180" />
                </summary>

                <div className="border-t border-[#ded4e1] bg-[#f6f1f8] p-6">
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">
                    <CheckCircle className="h-5 w-5" />
                    Explication
                  </p>

                  <p className="mt-3 text-sm leading-8 text-[#64566d]">
                    {item.reponse}
                  </p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Link
              href="/quiz"
              className="inline-flex items-center gap-3 rounded-full bg-[#33213e] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f]"
            >
              Continuer avec les quiz cliniques
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* RÉSUMÉ */}

        <section className="mt-16 rounded-[28px] bg-[#493056] p-8 text-white sm:p-12">
          <h2
            className="text-4xl sm:text-5xl"
            style={serif}
          >
            L’essentiel à retenir.
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              {
                titre: "Respiration",
                texte:
                  "Reconnaître rapidement l’hypoxémie et les signes de congestion pulmonaire.",
              },
              {
                titre: "Équilibre liquidien",
                texte:
                  "Interpréter ensemble le poids, les œdèmes, la diurèse et les symptômes.",
              },
              {
                titre: "Médicaments",
                texte:
                  "Comprendre leur indication et surveiller leur efficacité ainsi que leurs effets indésirables.",
              },
              {
                titre: "Autogestion",
                texte:
                  "Préparer le patient à reconnaître les signes de décompensation et à savoir quand demander de l’aide.",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-xl bg-white/10 p-6"
              >
                <h3 className="text-lg font-semibold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
                  {item.texte}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* RÉFÉRENCES */}

        <section
          id="sources"
          className="mt-16 scroll-mt-28"
        >
          <SectionTitle
            titre="Pour aller plus loin."
            description="Des ressources reconnues pour approfondir tes connaissances et préparer tes stages."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {ressources.map((ressource) => (
              <a
                key={ressource.lien}
                href={ressource.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#987ba5] hover:bg-[#f6f1f8]"
              >
                <div className="flex items-start justify-between gap-3">
                  <BookOpen className="h-6 w-6 text-[#765383]" />

                  <span className="rounded-full bg-[#e4d9ed] px-3 py-1 text-xs font-semibold text-[#493056]">
                    {ressource.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {ressource.titre}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                  {ressource.description}
                </p>

                <p className="mt-5 flex items-center gap-2 border-t border-[#e8dfe9] pt-4 text-sm font-semibold text-[#765383]">
                  Consulter la ressource
                  <ExternalLink className="h-4 w-4" />
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* AVERTISSEMENT */}

        <footer className="mt-12 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <h2 className="font-semibold">
                Une ressource éducative
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Le cas clinique, les résultats biologiques
                et l’évolution présentés sur cette page
                sont fictifs. Cette ressource vise à soutenir
                l’apprentissage et ne remplace pas le
                jugement clinique, les ordonnances,
                les protocoles du milieu ou la supervision
                professionnelle.
              </p>

              <p className="mt-3 text-xs text-[#765383]">
                Repère PTI · Ressources cliniques
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#ded4e1] pt-5">
            <Link
              href="/ressources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:text-[#33213e]"
            >
              <ArrowLeft className="h-4 w-4" />
              Explorer les autres ressources
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}