"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  TestTubes,
  HeartPulse,
  Search,
  CheckCircle,
  XCircle,
  GraduationCap,
  ShieldCheck,
  Layers,
  RefreshCw,
  Bookmark,
  ExternalLink,
} from "lucide-react";

type Analyse = {
  id: string;
  nom: string;
  abreviation: string;
  categorie: string;
  reference: string;
  role: string;
  bas: string;
  haut: string;
  surveillance: string;
  retenir: string;
  source: string;
};

const baseSource = "https://medlineplus.gov/lab-tests/";

const analyses: Analyse[] = [
  {
    id: "hb",
    nom: "Hémoglobine",
    abreviation: "Hb",
    categorie: "Hématologie",
    reference: "F : 115–165 g/L · H : 130–180 g/L",
    role: "Protéine des globules rouges qui transporte l’oxygène.",
    bas: "Anémie, perte sanguine ou diminution de la production des globules rouges, entre autres.",
    haut: "Déshydratation ou augmentation de la masse de globules rouges, entre autres.",
    surveillance:
      "Mettre en relation avec la fatigue, la pâleur, la dyspnée, les signes vitaux et les pertes sanguines possibles.",
    retenir: "Transport de l’oxygène.",
    source: baseSource + "hemoglobin-test/",
  },
  {
    id: "leuco",
    nom: "Leucocytes",
    abreviation: "GB / WBC",
    categorie: "Hématologie",
    reference: "4,0–11,0 × 10⁹/L",
    role: "Cellules participant à la défense immunitaire.",
    bas: "Certaines infections, traitements ou atteintes de la moelle osseuse.",
    haut: "Infection, inflammation ou réponse au stress, entre autres.",
    surveillance:
      "Observer les signes d’infection, la température, la formule leucocytaire et l’évolution des résultats.",
    retenir: "Défense immunitaire.",
    source: baseSource + "complete-blood-count-cbc/",
  },
  {
    id: "plaquettes",
    nom: "Plaquettes",
    abreviation: "PLT",
    categorie: "Hématologie",
    reference: "150–400 × 10⁹/L",
    role: "Participent à l’hémostase et à la formation du clou plaquettaire.",
    bas: "Thrombocytopénie pouvant être associée à un risque hémorragique.",
    haut: "Thrombocytose réactionnelle ou liée à certaines maladies hématologiques.",
    surveillance:
      "Rechercher les ecchymoses, les pétéchies, les saignements et les médicaments influençant l’hémostase.",
    retenir: "Hémostase et saignements.",
    source: baseSource + "platelet-tests/",
  },
  {
    id: "vgm",
    nom: "Volume globulaire moyen",
    abreviation: "VGM / MCV",
    categorie: "Hématologie",
    reference: "82–99 fL",
    role: "Mesure le volume moyen des globules rouges.",
    bas: "Microcytose, notamment dans certaines anémies ferriprives.",
    haut: "Macrocytose, notamment dans certaines carences en vitamine B12 ou en folates.",
    surveillance:
      "Interpréter avec l’hémoglobine, la ferritine et les autres indices érythrocytaires.",
    retenir: "Taille moyenne des globules rouges.",
    source: baseSource + "complete-blood-count-cbc/",
  },
  {
    id: "sodium",
    nom: "Sodium",
    abreviation: "Na⁺",
    categorie: "Électrolytes",
    reference: "135–145 mmol/L",
    role: "Participe à l’équilibre hydrique et au fonctionnement neurologique.",
    bas: "Hyponatrémie : les causes possibles incluent notamment certains médicaments et des déséquilibres hydriques.",
    haut: "Hypernatrémie : peut notamment refléter un déficit relatif en eau.",
    surveillance:
      "Mettre en relation avec l’état neurologique, l’hydratation, les pertes liquidiennes et le bilan ingesta-excreta.",
    retenir: "Équilibre de l’eau et état neurologique.",
    source: baseSource + "sodium-blood-test/",
  },
  {
    id: "potassium",
    nom: "Potassium",
    abreviation: "K⁺",
    categorie: "Électrolytes",
    reference: "3,5–5,2 mmol/L",
    role: "Essentiel au fonctionnement musculaire, neurologique et électrique du cœur.",
    bas: "Hypokaliémie : peut être associée à des pertes digestives ou à certains diurétiques.",
    haut: "Hyperkaliémie : peut être associée à une atteinte rénale, certains médicaments ou un prélèvement hémolysé.",
    surveillance:
      "Évaluer les symptômes, la faiblesse musculaire, le rythme cardiaque et les résultats rénaux. Respecter le protocole de communication des résultats critiques.",
    retenir: "Fonction musculaire et rythme cardiaque.",
    source: baseSource + "potassium-blood-test/",
  },
  {
    id: "magnesium",
    nom: "Magnésium",
    abreviation: "Mg²⁺",
    categorie: "Électrolytes",
    reference: "0,73–1,00 mmol/L (19–79 ans)",
    role: "Participe au fonctionnement musculaire et neurologique.",
    bas: "Pertes digestives ou rénales, entre autres.",
    haut: "Peut notamment être associé à une diminution de l’élimination rénale.",
    surveillance:
      "Mettre en relation avec les symptômes neuromusculaires, le potassium, le calcium et la fonction rénale.",
    retenir: "Fonction neuromusculaire.",
    source: baseSource + "electrolyte-panel/",
  },
  {
    id: "creatinine",
    nom: "Créatinine",
    abreviation: "Cr",
    categorie: "Fonction rénale",
    reference: "F : 47–87 µmol/L · H : 62–112 µmol/L (19–79 ans)",
    role: "Déchet issu du métabolisme musculaire, éliminé principalement par les reins.",
    bas: "Peut notamment refléter une faible masse musculaire.",
    haut: "Peut refléter une diminution de la filtration rénale, selon le contexte.",
    surveillance:
      "Comparer avec les résultats antérieurs, la diurèse, l’état hydrique, le DFGe et les médicaments.",
    retenir: "Indicateur de filtration rénale.",
    source: baseSource + "creatinine-test/",
  },
  {
    id: "alt",
    nom: "Alanine aminotransférase",
    abreviation: "ALT",
    categorie: "Fonction hépatique",
    reference: "F : < 29 U/L · H : < 47 U/L (19–79 ans)",
    role: "Enzyme dont l’augmentation peut refléter une atteinte des cellules hépatiques.",
    bas: "Une valeur basse isolée n’a généralement pas la même signification qu’une élévation.",
    haut: "Peut être associée à une atteinte hépatique ou à l’effet de certains médicaments.",
    surveillance:
      "Observer les symptômes, la présence d’ictère et les autres résultats hépatiques.",
    retenir: "Atteinte hépatocellulaire possible.",
    source: baseSource + "liver-function-tests/",
  },
  {
    id: "inr",
    nom: "Ratio international normalisé",
    abreviation: "INR",
    categorie: "Coagulation",
    reference:
      "Selon le laboratoire et l’indication thérapeutique.",
    role: "Standardise le résultat du temps de prothrombine.",
    bas: "Chez une personne anticoagulée par warfarine, une valeur sous la cible peut traduire un effet anticoagulant insuffisant.",
    haut: "Peut refléter un effet anticoagulant accru ou un trouble de la coagulation.",
    surveillance:
      "Vérifier l’indication, la cible prescrite, la médication et les signes de saignement.",
    retenir: "Suivi de la coagulation, notamment sous warfarine.",
    source: baseSource + "prothrombin-time-test-and-inr-ptinr/",
  },
  {
    id: "troponine",
    nom: "Troponine cardiaque",
    abreviation: "cTnI / cTnT",
    categorie: "Bilan cardiaque",
    reference: "Selon la méthode de dosage et le seuil du laboratoire.",
    role: "Marqueur de lésion myocardique.",
    bas: "Une valeur non élevée ne suffit pas toujours à exclure une atteinte aiguë.",
    haut: "Peut refléter une lésion myocardique d’origine ischémique ou non ischémique.",
    surveillance:
      "Mettre en relation avec les symptômes, l’ECG, les signes vitaux et l’évolution des dosages.",
    retenir: "Lésion myocardique, pas nécessairement infarctus.",
    source: baseSource + "troponin-test/",
  },
  {
    id: "crp",
    nom: "Protéine C-réactive",
    abreviation: "CRP",
    categorie: "Inflammation",
    reference: "Selon la méthode et le laboratoire.",
    role: "Protéine produite notamment en réponse à l’inflammation.",
    bas: "Une valeur basse ne permet pas d’exclure toutes les infections ou maladies.",
    haut: "Peut être associée à une infection, une inflammation ou une lésion tissulaire.",
    surveillance:
      "Comparer la tendance avec la température, les symptômes, les leucocytes et le contexte clinique.",
    retenir: "Marqueur inflammatoire non spécifique.",
    source: baseSource + "c-reactive-protein-crp-test/",
  },
  {
    id: "ferritine",
    nom: "Ferritine",
    abreviation: "Ferritine",
    categorie: "Bilan martial",
    reference: "Selon l’âge, le sexe et le contexte inflammatoire.",
    role: "Protéine impliquée dans le stockage du fer.",
    bas: "Peut refléter une diminution des réserves de fer.",
    haut: "Peut être associée à une inflammation ou à une surcharge en fer, entre autres.",
    surveillance:
      "Interpréter avec l’hémoglobine, le VGM, la CRP et les autres résultats du bilan martial.",
    retenir: "Réserves de fer et influence de l’inflammation.",
    source: baseSource + "ferritin-blood-test/",
  },
  {
    id: "hba1c",
    nom: "Hémoglobine glyquée",
    abreviation: "HbA1c",
    categorie: "Diabète",
    reference: "Seuils diagnostiques et objectifs individualisés.",
    role: "Reflète la glycémie moyenne des deux à trois derniers mois.",
    bas: "Certaines situations modifiant la durée de vie des globules rouges peuvent influencer le résultat.",
    haut: "Peut refléter une glycémie moyenne élevée.",
    surveillance:
      "Mettre en relation avec les glycémies, les habitudes de vie, le traitement et les objectifs individualisés.",
    retenir: "Évolution glycémique des derniers mois.",
    source: baseSource + "hemoglobin-a1c-hba1c-test/",
  },
  {
    id: "tsh",
    nom: "Thyréostimuline",
    abreviation: "TSH",
    categorie: "Endocrinologie",
    reference: "0,60–4,48 mUI/L (19–79 ans)",
    role: "Hormone hypophysaire qui stimule la thyroïde.",
    bas: "Peut être associée à une hyperthyroïdie primaire, selon les autres résultats.",
    haut: "Peut être associée à une hypothyroïdie primaire, selon les autres résultats.",
    surveillance:
      "Interpréter avec la T4 libre, les symptômes, les antécédents et la médication.",
    retenir: "Régulation de la fonction thyroïdienne.",
    source: baseSource + "tsh-thyroid-stimulating-hormone-test/",
  },
];

