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
  Droplets,
  Syringe,
  UserRound,
  Pill,
  BookOpen,
  Brain,
  ExternalLink,
  ChevronDown,
  FileText,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Diabète – Ressources cliniques",
  description:
    "Comprendre le diabète, l’insulinothérapie, les complications et les soins infirmiers grâce à un cas clinique éducatif.",
};

const chapitres = [
  { label: "Physiopathologie", href: "#physiopathologie" },
  { label: "Hypo et hyperglycémie", href: "#glycemies" },
  { label: "Cas clinique", href: "#cas-clinique" },
  { label: "Médication", href: "#medication" },
  { label: "Soins infirmiers", href: "#soins" },
  { label: "Exemple de PTI", href: "#pti" },
  { label: "Questions cliniques", href: "#questions" },
  { label: "Ressources", href: "#references" },
];

const signesHypoglycemie = [
  "Diaphorèse",
  "Tremblements",
  "Palpitations",
  "Faim soudaine",
  "Pâleur",
  "Irritabilité",
  "Confusion",
  "Faiblesse",
  "Convulsions ou perte de conscience dans les cas graves",
];

const signesHyperglycemie = [
  "Polyurie",
  "Polydipsie",
  "Polyphagie possible",
  "Vision trouble",
  "Fatigue",
  "Sécheresse buccale",
  "Déshydratation",
  "Infections récurrentes",
  "Retard de cicatrisation",
];

const signesVitaux = [
  {
    label: "Glycémie",
    value: "18,6",
    note: "mmol/L",
    abnormal: true,
  },
  {
    label: "TA",
    value: "112/68",
    note: "mmHg",
    abnormal: false,
  },
  {
    label: "FC",
    value: "88/min",
    note: "Régulière",
    abnormal: false,
  },
  {
    label: "FR",
    value: "18/min",
    note: "Au repos",
    abnormal: false,
  },
  {
    label: "SpO₂",
    value: "98 %",
    note: "Air ambiant",
    abnormal: false,
  },
  {
    label: "Température",
    value: "37,7 °C",
    note: "À surveiller",
    abnormal: false,
  },
];

const medicationsHabituelles = [
  {
    nom: "Metformine",
    classe: "Biguanide",
    indication:
      "Réduire la production hépatique de glucose et améliorer la sensibilité à l’insuline.",
    surveillance:
      "Fonction rénale, troubles digestifs, hydratation et réévaluation lors d’une maladie aiguë.",
  },
  {
    nom: "Empagliflozine",
    classe: "Inhibiteur du SGLT2",
    indication:
      "Favoriser l’élimination urinaire du glucose.",
    surveillance:
      "Hydratation, fonction rénale, infections génito-urinaires et risque d’acidocétose.",
  },
  {
    nom: "Ramipril",
    classe: "Inhibiteur de l’enzyme de conversion",
    indication:
      "Traitement de l’hypertension artérielle.",
    surveillance:
      "Tension artérielle, créatinine, potassium et état d’hydratation.",
  },
  {
    nom: "Atorvastatine",
    classe: "Statine",
    indication:
      "Traitement de la dyslipidémie et réduction du risque cardiovasculaire.",
    surveillance:
      "Tolérance, douleurs musculaires et résultats biologiques si indiqués.",
  },
];

const traitementsHospitaliers = [
  {
    nom: "Insuline glargine",
    classe: "Insuline à action prolongée",
    raison:
      "Maintenir une couverture insulinique basale.",
    surveillance:
      "Glycémies, épisodes d’hypoglycémie, horaire d’administration et évolution des besoins.",
  },
  {
    nom: "Insuline lispro",
    classe: "Insuline à action rapide",
    raison:
      "Couvrir les apports glucidiques des repas et corriger les hyperglycémies selon l’ordonnance.",
    surveillance:
      "Glycémie, disponibilité du repas, quantité consommée et signes d’hypoglycémie.",
  },
  {
    nom: "Antibiothérapie prescrite",
    classe: "Antibiotique",
    raison:
      "Traiter l’infection du pied selon l’évaluation médicale et les résultats microbiologiques.",
    surveillance:
      "Allergies, température, évolution de l’infection, fonction rénale et effets indésirables.",
  },
  {
    nom: "Soluté de chlorure de sodium à 0,9 %",
    classe: "Cristalloïde isotonique",
    raison:
      "Corriger le déficit hydrique selon les besoins évalués et l’ordonnance.",
    surveillance:
      "Bilan hydrique, diurèse, tension artérielle, électrolytes et signes de surcharge.",
  },
];

const examens = [
  {
    examen: "Glycémie",
    resultat: "18,6 mmol/L",
    interpretation:
      "Hyperglycémie en contexte infectieux et de diabète insuffisamment contrôlé.",
  },
  {
    examen: "HbA1c",
    resultat: "9,2 %",
    interpretation:
      "Suggère un contrôle glycémique insuffisant au cours des derniers mois, à interpréter selon la cible individualisée.",
  },
  {
    examen: "Leucocytes",
    resultat: "11,8 × 10⁹/L",
    interpretation:
      "Élévation légère pouvant accompagner le processus infectieux.",
  },
  {
    examen: "Protéine C réactive",
    resultat: "46 mg/L",
    interpretation:
      "Marqueur inflammatoire à mettre en relation avec l’évolution de l’infection.",
  },
  {
    examen: "Créatinine",
    resultat: "146 µmol/L",
    interpretation:
      "Augmentation par rapport à la valeur habituelle de 90 µmol/L. Nécessite une évaluation de la fonction rénale et de l’hydratation.",
  },
  {
    examen: "Potassium",
    resultat: "4,4 mmol/L",
    interpretation:
      "À surveiller selon la condition clinique, la fonction rénale et les traitements.",
  },
  {
    examen: "Cétonémie",
    resultat: "0,4 mmol/L",
    interpretation:
      "Absence de cétonémie significative dans ce scénario.",
  },
  {
    examen: "Gazométrie veineuse",
    resultat: "pH 7,38 ; HCO₃⁻ 24 mmol/L",
    interpretation:
      "Absence d’acidose métabolique dans ce scénario. Les données initiales ne suggèrent pas une acidocétose.",
  },
  {
    examen: "Radiographie du pied",
    resultat:
      "Aucune atteinte osseuse évidente à l’imagerie initiale.",
    interpretation:
      "Une radiographie initiale normale ne permet pas d’exclure à elle seule une ostéomyélite.",
  },
];

