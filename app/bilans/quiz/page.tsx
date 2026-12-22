"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  BookOpen,
  GraduationCap,
  CheckCircle,
  XCircle,
  RefreshCw,
  Trophy,
  Lightbulb,
  ShieldCheck,
  ExternalLink,
  ClipboardList,
} from "lucide-react";

const MED = "https://medlineplus.gov/lab-tests/";

type Niveau = "Bases" | "Clinique";
type ModeQuiz = "apprentissage" | "examen";
type Ecran = "accueil" | "quiz" | "resultats";

type Question = {
  id: number;
  categorie: string;
  niveau: Niveau;
  contexte?: string;
  question: string;
  choix: string[];
  bonne: number;
  explication: string;
  retenir: string;
  source: string;
};

const questions: Question[] = [
  {
    id: 1,
    categorie: "Hématologie",
    niveau: "Bases",
    question: "Quel est le rôle principal de l’hémoglobine ?",
    choix: [
      "Transporter l’oxygène",
      "Former des caillots",
      "Produire des anticorps",
      "Éliminer les déchets rénaux",
    ],
    bonne: 0,
    explication:
      "L’hémoglobine est une protéine des globules rouges qui transporte l’oxygène vers les tissus.",
    retenir: "Hb = capacité de transport de l’oxygène.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: 2,
    categorie: "Hématologie",
    niveau: "Bases",
    contexte:
      "Une patiente présente une hémoglobine à 95 g/L et un VGM à 70 fL, sous l’intervalle du laboratoire.",
    question: "Comment caractériser cette anémie ?",
    choix: [
      "Macrocytaire",
      "Microcytaire",
      "Normocytaire",
      "Impossible à caractériser avec le VGM",
    ],
    bonne: 1,
    explication:
      "Un VGM diminué indique que les globules rouges sont plus petits que la normale. Une carence en fer est une cause possible.",
    retenir: "VGM bas = microcytose.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: 3,
    categorie: "Hématologie",
    niveau: "Clinique",
    contexte:
      "Une patiente présente des pétéchies et des ecchymoses. Ses plaquettes sont à 45 × 10⁹/L.",
    question: "Quel risque doit particulièrement attirer ton attention ?",
    choix: [
      "Hyperglycémie",
      "Surcharge liquidienne",
      "Saignement",
      "Hypothyroïdie",
    ],
    bonne: 2,
    explication:
      "Une thrombopénie peut augmenter le risque de saignement. Il faut évaluer les manifestations cliniques, les traitements et communiquer le résultat selon les procédures du milieu.",
    retenir: "Plaquettes basses = attention au risque hémorragique.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: 4,
    categorie: "Hématologie",
    niveau: "Bases",
    question: "Quel est le rôle principal des neutrophiles ?",
    choix: [
      "Transporter l’oxygène",
      "Maintenir la glycémie",
      "Transporter les hormones",
      "Participer à la défense contre les infections",
    ],
    bonne: 3,
    explication:
      "Les neutrophiles jouent un rôle important dans la défense immunitaire, notamment contre les bactéries et certains champignons.",
    retenir: "Neutrophiles = défense immunitaire.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: 5,
    categorie: "Hématologie",
    niveau: "Clinique",
    contexte:
      "Une patiente présente de la fatigue, une anémie microcytaire et une ferritine diminuée.",
    question: "Quelle hypothèse est particulièrement compatible avec ces résultats ?",
    choix: [
      "Une carence en fer",
      "Une hyperkaliémie",
      "Une insuffisance cardiaque",
      "Une hyperthyroïdie",
    ],
    bonne: 0,
    explication:
      "La ferritine renseigne sur les réserves de fer. Une diminution associée à une anémie microcytaire oriente vers une carence en fer, dont la cause doit être recherchée.",
    retenir: "Ferritine basse = réserves de fer diminuées.",
    source: MED + "ferritin-blood-test/",
  },
  {
    id: 6,
    categorie: "Électrolytes",
    niveau: "Clinique",
    contexte:
      "Un patient hospitalisé pour insuffisance cardiaque reçoit du furosémide. Il présente une faiblesse musculaire et son potassium est à 2,9 mmol/L.",
    question: "Quelle surveillance est particulièrement pertinente ?",
    choix: [
      "Coloration des sclères",
      "Rythme cardiaque",
      "Résultat de la TSH",
      "Temps de prothrombine",
    ],
    bonne: 1,
    explication:
      "Le furosémide peut contribuer aux pertes de potassium. L’hypokaliémie peut entraîner des manifestations musculaires et cardiaques. Le résultat et les symptômes nécessitent une évaluation rapide.",
    retenir: "Diurétiques de l’anse + potassium bas = vigilance cardiaque.",
    source: MED + "potassium-blood-test/",
  },
  {
    id: 7,
    categorie: "Électrolytes",
    niveau: "Clinique",
    contexte:
      "Une patiente présente une confusion nouvelle. Le résultat du sodium est à 124 mmol/L.",
    question: "Quelle évaluation est particulièrement prioritaire ?",
    choix: [
      "Le bilan lipidique",
      "La coloration des urines seulement",
      "L’état neurologique et les signes vitaux",
      "La ferritine",
    ],
    bonne: 2,
    explication:
      "Une hyponatrémie peut être associée à des manifestations neurologiques. Une confusion nouvelle nécessite une évaluation et une communication rapides, sans présumer que le sodium en est l’unique cause.",
    retenir: "Sodium anormal = attention à l’état neurologique.",
    source: MED + "sodium-blood-test/",
  },
  {
    id: 8,
    categorie: "Électrolytes",
    niveau: "Bases",
    question: "Quel autre électrolyte intervient dans le fonctionnement neuromusculaire et cardiaque ?",
    choix: [
      "Bilirubine",
      "Créatinine",
      "Albumine",
      "Magnésium",
    ],
    bonne: 3,
    explication:
      "Le magnésium contribue au fonctionnement des muscles, des nerfs et du cœur. Il est notamment pertinent dans l’évaluation de certaines anomalies électrolytiques.",
    retenir: "Magnésium = fonction neuromusculaire et cardiaque.",
    source: MED + "magnesium-blood-test/",
  },
  {
    id: 9,
    categorie: "Électrolytes",
    niveau: "Clinique",
    contexte:
      "Un patient hospitalisé présente des paresthésies et des crampes musculaires. Son calcium total est diminué.",
    question: "Quel élément peut influencer l’interprétation du calcium total ?",
    choix: [
      "La concentration d’albumine",
      "Le groupe sanguin",
      "Le nombre de plaquettes uniquement",
      "La valeur de l’HbA1c",
    ],
    bonne: 0,
    explication:
      "Une partie du calcium circulant est liée à l’albumine. Le calcium total ne reflète donc pas toujours le calcium ionisé, qui représente la fraction biologiquement active.",
    retenir: "Calcium total et calcium ionisé ne sont pas interchangeables.",
    source: MED + "comprehensive-metabolic-panel-cmp/",
  },
  {
    id: 10,
    categorie: "Fonction rénale",
    niveau: "Clinique",
    contexte:
      "Un patient habituellement à 80 µmol/L de créatinine présente maintenant une créatinine à 165 µmol/L après plusieurs épisodes de vomissements.",
    question: "Quel raisonnement est le plus pertinent ?",
    choix: [
      "Le résultat est sans importance",
      "Évaluer une détérioration rénale possible et l’état d’hydratation",
      "Conclure immédiatement à une insuffisance rénale chronique",
      "Interpréter uniquement le résultat de l’hémoglobine",
    ],
    bonne: 1,
    explication:
      "L’augmentation de la créatinine par rapport à sa valeur habituelle est préoccupante. Les pertes liquidiennes, les médicaments, la diurèse et les signes vitaux doivent être évalués.",
    retenir: "Compare toujours la créatinine à sa valeur antérieure.",
    source: MED + "creatinine-test/",
  },
  {
    id: 11,
    categorie: "Fonction rénale",
    niveau: "Bases",
    question: "Que représente principalement le DFGe ?",
    choix: [
      "La pression artérielle rénale",
      "La quantité de glucose dans les urines",
      "Une estimation de la filtration glomérulaire",
      "La concentration de globules rouges",
    ],
    bonne: 2,
    explication:
      "Le DFGe estime la capacité des reins à filtrer le sang. Une diminution peut indiquer une atteinte de la fonction rénale.",
    retenir: "DFGe = estimation de la capacité de filtration.",
    source: MED + "glomerular-filtration-rate-gfr-test/",
  },
  {
    id: 12,
    categorie: "Fonction rénale",
    niveau: "Clinique",
    contexte:
      "Un patient présente une augmentation de sa créatinine et une diminution de sa diurèse depuis son hospitalisation.",
    question: "Quels éléments sont les plus pertinents à surveiller ensemble ?",
    choix: [
      "La couleur des cheveux et le VGM",
      "La TSH et la ferritine",
      "L’HbA1c seulement",
      "Le bilan liquidien, les signes vitaux et les électrolytes",
    ],
    bonne: 3,
    explication:
      "Une atteinte rénale possible nécessite de considérer l’élimination urinaire, la perfusion, les apports, les pertes et les anomalies électrolytiques.",
    retenir: "Fonction rénale = diurèse + bilan liquidien + électrolytes.",
    source: MED + "creatinine-test/",
  },
  {
    id: 13,
    categorie: "Fonction hépatique",
    niveau: "Bases",
    question: "Une ALT élevée peut principalement évoquer quoi ?",
    choix: [
      "Une atteinte des cellules hépatiques",
      "Une carence en fer",
      "Une hypoglycémie",
      "Une thrombopénie",
    ],
    bonne: 0,
    explication:
      "L’ALT est une enzyme principalement présente dans les cellules du foie. Son augmentation peut indiquer une atteinte hépatocellulaire, sans identifier à elle seule sa cause.",
    retenir: "ALT = marqueur d’atteinte hépatocellulaire.",
    source: MED + "liver-function-tests/",
  },
  {
    id: 14,
    categorie: "Fonction hépatique",
    niveau: "Clinique",
    contexte:
      "Une patiente présente un ictère, des urines foncées et une bilirubine augmentée.",
    question: "Quel bilan complémentaire est particulièrement pertinent ?",
    choix: [
      "Le VGM uniquement",
      "Le bilan hépatique et la bilirubine fractionnée",
      "L’HbA1c uniquement",
      "Le groupe sanguin",
    ],
    bonne: 1,
    explication:
      "La bilirubine peut augmenter lors d’une atteinte hépatique, d’une obstruction biliaire ou d’une hémolyse. Les autres analyses et l’évaluation clinique orientent l’interprétation.",
    retenir: "Bilirubine élevée + ictère = explorer la cause.",
    source: MED + "liver-function-tests/",
  },
  {
    id: 15,
    categorie: "Fonction hépatique",
    niveau: "Clinique",
    contexte:
      "Un patient présente une albumine diminuée et des œdèmes aux membres inférieurs.",
    question: "Quel mécanisme peut contribuer à ces œdèmes ?",
    choix: [
      "Une augmentation du nombre de neutrophiles",
      "Une augmentation de l’HbA1c",
      "Une diminution de la pression oncotique plasmatique",
      "Une élévation de la TSH uniquement",
    ],
    bonne: 2,
    explication:
      "L’albumine contribue à retenir l’eau dans le compartiment vasculaire. Une diminution importante peut favoriser le passage de liquide vers les tissus. Les œdèmes peuvent toutefois avoir plusieurs causes.",
    retenir: "Albumine basse = diminution possible de la pression oncotique.",
    source: MED + "liver-function-tests/",
  },
  {
    id: 16,
    categorie: "Coagulation",
    niveau: "Clinique",
    contexte:
      "Un patient anticoagulé avec de la warfarine présente un INR supérieur à sa cible prescrite.",
    question: "Quelle évaluation est particulièrement pertinente ?",
    choix: [
      "La ferritine",
      "Le niveau d’activité physique uniquement",
      "La glycémie à jeun uniquement",
      "Les signes de saignement et les traitements reçus",
    ],
    bonne: 3,
    explication:
      "Un INR supérieur à la cible peut être associé à un risque hémorragique accru. Il faut rechercher des manifestations de saignement et suivre les ordonnances et protocoles applicables.",
    retenir: "Warfarine = surveillance de l’INR et du risque de saignement.",
    source: MED + "prothrombin-time-test-and-inr-ptinr/",
  },
  {
    id: 17,
    categorie: "Coagulation",
    niveau: "Bases",
    question: "Quel résultat peut servir à surveiller l’héparine non fractionnée selon le protocole du milieu ?",
    choix: [
      "Le TCA",
      "L’HbA1c",
      "La bilirubine",
      "La TSH",
    ],
    bonne: 0,
    explication:
      "Le TCA peut être utilisé pour surveiller l’effet de l’héparine non fractionnée. Certains protocoles utilisent plutôt une mesure anti-Xa.",
    retenir: "Héparine non fractionnée : TCA ou anti-Xa selon le protocole.",
    source: MED + "partial-thromboplastin-time-ptt-test/",
  },
  {
    id: 18,
    categorie: "Endocrinologie",
    niveau: "Bases",
    question: "Quelle analyse renseigne sur les glycémies moyennes des deux à trois derniers mois ?",
    choix: [
      "La glycémie capillaire",
      "L’HbA1c",
      "Le sodium",
      "La créatinine",
    ],
    bonne: 1,
    explication:
      "L’HbA1c reflète l’exposition moyenne des globules rouges au glucose au cours des deux à trois derniers mois.",
    retenir: "HbA1c = tendance glycémique à long terme.",
    source:
      "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/understanding-a1c",
  },
  {
    id: 19,
    categorie: "Endocrinologie",
    niveau: "Clinique",
    contexte:
      "Une patiente recevant de l’insuline devient diaphorétique et tremblante. Sa glycémie capillaire est à 3,1 mmol/L.",
    question: "Quelle est la priorité ?",
    choix: [
      "Attendre le résultat de l’HbA1c",
      "Administrer l’insuline supplémentaire",
      "Évaluer et prendre en charge l’hypoglycémie selon le protocole",
      "Encourager immédiatement l’activité physique",
    ],
    bonne: 2,
    explication:
      "Les symptômes et la glycémie basse sont compatibles avec une hypoglycémie. Il faut intervenir rapidement selon l’état clinique, la capacité à avaler et le protocole du milieu, puis réévaluer.",
    retenir: "Hypoglycémie symptomatique = intervention et réévaluation rapides.",
    source:
      "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/hypoglycemia",
  },
  {
    id: 20,
    categorie: "Endocrinologie",
    niveau: "Clinique",
    contexte:
      "Une patiente présente de la fatigue, une constipation, une intolérance au froid, une TSH élevée et une T4 libre basse.",
    question: "Avec quelle condition ces résultats sont-ils compatibles ?",
    choix: [
      "Hyperthyroïdie primaire",
      "Hyperglycémie aiguë",
      "Hyperkaliémie",
      "Hypothyroïdie primaire",
    ],
    bonne: 3,
    explication:
      "Une TSH élevée associée à une T4 libre basse est compatible avec une hypothyroïdie primaire. Les symptômes et le contexte doivent également être considérés.",
    retenir: "TSH haute + T4 libre basse = hypothyroïdie primaire possible.",
    source: MED + "tsh-thyroid-stimulating-hormone-test/",
  },
  {
    id: 21,
    categorie: "Inflammation",
    niveau: "Clinique",
    contexte:
      "Deux jours après une chirurgie, un patient présente une CRP élevée.",
    question: "Quelle interprétation est la plus juste ?",
    choix: [
      "Il existe une réponse inflammatoire, dont la cause doit être évaluée",
      "Le patient présente nécessairement une infection bactérienne",
      "Le patient présente nécessairement un sepsis",
      "La CRP identifie directement la bactérie responsable",
    ],
    bonne: 0,
    explication:
      "La CRP est un marqueur inflammatoire non spécifique. La chirurgie, une infection ou d’autres causes inflammatoires peuvent expliquer son augmentation.",
    retenir: "CRP élevée ne veut pas automatiquement dire infection.",
    source: MED + "c-reactive-protein-crp-test/",
  },
  {
    id: 22,
    categorie: "Cardiologie",
    niveau: "Clinique",
    contexte:
      "Un patient présente une douleur thoracique et une troponine supérieure au seuil du laboratoire.",
    question: "Quelle approche est la plus pertinente ?",
    choix: [
      "Conclure à un infarctus uniquement à partir de la troponine",
      "Évaluer rapidement les symptômes et faire le lien avec l’ECG et les dosages sériés",
      "Attendre le prochain bilan de routine",
      "Exclure toute atteinte cardiaque",
    ],
    bonne: 1,
    explication:
      "Une troponine élevée peut signaler une lésion myocardique. Le contexte, l’ECG et l’évolution des dosages sont nécessaires pour préciser la cause. Une douleur thoracique aiguë nécessite une évaluation rapide.",
    retenir: "Troponine + symptômes + ECG + évolution.",
    source: MED + "troponin-test/",
  },
  {
    id: 23,
    categorie: "Cardiologie",
    niveau: "Clinique",
    contexte:
      "Un patient présente une dyspnée, une orthopnée, des œdèmes et un NT-proBNP élevé.",
    question: "Quelle hypothèse fait particulièrement partie des éléments à explorer ?",
    choix: [
      "Une hypothyroïdie isolée",
      "Une carence en fer uniquement",
      "Une insuffisance cardiaque",
      "Une hypoglycémie",
    ],
    bonne: 2,
    explication:
      "Les peptides natriurétiques peuvent augmenter lorsque les parois cardiaques sont soumises à un étirement accru. Le résultat doit être interprété avec l’examen clinique et les autres investigations.",
    retenir: "BNP ou NT-proBNP = marqueurs utiles dans l’évaluation de l’insuffisance cardiaque.",
    source: MED + "natriuretic-peptide-tests-bnp-nt-probnp/",
  },
  {
    id: 24,
    categorie: "Perfusion",
    niveau: "Clinique",
    contexte:
      "Un patient hospitalisé pour une infection présente une détérioration de son état général, une hypotension et un lactate élevé.",
    question: "Quel problème doit notamment être recherché rapidement ?",
    choix: [
      "Une carence en folates",
      "Une hyperthyroïdie isolée",
      "Une anémie chronique stable",
      "Une altération de la perfusion tissulaire",
    ],
    bonne: 3,
    explication:
      "Un lactate élevé peut être associé à une altération de la perfusion, mais aussi à d’autres mécanismes. Dans ce contexte de détérioration, une évaluation urgente selon les procédures du milieu est nécessaire.",
    retenir: "Lactate élevé + détérioration clinique = vigilance accrue.",
    source: MED + "lactate-test/",
  },
];