const categories = [
  "Toutes",
  ...Array.from(
    new Set(analyses.map((analyse) => analyse.categorie))
  ),
];

const questions = [
  {
    question:
      "Quel résultat est directement associé au transport de l’oxygène ?",
    choix: ["CRP", "Hémoglobine", "INR", "Créatinine"],
    bonne: 1,
    explication:
      "L’hémoglobine est la protéine des globules rouges qui transporte l’oxygène.",
  },
  {
    question:
      "Quel électrolyte est particulièrement important pour l’activité électrique cardiaque ?",
    choix: ["Potassium", "Ferritine", "ALT", "Hémoglobine"],
    bonne: 0,
    explication:
      "Le potassium intervient dans l’activité électrique et le fonctionnement musculaire, notamment cardiaque.",
  },
  {
    question:
      "Quel résultat est utilisé dans le suivi du traitement par warfarine ?",
    choix: ["HbA1c", "TSH", "INR", "CRP"],
    bonne: 2,
    explication:
      "L’INR permet notamment d’évaluer l’effet anticoagulant de la warfarine selon la cible prescrite.",
  },
  {
    question:
      "Une troponine élevée signifie-t-elle toujours un infarctus ?",
    choix: [
      "Oui, systématiquement",
      "Non, elle indique une lésion myocardique possible",
      "Non, elle indique une anémie",
      "Oui, même sans évaluation clinique",
    ],
    bonne: 1,
    explication:
      "L’élévation doit être interprétée avec les symptômes, l’ECG et l’évolution des dosages. Une lésion myocardique peut avoir plusieurs causes.",
  },
  {
    question:
      "Quel marqueur reflète principalement la glycémie des derniers mois ?",
    choix: [
      "HbA1c",
      "Hémoglobine",
      "Sodium",
      "Potassium",
    ],
    bonne: 0,
    explication:
      "L’HbA1c reflète la glycémie moyenne sur environ deux à trois mois.",
  },
  {
    question:
      "Une CRP élevée permet-elle de confirmer à elle seule une infection bactérienne ?",
    choix: [
      "Oui",
      "Uniquement chez l’adulte",
      "Non, c’est un marqueur non spécifique",
      "Uniquement en présence de fièvre",
    ],
    bonne: 2,
    explication:
      "La CRP est un marqueur inflammatoire non spécifique. Le contexte clinique et les autres examens sont nécessaires.",
  },
  {
    question:
      "Quel élément doit être vérifié avant d’interpréter une analyse ?",
    choix: [
      "Seulement l’heure",
      "Seulement l’âge",
      "La couleur du tube uniquement",
      "Les unités, les références du laboratoire et le contexte",
    ],
    bonne: 3,
    explication:
      "Les valeurs de référence varient. Il faut interpréter les résultats dans leur contexte.",
  },
];