const evaluationPlaie = [
  {
    titre: "Localisation",
    resultat:
      "Face plantaire du pied droit, sous la première tête métatarsienne.",
  },
  {
    titre: "Dimensions",
    resultat:
      "1,5 cm × 1 cm, avec atteinte cutanée et sous-cutanée superficielle.",
  },
  {
    titre: "Lit de la plaie",
    resultat:
      "Tissu de granulation avec présence de fibrine.",
  },
  {
    titre: "Exsudat",
    resultat:
      "Quantité modérée, aspect purulent.",
  },
  {
    titre: "Peau périlésionnelle",
    resultat:
      "Rougeur, chaleur et œdème localisés.",
  },
  {
    titre: "Douleur",
    resultat:
      "2/10 malgré la présence de signes inflammatoires.",
  },
  {
    titre: "Sensibilité",
    resultat:
      "Sensibilité protectrice diminuée aux pieds, compatible avec une neuropathie connue.",
  },
  {
    titre: "État vasculaire",
    resultat:
      "Pied chaud, pouls pédieux palpable. Évaluation vasculaire complémentaire selon les besoins.",
  },
];

const surveillances = [
  {
    titre: "Glycémies capillaires",
    elements:
      "Valeurs glycémiques, tendances et lien avec les traitements et les repas.",
    raison:
      "Reconnaître les déséquilibres glycémiques et évaluer l’efficacité du traitement.",
  },
  {
    titre: "État neurologique",
    elements:
      "Vigilance, orientation, confusion et changements de comportement.",
    raison:
      "Les complications métaboliques peuvent modifier l’état de conscience.",
  },
  {
    titre: "Apports alimentaires",
    elements:
      "Appétit, quantité consommée, nausées et disponibilité des repas.",
    raison:
      "Éviter un décalage entre les apports glucidiques et l’action de l’insuline.",
  },
  {
    titre: "Hydratation",
    elements:
      "Ingesta, excreta, diurèse, muqueuses et signes vitaux.",
    raison:
      "L’hyperglycémie peut favoriser des pertes hydriques par diurèse osmotique.",
  },
  {
    titre: "Fonction rénale",
    elements:
      "Créatinine, électrolytes, diurèse et bilan hydrique.",
    raison:
      "Une atteinte rénale peut modifier l’élimination des médicaments et les besoins en insuline.",
  },
  {
    titre: "Évolution de la plaie",
    elements:
      "Dimensions, tissu, exsudat, peau environnante et évolution des signes inflammatoires.",
    raison:
      "Évaluer la cicatrisation et détecter une extension de l’infection.",
  },
  {
    titre: "État neurovasculaire des pieds",
    elements:
      "Coloration, chaleur, sensibilité, perfusion et pouls périphériques.",
    raison:
      "Détecter des anomalies pouvant compromettre l’intégrité tissulaire et la guérison.",
  },
  {
    titre: "Signes d’infection systémique",
    elements:
      "Température, fréquence cardiaque, tension artérielle et état général.",
    raison:
      "Reconnaître une détérioration pouvant indiquer une infection plus grave.",
  },
  {
    titre: "Capacité d’autogestion",
    elements:
      "Compréhension du traitement, technique d’injection et capacité à surveiller la glycémie.",
    raison:
      "Déterminer les besoins d’enseignement et de soutien avant le congé.",
  },
];

const interventions = [
  "Surveiller les glycémies selon l’ordonnance et l’évolution clinique.",
  "Vérifier le type d’insuline, la dose, la concentration, la voie et le moment d’administration.",
  "Coordonner l’insuline prandiale avec la glycémie et la disponibilité du repas.",
  "Vérifier les apports alimentaires réellement consommés.",
  "Effectuer les vérifications indépendantes de l’insuline selon les politiques du milieu.",
  "Traiter rapidement une hypoglycémie selon le protocole applicable.",
  "Réévaluer la glycémie et les symptômes après chaque intervention.",
  "Administrer les solutés et l’antibiothérapie selon les ordonnances.",
  "Surveiller l’équilibre hydrique et la fonction rénale.",
  "Effectuer les soins de plaie selon le plan de traitement.",
  "Favoriser la décharge de la pression sur la zone atteinte selon les recommandations spécialisées.",
  "Inspecter les pieds et prévenir les traumatismes.",
  "Collaborer avec l’équipe de soins de plaies, la pharmacie, la nutrition et l’équipe de diabète.",
  "Documenter les observations, les interventions et la réponse du patient.",
];

const exemplesPTI = [
  {
    constat:
      "Déséquilibre glycémique en contexte de diabète de type 2 et d’infection aiguë.",
    donnees:
      "Glycémie initiale à 18,6 mmol/L, HbA1c à 9,2 % et introduction de l’insulinothérapie.",
    directives: [
      "Effectuer les glycémies capillaires selon l’ordonnance et la condition clinique.",
      "Surveiller les manifestations d’hypoglycémie et d’hyperglycémie.",
      "Vérifier les apports alimentaires en lien avec l’insulinothérapie prandiale.",
      "Communiquer les résultats hors des paramètres établis et les changements cliniques pertinents.",
    ],
  },
  {
    constat:
      "Altération de l’intégrité tissulaire du pied droit associée à une plaie infectée et à une neuropathie diabétique.",
    donnees:
      "Ulcère plantaire, exsudat purulent, rougeur, chaleur locale et diminution de la sensibilité.",
    directives: [
      "Évaluer et documenter l’évolution de la plaie selon le plan de surveillance.",
      "Effectuer les soins conformément au plan de traitement de la plaie.",
      "Respecter les recommandations concernant la décharge du pied.",
      "Aviser en présence d’une extension de la rougeur, d’une aggravation de l’exsudat ou de signes systémiques.",
    ],
  },
  {
    constat:
      "Déficit hydrique en contexte d’hyperglycémie et de diminution des apports.",
    donnees:
      "Polyurie, polydipsie, muqueuses sèches et élévation de la créatinine.",
    directives: [
      "Surveiller les ingesta, les excreta et la diurèse.",
      "Évaluer les signes de déshydratation et de surcharge.",
      "Communiquer toute détérioration de la fonction rénale ou de l’état hémodynamique.",
    ],
  },
  {
    constat:
      "Besoin d’enseignement concernant l’autogestion du diabète et la prévention des complications.",
    donnees:
      "Autosurveillance irrégulière, difficulté à reconnaître les complications et inspection insuffisante des pieds.",
    directives: [
      "Évaluer les connaissances et les obstacles à l’autogestion.",
      "Enseigner la reconnaissance des déséquilibres glycémiques.",
      "Vérifier la compréhension du plan de traitement et des soins des pieds.",
    ],
  },
];

