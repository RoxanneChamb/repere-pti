import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Activity,
  AlertTriangle,
  Brain,
  ClipboardList,
  Eye,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wind,
  Utensils,
  Droplets,
  Dumbbell,
  Scan,
  Smile,
  BookOpen,
  CheckCircle,
  UserRound,
  FileText,
  ChevronDown,
  ExternalLink,
  MessageSquare,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Évaluation clinique tête-pieds",
  description:
    "Guide complet d’évaluation clinique infirmière : PQRSTU, AMPLE, ABCDE, examen physique tête-pieds, documentation et raisonnement clinique.",
};

const chapitres = [
  { label: "Préparation", href: "#preparation" },
  { label: "PQRSTU et AMPLE", href: "#collecte" },
  { label: "ABCDE", href: "#abcde" },
  { label: "Évaluation tête-pieds", href: "#tete-pieds" },
  { label: "Cas clinique", href: "#cas-clinique" },
  { label: "Communication SBAR", href: "#sbar" },
  { label: "Documentation", href: "#documentation" },
  { label: "Questions cliniques", href: "#questions" },
  { label: "Références", href: "#references" },
];

const preparation = [
  "Consulter le dossier et le motif d’hospitalisation.",
  "Prendre connaissance des antécédents, allergies et médicaments.",
  "Consulter les dernières évaluations et les directives du PTI.",
  "Vérifier l’identité du patient selon les procédures du milieu.",
  "Effectuer l’hygiène des mains et appliquer les précautions requises.",
  "Expliquer l’évaluation et obtenir le consentement du patient.",
  "Préserver l’intimité, le confort et la sécurité.",
  "Préparer le matériel nécessaire.",
  "Observer l’état général dès l’entrée dans la chambre.",
  "Adapter l’évaluation à la condition clinique et aux priorités.",
];

const pqrstu = [
  {
    lettre: "P",
    titre: "Provoqué, pallié",
    questions:
      "Qu’est-ce qui déclenche ou aggrave le symptôme? Qu’est-ce qui le soulage?",
  },
  {
    lettre: "Q",
    titre: "Qualité",
    questions:
      "Comment décrirais-tu cette douleur ou ce symptôme? Pression, brûlure, élancement, crampe?",
  },
  {
    lettre: "R",
    titre: "Région et irradiation",
    questions:
      "À quel endroit ressens-tu le symptôme? Se propage-t-il ailleurs?",
  },
  {
    lettre: "S",
    titre: "Sévérité et symptômes associés",
    questions:
      "Quelle est son intensité? Présentes-tu d’autres symptômes? Quel est son impact sur tes activités?",
  },
  {
    lettre: "T",
    titre: "Temps",
    questions:
      "Quand le symptôme a-t-il commencé? Est-il constant ou intermittent? Comment évolue-t-il?",
  },
  {
    lettre: "U",
    titre: "Compréhension",
    questions:
      "À quoi attribues-tu ce symptôme? Qu’est-ce qui te préoccupe le plus?",
  },
];

const ample = [
  {
    lettre: "A",
    titre: "Allergies",
    texte:
      "Allergies médicamenteuses, alimentaires ou autres. Préciser la réaction connue.",
  },
  {
    lettre: "M",
    titre: "Médicaments",
    texte:
      "Traitements prescrits, produits en vente libre, produits naturels et dernières prises pertinentes.",
  },
  {
    lettre: "P",
    titre: "Passé médical",
    texte:
      "Antécédents médicaux, chirurgicaux, familiaux et autres éléments pertinents.",
  },
  {
    lettre: "L",
    titre: "Derniers apports",
    texte:
      "Dernier repas et derniers liquides consommés lorsque cette information est pertinente.",
  },
  {
    lettre: "E",
    titre: "Événements",
    texte:
      "Circonstances entourant le problème actuel, évolution et événements précédant les symptômes.",
  },
];

const abcde = [
  {
    lettre: "A",
    titre: "Airway",
    traduction: "Voies respiratoires",
    evaluation:
      "Perméabilité, capacité à parler, présence de sécrétions ou de signes d’obstruction.",
    alarmes:
      "Stridor, obstruction ou incapacité à maintenir les voies respiratoires.",
  },
  {
    lettre: "B",
    titre: "Breathing",
    traduction: "Respiration",
    evaluation:
      "FR, SpO₂, amplitude, symétrie thoracique, auscultation et travail respiratoire.",
    alarmes:
      "Détresse, bradypnée, désaturation, cyanose ou épuisement respiratoire.",
  },
  {
    lettre: "C",
    titre: "Circulation",
    traduction: "Circulation et perfusion",
    evaluation:
      "Pouls, TA, coloration, température des extrémités, perfusion et saignements.",
    alarmes:
      "Hypotension, hémorragie, signes d’hypoperfusion ou détérioration hémodynamique.",
  },
  {
    lettre: "D",
    titre: "Disability",
    traduction: "État neurologique",
    evaluation:
      "Vigilance, orientation, pupilles, déficits neurologiques et glycémie si pertinente.",
    alarmes:
      "Altération soudaine de la conscience, convulsions ou déficit neurologique nouveau.",
  },
  {
    lettre: "E",
    titre: "Exposure",
    traduction: "Exposition et examen global",
    evaluation:
      "Examen ciblé de la peau, des blessures, de la température et des autres anomalies, tout en préservant l’intimité.",
    alarmes:
      "Traumatisme important, hémorragie, infection étendue ou autre anomalie préoccupante.",
  },
];