type Classification = "Bas" | "Dans l’intervalle" | "Élevé";

const casCliniques: {
  nom: string;
  contexte: string;
  antecedents: string;
  medicaments: string;
  resultats: {
    nom: string;
    valeur: string;
    reference: string;
    reponse: Classification;
  }[];
  correction: string;
}[] = [
  {
    nom: "Hospitalisation en médecine",
    contexte:
      "Patiente fictive de 74 ans hospitalisée pour fatigue et diminution de la tolérance à l’effort.",
    antecedents: "Hypertension artérielle et anémie antérieure.",
    medicaments: "Amlodipine et supplément de fer prescrit.",
    resultats: [
      {
        nom: "Hémoglobine",
        valeur: "89 g/L",
        reference: "115–165 g/L",
        reponse: "Bas",
      },
      {
        nom: "Leucocytes",
        valeur: "8,2 × 10⁹/L",
        reference: "4–11 × 10⁹/L",
        reponse: "Dans l’intervalle",
      },
      {
        nom: "Plaquettes",
        valeur: "440 × 10⁹/L",
        reference: "150–400 × 10⁹/L",
        reponse: "Élevé",
      },
    ],
    correction:
      "L’hémoglobine est sous l’intervalle fourni. La fatigue peut être compatible avec une anémie, mais sa cause doit être précisée. Compare les résultats antérieurs, les symptômes, les signes vitaux et les autres indices hématologiques.",
  },
  {
    nom: "Pertes digestives",
    contexte:
      "Patient fictif de 58 ans hospitalisé après plusieurs épisodes de vomissements et une diminution des apports.",
    antecedents: "Hypertension artérielle.",
    medicaments: "Hydrochlorothiazide à domicile.",
    resultats: [
      {
        nom: "Sodium",
        valeur: "131 mmol/L",
        reference: "135–145 mmol/L",
        reponse: "Bas",
      },
      {
        nom: "Potassium",
        valeur: "3,1 mmol/L",
        reference: "3,5–5,2 mmol/L",
        reponse: "Bas",
      },
      {
        nom: "Créatinine",
        valeur: "135 µmol/L",
        reference: "62–112 µmol/L",
        reponse: "Élevé",
      },
    ],
    correction:
      "Les trois résultats sont hors de leurs intervalles. Il est pertinent de relier les pertes digestives, les apports, les médicaments, la diurèse et les résultats antérieurs. La classification seule ne détermine ni le diagnostic ni la conduite thérapeutique.",
  },
];