const questions = [
  {
    question:
      "Pourquoi l’infection peut-elle augmenter les glycémies?",
    reponse:
      "Le stress physiologique et la réponse inflammatoire peuvent augmenter la production de glucose et la résistance à l’insuline. Les besoins en traitement peuvent donc changer pendant une infection.",
  },
  {
    question:
      "Pourquoi surveiller l’hydratation chez Monsieur L.?",
    reponse:
      "Lorsque le glucose est présent en quantité importante dans les urines, il entraîne une augmentation des pertes d’eau. La polyurie et la diminution des apports peuvent favoriser la déshydratation et une atteinte rénale.",
  },
  {
    question:
      "Quelle est la différence entre l’insuline glargine et l’insuline lispro?",
    reponse:
      "La glargine est une insuline basale à action prolongée. La lispro agit rapidement et sert notamment à couvrir les repas ou à corriger une hyperglycémie selon la prescription.",
  },
  {
    question:
      "Pourquoi la metformine et l’empagliflozine sont-elles temporairement suspendues?",
    reponse:
      "La déshydratation et la détérioration de la fonction rénale justifient une réévaluation de ces traitements. L’équipe médicale décide ici de les suspendre temporairement afin de réduire les risques associés à la maladie aiguë.",
  },
  {
    question:
      "Pourquoi un patient peut-il avoir une plaie importante sans ressentir beaucoup de douleur?",
    reponse:
      "La neuropathie périphérique diabétique peut diminuer la sensibilité protectrice. Une blessure ou une infection peut donc progresser sans douleur proportionnelle à sa gravité.",
  },
  {
    question:
      "Monsieur L. devient diaphorétique et tremblant. Quelle est ta première évaluation?",
    reponse:
      "Évaluer immédiatement son état de conscience, sa sécurité et sa glycémie. Les manifestations sont compatibles avec une hypoglycémie, qui nécessite une prise en charge rapide.",
  },
  {
    question:
      "Sa glycémie est à 3,1 mmol/L et il est capable d’avaler. Que dois-tu considérer?",
    reponse:
      "Appliquer rapidement le protocole d’hypoglycémie. Chez un adulte conscient qui peut avaler de façon sécuritaire, un traitement oral par glucides à absorption rapide est généralement utilisé, avec réévaluation de la glycémie après environ 15 minutes.",
  },
  {
    question:
      "Et si le patient est inconscient ou incapable d’avaler?",
    reponse:
      "Ne rien administrer par voie orale. Activer immédiatement la prise en charge d’urgence, protéger les voies respiratoires et appliquer le protocole de traitement parentéral de l’hypoglycémie selon les ressources disponibles.",
  },
  {
    question:
      "Pourquoi ne faut-il pas administrer automatiquement une dose prandiale sans vérifier le contexte du repas?",
    reponse:
      "Une dose d’insuline destinée à couvrir un repas pourrait entraîner une hypoglycémie si les apports sont retardés, insuffisants ou absents. Il faut vérifier l’ordonnance et les circonstances cliniques avant l’administration.",
  },
  {
    question:
      "Quels signes pourraient faire suspecter une acidocétose diabétique?",
    reponse:
      "Une détérioration de l’état général, des nausées, des vomissements, des douleurs abdominales, une respiration profonde et rapide ou une altération de la conscience doivent faire envisager cette complication. La confirmation repose sur l’évaluation clinique, les cétones et l’équilibre acido-basique.",
  },
  {
    question:
      "Que représente l’HbA1c à 9,2 %?",
    reponse:
      "L’HbA1c reflète approximativement l’exposition glycémique des deux à trois derniers mois. Cette valeur suggère ici un contrôle glycémique insuffisant par rapport aux objectifs habituels, qui doivent toutefois être individualisés.",
  },
  {
    question:
      "Quels enseignements sont prioritaires avant le retour à domicile?",
    reponse:
      "La surveillance glycémique, la médication révisée, la reconnaissance des complications, les mesures prévues lors des journées de maladie, les soins des pieds, la décharge de la plaie et le suivi avec l’équipe traitante.",
  },
];