const evaluations = [
  {
    titre: "Apparence générale",
    icon: Activity,
    questions: [
      "Comment te sens-tu aujourd’hui?",
      "As-tu remarqué un changement depuis hier?",
      "Es-tu confortable dans cette position?",
    ],
    examen: [
      "Niveau de conscience et comportement.",
      "Position et posture.",
      "Coloration de la peau.",
      "Expression faciale et signes de douleur.",
      "Présence de détresse respiratoire.",
      "Mobilité spontanée.",
      "Présence de cathéters, drains, solutés ou oxygène.",
    ],
    exemple:
      "Patient éveillé, alerte et orienté. Installé au fauteuil, calme et collaborant. Aucune détresse apparente.",
    alarmes:
      "Détérioration soudaine, pâleur marquée, diaphorèse, cyanose ou diminution de la vigilance.",
  },
  {
    titre: "Signes vitaux",
    icon: Thermometer,
    questions: [
      "As-tu des étourdissements?",
      "As-tu ressenti de la fièvre ou des frissons?",
      "Ressens-tu une douleur actuellement?",
    ],
    examen: [
      "Tension artérielle avec brassard adapté.",
      "Fréquence et rythme cardiaques.",
      "Fréquence, amplitude et rythme respiratoires.",
      "Température et voie de mesure.",
      "Saturation en oxygène et dispositif utilisé.",
      "Évaluation de la douleur.",
      "Glycémie capillaire si pertinente.",
      "Comparaison avec les valeurs antérieures.",
    ],
    exemple:
      "TA 118/76 mmHg, FC 78/min régulière, FR 16/min, SpO₂ 97 % à l’air ambiant, T° buccale 36,8 °C.",
    alarmes:
      "Variation importante ou inattendue des paramètres, particulièrement en présence de symptômes ou d’une détérioration clinique.",
  },
  {
    titre: "Système neurologique",
    icon: Brain,
    questions: [
      "Sais-tu où tu te trouves et pourquoi?",
      "As-tu des maux de tête ou des étourdissements?",
      "Ressens-tu une faiblesse ou un engourdissement?",
      "As-tu remarqué un changement de vision ou de langage?",
    ],
    examen: [
      "État de conscience et orientation.",
      "Capacité à suivre des consignes.",
      "Pupilles : taille, symétrie et réaction à la lumière.",
      "Symétrie faciale.",
      "Langage et articulation.",
      "Force et symétrie motrices des quatre membres.",
      "Sensibilité selon la situation.",
      "Coordination et démarche si sécuritaire.",
      "Échelle de Glasgow si indiquée.",
    ],
    exemple:
      "Éveillé et orienté à la personne, au lieu, au temps et à la situation. Pupilles isocores et réactives. Parole claire. Force motrice symétrique.",
    alarmes:
      "Confusion nouvelle, diminution de la conscience, faiblesse unilatérale, trouble du langage, convulsions ou céphalée brutale.",
  },
  {
    titre: "Tête, yeux, oreilles, nez et gorge",
    icon: Eye,
    questions: [
      "As-tu un changement de vision ou d’audition?",
      "As-tu de la difficulté à avaler?",
      "Portes-tu des lunettes ou des appareils auditifs?",
      "Présentes-tu des douleurs buccales?",
    ],
    examen: [
      "Symétrie et apparence du visage.",
      "Muqueuses buccales, humidité et lésions.",
      "Dentition et prothèses dentaires.",
      "Vision et audition fonctionnelles.",
      "Présence de congestion ou d’écoulement.",
      "Déglutition selon les indications et les outils appropriés.",
    ],
    exemple:
      "Muqueuses buccales rosées et humides. Dentition naturelle. Porte des lunettes. Aucun problème de déglutition rapporté.",
    alarmes:
      "Trouble visuel soudain, incapacité à gérer les sécrétions, difficulté aiguë à avaler ou gonflement menaçant les voies respiratoires.",
  },
  {
    titre: "Système respiratoire",
    icon: Wind,
    questions: [
      "Es-tu essoufflé au repos ou à l’effort?",
      "Depuis quand présentes-tu cette dyspnée?",
      "As-tu une toux ou des expectorations?",
      "Présentes-tu une douleur lorsque tu respires?",
      "Dors-tu habituellement avec plusieurs oreillers?",
    ],
    examen: [
      "Fréquence et rythme respiratoires.",
      "Amplitude et symétrie thoraciques.",
      "Présence de tirage ou d’utilisation des muscles accessoires.",
      "Capacité à parler en phrases complètes.",
      "SpO₂ et besoin d’oxygène.",
      "Auscultation comparative des champs pulmonaires.",
      "Présence de sibilances, crépitants ou diminution de l’entrée d’air.",
      "Toux et caractéristiques des sécrétions.",
    ],
    exemple:
      "FR 16/min, respiration régulière et sans effort apparent. SpO₂ 97 % à l’air ambiant. Murmure vésiculaire présent bilatéralement, sans bruit adventice entendu.",
    alarmes:
      "Dyspnée nouvelle au repos, désaturation, stridor, cyanose, épuisement ou douleur thoracique associée.",
  },
  {
    titre: "Système cardiovasculaire",
    icon: HeartPulse,
    questions: [
      "As-tu une douleur ou une pression thoracique?",
      "Ressens-tu des palpitations?",
      "As-tu remarqué une enflure aux jambes?",
      "Présentes-tu des étourdissements à la mobilisation?",
    ],
    examen: [
      "Fréquence et régularité du pouls.",
      "Tension artérielle.",
      "Auscultation cardiaque selon la situation.",
      "Pouls périphériques.",
      "Coloration et température des extrémités.",
      "Temps de remplissage capillaire.",
      "Présence, localisation et caractéristiques des œdèmes.",
      "Évaluation de la perfusion périphérique.",
    ],
    exemple:
      "FC 82/min régulière. Extrémités chaudes et rosées. Pouls périphériques palpables bilatéralement. Aucun œdème périphérique observé.",
    alarmes:
      "Douleur thoracique nouvelle, hypotension, syncope, extrémité froide ou changement important de la perfusion.",
  },
  {
    titre: "Système gastro-intestinal",
    icon: Utensils,
    questions: [
      "Comment est ton appétit?",
      "Présentes-tu des nausées ou des vomissements?",
      "As-tu une douleur abdominale?",
      "Quand as-tu eu ta dernière selle?",
      "As-tu des changements dans tes habitudes intestinales?",
    ],
    examen: [
      "Inspection de l’abdomen et de sa symétrie.",
      "Présence de distension, cicatrices ou stomie.",
      "Auscultation avant la percussion et la palpation si ces techniques sont indiquées.",
      "Palpation appropriée à la situation et à la tolérance.",
      "Localisation de la douleur.",
      "Tolérance alimentaire et hydratation.",
      "Élimination intestinale.",
      "Caractéristiques des vomissements ou des selles si pertinentes.",
    ],
    exemple:
      "Abdomen souple, non distendu. Aucune douleur rapportée à la palpation légère hors du site opératoire. Bruits intestinaux présents. Tolère l’alimentation prescrite.",
    alarmes:
      "Douleur abdominale intense ou nouvelle, défense abdominale, vomissements persistants, hématémèse ou selles noires.",
  },
  {
    titre: "Système génito-urinaire",
    icon: Droplets,
    questions: [
      "Quand as-tu uriné pour la dernière fois?",
      "As-tu de la difficulté à uriner?",
      "Ressens-tu une brûlure mictionnelle?",
      "As-tu remarqué du sang ou un changement dans tes urines?",
    ],
    examen: [
      "Fréquence et quantité des mictions.",
      "Aspect des urines lorsque pertinent.",
      "Signes d’inconfort ou de rétention.",
      "Incontinence et autonomie.",
      "Bilan hydrique selon la situation.",
      "Présence, fixation et drainage de la sonde urinaire.",
      "Évaluation de la fonction rénale selon les résultats disponibles.",
    ],
    exemple:
      "Miction spontanée, urines jaunes claires. Aucun inconfort mictionnel rapporté. Aucun signe de rétention observé.",
    alarmes:
      "Diminution importante de la diurèse, rétention aiguë, hématurie significative ou signes associés de détérioration.",
  },
  {
    titre: "Système musculosquelettique",
    icon: Dumbbell,
    questions: [
      "Utilises-tu une aide à la marche?",
      "As-tu fait une chute récemment?",
      "As-tu de la douleur lorsque tu bouges?",
      "As-tu besoin d’aide pour te lever?",
    ],
    examen: [
      "Force musculaire et symétrie.",
      "Amplitude des mouvements selon la condition.",
      "Mobilité fonctionnelle.",
      "Équilibre et démarche si sécuritaires.",
      "Tolérance à l’effort.",
      "Restrictions de mobilisation.",
      "Besoin d’assistance aux transferts.",
      "Évaluation du risque de chute.",
    ],
    exemple:
      "Se mobilise avec une marchette et l’assistance d’une personne. Déplacements limités par une douleur postopératoire. Cloche d’appel accessible.",
    alarmes:
      "Faiblesse nouvelle, incapacité soudaine à mobiliser un membre, douleur importante ou changement neurovasculaire.",
  },
  {
    titre: "Peau, plaies et dispositifs",
    icon: Scan,
    questions: [
      "As-tu remarqué une rougeur ou une douleur sur ta peau?",
      "Présentes-tu une plaie?",
      "Ton pansement est-il inconfortable?",
      "Ressens-tu une douleur au site de perfusion?",
    ],
    examen: [
      "Coloration, chaleur, humidité et intégrité cutanée.",
      "Inspection des zones à risque de pression.",
      "Présence de lésions, ecchymoses ou rougeurs.",
      "Évaluation des plaies selon le plan de soins.",
      "Quantité et aspect des écoulements.",
      "Intégrité des pansements.",
      "Sites intraveineux, signes d’infiltration ou de phlébite.",
      "Fixation, localisation et fonctionnement des dispositifs.",
    ],
    exemple:
      "Peau intacte aux points de pression inspectés. Pansement abdominal propre, sec et intact. Site IV sans rougeur, œdème ni douleur rapportée.",
    alarmes:
      "Extension rapide d’une rougeur, saignement actif, déhiscence, changement de perfusion ou complication d’un dispositif.",
  },
  {
    titre: "Évaluation de la douleur",
    icon: Stethoscope,
    questions: [
      "Où as-tu mal?",
      "Comment décrirais-tu ta douleur?",
      "Quelle est son intensité de 0 à 10?",
      "Qu’est-ce qui la soulage ou l’aggrave?",
      "Comment affecte-t-elle tes activités?",
    ],
    examen: [
      "Utilisation du PQRSTU adapté.",
      "Localisation et irradiation.",
      "Intensité au repos et à la mobilisation.",
      "Manifestations comportementales.",
      "Contexte et symptômes associés.",
      "Traitements reçus.",
      "Effets thérapeutiques et indésirables.",
      "Réévaluation après les interventions.",
    ],
    exemple:
      "Douleur incisionnelle abdominale 3/10 au repos et 5/10 au mouvement, de type tiraillement. Dit être soulagé par le repos.",
    alarmes:
      "Douleur brutale, inhabituelle, disproportionnée ou associée à une détérioration des fonctions vitales.",
  },
  {
    titre: "État psychosocial et sécurité",
    icon: Smile,
    questions: [
      "Comment vis-tu ton hospitalisation?",
      "As-tu des inquiétudes actuellement?",
      "Comprends-tu les soins qui te sont proposés?",
      "As-tu des proches pour t’accompagner?",
    ],
    examen: [
      "Humeur, affect et comportement.",
      "Mécanismes d’adaptation.",
      "Capacité à communiquer ses besoins.",
      "Compréhension et consentement.",
      "Réseau de soutien.",
      "Autonomie et besoins d’enseignement.",
      "Évaluation des risques selon la situation.",
      "Barrières linguistiques, cognitives ou sensorielles.",
      "Sécurité de l’environnement.",
    ],
    exemple:
      "Patient calme et collaborant. Verbalise une inquiétude concernant son retour à domicile. Souhaite recevoir davantage d’information avant le congé.",
    alarmes:
      "Détresse psychologique importante, confusion aiguë, danger immédiat ou incapacité nouvelle à assurer sa sécurité.",
  },
];

