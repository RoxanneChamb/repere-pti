"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Layers,
  Brain,
  CheckCircle,
  BookOpen,
  Target,
  RotateCcw,
  Trophy,
  ShieldCheck,
  ExternalLink,
  Lightbulb,
} from "lucide-react";

const MED = "https://medlineplus.gov/lab-tests/";

const HAMILTON =
  "https://www.hamiltonhealthsciences.ca/wp-content/uploads/2020/06/HRLMP-Research-Reference-Intervals-chart-ADULT-May-2020.pdf";

const SCCC =
  "https://cscc-sccc.ca/wp-content/uploads/Best-practice-guidelines-on-reference-interval-harmonization-in-Canada.pdf";

const STORAGE_KEY = "repere-bilans-revision-v1";

type Statut = "maitrisee" | "revoir";

type TypeCarte =
  | "Valeurs de référence"
  | "Physiologie"
  | "Liens cliniques";

type Analyse = {
  id: string;
  nom: string;
  abreviation: string;
  categorie: string;
  reference?: string;
  referenceSource?: string;
  role: string;
  question: string;
  reponse: string;
  source: string;
};

type Carte = {
  id: string;
  nom: string;
  abreviation: string;
  categorie: string;
  type: TypeCarte;
  question: string;
  reponse: string;
  source: string;
};