const ressources = [
  {
    nom: "Diabète Québec",
    titre: "Comprendre l’hypoglycémie",
    description:
      "Manifestations, facteurs déclenchants et traitement de l’hypoglycémie.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/hypoglycemie-comprendre-traiter/",
  },
  {
    nom: "Diabète Québec",
    titre: "Comprendre l’hyperglycémie",
    description:
      "Reconnaître les manifestations et comprendre les causes des glycémies élevées.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/hyperglycemie/lhyperglycemie/",
  },
  {
    nom: "Diabète Québec",
    titre: "Les urgences hyperglycémiques",
    description:
      "Acidocétose diabétique et état hyperglycémique hyperosmolaire.",
    url: "https://www.diabete.qc.ca/le-diabete/informations-sur-le-diabete/urgences-diabetiques/les-urgences-hyperglycemiques/",
  },
  {
    nom: "Diabète Québec",
    titre: "Le soin des pieds",
    description:
      "Prévention des blessures et des complications du pied diabétique.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/soins-du-corps/limportance-du-soin-des-pieds/",
  },
  {
    nom: "Diabète Québec",
    titre: "Guide pratique du diabète de type 1",
    description:
      "Insulinothérapie, autosurveillance et gestion quotidienne du diabète.",
    url: "https://www.diabete.qc.ca/wp-content/uploads/2023/10/105066-DQC23-GuidePratiqueType1-FR-WEB.pdf",
  },
  {
    nom: "Diabète Canada",
    titre: "Gestion du diabète à l’hôpital",
    description:
      "Recommandations cliniques sur la gestion glycémique des patients hospitalisés, en anglais.",
    url: "https://www.diabetes.ca/for-professionals/full-guidelines/chapter-16",
  },
  {
    nom: "Diabète Canada",
    titre: "Soins des pieds",
    description:
      "Recommandations sur l’évaluation et le traitement des complications du pied diabétique.",
    url: "https://guidelines.diabetes.ca/GuideLines/media/Docs/french/32-Foot-Care-FR.pdf",
  },
  {
    nom: "Diabète Québec",
    titre: "Le diabète de A à Z",
    description:
      "Information, outils éducatifs et ressources destinés aux patients et aux professionnels.",
    url: "https://www.diabete.qc.ca/",
  },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function DiabetePage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      {/* EN-TÊTE */}

      <section className="bg-[#e4d9ed]">
        <div className="mx-auto max-w-7xl px-5 py-8 md:px-12 md:py-14">

          <Link
            href="/ressources"
            className="inline-flex items-center gap-2 text-sm font-semibold hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux ressources
          </Link>

          <div className="mt-10 grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#765383]">
                Système endocrinien
              </p>

              <h1
                style={serif}
                className="mt-4 text-6xl leading-none md:text-8xl"
              >
                Diabète.
              </h1>

              <h2 className="mt-5 text-2xl font-semibold md:text-3xl">
                Comprendre les déséquilibres glycémiques
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-[#64566d]">
                De l’insuline à la prévention des complications.
                Développe ton raisonnement infirmier à travers
                une hospitalisation fictive et des situations
                cliniques concrètes.
              </p>

              <a
                href="#cas-clinique"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#493056] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
              >
                Découvrir le cas clinique
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[30px] bg-[#493056] p-8 text-white md:p-10">
              <Droplets className="h-12 w-12 text-[#e4d9ed]" />

              <h2
                style={serif}
                className="mt-8 text-3xl md:text-4xl"
              >
                Au-delà de la glycémie.
              </h2>

              <p className="mt-4 leading-7 text-[#e4d9ed]">
                Une valeur glycémique doit toujours être
                interprétée selon l’état clinique, la médication,
                les apports alimentaires et l’évolution
                de la condition du patient.
              </p>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="text-sm font-bold">
                  Priorités infirmières
                </p>

                <p className="mt-2 text-sm leading-7 text-[#e4d9ed]">
                  Glycémies · Hydratation · Insulinothérapie ·
                  Prévention des complications
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        {/* NAVIGATION */}

        <nav
          aria-label="Chapitres du diabète"
          className="mb-12 flex flex-wrap gap-2"
        >
          {chapitres.map((chapitre) => (
            <a
              key={chapitre.href}
              href={chapitre.href}
              className="rounded-full border border-[#ded4e1] bg-white px-4 py-2 text-sm font-semibold transition hover:bg-[#e4d9ed]"
            >
              {chapitre.label}
            </a>
          ))}
        </nav>

        {/* PHYSIOPATHOLOGIE */}

        <section
          id="physiopathologie"
          className="scroll-mt-32"
        >
          <h2 style={serif} className="text-4xl md:text-5xl">
            Comprendre le diabète
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Le diabète est caractérisé par une élévation
            persistante de la glycémie liée à un défaut
            de production d’insuline, d’action de l’insuline
            ou à une combinaison de ces mécanismes.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <Syringe className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                Diabète de type 1
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Maladie généralement auto-immune entraînant
                la destruction des cellules bêta du pancréas
                et une déficience majeure en insuline.
              </p>

              <div className="mt-6 space-y-2">
                {[
                  "Destruction des cellules bêta",
                  "Déficience en insuline",
                  "Diminution de l’utilisation du glucose",
                  "Hyperglycémie",
                  "Risque de production excessive de cétones",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-xl bg-[#f3edf7] p-4 text-center text-sm font-semibold">
                      {item}
                    </div>
                    {index < 4 && (
                      <p className="text-center text-[#765383]">
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#e4d9ed] p-4">
                <p className="font-bold">
                  Point essentiel
                </p>

                <p className="mt-2 text-sm leading-6">
                  L’insuline est essentielle à la survie.
                  L’insuline basale ne doit pas être
                  interrompue arbitrairement, même lorsque
                  la personne est à jeun.
                </p>
              </div>
            </div>

            <div className={card}>
              <Activity className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                Diabète de type 2
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Le diabète de type 2 est principalement
                associé à une résistance à l’insuline
                et à une diminution progressive de sa
                production par le pancréas.
              </p>

              <div className="mt-6 space-y-2">
                {[
                  "Résistance à l’insuline",
                  "Compensation initiale du pancréas",
                  "Déclin progressif de la sécrétion",
                  "Hyperglycémie",
                  "Risque de complications chroniques",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-xl bg-[#f3edf7] p-4 text-center text-sm font-semibold">
                      {item}
                    </div>
                    {index < 4 && (
                      <p className="text-center text-[#765383]">
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-[#e4d9ed] p-4">
                <p className="font-bold">
                  Point essentiel
                </p>

                <p className="mt-2 text-sm leading-6">
                  Le traitement peut inclure des habitudes
                  de vie adaptées, des antidiabétiques
                  et de l’insuline selon les besoins
                  individuels.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HYPO ET HYPERGLYCÉMIE */}

        <section
          id="glycemies"
          className="mt-16 scroll-mt-32"
        >
          <h2 style={serif} className="text-4xl md:text-5xl">
            Hypoglycémie ou hyperglycémie?
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white">

              <div className="bg-rose-100 p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-rose-900">
                  Glycémie basse
                </p>

                <h3 className="mt-2 text-3xl font-bold text-rose-900">
                  Hypoglycémie
                </h3>

                <p style={serif} className="mt-4 text-4xl text-rose-900">
                  Moins de 4 mmol/L
                </p>
              </div>

              <div className="p-6">
                <h4 className="font-bold">
                  Manifestations possibles
                </h4>

                <ul className="mt-4 space-y-3">
                  {signesHypoglycemie.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-[#64566d]"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-rose-600" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl bg-rose-50 p-5">
                  <p className="font-bold text-rose-900">
                    Priorité infirmière
                  </p>

                  <p className="mt-2 text-sm leading-7 text-rose-900">
                    Évaluer rapidement l’état de conscience,
                    mesurer la glycémie, appliquer le protocole
                    de traitement et réévaluer la réponse.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white">
              <div className="bg-amber-100 p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-amber-900">
                  Glycémie élevée
                </p>

                <h3 className="mt-2 text-3xl font-bold text-amber-900">
                  Hyperglycémie
                </h3>

                <p className="mt-4 text-sm leading-7 text-amber-900">
                  Au-dessus de la cible individualisée,
                  selon le contexte et le moment de la mesure.
                </p>
              </div>

              <div className="p-6">
                <h4 className="font-bold">
                  Manifestations possibles
                </h4>

                <ul className="mt-4 space-y-3">
                  {signesHyperglycemie.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-[#64566d]"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-amber-700" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl bg-amber-50 p-5">
                  <p className="font-bold text-amber-900">
                    Priorité infirmière
                  </p>

                  <p className="mt-2 text-sm leading-7 text-amber-900">
                    Rechercher les causes, évaluer
                    l’hydratation et l’état général,
                    appliquer les ordonnances et reconnaître
                    les signes de complications aiguës.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAS CLINIQUE */}

        <section
          id="cas-clinique"
          className="mt-16 scroll-mt-32"
        >
          <div className="overflow-hidden rounded-[30px] border border-[#ded4e1] bg-white">

            <div className="bg-[#493056] p-7 text-white md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e4d9ed]">
                Mise en situation fictive
              </p>

              <h2
                style={serif}
                className="mt-4 text-4xl md:text-5xl"
              >
                Une plaie diabétique qui se complique
              </h2>

              <p className="mt-4 text-[#e4d9ed]">
                Unité de médecine-chirurgie · Admission récente
              </p>
            </div>

            <div className="p-6 md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed]">
                  <UserRound className="h-8 w-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Monsieur L.
                  </h3>

                  <p className="text-[#64566d]">
                    64 ans · Patient fictif
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#f6f1f8] p-6">
                <h3 className="text-xl font-bold">
                  Histoire de la maladie actuelle
                </h3>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Monsieur L. vit avec un diabète de type 2
                  depuis 15 ans. Il rapporte avoir remarqué
                  une plaie sous son pied droit il y a
                  environ deux semaines, après avoir porté
                  de nouvelles chaussures.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Comme la plaie était peu douloureuse,
                  il a poursuivi ses activités habituelles.
                  Depuis quelques jours, il remarque une
                  augmentation de la rougeur, un écoulement
                  et un gonflement du pied.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Il présente également de la fatigue,
                  une soif importante, des mictions fréquentes
                  et une diminution de son appétit.
                  Ses glycémies mesurées à domicile sont
                  plus élevées qu’à l’habitude.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Il est hospitalisé pour une plaie diabétique
                  infectée, un déséquilibre glycémique et
                  une déshydratation avec détérioration
                  de la fonction rénale.
                </p>
              </div>

              {/* ANTÉCÉDENTS */}

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Antécédents médicaux
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Diabète de type 2 depuis 15 ans</li>
                    <li>• Neuropathie périphérique diabétique</li>
                    <li>• Hypertension artérielle</li>
                    <li>• Dyslipidémie</li>
                    <li>• Aucune allergie connue</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Habitudes de vie
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Activité physique limitée</li>
                    <li>• Glycémies mesurées irrégulièrement</li>
                    <li>• Horaires de repas variables</li>
                    <li>• Inspection peu fréquente des pieds</li>
                    <li>• Vit seul à domicile</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Autonomie habituelle
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Autonome dans ses AVQ</li>
                    <li>• Marche sans aide technique</li>
                    <li>• Gère lui-même sa médication</li>
                    <li>• Aucun traitement insulinique habituel</li>
                  </ul>
                </div>
              </div>

              {/* SIGNES VITAUX */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <HeartPulse className="h-6 w-6 text-[#765383]" />
                Signes vitaux à l’arrivée
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-6">
                {signesVitaux.map((signe) => (
                  <div
                    key={signe.label}
                    className={`rounded-2xl border p-4 ${
                      signe.abnormal
                        ? "border-rose-200 bg-rose-50"
                        : "border-[#ded4e1] bg-[#fbf9f6]"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider">
                      {signe.label}
                    </p>

                    <p
                      className={`mt-3 text-2xl font-bold ${
                        signe.abnormal
                          ? "text-rose-700"
                          : "text-[#493056]"
                      }`}
                    >
                      {signe.value}
                    </p>

                    <p className="mt-2 text-xs text-[#64566d]">
                      {signe.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-[#f3edf7] p-5">
                <p className="font-bold">
                  Évaluation initiale
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  Patient éveillé et orienté, muqueuses
                  buccales sèches, fatigue, polyurie et
                  polydipsie. Absence de respiration de
                  Kussmaul ou de vomissements dans ce scénario.
                </p>
              </div>

              {/* LABORATOIRES */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <FileText className="h-6 w-6 text-[#765383]" />
                Examens et résultats de laboratoire
              </h3>

              <div className="mt-5 space-y-3">
                {examens.map((item) => (
                  <div
                    key={item.examen}
                    className="rounded-2xl border border-[#ded4e1] p-5"
                  >
                    <div className="grid gap-2 md:grid-cols-2">
                      <p className="font-bold">
                        {item.examen}
                      </p>

                      <p className="font-semibold text-[#765383]">
                        {item.resultat}
                      </p>
                    </div>

                    <div className="mt-3 rounded-xl bg-[#f3edf7] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                        Pertinence clinique
                      </p>

                      <p className="mt-2 text-sm leading-6">
                        {item.interpretation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-6 text-[#64566d]">
                Les valeurs de référence peuvent varier selon
                les laboratoires. Interpréter les résultats
                selon le contexte clinique et les valeurs antérieures.
              </p>
            </div>
          </div>
        </section>

        {/* ÉVALUATION DU PIED */}

        <section className="mt-16">
          <ClipboardList className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Évaluation de la plaie diabétique
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Une évaluation complète ne se limite pas à la
            mesure de la plaie. Elle inclut également
            les signes d’infection, l’état neurovasculaire
            et les facteurs compromettant la cicatrisation.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {evaluationPlaie.map((item) => (
              <article key={item.titre} className={card}>
                <h3 className="text-lg font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.resultat}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-[#e4d9ed] p-6">
            <p className="font-bold">
              Pourquoi le diabète peut-il compromettre la guérison?
            </p>

            <p className="mt-3 text-sm leading-7">
              L’hyperglycémie persistante, la neuropathie,
              une perfusion insuffisante et les pressions
              répétées sur la zone atteinte peuvent
              contribuer aux difficultés de cicatrisation
              et au risque de complications.
            </p>
          </div>
        </section>

        {/* MÉDICATION */}

        <section
          id="medication"
          className="mt-16 scroll-mt-32"
        >
          <Pill className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Comprendre la médication
          </h2>

          <h3 className="mt-8 text-2xl font-bold">
            Médication habituelle
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {medicationsHabituelles.map((item) => (
              <article key={item.nom} className={card}>
                <h4 className="text-2xl font-bold">
                  {item.nom}
                </h4>

                <p className="mt-2 text-sm font-semibold text-[#765383]">
                  {item.classe}
                </p>

                <p className="mt-4 text-sm font-bold">
                  Indication
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  {item.indication}
                </p>

                <div className="mt-5 rounded-xl bg-[#f3edf7] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Surveillance infirmière
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.surveillance}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="flex items-start gap-3 font-bold text-amber-900">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              Révision de la médication à l’admission
            </p>

            <p className="mt-3 text-sm leading-7 text-amber-900">
              Dans ce scénario, la metformine et
              l’empagliflozine sont temporairement suspendues
              par le prescripteur en raison de la maladie aiguë,
              de la déshydratation et de la détérioration
              de la fonction rénale. Le ramipril fait également
              l’objet d’une réévaluation.
            </p>
          </div>

          <h3 className="mt-10 text-2xl font-bold">
            Traitements hospitaliers
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {traitementsHospitaliers.map((item) => (
              <article key={item.nom} className={card}>
                <h4 className="text-2xl font-bold">
                  {item.nom}
                </h4>

                <p className="mt-2 text-sm font-semibold text-[#765383]">
                  {item.classe}
                </p>

                <p className="mt-4 text-sm font-bold">
                  Pourquoi ce traitement?
                </p>

                <p className="mt-2 text-sm leading-7 text-[#64566d]">
                  {item.raison}
                </p>

                <div className="mt-5 rounded-xl bg-[#f3edf7] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Surveillance infirmière
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.surveillance}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-xs leading-6 text-[#64566d]">
            Les doses et les fréquences ne sont pas précisées.
            Les traitements doivent être individualisés selon
            la prescription, la fonction rénale, les apports
            alimentaires et la condition clinique.
          </p>
        </section>

        {/* INSULINOTHÉRAPIE */}

        <section className="mt-16 rounded-[28px] bg-[#493056] p-7 text-white md:p-10">
          <Syringe className="h-9 w-9 text-[#e4d9ed]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Comprendre les insulines
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#e4d9ed]">
            Chaque insuline possède un profil d’action et
            une indication particulière. Les délais d’action
            peuvent varier selon le produit.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                titre: "Rapide",
                exemples: "Lispro, aspart",
                description:
                  "Principalement utilisée pour couvrir les repas ou effectuer une correction prescrite.",
              },
              {
                titre: "Courte action",
                exemples: "Insuline régulière",
                description:
                  "Insuline humaine dont le profil d’action diffère des analogues rapides.",
              },
              {
                titre: "Intermédiaire",
                exemples: "NPH",
                description:
                  "Insuline présentant un pic d’action qui doit être pris en compte dans la surveillance.",
              },
              {
                titre: "Prolongée",
                exemples: "Glargine, dégludec",
                description:
                  "Assure une couverture insulinique basale selon le produit et la prescription.",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-2xl bg-white p-5 text-[#33213e]"
              >
                <h3 className="text-xl font-bold">
                  {item.titre}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#765383]">
                  {item.exemples}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-white/10 p-6">
            <h3 className="text-xl font-bold">
              Basale, prandiale et correction
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <p className="font-bold">Basale</p>
                <p className="mt-2 text-sm leading-6 text-[#e4d9ed]">
                  Couvre les besoins de fond, notamment
                  entre les repas et pendant la nuit.
                </p>
              </div>

              <div>
                <p className="font-bold">Prandiale</p>
                <p className="mt-2 text-sm leading-6 text-[#e4d9ed]">
                  Couvre les apports glucidiques associés
                  aux repas.
                </p>
              </div>

              <div>
                <p className="font-bold">Correction</p>
                <p className="mt-2 text-sm leading-6 text-[#e4d9ed]">
                  Dose supplémentaire destinée à corriger
                  une hyperglycémie selon une ordonnance.
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/calculs"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#e4d9ed] px-6 py-4 text-sm font-bold text-[#33213e] transition hover:bg-white"
          >
            Pratiquer les calculs de médicaments
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* SOINS INFIRMIERS */}

        <section
          id="soins"
          className="mt-16 scroll-mt-32"
        >
          <Stethoscope className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            La prise en charge infirmière
          </h2>

          <h3 className="mt-8 text-2xl font-bold">
            Que surveiller et pourquoi?
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {surveillances.map((item) => (
              <article key={item.titre} className={card}>
                <ClipboardList className="h-7 w-7 text-[#765383]" />

                <h4 className="mt-4 text-xl font-bold">
                  {item.titre}
                </h4>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.elements}
                </p>

                <div className="mt-5 border-t border-[#ded4e1] pt-4">
                  <p className="text-sm font-bold text-[#765383]">
                    Justification clinique
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">
                    {item.raison}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className={`${card} mt-6`}>
            <h3 className="text-2xl font-bold">
              Interventions infirmières
            </h3>

            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {interventions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-[#f6f1f8] p-4 text-sm leading-7"
                >
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#765383]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ÉVÉNEMENT CLINIQUE */}

        <section className="mt-16 overflow-hidden rounded-[28px] border border-rose-200 bg-white">
          <div className="bg-rose-100 p-7 md:p-10">
            <AlertTriangle className="h-9 w-9 text-rose-800" />

            <h2
              style={serif}
              className="mt-4 text-4xl text-rose-900"
            >
              Jour 2 : un imprévu clinique.
            </h2>

            <p className="mt-4 max-w-3xl leading-8 text-rose-900">
              Monsieur L. reçoit son insuline prandiale
              prescrite avant le dîner. En raison d’un manque
              d’appétit, il ne consomme qu’environ le quart
              de son repas.
            </p>

            <p className="mt-4 leading-8 text-rose-900">
              Un peu plus tard, il utilise sa cloche d’appel
              et rapporte des tremblements, une sensation
              de faiblesse et des étourdissements.
              Il est diaphorétique, mais demeure éveillé
              et capable d’avaler.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <div className="rounded-2xl bg-rose-50 p-6 text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-rose-800">
                Glycémie capillaire
              </p>

              <p
                style={serif}
                className="mt-4 text-6xl text-rose-800 md:text-7xl"
              >
                3,1 mmol/L
              </p>

              <p className="mt-3 font-bold text-rose-800">
                Hypoglycémie symptomatique
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <details className="group rounded-2xl border border-[#ded4e1] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                  Quelle est ta priorité?
                  <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#64566d]">
                  Évaluer l’état de conscience et la capacité
                  à avaler, puis traiter immédiatement
                  l’hypoglycémie selon le protocole du milieu.
                  Rester auprès du patient et réévaluer sa réponse.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#ded4e1] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                  Quel facteur a probablement contribué à cet épisode?
                  <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#64566d]">
                  Le décalage entre l’action de l’insuline
                  prandiale et la faible quantité d’aliments
                  consommée. L’atteinte rénale peut également
                  influencer les besoins en insuline.
                </p>
              </details>

              <details className="group rounded-2xl border border-[#ded4e1] p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                  Quand dois-tu réévaluer la glycémie?
                  <ChevronDown className="h-5 w-5 transition group-open:rotate-180" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#64566d]">
                  Habituellement environ 15 minutes après
                  un traitement oral par glucides rapides,
                  selon le protocole. Si la glycémie demeure basse,
                  poursuivre la prise en charge prévue.
                </p>
              </details>
            </div>

            <div className="mt-6 rounded-2xl bg-emerald-50 p-6">
              <p className="font-bold text-emerald-900">
                Évolution après intervention
              </p>

              <p
                style={serif}
                className="mt-3 text-4xl text-emerald-900"
              >
                4,8 mmol/L
              </p>

              <p className="mt-3 text-sm leading-7 text-emerald-900">
                Après l’application du protocole,
                les symptômes diminuent et la glycémie
                remonte. L’épisode est documenté et
                l’équipe traitante réévalue l’insulinothérapie
                ainsi que les apports alimentaires.
              </p>
            </div>
          </div>
        </section>

        {/* COMPLICATIONS AIGUËS */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Reconnaître les complications aiguës
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-2xl font-bold">
                Acidocétose diabétique
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Complication métabolique caractérisée
                par une production excessive de corps
                cétoniques et une acidose, en contexte
                de déficit insulinique.
              </p>

              <p className="mt-4 font-bold">
                Manifestations possibles
              </p>

              <ul className="mt-3 space-y-2 text-sm leading-7 text-[#64566d]">
                <li>• Nausées et vomissements</li>
                <li>• Douleurs abdominales</li>
                <li>• Respiration profonde et rapide</li>
                <li>• Haleine fruitée</li>
                <li>• Déshydratation</li>
                <li>• Modification de l’état de conscience</li>
              </ul>

              <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-amber-900">
                Une acidocétose peut survenir sans
                hyperglycémie majeure, notamment avec
                certains traitements comme les inhibiteurs du SGLT2.
              </div>
            </div>

            <div className={card}>
              <h3 className="text-2xl font-bold">
                État hyperglycémique hyperosmolaire
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Complication associant généralement une
                hyperglycémie importante, une hyperosmolarité
                et une déshydratation marquée, sans
                acidocétose significative.
              </p>

              <p className="mt-4 font-bold">
                Manifestations possibles
              </p>

              <ul className="mt-3 space-y-2 text-sm leading-7 text-[#64566d]">
                <li>• Soif et polyurie initiales</li>
                <li>• Déshydratation importante</li>
                <li>• Faiblesse</li>
                <li>• Hypotension possible</li>
                <li>• Confusion</li>
                <li>• Détérioration neurologique</li>
              </ul>

              <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-7 text-amber-900">
                Plus souvent associé au diabète de type 2.
                Une évaluation médicale urgente et des
                investigations sont nécessaires.
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-rose-900">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              Signes de détérioration
            </h3>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                "Hypoglycémie persistante",
                "Altération de l’état de conscience",
                "Vomissements persistants",
                "Respiration anormale",
                "Déshydratation importante",
                "Diminution de la diurèse",
                "Détérioration hémodynamique",
                "Extension de l’infection du pied",
                "Signes possibles de sepsis",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white p-4 text-sm font-bold text-rose-900"
                >
                  {item}
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-rose-900">
              Ces manifestations nécessitent une évaluation
              rapide ou immédiate selon leur gravité et
              l’application des procédures du milieu.
            </p>
          </div>
        </section>

        {/* PTI */}

        <section
          id="pti"
          className="mt-16 scroll-mt-32"
        >
          <h2 style={serif} className="text-4xl md:text-5xl">
            Construire le PTI
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Voici des exemples de constats et de directives
            adaptés à l’hospitalisation de Monsieur L.
            Ils doivent être individualisés selon les données
            recueillies et l’évaluation infirmière.
          </p>

          <div className="mt-6 space-y-5">
            {exemplesPTI.map((item, index) => (
              <article
                key={item.constat}
                className="overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white"
              >
                <div className="bg-[#e4d9ed] p-5 md:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.15em]">
                    Constat {index + 1}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {item.constat}
                  </h3>
                </div>

                <div className="p-6">
                  <p className="font-bold">
                    Données à l’appui
                  </p>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.donnees}
                  </p>

                  <p className="mt-6 font-bold">
                    Directives infirmières possibles
                  </p>

                  <ul className="mt-3 space-y-3">
                    {item.directives.map((directive) => (
                      <li
                        key={directive}
                        className="flex gap-3 rounded-xl bg-[#f6f1f8] p-4 text-sm leading-6"
                      >
                        <span className="font-bold text-[#765383]">
                          •
                        </span>

                        {directive}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/generer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
            >
              Rédiger mon PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/corriger"
              className="inline-flex items-center justify-center rounded-full border border-[#493056] px-6 py-4 text-sm font-bold transition hover:bg-[#e4d9ed]"
            >
              Faire corriger mon PTI
            </Link>
          </div>
        </section>

        {/* ÉVOLUTION CLINIQUE */}

        <section className="mt-16 rounded-[28px] bg-[#e4d9ed] p-7 md:p-10">
          <Activity className="h-8 w-8" />

          <h2 style={serif} className="mt-4 text-3xl md:text-4xl">
            Après quatre jours d’hospitalisation...
          </h2>

          <p className="mt-4 leading-8">
            Les glycémies de Monsieur L. sont mieux
            contrôlées depuis la réévaluation de
            l’insulinothérapie. Aucun nouvel épisode
            d’hypoglycémie n’est observé.
          </p>

          <p className="mt-4 leading-8">
            L’apport alimentaire s’améliore, la créatinine
            diminue et les signes inflammatoires autour
            de la plaie régressent. Les soins locaux
            et la décharge du pied demeurent nécessaires.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                titre: "Glycémie",
                avant: "18,6 mmol/L",
                apres: "8,2 mmol/L",
              },
              {
                titre: "Créatinine",
                avant: "146 µmol/L",
                apres: "105 µmol/L",
              },
              {
                titre: "Plaie",
                avant: "Inflammation et purulence",
                apres: "Amélioration locale",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-2xl bg-white p-5"
              >
                <p className="text-sm font-bold">
                  {item.titre}
                </p>

                <p className="mt-4 text-sm text-[#64566d]">
                  Avant : {item.avant}
                </p>

                <p className="mt-2 text-xl font-bold">
                  {item.apres}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm leading-7">
            La préparation du congé doit inclure la validation
            des traitements à poursuivre, les soins de plaie,
            les besoins d’enseignement et l’organisation du suivi.
          </p>
        </section>

        {/* ENSEIGNEMENT */}

        <section className="mt-16">
          <GraduationCap className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Préparer le retour à domicile
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                titre: "Autosurveillance glycémique",
                texte:
                  "Vérifier la technique de mesure, la fréquence prescrite et la compréhension des résultats.",
              },
              {
                titre: "Insulinothérapie",
                texte:
                  "Si elle est poursuivie au congé, réviser les types d’insuline, la technique d’injection et leur conservation.",
              },
              {
                titre: "Hypoglycémie",
                texte:
                  "Enseigner les manifestations, les moyens de traitement et les situations nécessitant de l’aide.",
              },
              {
                titre: "Alimentation",
                texte:
                  "Favoriser des habitudes alimentaires adaptées, compatibles avec le traitement et les besoins du patient.",
              },
              {
                titre: "Soins des pieds",
                texte:
                  "Inspecter les pieds régulièrement, porter des chaussures adaptées et signaler rapidement toute nouvelle blessure.",
              },
              {
                titre: "Journées de maladie",
                texte:
                  "Réviser le plan personnalisé de surveillance, d’hydratation et de gestion des médicaments en cas de maladie.",
              },
              {
                titre: "Soins de plaie",
                texte:
                  "Respecter les consignes de traitement local et de décharge, et reconnaître les signes d’infection.",
              },
              {
                titre: "Complications chroniques",
                texte:
                  "Comprendre l’importance des suivis rénaux, ophtalmologiques, cardiovasculaires et des examens des pieds.",
              },
              {
                titre: "Continuité des soins",
                texte:
                  "Confirmer les rendez-vous, les ressources de soutien et les modalités de suivi de la plaie et des glycémies.",
              },
            ].map((item) => (
              <article key={item.titre} className={card}>
                <h3 className="text-xl font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* QUESTIONS INTERACTIVES */}

        <section
          id="questions"
          className="mt-16 scroll-mt-32 rounded-[30px] bg-[#493056] p-6 text-white md:p-10"
        >
          <Brain className="h-9 w-9 text-[#e4d9ed]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            À toi de raisonner.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#e4d9ed]">
            Tu es responsable de Monsieur L. pendant ton quart
            de travail. Analyse ses données et tente de
            répondre avant de consulter la correction.
          </p>

          <div className="mt-8 space-y-3">
            {questions.map((item, index) => (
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

          <Link
            href="/quiz"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#e4d9ed] px-6 py-4 text-sm font-bold text-[#33213e] transition hover:bg-white"
          >
            Continuer avec les quiz cliniques
            <ArrowRight className="h-4 w-4" />
          </Link>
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
            Des ressources fiables pour approfondir tes
            connaissances et enrichir ton enseignement
            auprès des personnes vivant avec le diabète.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ressources.map((ressource) => (
              <a
                key={ressource.url}
                href={ressource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-[24px] border border-[#ded4e1] bg-white p-6 transition hover:-translate-y-1 hover:border-[#765383] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    {ressource.nom}
                  </p>

                  <ExternalLink className="h-4 w-4 shrink-0 text-[#765383]" />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {ressource.titre}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                  {ressource.description}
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
                À des fins pédagogiques uniquement
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#64566d]">
                Le cas clinique, les données et les résultats
                présentés sont fictifs. Les exemples de
                traitements, d’interventions et de PTI ne
                constituent pas des ordonnances ni des
                protocoles de soins. Ils doivent être validés
                selon la condition clinique, les normes
                professionnelles, les politiques locales et
                l’encadrement d’une personne qualifiée.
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