const signesVitaux = [
  {
    titre: "Tension artérielle",
    matin: "126/78",
    apres: "94/60",
    change: true,
  },
  {
    titre: "Fréquence cardiaque",
    matin: "78/min",
    apres: "118/min",
    change: true,
  },
  {
    titre: "Fréquence respiratoire",
    matin: "16/min",
    apres: "30/min",
    change: true,
  },
  {
    titre: "SpO₂",
    matin: "97 % AA",
    apres: "88 % AA",
    change: true,
  },
  {
    titre: "Température",
    matin: "36,8 °C",
    apres: "37,1 °C",
    change: false,
  },
  {
    titre: "Douleur",
    matin: "3/10 incision",
    apres: "7/10 thorax",
    change: true,
  },
];

const sbar = [
  {
    lettre: "S",
    titre: "Situation",
    texte:
      "Je suis l’infirmière de Monsieur L., hospitalisé en chirurgie. Il présente une dyspnée soudaine et une douleur thoracique nouvelle.",
  },
  {
    lettre: "B",
    titre: "Background — Contexte",
    texte:
      "Il est au deuxième jour postopératoire d’une chirurgie abdominale. Il présente une mobilité réduite et reçoit une thromboprophylaxie prescrite. Son évaluation était stable ce matin.",
  },
  {
    lettre: "A",
    titre: "Assessment — Évaluation",
    texte:
      "Sa FR est à 30/min, sa saturation à 88 % à l’air ambiant, sa FC à 118/min et sa TA à 94/60 mmHg. Il est anxieux et rapporte une douleur thoracique augmentée à l’inspiration.",
  },
  {
    lettre: "R",
    titre: "Recommendation — Recommandation",
    texte:
      "J’ai activé la prise en charge urgente. Une évaluation immédiate au chevet est nécessaire. Nous poursuivons les interventions et les surveillances selon le protocole.",
  },
];