const analyses: Analyse[] = [
  {
    id: "hb",
    nom: "Hémoglobine",
    abreviation: "Hb",
    categorie: "Hématologie",
    reference: "F : 115–165 g/L · H : 130–180 g/L",
    referenceSource: HAMILTON,
    role: "Transporte l’oxygène vers les tissus.",
    question:
      "Pourquoi une SpO₂ normale n’exclut-elle pas une anémie importante ?",
    reponse:
      "La SpO₂ mesure la proportion d’hémoglobine saturée en oxygène, et non la quantité totale d’hémoglobine disponible.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "hct",
    nom: "Hématocrite",
    abreviation: "Hct",
    categorie: "Hématologie",
    reference: "F : 37–47 % · H : 40–54 %",
    referenceSource: HAMILTON,
    role:
      "Indique la proportion du volume sanguin occupée par les globules rouges.",
    question:
      "Pourquoi une déshydratation peut-elle augmenter l’hématocrite ?",
    reponse:
      "La diminution du volume plasmatique peut entraîner une hémoconcentration.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "vgm",
    nom: "Volume globulaire moyen",
    abreviation: "VGM / MCV",
    categorie: "Hématologie",
    reference: "82–99 fL",
    referenceSource: HAMILTON,
    role: "Indique la taille moyenne des globules rouges.",
    question:
      "À quel type d’anémie correspond un VGM diminué ?",
    reponse:
      "Une anémie microcytaire, dont la carence en fer constitue une cause possible.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "leucocytes",
    nom: "Leucocytes",
    abreviation: "GB / WBC",
    categorie: "Hématologie",
    reference: "4,0–11,0 × 10⁹/L",
    referenceSource: HAMILTON,
    role: "Participent à la défense immunitaire.",
    question:
      "Pourquoi des leucocytes élevés ne prouvent-ils pas une infection bactérienne ?",
    reponse:
      "Ils peuvent également augmenter lors d’une inflammation, d’un stress physiologique ou d’un traitement par corticostéroïdes.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "neutrophiles",
    nom: "Neutrophiles",
    abreviation: "ANC",
    categorie: "Hématologie",
    role:
      "Participent notamment à la défense contre les bactéries et certains champignons.",
    question:
      "Quel risque est particulièrement important lors d’une neutropénie ?",
    reponse:
      "Le risque infectieux. Une fièvre chez une personne neutropénique nécessite une évaluation urgente.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "plaquettes",
    nom: "Plaquettes",
    abreviation: "PLT",
    categorie: "Hématologie",
    reference: "150–400 × 10⁹/L",
    referenceSource: HAMILTON,
    role:
      "Participent à l’hémostase et à la formation du clou plaquettaire.",
    question:
      "Quels signes rechercher en présence d’une thrombopénie ?",
    reponse:
      "Pétéchies, ecchymoses, saignements et autres manifestations hémorragiques selon le contexte.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "ferritine",
    nom: "Ferritine",
    abreviation: "Ferritine",
    categorie: "Hématologie",
    role: "Reflète principalement les réserves de fer.",
    question:
      "Pourquoi une ferritine normale ou élevée n’exclut-elle pas toujours une carence en fer ?",
    reponse:
      "La ferritine peut augmenter lors d’une inflammation. Il faut interpréter les autres paramètres du bilan martial.",
    source: MED + "ferritin-blood-test/",
  },
  {
    id: "sodium",
    nom: "Sodium",
    abreviation: "Na⁺",
    categorie: "Électrolytes",
    reference: "135–145 mmol/L",
    referenceSource: HAMILTON,
    role:
      "Participe à l’équilibre hydrique et au fonctionnement neurologique.",
    question:
      "Quelle surveillance est particulièrement importante en présence d’une hyponatrémie symptomatique ?",
    reponse:
      "L’état neurologique, les signes vitaux et le bilan liquidien. Une détérioration nouvelle nécessite une prise en charge rapide.",
    source: MED + "sodium-blood-test/",
  },
  {
    id: "potassium",
    nom: "Potassium",
    abreviation: "K⁺",
    categorie: "Électrolytes",
    reference: "3,5–5,2 mmol/L",
    referenceSource: HAMILTON,
    role:
      "Participe à l’activité électrique cardiaque, musculaire et nerveuse.",
    question:
      "Pourquoi surveiller le potassium chez une personne sous furosémide ?",
    reponse:
      "Le furosémide peut contribuer aux pertes de potassium. Une hypokaliémie peut affecter la fonction musculaire et le rythme cardiaque.",
    source: MED + "potassium-blood-test/",
  },
  {
    id: "magnesium",
    nom: "Magnésium",
    abreviation: "Mg²⁺",
    categorie: "Électrolytes",
    reference: "0,73–1,00 mmol/L",
    referenceSource: SCCC,
    role:
      "Participe au fonctionnement musculaire, nerveux et cardiaque.",
    question:
      "Pourquoi rechercher une anomalie du magnésium lors d’une hypokaliémie persistante ?",
    reponse:
      "Une hypomagnésémie peut favoriser les pertes de potassium et contribuer à une correction difficile de l’hypokaliémie.",
    source: MED + "magnesium-blood-test/",
  },
  {
    id: "calcium",
    nom: "Calcium total",
    abreviation: "Ca",
    categorie: "Électrolytes",
    reference: "2,15–2,55 mmol/L",
    referenceSource: SCCC,
    role:
      "Participe à la contraction musculaire, à la conduction nerveuse et à la santé osseuse.",
    question:
      "Quelle protéine influence notamment la concentration du calcium total ?",
    reponse:
      "L’albumine. Une diminution de l’albumine peut faire diminuer le calcium total sans nécessairement diminuer le calcium ionisé.",
    source: MED + "comprehensive-metabolic-panel-cmp/",
  },
  {
    id: "chlorure",
    nom: "Chlorure",
    abreviation: "Cl⁻",
    categorie: "Électrolytes",
    reference: "97–107 mmol/L",
    referenceSource: SCCC,
    role:
      "Participe à l’équilibre hydrique et acido-basique.",
    question:
      "Pourquoi des vomissements prolongés peuvent-ils diminuer le chlorure ?",
    reponse:
      "Ils entraînent des pertes de liquide gastrique contenant notamment du chlorure, pouvant contribuer à un déséquilibre acido-basique.",
    source: MED + "electrolyte-panel/",
  },
  {
    id: "creatinine",
    nom: "Créatinine",
    abreviation: "Créat",
    categorie: "Fonction rénale",
    reference: "F : 47–87 µmol/L · H : 62–112 µmol/L",
    referenceSource: SCCC,
    role:
      "Déchet du métabolisme musculaire principalement éliminé par les reins.",
    question:
      "Pourquoi comparer la créatinine au résultat antérieur du patient ?",
    reponse:
      "Une augmentation par rapport à la valeur habituelle peut signaler une détérioration de la fonction rénale, même lorsque la valeur isolée paraît peu élevée.",
    source: MED + "creatinine-test/",
  },
  {
    id: "dfge",
    nom: "Débit de filtration glomérulaire estimé",
    abreviation: "DFGe",
    categorie: "Fonction rénale",
    role:
      "Estime la capacité de filtration des reins.",
    question:
      "Pourquoi le DFGe est-il important dans la révision des médicaments ?",
    reponse:
      "Plusieurs médicaments sont éliminés par les reins et peuvent nécessiter une adaptation selon la fonction rénale.",
    source: MED + "glomerular-filtration-rate-gfr-test/",
  },
  {
    id: "alt",
    nom: "Alanine aminotransférase",
    abreviation: "ALT",
    categorie: "Fonction hépatique",
    reference: "F : < 29 U/L · H : < 47 U/L",
    referenceSource: SCCC,
    role:
      "Enzyme principalement présente dans les cellules hépatiques.",
    question:
      "Une ALT élevée mesure-t-elle directement la capacité du foie à fonctionner ?",
    reponse:
      "Non. Elle peut indiquer une atteinte cellulaire. L’albumine, l’INR et d’autres paramètres apportent des renseignements complémentaires.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "ast",
    nom: "Aspartate aminotransférase",
    abreviation: "AST",
    categorie: "Fonction hépatique",
    role:
      "Enzyme présente notamment dans le foie et les muscles.",
    question:
      "Pourquoi une AST élevée n’est-elle pas spécifique au foie ?",
    reponse:
      "L’AST est également présente dans d’autres tissus, notamment les muscles.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "bilirubine",
    nom: "Bilirubine",
    abreviation: "Bili",
    categorie: "Fonction hépatique",
    role:
      "Produit de dégradation de l’hémoglobine, transformé et éliminé par le foie.",
    question:
      "Quel signe clinique peut être associé à une accumulation importante de bilirubine ?",
    reponse:
      "L’ictère, caractérisé notamment par une coloration jaunâtre des sclères et de la peau.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "albumine",
    nom: "Albumine",
    abreviation: "Alb",
    categorie: "Fonction hépatique",
    reference: "40–50 g/L, méthode BCG seulement",
    referenceSource: SCCC,
    role:
      "Protéine plasmatique participant au transport de substances et à la pression oncotique.",
    question:
      "Pourquoi une hypoalbuminémie peut-elle contribuer aux œdèmes ?",
    reponse:
      "Une diminution de la pression oncotique plasmatique peut favoriser le déplacement de liquide vers les tissus.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "inr",
    nom: "Rapport international normalisé",
    abreviation: "INR",
    categorie: "Coagulation",
    role:
      "Standardise le temps de prothrombine et permet notamment le suivi de la warfarine.",
    question:
      "Que surveiller particulièrement lorsque l’INR dépasse la cible prescrite chez un patient sous warfarine ?",
    reponse:
      "Les manifestations de saignement, les médicaments concomitants et les résultats de contrôle selon les procédures du milieu.",
    source: MED + "prothrombin-time-test-and-inr-ptinr/",
  },
  {
    id: "tca",
    nom: "Temps de céphaline activée",
    abreviation: "TCA / aPTT",
    categorie: "Coagulation",
    role:
      "Évalue certaines voies de la coagulation.",
    question:
      "Quel traitement anticoagulant peut être surveillé par le TCA selon le protocole ?",
    reponse:
      "L’héparine non fractionnée. Certains protocoles utilisent plutôt une mesure anti-Xa.",
    source: MED + "partial-thromboplastin-time-ptt-test/",
  },
  {
    id: "glucose",
    nom: "Glycémie",
    abreviation: "Glucose",
    categorie: "Endocrinologie",
    role:
      "Mesure la concentration de glucose dans le sang à un moment précis.",
    question:
      "Quels signes peuvent évoquer une hypoglycémie ?",
    reponse:
      "Diaphorèse, tremblements, faim, palpitations, confusion ou altération de l’état de conscience. Une glycémie doit être vérifiée rapidement.",
    source:
      "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/hypoglycemia",
  },
  {
    id: "hba1c",
    nom: "Hémoglobine glyquée",
    abreviation: "HbA1c",
    categorie: "Endocrinologie",
    role:
      "Renseigne sur la glycémie moyenne des deux à trois derniers mois.",
    question:
      "Une HbA1c satisfaisante exclut-elle les épisodes d’hypoglycémie ?",
    reponse:
      "Non. Une moyenne peut masquer des variations importantes de la glycémie, notamment des hypoglycémies.",
    source:
      "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/understanding-a1c",
  },
  {
    id: "tsh",
    nom: "Thyréostimuline",
    abreviation: "TSH",
    categorie: "Endocrinologie",
    reference: "0,60–4,48 mIU/L",
    referenceSource: SCCC,
    role:
      "Hormone produite par l’hypophyse qui stimule la thyroïde.",
    question:
      "À quoi peuvent correspondre une TSH élevée et une T4 libre diminuée ?",
    reponse:
      "Ces résultats sont compatibles avec une hypothyroïdie primaire.",
    source: MED + "tsh-thyroid-stimulating-hormone-test/",
  },
  {
    id: "crp",
    nom: "Protéine C-réactive",
    abreviation: "CRP",
    categorie: "Inflammation",
    role: "Marqueur biologique de l’inflammation.",
    question:
      "Une CRP élevée confirme-t-elle à elle seule une infection bactérienne ?",
    reponse:
      "Non. Une augmentation peut accompagner de nombreuses situations inflammatoires, infectieuses ou non.",
    source: MED + "c-reactive-protein-crp-test/",
  },
  {
    id: "troponine",
    nom: "Troponine cardiaque",
    abreviation: "cTn",
    categorie: "Cardiologie",
    role:
      "Marqueur de lésion myocardique.",
    question:
      "Quels éléments faut-il mettre en relation avec une troponine élevée ?",
    reponse:
      "Les symptômes, l’ECG, l’évolution des dosages et le contexte clinique. Une troponine élevée ne prouve pas à elle seule un infarctus.",
    source: MED + "troponin-test/",
  },
  {
    id: "bnp",
    nom: "Peptides natriurétiques",
    abreviation: "BNP / NT-proBNP",
    categorie: "Cardiologie",
    role:
      "Marqueurs associés notamment à l’étirement des parois cardiaques.",
    question:
      "Avec quels signes cliniques peut-on faire un lien lors d’une suspicion d’insuffisance cardiaque ?",
    reponse:
      "Dyspnée, orthopnée, œdèmes, crépitants pulmonaires et variation du poids, selon le contexte.",
    source: MED + "natriuretic-peptide-tests-bnp-nt-probnp/",
  },
  {
    id: "lactate",
    nom: "Lactate",
    abreviation: "Lactate",
    categorie: "Perfusion",
    role:
      "Produit du métabolisme énergétique pouvant augmenter lorsque sa production dépasse son élimination.",
    question:
      "Une augmentation du lactate signifie-t-elle toujours que le patient présente un sepsis ?",
    reponse:
      "Non. Plusieurs mécanismes sont possibles, dont l’hypoperfusion, les convulsions ou certains effets médicamenteux. Il faut considérer l’ensemble de l’état clinique.",
    source: MED + "lactate-test/",
  },
];