const categories = [
  "Toutes",
  ...Array.from(
    new Set(questions.map((question) => question.categorie))
  ),
];

const policeTitre = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const bouton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] hover:bg-[#f2ecf5]";

function melanger<T>(elements: T[]): T[] {
  const copie = [...elements];

  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copie[i], copie[j]] = [copie[j], copie[i]];
  }

  return copie;
}

function preparerQuestion(question: Question): Question {
  const choix = melanger(
    question.choix.map((texte, index) => ({
      texte,
      correcte: index === question.bonne,
    }))
  );

  return {
    ...question,
    choix: choix.map((item) => item.texte),
    bonne: choix.findIndex((item) => item.correcte),
  };
}

export default function QuizBilansPage() {
  const [ecran, setEcran] =
    useState<Ecran>("accueil");

  const [mode, setMode] =
    useState<ModeQuiz>("apprentissage");

  const [categorie, setCategorie] =
    useState("Toutes");

  const [niveau, setNiveau] =
    useState("Tous");

  const [nombre, setNombre] =
    useState(10);

  const [session, setSession] =
    useState<Question[]>([]);

  const [index, setIndex] =
    useState(0);

  const [selection, setSelection] =
    useState<number | null>(null);

  const [reponses, setReponses] =
    useState<Record<number, number>>({});

  const questionsDisponibles = questions.filter((q) => {
    const bonneCategorie =
      categorie === "Toutes" || q.categorie === categorie;

    const bonNiveau =
      niveau === "Tous" || q.niveau === niveau;

    return bonneCategorie && bonNiveau;
  });

  const questionActive = session[index];

  const validee =
    questionActive !== undefined &&
    reponses[questionActive.id] !== undefined;

  const score = session.filter(
    (q) => reponses[q.id] === q.bonne
  ).length;

  const pourcentage =
    session.length > 0
      ? Math.round((score / session.length) * 100)
      : 0;

  const erreurs = session.filter(
    (q) =>
      reponses[q.id] !== undefined &&
      reponses[q.id] !== q.bonne
  );

  const categoriesSession = Array.from(
    new Set(session.map((q) => q.categorie))
  );

  function demarrerQuiz(liste?: Question[]) {
    const banque = liste ?? questionsDisponibles;

    const quantite = liste
      ? liste.length
      : nombre === 0
        ? banque.length
        : Math.min(nombre, banque.length);

    const nouvellesQuestions = melanger(banque)
      .slice(0, quantite)
      .map(preparerQuestion);

    if (nouvellesQuestions.length === 0) return;

    setSession(nouvellesQuestions);
    setIndex(0);
    setSelection(null);
    setReponses({});
    setEcran("quiz");
  }

  function validerReponse() {
    if (
      !questionActive ||
      selection === null ||
      validee
    ) {
      return;
    }

    setReponses((anciennes) => ({
      ...anciennes,
      [questionActive.id]: selection,
    }));
  }

  function prochaineQuestion() {
    if (!validee) return;

    if (index >= session.length - 1) {
      setEcran("resultats");
      return;
    }

    setIndex((ancien) => ancien + 1);
    setSelection(null);
  }

  function refaireErreurs() {
    const ids = erreurs.map((q) => q.id);

    const aReviser = questions.filter((q) =>
      ids.includes(q.id)
    );

    setMode("apprentissage");
    demarrerQuiz(aReviser);
  }

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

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
            <Brain className="h-4 w-4" />
            Repère Bilans · Quiz clinique
          </p>

          <h1
            style={policeTitre}
            className="mt-5 text-5xl font-medium leading-none tracking-tight sm:text-6xl"
          >
            Mets tes connaissances
            <span className="italic"> à l’épreuve.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-[#493056]">

            Entraîne-toi à interpréter les bilans sanguins,
            à faire des liens avec les médicaments et
            à identifier les surveillances pertinentes.

          </p>

        </header>

        {/* ACCUEIL ET PARAMÈTRES */}

        {ecran === "accueil" && (
          <section className="mt-8">

            <h2
              style={policeTitre}
              className="text-4xl font-medium"
            >
              Choisis ton entraînement.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              Personnalise ta séance selon tes objectifs.
            </p>

            {/* MODE */}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <button
                type="button"
                aria-pressed={mode === "apprentissage"}
                onClick={() => setMode("apprentissage")}
                className={`rounded-2xl border p-6 text-left transition ${
                  mode === "apprentissage"
                    ? "border-[#79558b] bg-[#e4d9ed] ring-1 ring-[#79558b]"
                    : "border-[#ded4e1] bg-white"
                }`}
              >

                <BookOpen
                  className="h-8 w-8 text-[#493056]"
                  strokeWidth={1.6}
                />

                <h3 className="mt-4 text-xl font-bold">
                  Mode apprentissage
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Reçois une correction et une explication
                  après chaque réponse.
                </p>

              </button>

              <button
                type="button"
                aria-pressed={mode === "examen"}
                onClick={() => setMode("examen")}
                className={`rounded-2xl border p-6 text-left transition ${
                  mode === "examen"
                    ? "border-[#79558b] bg-[#e4d9ed] ring-1 ring-[#79558b]"
                    : "border-[#ded4e1] bg-white"
                }`}
              >

                <GraduationCap
                  className="h-8 w-8 text-[#493056]"
                  strokeWidth={1.6}
                />

                <h3 className="mt-4 text-xl font-bold">
                  Mode examen
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Réponds sans connaître tes résultats.
                  Découvre ta correction à la fin.
                </p>

              </button>

            </div>

            {/* PARAMÈTRES */}

            <div className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

              <div className="grid gap-5 sm:grid-cols-3">

                <div>

                  <label
                    htmlFor="categorie"
                    className="text-sm font-bold"
                  >
                    Catégorie
                  </label>

                  <select
                    id="categorie"
                    value={categorie}
                    onChange={(event) =>
                      setCategorie(event.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-3 py-4 text-sm outline-none focus:border-[#79558b]"
                  >

                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}

                  </select>

                </div>

                <div>

                  <label
                    htmlFor="niveau"
                    className="text-sm font-bold"
                  >
                    Niveau
                  </label>

                  <select
                    id="niveau"
                    value={niveau}
                    onChange={(event) =>
                      setNiveau(event.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-3 py-4 text-sm outline-none focus:border-[#79558b]"
                  >
                    <option value="Tous">
                      Tous les niveaux
                    </option>
                    <option value="Bases">
                      Connaissances de base
                    </option>
                    <option value="Clinique">
                      Raisonnement clinique
                    </option>
                  </select>

                </div>

                <div>

                  <label
                    htmlFor="nombre"
                    className="text-sm font-bold"
                  >
                    Nombre de questions
                  </label>

                  <select
                    id="nombre"
                    value={nombre}
                    onChange={(event) =>
                      setNombre(Number(event.target.value))
                    }
                    className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-3 py-4 text-sm outline-none focus:border-[#79558b]"
                  >
                    <option value={5}>5 questions</option>
                    <option value={10}>10 questions</option>
                    <option value={20}>20 questions</option>
                    <option value={0}>
                      Toutes les questions
                    </option>
                  </select>

                </div>

              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-[#e8dfe9] pt-6 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-sm text-[#765383]">

                  {questionsDisponibles.length}
                  {" "}questions disponibles

                  {questionsDisponibles.length > 0 && (
                    <>
                      {" · "}
                      {nombre === 0
                        ? questionsDisponibles.length
                        : Math.min(
                            nombre,
                            questionsDisponibles.length
                          )}
                      {" "}dans cette séance
                    </>
                  )}

                </p>

                <button
                  type="button"
                  disabled={questionsDisponibles.length === 0}
                  onClick={() => demarrerQuiz()}
                  className={bouton}
                >
                  Commencer le quiz
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>

              {questionsDisponibles.length === 0 && (
                <p className="mt-4 text-sm text-[#854557]">
                  Modifie tes filtres pour trouver des questions.
                </p>
              )}

            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">

              <div className="rounded-xl bg-[#e4d9ed] p-5">
                <p className="text-3xl font-bold">
                  {questions.length}
                </p>
                <p className="mt-1 text-sm">
                  Questions dans la banque
                </p>
              </div>

              <div className="rounded-xl bg-[#dfe9e2] p-5 text-[#405c49]">
                <p className="text-3xl font-bold">
                  {questions.filter(
                    (q) => q.niveau === "Clinique"
                  ).length}
                </p>
                <p className="mt-1 text-sm">
                  Questions cliniques
                </p>
              </div>

              <div className="rounded-xl bg-[#eee6d8] p-5 text-[#66543d]">
                <p className="text-3xl font-bold">
                  {categories.length - 1}
                </p>
                <p className="mt-1 text-sm">
                  Catégories de bilans
                </p>
              </div>

            </div>

          </section>
        )}

        {/* QUIZ EN COURS */}

        {ecran === "quiz" && questionActive && (

          <section className="mt-8">

            {/* PROGRESSION */}

            <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <p className="text-sm font-bold">
                  Question {index + 1} sur {session.length}
                </p>

                <span className="rounded-full bg-[#e4d9ed] px-3 py-1.5 text-xs font-semibold text-[#493056]">

                  {mode === "examen"
                    ? "Mode examen"
                    : "Mode apprentissage"}

                </span>

              </div>

              <div
                role="progressbar"
                aria-label="Progression du quiz"
                aria-valuemin={0}
                aria-valuemax={session.length}
                aria-valuenow={Object.keys(reponses).length}
                className="mt-4 h-2 overflow-hidden rounded-full bg-[#eee7ef]"
              >

                <div
                  className="h-full rounded-full bg-[#79558b] transition-all duration-300"
                  style={{
                    width: `${
                      (Object.keys(reponses).length /
                        session.length) *
                      100
                    }%`,
                  }}
                />

              </div>

              {mode === "apprentissage" && (
                <p className="mt-3 text-xs text-[#64566d]">
                  {score} bonne(s) réponse(s)
                </p>
              )}

            </div>

            {/* QUESTION */}

            <article className="mt-5 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-9">

              <div className="flex flex-wrap gap-2">

                <span className="rounded-full bg-[#f2ecf5] px-3 py-2 text-xs font-semibold text-[#765383]">
                  {questionActive.categorie}
                </span>

                <span className="rounded-full bg-[#eee6d8] px-3 py-2 text-xs font-semibold text-[#66543d]">

                  {questionActive.niveau === "Bases"
                    ? "Connaissances"
                    : "Raisonnement clinique"}

                </span>

              </div>

              {/* SITUATION CLINIQUE */}

              {questionActive.contexte && (

                <div className="mt-6 rounded-xl bg-[#f2ecf5] p-5">

                  <p className="flex items-center gap-2 text-sm font-bold text-[#493056]">
                    <ClipboardList className="h-5 w-5" />
                    Mise en situation
                  </p>

                  <p className="mt-3 text-sm leading-8 text-[#493056] sm:text-base">
                    {questionActive.contexte}
                  </p>

                </div>

              )}

              <h2 className="mt-6 text-xl font-bold leading-snug sm:text-2xl">
                {questionActive.question}
              </h2>

              {/* CHOIX DE RÉPONSE */}

              <div className="mt-6 space-y-3">

                {questionActive.choix.map((choix, i) => {

                  const afficherCorrection =
                    validee && mode === "apprentissage";

                  const correcte =
                    afficherCorrection &&
                    i === questionActive.bonne;

                  const incorrecte =
                    afficherCorrection &&
                    selection === i &&
                    i !== questionActive.bonne;

                  let couleur =
                    "border-[#ded4e1] bg-white hover:bg-[#f7f2f8]";

                  if (selection === i) {
                    couleur =
                      "border-[#79558b] bg-[#e4d9ed]";
                  }

                  if (correcte) {
                    couleur =
                      "border-[#9db6a4] bg-[#dfe9e2] text-[#405c49]";
                  }

                  if (incorrecte) {
                    couleur =
                      "border-[#d5a7b5] bg-[#f1dfe2] text-[#854557]";
                  }

                  return (

                    <button
                      key={i}
                      type="button"
                      disabled={validee}
                      aria-pressed={selection === i}
                      onClick={() => setSelection(i)}
                      className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left text-sm transition sm:text-base ${couleur}`}
                    >

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white font-bold">

                        {String.fromCharCode(65 + i)}

                      </span>

                      <span className="flex-1 leading-7">
                        {choix}
                      </span>

                      {correcte && (
                        <CheckCircle className="h-5 w-5 shrink-0" />
                      )}

                      {incorrecte && (
                        <XCircle className="h-5 w-5 shrink-0" />
                      )}

                    </button>

                  );
                })}

              </div>

              {/* CORRECTION IMMÉDIATE */}

              {validee && mode === "apprentissage" && (

                <div className="mt-6 space-y-4" aria-live="polite">

                  <div
                    className={`rounded-xl p-5 ${
                      selection === questionActive.bonne
                        ? "bg-[#dfe9e2] text-[#405c49]"
                        : "bg-[#f1dfe2] text-[#854557]"
                    }`}
                  >

                    <h3 className="flex items-center gap-2 font-bold">

                      {selection === questionActive.bonne
                        ? (
                          <>
                            <CheckCircle className="h-5 w-5" />
                            Bonne réponse !
                          </>
                        )
                        : (
                          <>
                            <XCircle className="h-5 w-5" />
                            Pas tout à fait.
                          </>
                        )}

                    </h3>

                    <p className="mt-3 text-sm leading-7">

                      Bonne réponse :{" "}

                      <strong>
                        {
                          questionActive.choix[
                            questionActive.bonne
                          ]
                        }
                      </strong>

                    </p>

                    <p className="mt-3 text-sm leading-7">
                      {questionActive.explication}
                    </p>

                  </div>

                  <div className="rounded-xl bg-[#eee6d8] p-5 text-[#66543d]">

                    <p className="flex items-center gap-2 font-bold">
                      <Lightbulb className="h-5 w-5" />
                      À retenir pour ton examen
                    </p>

                    <p className="mt-3 text-sm leading-7">
                      {questionActive.retenir}
                    </p>

                  </div>

                  <a
                    href={questionActive.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#765383] hover:underline"
                  >
                    Consulter la référence
                    <ExternalLink className="h-3 w-3" />
                  </a>

                </div>

              )}

              {/* CONFIRMATION EN MODE EXAMEN */}

              {validee && mode === "examen" && (

                <div
                  aria-live="polite"
                  className="mt-5 rounded-xl bg-[#f2ecf5] p-4 text-sm text-[#493056]"
                >
                  Réponse enregistrée. La correction sera
                  disponible à la fin du quiz.
                </div>

              )}

              {/* BOUTONS */}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-between">

                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Quitter cette séance ? Tes réponses seront perdues."
                      )
                    ) {
                      setEcran("accueil");
                    }
                  }}
                  className={boutonSecondaire}
                >
                  Quitter la séance
                </button>

                {!validee ? (

                  <button
                    type="button"
                    disabled={selection === null}
                    onClick={validerReponse}
                    className={bouton}
                  >
                    Valider ma réponse
                    <CheckCircle className="h-4 w-4" />
                  </button>

                ) : (

                  <button
                    type="button"
                    onClick={prochaineQuestion}
                    className={bouton}
                  >

                    {index === session.length - 1
                      ? "Voir mes résultats"
                      : "Question suivante"}

                    <ArrowRight className="h-4 w-4" />

                  </button>

                )}

              </div>

            </article>

          </section>

        )}

        {/* RÉSULTATS */}

        {ecran === "resultats" && (

          <section className="mt-8">

            <div className="rounded-2xl bg-[#e4d9ed] p-8 text-center sm:p-12">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#493056]">

                <Trophy
                  className="h-10 w-10"
                  strokeWidth={1.5}
                />

              </div>

              <h2
                style={policeTitre}
                className="mt-6 text-4xl font-medium"
              >
                Séance terminée !
              </h2>

              <p className="mt-4 text-6xl font-bold tracking-tight">
                {pourcentage} %
              </p>

              <p className="mt-2 font-semibold text-[#493056]">
                {score} bonnes réponses sur {session.length}
              </p>

              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#493056]">

                {erreurs.length === 0
                  ? "Bravo ! Tu as répondu correctement à toutes les questions de cette séance."
                  : "Chaque erreur est une occasion de renforcer tes connaissances. Reviens sur les notions qui restent à consolider."}

              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">

                {erreurs.length > 0 && (

                  <button
                    type="button"
                    onClick={refaireErreurs}
                    className={bouton}
                  >
                    Refaire mes {erreurs.length} erreur(s)
                    <RefreshCw className="h-4 w-4" />
                  </button>

                )}

                <button
                  type="button"
                  onClick={() => setEcran("accueil")}
                  className={boutonSecondaire}
                >
                  Nouveau quiz
                </button>

              </div>

            </div>

            {/* RÉSULTATS PAR CATÉGORIE */}

            <div className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

              <h2
                style={policeTitre}
                className="text-3xl font-medium"
              >
                Tes résultats par catégorie
              </h2>

              <div className="mt-6 space-y-6">

                {categoriesSession.map((cat) => {

                  const groupe = session.filter(
                    (q) => q.categorie === cat
                  );

                  const bonnes = groupe.filter(
                    (q) => reponses[q.id] === q.bonne
                  ).length;

                  const resultat = Math.round(
                    (bonnes / groupe.length) * 100
                  );

                  return (

                    <div key={cat}>

                      <div className="flex items-center justify-between gap-3 text-sm">

                        <p className="font-semibold">
                          {cat}
                        </p>

                        <p className="text-[#765383]">
                          {bonnes}/{groupe.length}
                          {" · "}
                          {resultat} %
                        </p>

                      </div>

                      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#eee7ef]">

                        <div
                          className={`h-full rounded-full ${
                            resultat === 100
                              ? "bg-[#72917c]"
                              : "bg-[#79558b]"
                          }`}
                          style={{
                            width: `${resultat}%`,
                          }}
                        />

                      </div>

                    </div>

                  );
                })}

              </div>

            </div>

            {/* CORRECTION COMPLÈTE */}

            <div className="mt-10">

              <h2
                style={policeTitre}
                className="text-4xl font-medium"
              >
                Revoir mes réponses.
              </h2>

              <div className="mt-6 space-y-4">

                {session.map((q, i) => {

                  const bonneReponse =
                    reponses[q.id] === q.bonne;

                  return (

                    <details
                      key={q.id}
                      className="rounded-2xl border border-[#ded4e1] bg-white p-5"
                    >

                      <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">

                        {bonneReponse ? (

                          <CheckCircle className="mt-1 h-6 w-6 shrink-0 text-[#4c6855]" />

                        ) : (

                          <XCircle className="mt-1 h-6 w-6 shrink-0 text-[#854557]" />

                        )}

                        <div className="flex-1">

                          <p className="text-xs font-semibold text-[#765383]">
                            Question {i + 1} · {q.categorie}
                          </p>

                          <p className="mt-2 font-bold leading-7">
                            {q.question}
                          </p>

                        </div>

                        <span className="text-lg font-bold text-[#765383]">
                          +
                        </span>

                      </summary>

                      <div className="mt-5 space-y-4">

                        {q.contexte && (

                          <p className="rounded-xl bg-[#f2ecf5] p-4 text-sm leading-7">
                            {q.contexte}
                          </p>

                        )}

                        <p
                          className={`rounded-xl p-4 text-sm leading-7 ${
                            bonneReponse
                              ? "bg-[#dfe9e2] text-[#405c49]"
                              : "bg-[#f1dfe2] text-[#854557]"
                          }`}
                        >
                          <strong>Ta réponse :</strong>{" "}
                          {q.choix[reponses[q.id]] ??
                            "Aucune réponse"}
                        </p>

                        <p className="rounded-xl bg-[#dfe9e2] p-4 text-sm leading-7 text-[#405c49]">
                          <strong>Bonne réponse :</strong>{" "}
                          {q.choix[q.bonne]}
                        </p>

                        <p className="text-sm leading-7 text-[#64566d]">
                          {q.explication}
                        </p>

                        <div className="rounded-xl bg-[#eee6d8] p-4 text-sm leading-7 text-[#66543d]">

                          <strong>À retenir :</strong>{" "}
                          {q.retenir}

                        </div>

                        <a
                          href={q.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold text-[#765383] hover:underline"
                        >
                          Consulter la référence
                          <ExternalLink className="h-3 w-3" />
                        </a>

                      </div>

                    </details>

                  );
                })}

              </div>

            </div>

            {/* RETOUR VERS COMPRENDRE */}

            <div className="mt-8 rounded-2xl bg-[#dfd4ee] p-6 sm:p-8">

              <h2
                style={policeTitre}
                className="text-3xl font-medium"
              >
                Besoin de revoir la théorie ?
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#493056]">

                Retrouve les valeurs de référence,
                les médicaments associés et les
                surveillances infirmières dans
                la bibliothèque des bilans.

              </p>

              <Link
                href="/bilans/comprendre"
                className={`${bouton} mt-5`}
              >
                Revoir les analyses
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>

          </section>

        )}

        {/* RAPPEL ÉDUCATIF */}

        <footer className="mt-10 rounded-2xl border border-[#ded4e1] bg-white p-5 sm:p-6">

          <div className="flex items-start gap-3">

            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#765383]" />

            <div>

              <p className="text-sm font-bold">
                Apprendre en toute sécurité.
              </p>

              <p className="mt-2 text-xs leading-6 text-[#64566d]">

                Les situations sont fictives et les
                questions sont originales. Il ne s’agit
                pas de questions officielles de l’OIIQ.

                Les résultats ne représentent pas une
                validation de compétence professionnelle.

                Toujours considérer les références
                du laboratoire, les ordonnances,
                les protocoles et le contexte clinique.

              </p>

            </div>

          </div>

        </footer>

      </div>

    </main>
  );
}