const questions = [
  {
    question:
      "Quelle est la différence entre une donnée subjective et une donnée objective?",
    reponse:
      "Une donnée subjective provient de ce que rapporte le patient, comme une douleur ou des étourdissements. Une donnée objective provient de ce qui est observé, mesuré ou examiné, comme la tension artérielle ou une asymétrie faciale.",
  },
  {
    question:
      "Dois-tu toujours terminer l’évaluation tête-pieds avant d’intervenir?",
    reponse:
      "Non. Une menace vitale ou une détérioration importante doit être prise en charge immédiatement. L’évaluation systématique peut être interrompue pour appliquer une approche ABCDE et obtenir de l’aide.",
  },
  {
    question:
      "Pourquoi comparer les signes vitaux aux valeurs antérieures?",
    reponse:
      "Une variation significative peut être préoccupante même lorsque la valeur isolée semble acceptable. Les tendances et l’état clinique global sont essentiels au raisonnement infirmier.",
  },
  {
    question:
      "Quelles données de Monsieur L. sont particulièrement préoccupantes?",
    reponse:
      "La dyspnée soudaine, la douleur thoracique, la désaturation, la tachypnée, la tachycardie et la diminution de la tension artérielle. Leur apparition en contexte postopératoire nécessite une prise en charge urgente.",
  },
  {
    question:
      "Quel problème médical dois-tu notamment considérer dans cette situation?",
    reponse:
      "Une embolie pulmonaire fait partie des causes possibles. D’autres complications cardiorespiratoires doivent aussi être envisagées. Les manifestations ne suffisent pas à confirmer un diagnostic.",
  },
  {
    question:
      "Pourquoi ne faut-il pas simplement augmenter l’analgésie?",
    reponse:
      "La douleur thoracique nouvelle diffère de la douleur incisionnelle habituelle. Il faut reconnaître la détérioration associée et en rechercher la cause plutôt que traiter uniquement le symptôme.",
  },
  {
    question:
      "Quelles informations dois-tu transmettre à l’équipe?",
    reponse:
      "Le changement clinique, l’heure de début, le contexte postopératoire, les signes vitaux actuels et antérieurs, les symptômes associés et les interventions déjà réalisées.",
  },
  {
    question:
      "Pourquoi faut-il réévaluer après une intervention?",
    reponse:
      "La réévaluation permet de déterminer l’efficacité du traitement, de détecter une aggravation ou un effet indésirable et d’ajuster la prise en charge.",
  },
  {
    question:
      "Une note indiquant simplement patient stable est-elle suffisante?",
    reponse:
      "Non. La documentation doit rendre compte des données pertinentes, de leur interprétation, des décisions cliniques et des interventions réellement effectuées.",
  },
  {
    question:
      "Toutes les données anormales doivent-elles être inscrites au PTI?",
    reponse:
      "Non. Le PTI est individualisé et déterminé lorsque la situation nécessite un suivi clinique particulier. Il contient les constats et directives pertinents plutôt qu’une retranscription complète de l’évaluation.",
  },
];