// CRÉATION AUTOMATIQUE DES FLASHCARDS

const cartes: Carte[] = analyses.flatMap((analyse) => {

  const liste: Carte[] = [
    {
      id: `${analyse.id}-role`,
      nom: analyse.nom,
      abreviation: analyse.abreviation,
      categorie: analyse.categorie,
      type: "Physiologie",
      question: "Quel est son rôle ou sa signification ?",
      reponse: analyse.role,
      source: analyse.source,
    },
    {
      id: `${analyse.id}-clinique`,
      nom: analyse.nom,
      abreviation: analyse.abreviation,
      categorie: analyse.categorie,
      type: "Liens cliniques",
      question: analyse.question,
      reponse: analyse.reponse,
      source: analyse.source,
    },
  ];

  if (analyse.reference && analyse.referenceSource) {
    liste.push({
      id: `${analyse.id}-reference`,
      nom: analyse.nom,
      abreviation: analyse.abreviation,
      categorie: analyse.categorie,
      type: "Valeurs de référence",
      question:
        "Quel exemple d’intervalle adulte peux-tu retenir ?",
      reponse: analyse.reference,
      source: analyse.referenceSource,
    });
  }

  return liste;
});

const categories = [
  "Toutes",
  ...Array.from(
    new Set(analyses.map((analyse) => analyse.categorie))
  ),
];