const modes = [
  {
    id: "comprendre",
    titre: "Comprendre",
    description: "Explore les analyses et leur signification.",
    icon: BookOpen,
    couleur: "bg-[#e4d9ed]",
  },
  {
    id: "revision",
    titre: "Réviser",
    description: "Mémorise avec des flashcards.",
    icon: Layers,
    couleur: "bg-[#eee6d8]",
  },
  {
    id: "pratique",
    titre: "Pratiquer",
    description: "Interprète des résultats en contexte.",
    icon: TestTubes,
    couleur: "bg-[#dfe9e2]",
  },
  {
    id: "quiz",
    titre: "Quiz clinique",
    description: "Teste ton raisonnement clinique.",
    icon: Brain,
    couleur: "bg-[#e0e8ee]",
  },
] as const;

type Mode = (typeof modes)[number]["id"];

const carte =
  "rounded-2xl border border-[#ded4e1] bg-white p-5 sm:p-7";

const bouton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] hover:bg-[#f2ecf5] disabled:opacity-40";

const policeTitre = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

function normaliser(texte: string) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function BilansPage() {
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("comprendre");
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [favoris, setFavoris] = useState<string[]>([]);
  const [favorisSeulement, setFavorisSeulement] =
    useState(false);

  const [carteIndex, setCarteIndex] = useState(0);
  const [retournee, setRetournee] = useState(false);
  const [maitrisees, setMaitrisees] = useState<string[]>([]);

  const [casIndex, setCasIndex] = useState(0);

  const [reponsesCas, setReponsesCas] = useState<
    Record<number, Classification>
  >({});

  const [correctionCas, setCorrectionCas] =
    useState(false);

  const [questionIndex, setQuestionIndex] = useState(0);

  const [reponsesQuiz, setReponsesQuiz] = useState<
    Record<number, number>
  >({});

  const [quizTermine, setQuizTermine] =
    useState(false);

  const analyseActive = analyses[carteIndex];
  const questionActive = questions[questionIndex];
  const casActif = casCliniques[casIndex];

  const scoreQuiz = questions.filter(
    (question, i) =>
      reponsesQuiz[i] === question.bonne
  ).length;

  const scoreCas = casActif.resultats.filter(
    (resultat, i) =>
      reponsesCas[i] === resultat.reponse
  ).length;

  const analysesFiltrees = analyses.filter((analyse) => {
    const texte = normaliser(
      `${analyse.nom} ${analyse.abreviation} ${analyse.categorie}`
    );

    const correspondRecherche = texte.includes(
      normaliser(recherche.trim())
    );

    const correspondCategorie =
      categorie === "Toutes" ||
      analyse.categorie === categorie;

    const correspondFavoris =
      !favorisSeulement ||
      favoris.includes(analyse.id);

    return (
      correspondRecherche &&
      correspondCategorie &&
      correspondFavoris
    );
  });

function changerMode(nouveauMode: Mode) {
  if (nouveauMode === "comprendre") {
    router.push("/bilans/comprendre");
    return;
  }

  if (nouveauMode === "quiz") {
    router.push("/bilans/quiz");
    return;
  }

  if (nouveauMode === "revision") {
    router.push("/bilans/revision");
    return;
  }

  if (nouveauMode === "pratique") {
    router.push("/bilans/pratique");
    return;
  }

  setMode(nouveauMode);

  requestAnimationFrame(() => {
    document
      .getElementById("contenu-bilans")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  });
}

  function modifierFavori(id: string) {
    setFavoris((anciens) =>
      anciens.includes(id)
        ? anciens.filter((favori) => favori !== id)
        : [...anciens, id]
    );
  }

  function changerCarte(index: number) {
    setCarteIndex(index);
    setRetournee(false);
  }

  function marquerMaitrisee(id: string) {
    setMaitrisees((anciennes) =>
      anciennes.includes(id)
        ? anciennes.filter((item) => item !== id)
        : [...anciennes, id]
    );
  }

  function changerCas(index: number) {
    setCasIndex(index);
    setReponsesCas({});
    setCorrectionCas(false);
  }

  function recommencerQuiz() {
    setQuestionIndex(0);
    setReponsesQuiz({});
    setQuizTermine(false);
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l’accueil
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 overflow-hidden rounded-2xl bg-[#dfd4ee]">

          <div className="grid items-center gap-8 px-6 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:p-14">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
                Repère PTI
              </p>

              <h1
                style={policeTitre}
                className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
              >
                Repère <span className="italic">Bilans.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-[#493056]">
                Comprends les analyses sanguines,
                apprends à interpréter les résultats
                et développe ton raisonnement clinique,
                une analyse à la fois.
              </p>

              <button
                type="button"
                onClick={() => changerMode("comprendre")}
                className={`${bouton} mt-7`}
              >
                Explorer les analyses
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>

            <div className="hidden justify-center lg:flex">

              <div className="flex h-52 w-52 items-center justify-center rounded-full border border-[#b49fbf]">

                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-[#493056] text-[#e4d9ed]">

                  <TestTubes
                    className="h-20 w-20"
                    strokeWidth={1.2}
                  />

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* MODES D’APPRENTISSAGE */}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {modes.map((item) => {

            const Icon = item.icon;

            return (

              <button
                type="button"
                key={item.id}
                onClick={() => changerMode(item.id)}
                aria-pressed={mode === item.id}
                className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${
                  mode === item.id
                    ? "border-[#79558b] bg-white ring-1 ring-[#79558b]"
                    : "border-[#ded4e1] bg-white"
                }`}
              >

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.couleur}`}>

                  <Icon className="h-6 w-6" strokeWidth={1.7} />

                </div>

                <h2 className="mt-4 text-lg font-semibold">
                  {item.titre}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#64566d]">
                  {item.description}
                </p>

                <ArrowRight className="mt-4 h-4 w-4 text-[#765383]" />

              </button>

            );

          })}

        </div>

        <div
          id="contenu-bilans"
          className="mt-10 scroll-mt-28"
        >

          {/* COMPRENDRE */}

          {mode === "comprendre" && (

            <section>

              <h2
                style={policeTitre}
                className="text-4xl"
              >
                La bibliothèque des analyses.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Découvre les valeurs de référence,
                la signification des variations et les liens
                avec l’évaluation infirmière.
              </p>

              <div className="relative mt-6">

                <Search className="absolute left-4 top-4 h-5 w-5 text-[#765383]" />

                <input
                  aria-label="Rechercher une analyse"
                  value={recherche}
                  onChange={(event) =>
                    setRecherche(event.target.value)
                  }
                  placeholder="Rechercher : potassium, Hb, INR..."
                  className="w-full rounded-xl border border-[#ded4e1] bg-white py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#b49fbf]"
                />

              </div>

              <div className="mt-4 flex flex-wrap gap-2">

                {categories.map((item) => (

                  <button
                    type="button"
                    key={item}
                    onClick={() => setCategorie(item)}
                    aria-pressed={categorie === item}
                    className={`rounded-full px-4 py-2.5 text-xs font-semibold ${
                      categorie === item
                        ? "bg-[#33213e] text-white"
                        : "bg-[#f2ecf5] text-[#493056] hover:bg-[#e4d9ed]"
                    }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                <p className="text-sm text-[#64566d]">
                  {analysesFiltrees.length} analyses
                </p>

                <button
                  type="button"
                  aria-pressed={favorisSeulement}
                  onClick={() =>
                    setFavorisSeulement(!favorisSeulement)
                  }
                  className={`${boutonSecondaire} ${
                    favorisSeulement ? "ring-2 ring-[#79558b]" : ""
                  }`}
                >

                  <Bookmark className="h-4 w-4" />
                  Mes favoris ({favoris.length})

                </button>

              </div>

              <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">

                {analysesFiltrees.map((analyse) => (

                  <article
                    key={analyse.id}
                    className={carte}
                  >

                    <div className="flex items-start justify-between gap-4">

                      <div>

                        <span className="inline-flex rounded-full bg-[#e4d9ed] px-3 py-1.5 text-xs font-semibold text-[#493056]">
                          {analyse.categorie}
                        </span>

                        <h3 className="mt-4 text-xl font-bold">
                          {analyse.nom}
                        </h3>

                        <p className="mt-1 text-sm text-[#765383]">
                          {analyse.abreviation}
                        </p>

                      </div>

                      <button
                        type="button"
                        aria-label={`Favori : ${analyse.nom}`}
                        aria-pressed={favoris.includes(analyse.id)}
                        onClick={() =>
                          modifierFavori(analyse.id)
                        }
                        className="rounded-xl bg-[#f2ecf5] p-3 text-[#765383] hover:bg-[#e4d9ed]"
                      >

                        <Bookmark
                          className="h-5 w-5"
                          fill={
                            favoris.includes(analyse.id)
                              ? "currentColor"
                              : "none"
                          }
                        />

                      </button>

                    </div>

                    <div className="mt-5 rounded-xl bg-[#f6f1f8] p-4">

                      <p className="text-xs font-semibold text-[#765383]">
                        Exemple de référence adulte
                      </p>

                      <p className="mt-2 font-bold">
                        {analyse.reference}
                      </p>

                    </div>

                    <p className="mt-4 text-sm leading-7 text-[#64566d]">
                      {analyse.role}
                    </p>

                    <details className="group mt-5 border-t border-[#ded4e1] pt-4">

                      <summary className="flex cursor-pointer list-none justify-between gap-3 text-sm font-semibold">

                        Explorer la fiche

                        <ArrowRight className="h-4 w-4 shrink-0 transition group-open:rotate-90" />

                      </summary>

                      <div className="mt-4 space-y-3">

                        <div className="rounded-xl bg-[#e0e8ee] p-4">

                          <p className="font-semibold text-[#496675]">
                            Si le résultat est bas
                          </p>

                          <p className="mt-2 text-sm leading-6 text-[#465b68]">
                            {analyse.bas}
                          </p>

                        </div>

                        <div className="rounded-xl bg-[#f1dfe2] p-4">

                          <p className="font-semibold text-[#854557]">
                            Si le résultat est élevé
                          </p>

                          <p className="mt-2 text-sm leading-6 text-[#744553]">
                            {analyse.haut}
                          </p>

                        </div>

                        <div className="rounded-xl bg-[#dfe9e2] p-4">

                          <p className="flex items-center gap-2 font-semibold text-[#4c6855]">

                            <HeartPulse className="h-5 w-5" />
                            Surveillance infirmière

                          </p>

                          <p className="mt-2 text-sm leading-6 text-[#4c6855]">
                            {analyse.surveillance}
                          </p>

                        </div>

                        <div className="rounded-xl bg-[#eee6d8] p-4">

                          <p className="flex items-center gap-2 font-semibold">

                            <Brain className="h-5 w-5" />
                            À retenir

                          </p>

                          <p className="mt-2 text-sm leading-6">
                            {analyse.retenir}
                          </p>

                        </div>

                        <a
                          href={analyse.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[#765383] underline-offset-4 hover:underline"
                        >

                          Consulter la référence MedlinePlus
                          <ExternalLink className="h-3.5 w-3.5" />

                        </a>

                      </div>

                    </details>

                  </article>

                ))}

                {analysesFiltrees.length === 0 && (

                  <div className={`${carte} text-center lg:col-span-2`}>

                    <p>Aucune analyse trouvée.</p>

                    <button
                      type="button"
                      className={`${boutonSecondaire} mt-4`}
                      onClick={() => {
                        setRecherche("");
                        setCategorie("Toutes");
                        setFavorisSeulement(false);
                      }}
                    >
                      Réinitialiser les filtres
                    </button>

                  </div>

                )}

              </div>

            </section>

          )}

          {/* FLASHCARDS */}

          {mode === "revision" && (

            <section className="mx-auto max-w-3xl">

              <h2
                style={policeTitre}
                className="text-4xl"
              >
                Révise à ton rythme.
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#64566d]">
                Essaie de te rappeler la fonction et les
                éléments à surveiller avant de retourner
                la carte.
              </p>

              <div className={`${carte} mt-6`}>

                <div className="flex justify-between gap-3 text-xs font-semibold text-[#765383]">

                  <span>{analyseActive.categorie}</span>

                  <span>
                    {carteIndex + 1}/{analyses.length}
                  </span>

                </div>

                <button
                  type="button"
                  onClick={() => setRetournee(!retournee)}
                  className="mt-5 flex min-h-[280px] w-full flex-col items-center justify-center rounded-2xl bg-[#dfd4ee] p-8 text-center transition hover:bg-[#d6c8e6]"
                >

                  {!retournee ? (

                    <>

                      <Brain
                        className="h-9 w-9"
                        strokeWidth={1.4}
                      />

                      <h3
                        style={policeTitre}
                        className="mt-5 text-4xl"
                      >
                        {analyseActive.nom}
                      </h3>

                      <p className="mt-4 text-base">
                        Quel est son rôle ?
                      </p>

                      <p className="mt-6 text-xs text-[#64566d]">
                        Appuie pour retourner la carte.
                      </p>

                    </>

                  ) : (

                    <>

                      <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                        Réponse
                      </p>

                      <p
                        style={policeTitre}
                        className="mt-5 text-3xl"
                      >
                        {analyseActive.retenir}
                      </p>

                      <p className="mt-4 text-sm leading-7">
                        {analyseActive.role}
                      </p>

                      <p className="mt-5 rounded-xl bg-white/70 p-3 text-sm font-semibold">
                        {analyseActive.reference}
                      </p>

                    </>

                  )}

                </button>

                <button
                  type="button"
                  aria-pressed={maitrisees.includes(analyseActive.id)}
                  onClick={() =>
                    marquerMaitrisee(analyseActive.id)
                  }
                  className={`${boutonSecondaire} mt-5 w-full`}
                >

                  <CheckCircle className="h-5 w-5" />

                  {maitrisees.includes(analyseActive.id)
                    ? "Carte maîtrisée"
                    : "Je maîtrise cette analyse"}

                </button>

                <div className="mt-5 flex justify-between gap-3">

                  <button
                    type="button"
                    disabled={carteIndex === 0}
                    onClick={() =>
                      changerCarte(carteIndex - 1)
                    }
                    className={boutonSecondaire}
                  >

                    <ArrowLeft className="h-4 w-4" />
                    Précédente

                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      changerCarte(
                        (carteIndex + 1) % analyses.length
                      )
                    }
                    className={bouton}
                  >

                    Suivante
                    <ArrowRight className="h-4 w-4" />

                  </button>

                </div>

                <div className="mt-6 rounded-xl bg-[#dfe9e2] p-4">

                  <p className="text-sm font-semibold text-[#4c6855]">
                    {maitrisees.length}/{analyses.length}
                    {" "}analyses maîtrisées
                  </p>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">

                    <div
                      className="h-full rounded-full bg-[#71937c] transition-all"
                      style={{
                        width: `${(maitrisees.length / analyses.length) * 100}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

            </section>

          )}

          {/* CAS CLINIQUES */}

          {mode === "pratique" && (

            <section>

              <h2
                style={policeTitre}
                className="text-4xl"
              >
                Le laboratoire virtuel.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Analyse les bilans fictifs et distingue les
                résultats bas, élevés ou situés dans
                l’intervalle fourni.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                {casCliniques.map((cas, i) => (

                  <button
                    type="button"
                    key={cas.nom}
                    onClick={() => changerCas(i)}
                    aria-pressed={casIndex === i}
                    className={
                      casIndex === i
                        ? bouton
                        : boutonSecondaire
                    }
                  >
                    Cas {i + 1}
                  </button>

                ))}

              </div>

              <div className="mt-6 grid items-start gap-5 lg:grid-cols-[0.7fr_1.3fr]">

                <aside className="rounded-2xl bg-[#33213e] p-7 text-white">

                  <p className="text-xs uppercase tracking-widest text-[#dfd4ee]">
                    Dossier patient fictif
                  </p>

                  <h3
                    style={policeTitre}
                    className="mt-4 text-3xl"
                  >
                    {casActif.nom}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#dfd4ee]">
                    {casActif.contexte}
                  </p>

                  <div className="mt-6 border-t border-white/20 pt-5">

                    <p className="font-semibold">
                      Antécédents
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#dfd4ee]">
                      {casActif.antecedents}
                    </p>

                  </div>

                  <div className="mt-6 border-t border-white/20 pt-5">

                    <p className="font-semibold">
                      Médicaments
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#dfd4ee]">
                      {casActif.medicaments}
                    </p>

                  </div>

                </aside>

                <div className={carte}>

                  <h3
                    style={policeTitre}
                    className="text-3xl"
                  >
                    Résultats sanguins
                  </h3>

                  <div className="mt-5 space-y-4">

                    {casActif.resultats.map((resultat, i) => (

                      <div
                        key={resultat.nom}
                        className="rounded-xl border border-[#ded4e1] p-4"
                      >

                        <p className="text-sm font-semibold">
                          {resultat.nom}
                        </p>

                        <p
                          style={policeTitre}
                          className="mt-2 text-3xl"
                        >
                          {resultat.valeur}
                        </p>

                        <p className="mt-2 text-xs text-[#64566d]">
                          Intervalle fourni : {resultat.reference}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">

                          {(
                            [
                              "Bas",
                              "Dans l’intervalle",
                              "Élevé",
                            ] as Classification[]
                          ).map((choix) => (

                            <button
                              type="button"
                              key={choix}
                              disabled={correctionCas}
                              onClick={() =>
                                setReponsesCas((anciennes) => ({
                                  ...anciennes,
                                  [i]: choix,
                                }))
                              }
                              aria-pressed={reponsesCas[i] === choix}
                              className={`rounded-full border px-3 py-2 text-xs font-semibold ${
                                reponsesCas[i] === choix
                                  ? "border-[#79558b] bg-[#e4d9ed]"
                                  : "border-[#ded4e1] bg-white"
                              }`}
                            >
                              {choix}
                            </button>

                          ))}

                        </div>

                        {correctionCas && (

                          <div className={`mt-4 rounded-lg p-3 text-sm ${
                            reponsesCas[i] === resultat.reponse
                              ? "bg-[#dfe9e2] text-[#4c6855]"
                              : "bg-[#f1dfe2] text-[#854557]"
                          }`}>

                            Classification attendue :
                            {" "}{resultat.reponse}

                          </div>

                        )}

                      </div>

                    ))}

                  </div>

                  {!correctionCas ? (

                    <button
                      type="button"
                      disabled={
                        Object.keys(reponsesCas).length !==
                        casActif.resultats.length
                      }
                      onClick={() => setCorrectionCas(true)}
                      className={`${bouton} mt-6 w-full`}
                    >
                      Vérifier mon interprétation
                    </button>

                  ) : (

                    <div className="mt-6 rounded-2xl bg-[#e4d9ed] p-5">

                      <p className="font-bold">
                        {scoreCas}/{casActif.resultats.length}
                        {" "}classifications correctes
                      </p>

                      <h4 className="mt-4 font-semibold">
                        Raisonnement clinique
                      </h4>

                      <p className="mt-3 text-sm leading-7">
                        {casActif.correction}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          changerCas(
                            (casIndex + 1) % casCliniques.length
                          )
                        }
                        className={`${bouton} mt-5 w-full`}
                      >

                        Autre cas clinique
                        <ArrowRight className="h-4 w-4" />

                      </button>

                    </div>

                  )}

                </div>

              </div>

            </section>

          )}

          {/* QUIZ */}

          {mode === "quiz" && (

            <section className="mx-auto max-w-3xl">

              <h2
                style={policeTitre}
                className="text-4xl"
              >
                Teste tes connaissances.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Mets ton raisonnement à l’épreuve
                et découvre l’explication de chaque réponse.
              </p>

              {!quizTermine ? (

                <div className={`${carte} mt-6`}>

                  <p className="text-xs font-semibold uppercase tracking-widest text-[#765383]">
                    Question {questionIndex + 1}
                    {" sur "}{questions.length}
                  </p>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eee7f2]">

                    <div
                      className="h-full rounded-full bg-[#79558b] transition-all"
                      style={{
                        width: `${(Object.keys(reponsesQuiz).length / questions.length) * 100}%`,
                      }}
                    />

                  </div>

                  <h3 className="mt-6 text-xl font-bold leading-8">
                    {questionActive.question}
                  </h3>

                  <div className="mt-5 space-y-3">

                    {questionActive.choix.map((choix, i) => {

                      const repondu =
                        reponsesQuiz[questionIndex] !== undefined;

                      const selectionne =
                        reponsesQuiz[questionIndex] === i;

                      const correcte =
                        i === questionActive.bonne;

                      return (

                        <button
                          type="button"
                          key={i}
                          disabled={repondu}
                          aria-pressed={selectionne}
                          onClick={() =>
                            setReponsesQuiz((anciennes) => ({
                              ...anciennes,
                              [questionIndex]: i,
                            }))
                          }
                          className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${
                            repondu && correcte
                              ? "border-[#9cb5a3] bg-[#dfe9e2]"
                              : repondu && selectionne
                                ? "border-[#d3a5ad] bg-[#f1dfe2]"
                                : "border-[#ded4e1] bg-white hover:bg-[#f2ecf5]"
                          }`}
                        >

                          {repondu && correcte && (
                            <CheckCircle className="h-5 w-5 shrink-0 text-[#4c6855]" />
                          )}

                          {repondu && selectionne && !correcte && (
                            <XCircle className="h-5 w-5 shrink-0 text-[#854557]" />
                          )}

                          {choix}

                        </button>

                      );

                    })}

                  </div>

                  {reponsesQuiz[questionIndex] !== undefined && (

                    <div className="mt-5 rounded-xl bg-[#e4d9ed] p-5">

                      <p className="font-semibold">
                        Comprendre la réponse
                      </p>

                      <p className="mt-3 text-sm leading-7">
                        {questionActive.explication}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          if (
                            questionIndex === questions.length - 1
                          ) {
                            setQuizTermine(true);
                          } else {
                            setQuestionIndex(questionIndex + 1);
                          }
                        }}
                        className={`${bouton} mt-5 w-full`}
                      >

                        {questionIndex === questions.length - 1
                          ? "Voir mes résultats"
                          : "Question suivante"}

                        <ArrowRight className="h-4 w-4" />

                      </button>

                    </div>

                  )}

                </div>

              ) : (

                <div className="mt-6 rounded-2xl bg-[#33213e] p-10 text-center text-white">

                  <GraduationCap
                    className="mx-auto h-12 w-12 text-[#dfd4ee]"
                    strokeWidth={1.4}
                  />

                  <p
                    style={policeTitre}
                    className="mt-6 text-7xl"
                  >
                    {Math.round(
                      (scoreQuiz / questions.length) * 100
                    )} %
                  </p>

                  <h3
                    style={policeTitre}
                    className="mt-5 text-3xl"
                  >
                    Chaque étape compte.
                  </h3>

                  <p className="mt-4 text-sm text-[#dfd4ee]">
                    {scoreQuiz} bonnes réponses
                    {" sur "}{questions.length}.
                  </p>

                  <button
                    type="button"
                    onClick={recommencerQuiz}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-[#33213e]"
                  >

                    <RefreshCw className="h-4 w-4" />
                    Recommencer le quiz

                  </button>

                </div>

              )}

            </section>

          )}

        </div>

        {/* RÉFÉRENCES ET AVERTISSEMENT */}

        <section className="mt-10 rounded-2xl border border-[#ded4e1] bg-[#f2ecf5] p-6">

          <div className="flex items-start gap-3">

            <ShieldCheck className="h-6 w-6 shrink-0 text-[#765383]" />

            <div>

              <h2 className="font-semibold">
                Apprendre avec des références fiables.
              </h2>

              <p className="mt-3 text-xs leading-6 text-[#64566d]">
                Les valeurs sont présentées à titre éducatif.
                Les intervalles de référence varient selon
                l’âge, le sexe, le laboratoire et les méthodes
                de dosage. Les seuils de décision clinique,
                les cibles thérapeutiques et les valeurs
                critiques sont distincts des intervalles
                de référence.
              </p>

              <p className="mt-3 text-xs leading-6 text-[#64566d]">
                Utilise toujours les références du laboratoire
                de ton établissement ainsi que les protocoles
                et la supervision clinique de ton milieu.
                N’utilise jamais les exercices pour prendre
                des décisions chez un véritable patient.
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[#765383]">

                <a
                  href="https://www.hamiltonhealthsciences.ca/wp-content/uploads/2020/06/HRLMP-Research-Reference-Intervals-chart-ADULT-May-2020.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  Hamilton — Références adultes
                </a>

                <a
                  href="https://cscc-sccc.ca/wp-content/uploads/Best-practice-guidelines-on-reference-interval-harmonization-in-Canada.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  SCCC — Harmonisation canadienne 2025
                </a>

                <a
                  href="https://medlineplus.gov/lab-tests/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  MedlinePlus
                </a>

              </div>

            </div>

          </div>

        </section>

        <footer className="mt-8 text-center text-xs text-[#897b91]">
          Repère PTI — Apprendre. Comprendre. Progresser.
        </footer>

      </div>

    </main>
  );
}