const ressources = [
  {
    nom: "OIIQ",
    titre: "PQRSTU et AMPLE",
    description:
      "Comprendre l’utilisation des outils mnémotechniques en évaluation clinique.",
    url: "https://www.oiiq.org/a-propos-de-l-utilisation-des-outils-mnemotechniques-pqrstu-et-ample",
  },
  {
    nom: "OIIQ",
    titre: "Documentation des soins infirmiers",
    description:
      "Norme d’exercice concernant les évaluations, les décisions et les interventions consignées au dossier.",
    url: "https://www.oiiq.org/fr/norme-exercice-documentation",
  },
  {
    nom: "OIIQ",
    titre: "Plan thérapeutique infirmier",
    description:
      "Outils professionnels sur les constats et les directives infirmières.",
    url: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
  },
  {
    nom: "Open RN",
    titre: "Head-to-Toe Assessment",
    description:
      "Guide anglophone d’évaluation physique systématique en soins infirmiers.",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK596715/",
  },
  {
    nom: "Resuscitation Council UK",
    titre: "Approche ABCDE",
    description:
      "Approche structurée de la prise en charge d’un patient qui se détériore, en anglais.",
    url: "https://www.resus.org.uk/library/abcde-approach",
  },
  {
    nom: "Manuel MSD",
    titre: "Embolie pulmonaire",
    description:
      "Présentation clinique, facteurs de risque et manifestations possibles.",
    url: "https://www.msdmanuals.com/fr/professional/troubles-pulmonaires/embolie-pulmonaire/embolie-pulmonaire",
  },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function EvaluationCliniquePage() {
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
                Fondements des soins infirmiers
              </p>

              <h1
                style={serif}
                className="mt-5 text-5xl leading-[1.05] md:text-7xl"
              >
                Évaluation
                <span className="block italic text-[#765383]">
                  tête-pieds.
                </span>
              </h1>

              <p className="mt-6 max-w-xl leading-8 text-[#64566d]">
                Apprends à observer, questionner, examiner
                et interpréter. Un guide pratique pour
                structurer tes évaluations en stage et
                développer ton jugement clinique.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#tete-pieds"
                  className="inline-flex items-center gap-3 rounded-full bg-[#493056] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
                >
                  Commencer l’évaluation
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#cas-clinique"
                  className="rounded-full border border-[#493056] px-7 py-4 text-sm font-bold transition hover:bg-white"
                >
                  Découvrir le cas clinique
                </a>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#493056] p-8 text-white md:p-10">
              <Stethoscope className="h-12 w-12 text-[#e4d9ed]" />

              <h2 style={serif} className="mt-8 text-4xl">
                Observer.
                <span className="block">Comprendre.</span>
                <span className="block">Agir.</span>
              </h2>

              <p className="mt-5 leading-7 text-[#e4d9ed]">
                Une évaluation infirmière ne consiste pas
                uniquement à recueillir des données.
                Elle nécessite de les interpréter et de
                déterminer leur signification clinique.
              </p>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="font-bold">
                  12 domaines d’évaluation
                </p>

                <p className="mt-2 text-sm leading-7 text-[#e4d9ed]">
                  Questions à poser, observations, exemples de
                  documentation et signes préoccupants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        {/* NAVIGATION */}

        <nav
          aria-label="Chapitres de l’évaluation clinique"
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

        {/* PRÉPARATION */}

        <section id="preparation" className="scroll-mt-32">
          <ShieldCheck className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Avant d’entrer dans la chambre
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Une bonne évaluation commence avant même
            la prise des signes vitaux. Prends connaissance
            de la situation clinique, puis adapte ta collecte
            de données à la personne et à ses besoins.
          </p>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {preparation.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-[#ded4e1] bg-white p-5 text-sm leading-7"
              >
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#765383]" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className={card}>
              <h3 className="text-2xl font-bold">
                Données subjectives
              </h3>

              <p className="mt-3 leading-7 text-[#64566d]">
                Informations rapportées par le patient ou
                ses proches, concernant les symptômes,
                les perceptions ou l’expérience vécue.
              </p>

              <div className="mt-5 rounded-xl bg-[#f3edf7] p-4 text-sm italic leading-7">
                « Je suis plus essoufflé que d’habitude
                depuis ce matin. »
              </div>
            </div>

            <div className={card}>
              <h3 className="text-2xl font-bold">
                Données objectives
              </h3>

              <p className="mt-3 leading-7 text-[#64566d]">
                Informations observées, mesurées ou
                recueillies par l’examen physique et
                les investigations disponibles.
              </p>

              <div className="mt-5 rounded-xl bg-[#f3edf7] p-4 text-sm leading-7">
                FR à 28/min, utilisation des muscles
                accessoires et saturation à 90 % à
                l’air ambiant.
              </div>
            </div>
          </div>
        </section>

        {/* COLLECTE DE DONNÉES */}

        <section id="collecte" className="mt-16 scroll-mt-32">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Structurer ton entrevue
          </h2>

          <div className="mt-6 rounded-[28px] bg-[#493056] p-6 text-white md:p-10">
            <h3 style={serif} className="text-4xl">
              PQRSTU
            </h3>

            <p className="mt-3 leading-7 text-[#e4d9ed]">
              Une méthode pour explorer un symptôme,
              notamment une douleur. Les formulations
              doivent être adaptées à la situation.
            </p>

            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pqrstu.map((item) => (
                <div
                  key={item.lettre}
                  className="rounded-2xl bg-white p-5 text-[#33213e]"
                >
                  <p style={serif} className="text-6xl text-[#765383]">
                    {item.lettre}
                  </p>

                  <h4 className="mt-3 text-xl font-bold">
                    {item.titre}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {item.questions}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} mt-6`}>
            <h3 style={serif} className="text-4xl">
              AMPLE
            </h3>

            <p className="mt-3 leading-7 text-[#64566d]">
              Un outil complémentaire pour organiser
              certaines données de l’histoire clinique.
            </p>

            <div className="mt-6 space-y-3">
              {ample.map((item) => (
                <div
                  key={item.lettre}
                  className="flex items-start gap-4 rounded-2xl bg-[#f6f1f8] p-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] text-2xl font-bold">
                    {item.lettre}
                  </div>

                  <div>
                    <h4 className="font-bold">
                      {item.titre}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[#64566d]">
                      {item.texte}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABCDE */}

        <section id="abcde" className="mt-16 scroll-mt-32">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Quand la situation devient urgente
          </h2>

          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <p className="flex items-start gap-3 font-bold text-amber-900">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              L’évaluation tête-pieds peut attendre.
            </p>

            <p className="mt-3 leading-7 text-amber-900">
              Devant une détérioration importante, interromps
              l’évaluation systématique pour rechercher les
              menaces vitales, obtenir de l’aide et intervenir
              selon l’approche ABCDE et les protocoles du milieu.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {abcde.map((item) => (
              <div
                key={item.lettre}
                className="grid gap-4 rounded-2xl border border-[#ded4e1] bg-white p-6 md:grid-cols-[70px_1fr_1.4fr_1.4fr]"
              >
                <p style={serif} className="text-6xl text-[#765383]">
                  {item.lettre}
                </p>

                <div>
                  <h3 className="text-xl font-bold">
                    {item.titre}
                  </h3>

                  <p className="mt-2 text-sm text-[#64566d]">
                    {item.traduction}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    Évaluation
                  </p>

                  <p className="mt-2 text-sm leading-7">
                    {item.evaluation}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    Signes préoccupants
                  </p>

                  <p className="mt-2 text-sm leading-7">
                    {item.alarmes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECHNIQUES D’EXAMEN */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Les techniques d’examen physique
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                titre: "Inspection",
                texte:
                  "Observer l’apparence, la symétrie, la coloration, les mouvements et les anomalies visibles.",
              },
              {
                titre: "Palpation",
                texte:
                  "Utiliser le toucher pour apprécier certaines caractéristiques comme la chaleur, la sensibilité ou la présence d’un œdème.",
              },
              {
                titre: "Percussion",
                texte:
                  "Produire des sons permettant d’apprécier certaines caractéristiques des structures sous-jacentes, lorsque cette technique est indiquée.",
              },
              {
                titre: "Auscultation",
                texte:
                  "Écouter les sons produits par les systèmes respiratoire, cardiovasculaire ou digestif selon l’évaluation requise.",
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

          <div className="mt-5 rounded-2xl bg-[#e4d9ed] p-5">
            <p className="font-bold">
              Particularité de l’examen abdominal
            </p>

            <p className="mt-2 text-sm leading-7">
              Lorsque les quatre techniques sont indiquées,
              l’auscultation abdominale précède habituellement
              la percussion et la palpation afin de ne pas
              modifier les bruits intestinaux.
            </p>
          </div>
        </section>

        {/* ÉVALUATION TÊTE-PIEDS */}

        <section id="tete-pieds" className="mt-16 scroll-mt-32">
          <ClipboardList className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Ton guide d’évaluation tête-pieds
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Ouvre chaque système pour consulter les
            questions à poser, les éléments à examiner,
            un exemple de documentation et les signes
            nécessitant une attention particulière.
          </p>

          <p className="mt-3 text-sm leading-7 text-[#64566d]">
            Les exemples de documentation représentent des
            observations fictives. Ils ne doivent jamais être
            copiés dans un dossier sans avoir réellement
            recueilli les données correspondantes.
          </p>

          <div className="mt-7 space-y-4">
            {evaluations.map((item, index) => {
              const Icon = item.icon;

              return (
                <details
                  key={item.titre}
                  className="group overflow-hidden rounded-[24px] border border-[#ded4e1] bg-white"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-5 md:p-7 [&::-webkit-details-marker]:hidden">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e4d9ed] text-[#493056]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <span className="flex-1 text-lg font-bold md:text-xl">
                      {index + 1}. {item.titre}
                    </span>

                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>

                  <div className="border-t border-[#ded4e1] p-5 md:p-8">

                    <div className="grid gap-5 lg:grid-cols-2">

                      <div className="rounded-2xl bg-[#f6f1f8] p-5">
                        <h3 className="flex items-center gap-2 text-xl font-bold">
                          <MessageSquare className="h-5 w-5 text-[#765383]" />
                          Questions à poser
                        </h3>

                        <ul className="mt-4 space-y-3">
                          {item.questions.map((question) => (
                            <li
                              key={question}
                              className="text-sm leading-7 text-[#64566d]"
                            >
                              « {question} »
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-2xl border border-[#ded4e1] p-5">
                        <h3 className="flex items-center gap-2 text-xl font-bold">
                          <Stethoscope className="h-5 w-5 text-[#765383]" />
                          Évaluation physique
                        </h3>

                        <ul className="mt-4 space-y-3">
                          {item.examen.map((examen) => (
                            <li
                              key={examen}
                              className="flex gap-3 text-sm leading-7 text-[#64566d]"
                            >
                              <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#765383]" />
                              {examen}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 rounded-2xl bg-[#e4d9ed] p-5">
                      <h3 className="flex items-center gap-2 font-bold">
                        <FileText className="h-5 w-5" />
                        Exemple de note au dossier
                      </h3>

                      <p className="mt-3 text-sm leading-7 italic">
                        {item.exemple}
                      </p>
                    </div>

                    <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-5">
                      <h3 className="flex items-center gap-2 font-bold text-rose-900">
                        <AlertTriangle className="h-5 w-5 shrink-0" />
                        Signes préoccupants
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-rose-900">
                        {item.alarmes}
                      </p>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        {/* CAS CLINIQUE */}

        <section id="cas-clinique" className="mt-16 scroll-mt-32">
          <div className="overflow-hidden rounded-[30px] border border-[#ded4e1] bg-white">

            <div className="bg-[#493056] p-7 text-white md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e4d9ed]">
                Mise en situation fictive
              </p>

              <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
                Ton premier quart en chirurgie.
              </h2>

              <p className="mt-4 text-[#e4d9ed]">
                Évaluation initiale · Deuxième jour postopératoire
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
                    67 ans · Patient fictif
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-[#f6f1f8] p-6">
                <h3 className="text-xl font-bold">
                  Motif d’hospitalisation
                </h3>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Monsieur L. est hospitalisé à la suite d’une
                  colectomie partielle réalisée il y a deux jours.
                  Il présente une douleur incisionnelle
                  lors de ses déplacements et nécessite
                  une assistance pour la mobilisation.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Il est éveillé, orienté et collaborant.
                  Son alimentation est progressivement reprise
                  selon les ordonnances. Son pansement abdominal
                  est propre, sec et intact.
                </p>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Antécédents
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Hypertension artérielle</li>
                    <li>• Dyslipidémie</li>
                    <li>• Chirurgie abdominale récente</li>
                    <li>• Aucune allergie connue</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Médication habituelle
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Amlodipine</li>
                    <li>• Atorvastatine</li>
                    <li>• Poursuite selon ordonnances hospitalières</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Traitements postopératoires
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Acétaminophène</li>
                    <li>• Analgésique opioïde PRN</li>
                    <li>• Énoxaparine prophylactique prescrite</li>
                    <li>• Soins de pansement</li>
                  </ul>
                </div>
              </div>

              <h3 className="mt-10 text-2xl font-bold">
                Évaluation initiale de 8 h
              </h3>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {[
                  {
                    titre: "Neurologique",
                    texte:
                      "Éveillé et orienté. Parole claire. Force motrice symétrique.",
                  },
                  {
                    titre: "Respiratoire",
                    texte:
                      "Respiration régulière, sans effort apparent. Murmure vésiculaire présent bilatéralement.",
                  },
                  {
                    titre: "Cardiovasculaire",
                    texte:
                      "Pouls régulier. Extrémités chaudes. Aucun œdème asymétrique observé.",
                  },
                  {
                    titre: "Gastro-intestinal",
                    texte:
                      "Abdomen souple, douleur incisionnelle attendue. Reprise progressive des apports selon l’ordonnance.",
                  },
                  {
                    titre: "Génito-urinaire",
                    texte:
                      "Mictions spontanées. Aucun inconfort rapporté.",
                  },
                  {
                    titre: "Mobilité",
                    texte:
                      "Se mobilise avec une marchette et l’assistance d’une personne.",
                  },
                  {
                    titre: "Peau et plaie",
                    texte:
                      "Pansement abdominal propre, sec et intact. Site IV sans anomalie apparente.",
                  },
                  {
                    titre: "Douleur",
                    texte:
                      "Douleur incisionnelle 3/10 au repos, augmentée lors de la mobilisation.",
                  },
                ].map((item) => (
                  <div
                    key={item.titre}
                    className="rounded-xl bg-[#f6f1f8] p-5"
                  >
                    <h4 className="font-bold">
                      {item.titre}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[#64566d]">
                      {item.texte}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DÉTÉRIORATION CLINIQUE */}

        <section className="mt-10 overflow-hidden rounded-[28px] border border-rose-200 bg-white">
          <div className="bg-rose-100 p-7 md:p-10">
            <AlertTriangle className="h-9 w-9 text-rose-800" />

            <h2 style={serif} className="mt-4 text-4xl text-rose-900">
              11 h 20 : la situation change.
            </h2>

            <p className="mt-4 leading-8 text-rose-900">
              Monsieur L. utilise sa cloche d’appel.
              Il rapporte un essoufflement soudain et une
              douleur thoracique qui augmente à l’inspiration.
            </p>

            <p className="mt-4 leading-8 text-rose-900">
              Il semble anxieux, respire rapidement et
              éprouve de la difficulté à terminer ses phrases.
              Sa condition est différente de celle observée
              lors de l’évaluation du matin.
            </p>
          </div>

          <div className="p-6 md:p-10">
            <h3 className="text-2xl font-bold">
              Comparaison des données
            </h3>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded4e1]">
              <div className="grid grid-cols-3 gap-2 bg-[#e4d9ed] p-4 text-xs font-bold sm:text-sm">
                <p>Paramètre</p>
                <p>8 h</p>
                <p>11 h 20</p>
              </div>

              {signesVitaux.map((item) => (
                <div
                  key={item.titre}
                  className="grid grid-cols-3 items-center gap-2 border-t border-[#ded4e1] p-4 text-xs sm:text-sm"
                >
                  <p className="font-semibold">
                    {item.titre}
                  </p>

                  <p>
                    {item.matin}
                  </p>

                  <p
                    className={
                      item.change
                        ? "font-bold text-rose-700"
                        : "text-[#64566d]"
                    }
                  >
                    {item.apres}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-[#64566d]">
              AA : air ambiant.
            </p>

            <div className="mt-6 space-y-3">
              {[
                {
                  question:
                    "Quelle est ta priorité immédiate?",
                  reponse:
                    "Reconnaître la détérioration, obtenir de l’aide immédiatement, demeurer auprès du patient, effectuer une évaluation ABCDE et appliquer les interventions d’urgence prévues.",
                },
                {
                  question:
                    "Quelle complication postopératoire dois-tu notamment considérer?",
                  reponse:
                    "Une embolie pulmonaire fait partie des possibilités en raison de la chirurgie récente, de la mobilité réduite et de l’apparition soudaine de symptômes cardiorespiratoires.",
                },
                {
                  question:
                    "Est-ce que l’énoxaparine prophylactique exclut cette complication?",
                  reponse:
                    "Non. La thromboprophylaxie réduit le risque thromboembolique, mais elle ne l’élimine pas complètement.",
                },
                {
                  question:
                    "Peux-tu attendre de terminer son évaluation tête-pieds?",
                  reponse:
                    "Non. Les fonctions vitales et la prise en charge urgente sont prioritaires devant cette détérioration.",
                },
              ].map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-[#ded4e1] p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>

                  <p className="mt-4 text-sm leading-7 text-[#64566d]">
                    {item.reponse}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* COMMUNICATION SBAR */}

        <section id="sbar" className="mt-16 scroll-mt-32">
          <MessageSquare className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Communiquer efficacement : SBAR
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Le SBAR permet de structurer la transmission
            d’informations significatives à un autre
            professionnel. Voici un exemple adapté
            à la situation de Monsieur L.
          </p>

          <div className="mt-6 space-y-4">
            {sbar.map((item) => (
              <div
                key={item.lettre}
                className="flex items-start gap-5 rounded-[24px] border border-[#ded4e1] bg-white p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#493056] text-white">
                  <span style={serif} className="text-4xl">
                    {item.lettre}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {item.titre}
                  </h3>

                  <p className="mt-3 leading-7 text-[#64566d]">
                    « {item.texte} »
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DOCUMENTATION */}

        <section
          id="documentation"
          className="mt-16 scroll-mt-32"
        >
          <FileText className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Documenter ton évaluation
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Ta note infirmière doit permettre de comprendre
            l’état du patient, les changements observés,
            ton analyse clinique, tes interventions et
            leurs résultats.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-rose-200 bg-rose-50 p-6">
              <p className="font-bold text-rose-800">
                Documentation insuffisante
              </p>

              <div className="mt-4 rounded-xl bg-white p-5 text-sm italic leading-7">
                Patient essoufflé. Médecin avisé.
                Surveillance à poursuivre.
              </div>

              <p className="mt-4 text-sm leading-7 text-rose-900">
                Cette note ne précise pas les manifestations,
                les données significatives, les interventions
                réalisées ni l’évolution de la situation.
              </p>
            </div>

            <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 p-6">
              <p className="font-bold text-emerald-900">
                Documentation plus précise
              </p>

              <div className="mt-4 rounded-xl bg-white p-5 text-sm leading-7 text-[#33213e]">
                <p>
                  <strong>11 h 20 :</strong> patient rapporte
                  une dyspnée soudaine et une douleur thoracique
                  à 7/10, augmentée à l’inspiration.
                  FR 30/min, SpO₂ 88 % à l’air ambiant,
                  FC 118/min, TA 94/60 mmHg.
                </p>

                <p className="mt-3">
                  Détérioration cardiorespiratoire par rapport
                  à l’évaluation initiale. Équipe d’urgence
                  interne avisée. Évaluation ABCDE entreprise.
                  Patient maintenu sous surveillance directe.
                </p>

                <p className="mt-3">
                  <strong>11 h 25 :</strong> soutien
                  cardiorespiratoire en cours selon le protocole
                  et les ordonnances. SpO₂ à 94 % sous oxygène
                  prescrit. Dyspnée persistante.
                  Évaluation médicale en cours.
                </p>
              </div>

              <p className="mt-4 text-xs leading-6 text-emerald-900">
                Exemple fictif simplifié à adapter aux
                interventions réellement effectuées.
              </p>
            </div>
          </div>

          <div className={`${card} mt-6`}>
            <h3 className="text-2xl font-bold">
              Les éléments à documenter
            </h3>

            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                "Date et heure des événements.",
                "Symptômes rapportés par le patient.",
                "Données objectives et résultats significatifs.",
                "Analyse et constats d’évaluation.",
                "Interventions effectuées.",
                "Communications et consignes reçues.",
                "Réévaluation de la condition clinique.",
                "Plan de suivi et ajustements pertinents.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl bg-[#f6f1f8] p-4 text-sm leading-7"
                >
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#765383]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* LIEN AVEC LE PTI */}

        <section className="mt-12 rounded-[28px] bg-[#e4d9ed] p-7 md:p-10">
          <ClipboardList className="h-8 w-8" />

          <h2 style={serif} className="mt-4 text-4xl">
            De l’évaluation au PTI.
          </h2>

          <p className="mt-4 max-w-3xl leading-7">
            Lorsque la situation nécessite un suivi clinique
            particulier, les constats et directives infirmières
            pertinents peuvent être inscrits ou ajustés au PTI.
            La situation urgente doit d’abord être prise en charge.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                Exemple de constat
              </p>

              <h3 className="mt-3 text-xl font-bold">
                Altération de l’oxygénation en contexte
                de détérioration cardiorespiratoire.
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#64566d]">
                Données significatives : désaturation,
                dyspnée soudaine, tachypnée et douleur thoracique.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                Exemples de directives de suivi
              </p>

              <ul className="mt-4 space-y-3 text-sm leading-7">
                <li>
                  • Assurer les surveillances respiratoires et
                  hémodynamiques selon le plan établi.
                </li>

                <li>
                  • Surveiller la réponse au soutien respiratoire.
                </li>

                <li>
                  • Aviser immédiatement en présence de signes
                  de détérioration.
                </li>

                <li>
                  • Respecter les restrictions de mobilisation
                  établies par l’équipe traitante.
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/generer"
              className="inline-flex items-center gap-2 rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white"
            >
              Pratiquer la rédaction du PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/corriger"
              className="rounded-full border border-[#493056] px-6 py-4 text-sm font-bold"
            >
              Corriger mon PTI
            </Link>
          </div>
        </section>

        {/* QUESTIONS CLINIQUES */}

        <section
          id="questions"
          className="mt-16 scroll-mt-32 rounded-[30px] bg-[#493056] p-6 text-white md:p-10"
        >
          <Brain className="h-9 w-9 text-[#e4d9ed]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            À toi de raisonner.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#e4d9ed]">
            Tu viens de terminer ton évaluation clinique.
            Tente de répondre aux questions avant
            de consulter les justifications.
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
            Consulte des références professionnelles et
            des ressources éducatives pour approfondir
            tes techniques d’évaluation clinique.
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
                Ressource éducative
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#64566d]">
                Cette page est destinée à l’apprentissage
                du raisonnement clinique. Les situations
                et exemples de documentation sont fictifs.
                L’évaluation infirmière doit toujours être
                individualisée selon l’âge, la condition
                clinique, les compétences professionnelles,
                les ordonnances et les protocoles du milieu.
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