const types = [
  "Toutes les notions",
  "Valeurs de référence",
  "Physiologie",
  "Liens cliniques",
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

export default function RevisionBilansPage() {

  const [progression, setProgression] =
    useState<Record<string, Statut>>({});

  const [pret, setPret] =
    useState(false);

  const [categorie, setCategorie] =
    useState("Toutes");

  const [type, setType] =
    useState("Toutes les notions");

  const [filtreProgression, setFiltreProgression] =
    useState("Toutes");

  const [nombre, setNombre] =
    useState(10);

  const [ecran, setEcran] =
    useState<"accueil" | "revision" | "resultats">(
      "accueil"
    );

  const [session, setSession] =
    useState<Carte[]>([]);

  const [index, setIndex] =
    useState(0);

  const [retournee, setRetournee] =
    useState(false);

  const [bilanSession, setBilanSession] =
    useState<Record<string, Statut>>({});

  // CHARGEMENT DE LA PROGRESSION LOCALE

  useEffect(() => {
    try {
      const sauvegarde = localStorage.getItem(STORAGE_KEY);

      if (sauvegarde) {
        const donnees = JSON.parse(sauvegarde);

        if (
          donnees &&
          typeof donnees === "object" &&
          !Array.isArray(donnees)
        ) {
          const progressionValide: Record<string, Statut> = {};

          for (const carte of cartes) {
            const statut = donnees[carte.id];

            if (
              statut === "maitrisee" ||
              statut === "revoir"
            ) {
              progressionValide[carte.id] = statut;
            }
          }

          setProgression(progressionValide);
        }
      }
    } catch {
      // La révision fonctionne même sans sauvegarde locale.
    }

    setPret(true);
  }, []);

  // SAUVEGARDE AUTOMATIQUE

  useEffect(() => {
    if (!pret) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progression)
      );
    } catch {
      // Le stockage peut être indisponible.
    }
  }, [progression, pret]);

  const maitrisees = cartes.filter(
    (carte) =>
      progression[carte.id] === "maitrisee"
  ).length;

  const aRevoir = cartes.filter(
    (carte) =>
      progression[carte.id] === "revoir"
  ).length;

  const nonRevisees =
    cartes.length - maitrisees - aRevoir;

  const pourcentage = Math.round(
    (maitrisees / cartes.length) * 100
  );

  const cartesFiltrees = cartes.filter((carte) => {

    const bonneCategorie =
      categorie === "Toutes" ||
      carte.categorie === categorie;

    const bonType =
      type === "Toutes les notions" ||
      carte.type === type;

    const statut = progression[carte.id];

    const bonStatut =
      filtreProgression === "Toutes" ||
      (
        filtreProgression === "À revoir" &&
        statut === "revoir"
      ) ||
      (
        filtreProgression === "Non révisées" &&
        statut === undefined
      ) ||
      (
        filtreProgression === "Non maîtrisées" &&
        statut !== "maitrisee"
      ) ||
      (
        filtreProgression === "Maîtrisées" &&
        statut === "maitrisee"
      );

    return bonneCategorie && bonType && bonStatut;
  });

  const carteActive = session[index];

  const maitriseesSession = session.filter(
    (carte) =>
      bilanSession[carte.id] === "maitrisee"
  ).length;

  const cartesARevoirSession = session.filter(
    (carte) =>
      bilanSession[carte.id] === "revoir"
  );

  function commencerRevision(liste?: Carte[]) {

    const banque = liste ?? cartesFiltrees;

    const quantite = liste
      ? liste.length
      : nombre === 0
        ? banque.length
        : Math.min(nombre, banque.length);

    const nouvellesCartes = melanger(banque)
      .slice(0, quantite);

    if (nouvellesCartes.length === 0) return;

    setSession(nouvellesCartes);
    setIndex(0);
    setRetournee(false);
    setBilanSession({});
    setEcran("revision");
  }

  function evaluerCarte(statut: Statut) {

    if (!carteActive || !retournee) return;

    setProgression((ancienne) => ({
      ...ancienne,
      [carteActive.id]: statut,
    }));

    setBilanSession((ancien) => ({
      ...ancien,
      [carteActive.id]: statut,
    }));

    setRetournee(false);

    if (index >= session.length - 1) {
      setEcran("resultats");
      return;
    }

    setIndex((ancien) => ancien + 1);
  }

  function reinitialiserProgression() {

    const confirmation = window.confirm(
      "Effacer toute ta progression de révision sur cet appareil ?"
    );

    if (!confirmation) return;

    setProgression({});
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

        <header className="mt-6 overflow-hidden rounded-2xl bg-[#dfd4ee]">

          <div className="grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_0.4fr]">

            <div>

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
                <Layers className="h-4 w-4" />
                Repère Bilans · Révision
              </p>

              <h1
                style={policeTitre}
                className="mt-6 text-5xl font-medium leading-none tracking-tight sm:text-6xl lg:text-7xl"
              >
                Un bilan
                <span className="italic"> à la fois.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#493056]">

                Mémorise les valeurs de référence,
                comprends les liens cliniques et
                consolide tes connaissances avec
                des cartes de révision interactives.

              </p>

            </div>

            <div className="hidden justify-center lg:flex">

              <div className="flex h-40 w-40 items-center justify-center rounded-full border border-[#b49fbf]">

                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#493056] text-[#e4d9ed]">

                  <Layers
                    className="h-14 w-14"
                    strokeWidth={1.3}
                  />

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* ACCUEIL DE RÉVISION */}

        {ecran === "accueil" && (

          <section className="mt-8">

            {/* STATISTIQUES */}

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

              <div className="rounded-2xl bg-[#e4d9ed] p-5">

                <Layers className="h-6 w-6 text-[#493056]" />

                <p className="mt-4 text-3xl font-bold">
                  {cartes.length}
                </p>

                <p className="mt-1 text-sm">
                  Flashcards
                </p>

              </div>

              <div className="rounded-2xl bg-[#dfe9e2] p-5 text-[#405c49]">

                <CheckCircle className="h-6 w-6" />

                <p className="mt-4 text-3xl font-bold">
                  {maitrisees}
                </p>

                <p className="mt-1 text-sm">
                  Maîtrisées
                </p>

              </div>

              <div className="rounded-2xl bg-[#eee6d8] p-5 text-[#66543d]">

                <RotateCcw className="h-6 w-6" />

                <p className="mt-4 text-3xl font-bold">
                  {aRevoir}
                </p>

                <p className="mt-1 text-sm">
                  À revoir
                </p>

              </div>

              <div className="rounded-2xl bg-[#e0e8ee] p-5 text-[#496675]">

                <BookOpen className="h-6 w-6" />

                <p className="mt-4 text-3xl font-bold">
                  {nonRevisees}
                </p>

                <p className="mt-1 text-sm">
                  Non révisées
                </p>

              </div>

            </div>

            {/* PROGRESSION GLOBALE */}

            <div className="mt-5 rounded-2xl border border-[#ded4e1] bg-white p-6">

              <div className="flex items-center justify-between gap-4">

                <div>

                  <h2 className="flex items-center gap-2 font-bold">
                    <Target className="h-5 w-5 text-[#765383]" />
                    Ta progression
                  </h2>

                  <p className="mt-2 text-xs text-[#64566d]">
                    {maitrisees} cartes maîtrisées sur {cartes.length}
                  </p>

                </div>

                <p className="text-3xl font-bold text-[#493056]">
                  {pourcentage} %
                </p>

              </div>

              <div
                role="progressbar"
                aria-label="Progression globale"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={pourcentage}
                className="mt-5 h-3 overflow-hidden rounded-full bg-[#eee7ef]"
              >

                <div
                  className="h-full rounded-full bg-[#79558b] transition-all"
                  style={{
                    width: `${pourcentage}%`,
                  }}
                />

              </div>

            </div>

            {/* PARAMÈTRES */}

            <div className="mt-10">

              <h2
                style={policeTitre}
                className="text-4xl font-medium"
              >
                Prépare ta séance.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Choisis ce que tu souhaites réviser
                aujourd’hui.
              </p>

              <div className="mt-5 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="categorie-revision"
                      className="text-sm font-bold"
                    >
                      Catégorie
                    </label>

                    <select
                      id="categorie-revision"
                      value={categorie}
                      onChange={(event) =>
                        setCategorie(event.target.value)
                      }
                      className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-4 text-sm"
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
                      htmlFor="type-revision"
                      className="text-sm font-bold"
                    >
                      Notions à réviser
                    </label>

                    <select
                      id="type-revision"
                      value={type}
                      onChange={(event) =>
                        setType(event.target.value)
                      }
                      className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-4 text-sm"
                    >

                      {types.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}

                    </select>

                  </div>

                  <div>

                    <label
                      htmlFor="progression-revision"
                      className="text-sm font-bold"
                    >
                      Progression
                    </label>

                    <select
                      id="progression-revision"
                      value={filtreProgression}
                      onChange={(event) =>
                        setFiltreProgression(
                          event.target.value
                        )
                      }
                      className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-4 text-sm"
                    >
                      <option value="Toutes">
                        Toutes les cartes
                      </option>
                      <option value="À revoir">
                        À revoir
                      </option>
                      <option value="Non révisées">
                        Non révisées
                      </option>
                      <option value="Non maîtrisées">
                        Non maîtrisées
                      </option>
                      <option value="Maîtrisées">
                        Maîtrisées
                      </option>
                    </select>

                  </div>

                  <div>

                    <label
                      htmlFor="nombre-revision"
                      className="text-sm font-bold"
                    >
                      Nombre de cartes
                    </label>

                    <select
                      id="nombre-revision"
                      value={nombre}
                      onChange={(event) =>
                        setNombre(
                          Number(event.target.value)
                        )
                      }
                      className="mt-3 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-4 text-sm"
                    >
                      <option value={5}>5 cartes</option>
                      <option value={10}>10 cartes</option>
                      <option value={20}>20 cartes</option>
                      <option value={0}>Toutes</option>
                    </select>

                  </div>

                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#e8dfe9] pt-6 sm:flex-row sm:items-center sm:justify-between">

                  <p className="text-sm text-[#765383]">

                    {cartesFiltrees.length}
                    {" "}cartes disponibles

                    {cartesFiltrees.length > 0 && (
                      <>
                        {" · "}
                        {nombre === 0
                          ? cartesFiltrees.length
                          : Math.min(
                              nombre,
                              cartesFiltrees.length
                            )}
                        {" "}dans la séance
                      </>
                    )}

                  </p>

                  <button
                    type="button"
                    disabled={cartesFiltrees.length === 0}
                    onClick={() => commencerRevision()}
                    className={bouton}
                  >
                    Commencer ma révision
                    <ArrowRight className="h-4 w-4" />
                  </button>

                </div>

                {cartesFiltrees.length === 0 && (
                  <p className="mt-4 text-sm text-[#854557]">
                    Aucune carte ne correspond à ces filtres.
                  </p>
                )}

              </div>

            </div>

            {/* COMMENT RÉVISER */}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">

              {[
                {
                  titre: "Réfléchis",
                  texte:
                    "Essaie de répondre avant de retourner la carte.",
                  icon: Brain,
                },
                {
                  titre: "Vérifie",
                  texte:
                    "Lis la réponse et fais les liens avec tes connaissances.",
                  icon: RefreshCw,
                },
                {
                  titre: "Évalue-toi",
                  texte:
                    "Classe la notion parmi celles maîtrisées ou celles à revoir.",
                  icon: CheckCircle,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    key={item.titre}
                    className="rounded-2xl border border-[#ded4e1] bg-white p-5"
                  >

                    <Icon className="h-6 w-6 text-[#765383]" />

                    <h3 className="mt-4 font-bold">
                      {item.titre}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#64566d]">
                      {item.texte}
                    </p>

                  </div>
                );
              })}

            </div>

            <button
              type="button"
              onClick={reinitialiserProgression}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#765383] hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              Réinitialiser ma progression
            </button>

          </section>

        )}

        {/* SÉANCE DE FLASHCARDS */}

        {ecran === "revision" && carteActive && (

          <section className="mt-8">

            {/* PROGRESSION DE LA SÉANCE */}

            <div className="rounded-2xl border border-[#ded4e1] bg-white p-5">

              <div className="flex items-center justify-between gap-4">

                <p className="text-sm font-bold">
                  Carte {index + 1} sur {session.length}
                </p>

                <span className="rounded-full bg-[#e4d9ed] px-3 py-1.5 text-xs font-semibold text-[#493056]">
                  Révision active
                </span>

              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eee7ef]">

                <div
                  className="h-full rounded-full bg-[#79558b] transition-all"
                  style={{
                    width: `${
                      (Object.keys(bilanSession).length /
                        session.length) *
                      100
                    }%`,
                  }}
                />

              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#64566d]">

                <span>
                  {maitriseesSession} maîtrisée(s)
                </span>

                <span>
                  {cartesARevoirSession.length} à revoir
                </span>

              </div>

            </div>

            {/* FLASHCARD */}

            <button
              type="button"
              aria-label={
                retournee
                  ? "Retourner vers la question"
                  : "Afficher la réponse"
              }
              onClick={() =>
                setRetournee((ancienne) => !ancienne)
              }
              className={`mt-6 flex min-h-[360px] w-full flex-col items-center justify-center rounded-2xl border p-7 text-center transition duration-300 sm:min-h-[420px] sm:p-12 ${
                retournee
                  ? "border-[#c8d9cc] bg-[#dfe9e2] text-[#405c49]"
                  : "border-[#d6c6df] bg-[#e4d9ed] text-[#33213e]"
              }`}
            >

              <span className="rounded-full bg-white/70 px-4 py-2 text-xs font-semibold">
                {carteActive.categorie}
              </span>

              <p className="mt-5 text-xs font-bold uppercase tracking-widest opacity-70">

                {retournee
                  ? "Réponse"
                  : carteActive.type}

              </p>

              {!retournee ? (

                <>

                  <h2
                    style={policeTitre}
                    className="mt-6 text-3xl font-medium sm:text-5xl"
                  >
                    {carteActive.nom}
                  </h2>

                  <p className="mt-3 text-lg font-semibold opacity-70">
                    {carteActive.abreviation}
                  </p>

                  <p className="mt-6 max-w-xl text-base leading-8 sm:text-lg">
                    {carteActive.question}
                  </p>

                </>

              ) : (

                <>

                  <p className="mt-6 max-w-2xl text-sm font-semibold opacity-70">
                    {carteActive.nom}
                  </p>

                  <p
                    className={`mt-5 max-w-2xl font-medium leading-relaxed ${
                      carteActive.type === "Valeurs de référence"
                        ? "text-2xl sm:text-4xl"
                        : "text-xl sm:text-2xl"
                    }`}
                  >
                    {carteActive.reponse}
                  </p>

                </>

              )}

              <span className="mt-8 flex items-center gap-2 text-sm font-semibold opacity-70">

                <RefreshCw className="h-4 w-4" />

                {retournee
                  ? "Revoir la question"
                  : "Cliquer pour retourner la carte"}

              </span>

            </button>

            {/* BOUTON POUR RÉVÉLER */}

            {!retournee && (

              <div className="mt-5 flex justify-center">

                <button
                  type="button"
                  onClick={() => setRetournee(true)}
                  className={bouton}
                >
                  Afficher la réponse
                  <RefreshCw className="h-4 w-4" />
                </button>

              </div>

            )}

            {/* AUTOÉVALUATION */}

            {retournee && (

              <div className="mt-5">

                <p className="text-center text-sm font-semibold text-[#64566d]">
                  Avais-tu trouvé la bonne réponse ?
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">

                  <button
                    type="button"
                    onClick={() => evaluerCarte("revoir")}
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#dfc5cc] bg-[#f1dfe2] px-4 py-5 text-sm font-bold text-[#854557] transition hover:bg-[#e8cdd5] sm:flex-row"
                  >
                    <RotateCcw className="h-5 w-5" />
                    À revoir
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      evaluerCarte("maitrisee")
                    }
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#c8d9cc] bg-[#dfe9e2] px-4 py-5 text-sm font-bold text-[#405c49] transition hover:bg-[#cdded1] sm:flex-row"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Je maîtrise
                  </button>

                </div>

                <div className="mt-5 text-center">

                  <a
                    href={carteActive.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#765383] hover:underline"
                  >
                    Consulter la référence
                    <ExternalLink className="h-3 w-3" />
                  </a>

                </div>

              </div>

            )}

            {carteActive.type === "Valeurs de référence" && (

              <div className="mt-6 rounded-xl bg-[#eee6d8] p-4 text-xs leading-6 text-[#66543d]">

                Les valeurs affichées sont des exemples
                d’intervalles adultes issus de références
                canadiennes. Elles peuvent varier selon
                le laboratoire et la méthode utilisée.
                Ce ne sont pas des seuils critiques.

              </div>

            )}

            {/* QUITTER */}

            <div className="mt-7 text-center">

              <button
                type="button"
                onClick={() => {

                  if (
                    window.confirm(
                      "Terminer la séance ? Les cartes déjà évaluées resteront enregistrées."
                    )
                  ) {
                    setEcran("accueil");
                  }

                }}
                className={boutonSecondaire}
              >
                <ArrowLeft className="h-4 w-4" />
                Quitter la séance
              </button>

            </div>

          </section>

        )}

        {/* RÉSULTATS DE LA SÉANCE */}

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
                className="mt-6 text-4xl font-medium sm:text-5xl"
              >
                Un pas de plus.
              </h2>

              <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#493056]">

                Bravo pour ta séance de révision !
                Chaque notion retravaillée contribue
                à consolider tes connaissances.

              </p>

              <div className="mx-auto mt-7 grid max-w-md grid-cols-2 gap-4">

                <div className="rounded-2xl bg-[#dfe9e2] p-5 text-[#405c49]">

                  <p className="text-4xl font-bold">
                    {maitriseesSession}
                  </p>

                  <p className="mt-2 text-sm">
                    Maîtrisées
                  </p>

                </div>

                <div className="rounded-2xl bg-[#eee6d8] p-5 text-[#66543d]">

                  <p className="text-4xl font-bold">
                    {cartesARevoirSession.length}
                  </p>

                  <p className="mt-2 text-sm">
                    À revoir
                  </p>

                </div>

              </div>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">

                {cartesARevoirSession.length > 0 && (

                  <button
                    type="button"
                    onClick={() =>
                      commencerRevision(
                        cartesARevoirSession
                      )
                    }
                    className={bouton}
                  >
                    Refaire les cartes difficiles
                    <RefreshCw className="h-4 w-4" />
                  </button>

                )}

                <button
                  type="button"
                  onClick={() =>
                    setEcran("accueil")
                  }
                  className={boutonSecondaire}
                >
                  Nouvelle séance
                </button>

              </div>

            </div>

            {/* LISTE DES NOTIONS DIFFICILES */}

            {cartesARevoirSession.length > 0 && (

              <div className="mt-8">

                <h2
                  style={policeTitre}
                  className="text-3xl font-medium"
                >
                  Les notions à consolider.
                </h2>

                <div className="mt-5 space-y-3">

                  {cartesARevoirSession.map((carte) => (

                    <details
                      key={carte.id}
                      className="rounded-2xl border border-[#ded4e1] bg-white p-5"
                    >

                      <summary className="cursor-pointer font-semibold">

                        {carte.nom}
                        {" — "}
                        {carte.type}

                      </summary>

                      <p className="mt-4 text-sm font-semibold leading-7">
                        {carte.question}
                      </p>

                      <p className="mt-3 rounded-xl bg-[#f2ecf5] p-4 text-sm leading-7 text-[#493056]">
                        {carte.reponse}
                      </p>

                    </details>

                  ))}

                </div>

              </div>

            )}

            {/* LIENS VERS LES AUTRES PAGES */}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <Link
                href="/bilans/comprendre"
                className="group rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:bg-[#f2ecf5]"
              >

                <BookOpen className="h-7 w-7 text-[#765383]" />

                <h3 className="mt-4 text-lg font-bold">
                  Revoir la théorie
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Approfondis la signification des résultats
                  et leurs implications cliniques.
                </p>

                <ArrowRight className="mt-4 h-5 w-5 text-[#765383]" />

              </Link>

              <Link
                href="/bilans/quiz"
                className="group rounded-2xl border border-[#ded4e1] bg-white p-6 transition hover:bg-[#f2ecf5]"
              >

                <Brain className="h-7 w-7 text-[#765383]" />

                <h3 className="mt-4 text-lg font-bold">
                  Tester mes connaissances
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Passe au quiz clinique pour mettre
                  tes connaissances en application.
                </p>

                <ArrowRight className="mt-4 h-5 w-5 text-[#765383]" />

              </Link>

            </div>

          </section>

        )}

        {/* RAPPEL PÉDAGOGIQUE */}

        <footer className="mt-10 rounded-2xl border border-[#ded4e1] bg-white p-5 sm:p-6">

          <div className="flex items-start gap-3">

            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#765383]" />

            <div>

              <h3 className="text-sm font-bold">
                Apprendre au-delà des valeurs.
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#64566d]">

                Les intervalles de référence sont des
                exemples adultes. Les valeurs de la SCCC
                sont présentées pour les adultes de
                19 à 79 ans, selon les méthodes précisées.
                F et H correspondent aux catégories
                utilisées dans les références originales.

                La mémorisation ne remplace pas
                l’interprétation clinique, les ordonnances,
                les références du laboratoire ni les
                protocoles du milieu.

              </p>

              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[#765383]">

                <a
                  href={HAMILTON}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Références Hamilton
                </a>

                <a
                  href={SCCC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Références SCCC
                </a>

              </div>

            </div>

          </div>

        </footer>

      </div>

    </main>
  );
}