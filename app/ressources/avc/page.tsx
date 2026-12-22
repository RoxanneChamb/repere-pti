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
  UserRound,
  Pill,
  BookOpen,
  Brain,
  ExternalLink,
  ChevronDown,
  FileText,
  CheckCircle,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AVC – Ressources cliniques",
  description:
    "Comprendre l’AVC, les surveillances neurologiques, les interventions infirmières et le raisonnement clinique grâce à une situation clinique éducative.",
};

const chapitres = [
  { label: "Physiopathologie", href: "#physiopathologie" },
  { label: "Cas clinique", href: "#cas-clinique" },
  { label: "Médication", href: "#medication" },
  { label: "Soins infirmiers", href: "#soins" },
  { label: "Exemple de PTI", href: "#pti" },
  { label: "Questions cliniques", href: "#questions" },
  { label: "Ressources", href: "#references" },
];

const signes = [
  "Asymétrie faciale soudaine",
  "Faiblesse ou paralysie d’un côté du corps",
  "Difficulté à parler ou à comprendre",
  "Trouble soudain de la vision",
  "Perte d’équilibre ou de coordination",
  "Troubles sensitifs soudains",
  "Céphalée intense et inhabituelle",
  "Modification de l’état de conscience",
];

const signesVitaux = [
  { label: "TA", value: "178/96", note: "mmHg", abnormal: true },
  { label: "FC", value: "88/min", note: "Régulière", abnormal: false },
  { label: "FR", value: "18/min", note: "Au repos", abnormal: false },
  { label: "SpO₂", value: "97 %", note: "Air ambiant", abnormal: false },
  { label: "Température", value: "36,8 °C", note: "Apyrexie", abnormal: false },
  { label: "Glycémie", value: "8,9", note: "mmol/L", abnormal: false },
];

const evaluationNeuro = [
  {
    titre: "État de conscience",
    resultat: "Éveillée, attentive et capable de suivre des consignes simples.",
  },
  {
    titre: "Pupilles",
    resultat: "Isocores et réactives à la lumière.",
  },
  {
    titre: "Visage",
    resultat: "Asymétrie faciale droite.",
  },
  {
    titre: "Membre supérieur droit",
    resultat: "Force musculaire évaluée à 2/5.",
  },
  {
    titre: "Membre inférieur droit",
    resultat: "Force musculaire évaluée à 3/5.",
  },
  {
    titre: "Côté gauche",
    resultat: "Force musculaire conservée à 5/5.",
  },
  {
    titre: "Langage",
    resultat:
      "Difficulté à trouver ses mots et à produire des phrases. Aphasie à prédominance expressive.",
  },
  {
    titre: "Déglutition",
    resultat:
      "Dépistage initial anormal. Maintien sans prise orale en attendant une évaluation spécialisée.",
  },
];

const medicationsHabituelles = [
  {
    nom: "Ramipril",
    classe: "Inhibiteur de l’enzyme de conversion",
    indication: "Hypertension artérielle.",
    surveillance:
      "Tension artérielle, créatinine, potassium et réévaluation de la prescription en phase aiguë.",
  },
  {
    nom: "Metformine",
    classe: "Antidiabétique oral",
    indication: "Diabète de type 2.",
    surveillance:
      "Glycémies, fonction rénale, apport alimentaire et poursuite du traitement selon l’ordonnance.",
  },
  {
    nom: "Atorvastatine",
    classe: "Statine",
    indication: "Dyslipidémie et réduction du risque cardiovasculaire.",
    surveillance:
      "Tolérance, douleurs musculaires et résultats biologiques lorsqu’ils sont indiqués.",
  },
];

const traitementsHospitaliers = [
  {
    nom: "Ténectéplase",
    classe: "Thrombolytique",
    raison:
      "Traitement de reperfusion administré après confirmation de l’admissibilité par l’équipe spécialisée.",
    surveillance:
      "État neurologique, tension artérielle, saignements, céphalée nouvelle et signes d’angio-œdème.",
  },
  {
    nom: "Acide acétylsalicylique (AAS)",
    classe: "Antiplaquettaire",
    raison:
      "Prévention secondaire, après la période post-thrombolyse de 24 heures et l’imagerie de contrôle excluant une hémorragie.",
    surveillance:
      "Saignements, tolérance digestive et validation de la voie d’administration selon la déglutition.",
  },
  {
    nom: "Atorvastatine",
    classe: "Statine",
    raison:
      "Prévention secondaire des événements vasculaires selon l’évaluation médicale.",
    surveillance:
      "Tolérance musculaire, bilan lipidique et adhésion au traitement.",
  },
  {
    nom: "Insuline si prescrite",
    classe: "Antidiabétique",
    raison:
      "Prise en charge d’un déséquilibre glycémique pendant l’hospitalisation, si nécessaire.",
    surveillance:
      "Glycémies, signes d’hypoglycémie et coordination avec les apports nutritionnels.",
  },
];

const examens = [
  {
    examen: "TDM cérébrale initiale",
    resultat:
      "Absence d’hémorragie intracrânienne visible.",
    interpretation:
      "Permet notamment d’écarter un saignement avant une éventuelle thrombolyse.",
  },
  {
    examen: "Angio-TDM",
    resultat:
      "Anomalie vasculaire compatible avec une atteinte du territoire cérébral moyen gauche, sans occlusion proximale accessible à une thrombectomie selon l’équipe spécialisée.",
    interpretation:
      "Contribue à préciser l’atteinte vasculaire et les options de reperfusion.",
  },
  {
    examen: "ECG",
    resultat: "Rythme sinusal.",
    interpretation:
      "Recherche notamment une arythmie pouvant contribuer à un AVC embolique. Un ECG normal n’exclut pas une fibrillation auriculaire intermittente.",
  },
  {
    examen: "Plaquettes",
    resultat: "246 × 10⁹/L.",
    interpretation:
      "Donnée pertinente dans l’évaluation du risque hémorragique.",
  },
  {
    examen: "INR",
    resultat: "1,0.",
    interpretation:
      "Contribue à l’évaluation de la coagulation.",
  },
  {
    examen: "HbA1c",
    resultat: "7,8 %.",
    interpretation:
      "Amène à réévaluer la gestion du diabète à long terme.",
  },
  {
    examen: "TDM cérébrale de contrôle à 24 heures",
    resultat:
      "Confirmation d’une lésion ischémique du territoire cérébral moyen gauche, sans transformation hémorragique visible.",
    interpretation:
      "Résultat pris en compte par le prescripteur avant l’introduction de l’antiplaquettaire.",
  },
];

const surveillances = [
  {
    titre: "État neurologique",
    elements:
      "État de conscience, pupilles, force musculaire, langage, sensibilité et évolution des déficits.",
    raison:
      "Détecter rapidement une aggravation neurologique ou une complication.",
  },
  {
    titre: "Tension artérielle",
    elements:
      "Surveillance selon le protocole AVC et les paramètres prescrits.",
    raison:
      "La pression artérielle influence la perfusion cérébrale. Les objectifs varient notamment selon les traitements reçus.",
  },
  {
    titre: "Déglutition",
    elements:
      "Résultat du dépistage, capacité à gérer les sécrétions et respect du plan d’alimentation.",
    raison:
      "Prévenir l’aspiration et les complications respiratoires associées à la dysphagie.",
  },
  {
    titre: "Risque hémorragique",
    elements:
      "Saignements, céphalée nouvelle, vomissements, détérioration neurologique et sites de ponction.",
    raison:
      "La thrombolyse augmente notamment le risque de saignement.",
  },
  {
    titre: "Glycémies",
    elements:
      "Glycémies capillaires et manifestations d’hypoglycémie ou d’hyperglycémie.",
    raison:
      "Les déséquilibres glycémiques peuvent compliquer la prise en charge neurologique.",
  },
  {
    titre: "Mobilité et autonomie",
    elements:
      "Force musculaire, équilibre, transferts, marche et capacité à réaliser les AVQ.",
    raison:
      "Adapter l’assistance et prévenir les chutes et les complications de l’immobilité.",
  },
  {
    titre: "État respiratoire",
    elements:
      "SpO₂, fréquence respiratoire, température et signes respiratoires.",
    raison:
      "Détecter une hypoxémie ou une complication, notamment une pneumonie d’aspiration.",
  },
  {
    titre: "Intégrité cutanée",
    elements:
      "Points de pression, rougeurs, mobilité et positionnement.",
    raison:
      "Prévenir les lésions de pression en contexte de mobilité réduite.",
  },
  {
    titre: "État psychosocial",
    elements:
      "Humeur, anxiété, frustration, adaptation et soutien familial.",
    raison:
      "Reconnaître les répercussions émotionnelles et sociales de la perte soudaine d’autonomie.",
  },
];

const interventions = [
  "Effectuer les évaluations neurologiques selon le protocole de l’unité.",
  "Comparer les nouvelles données à l’évaluation neurologique de référence.",
  "Surveiller étroitement les complications après la thrombolyse.",
  "Respecter les paramètres de tension artérielle prescrits.",
  "Maintenir la patiente sans prise orale jusqu’à la validation de la déglutition.",
  "Effectuer les soins buccodentaires de façon sécuritaire.",
  "Respecter les recommandations de texture et de positionnement après l’évaluation spécialisée.",
  "Assister la patiente dans ses déplacements et ses transferts selon le niveau d’aide établi.",
  "Soutenir le membre supérieur atteint et éviter de tirer sur celui-ci lors des transferts.",
  "Adapter la mobilisation à la stabilité clinique et au plan de réadaptation.",
  "Mettre en place les mesures prescrites de prévention des complications thromboemboliques.",
  "Prévenir les lésions de pression par un positionnement et une surveillance adaptés.",
  "Laisser suffisamment de temps à la patiente pour communiquer.",
  "Collaborer avec la physiothérapie, l’ergothérapie, l’orthophonie et la nutrition.",
  "Favoriser progressivement la participation de la patiente à ses soins.",
];

const exemplesPTI = [
  {
    constat:
      "Risque de détérioration neurologique et de complication hémorragique après thrombolyse.",
    donnees:
      "AVC ischémique récent, traitement thrombolytique et déficits neurologiques persistants.",
    directives: [
      "Effectuer les surveillances neurologiques et hémodynamiques selon le protocole post-thrombolyse.",
      "Comparer les observations aux données neurologiques initiales.",
      "Aviser immédiatement en présence d’une nouvelle céphalée intense, d’une altération de la vigilance ou d’une aggravation des déficits.",
    ],
  },
  {
    constat:
      "Risque d’aspiration associé à une altération de la déglutition post-AVC.",
    donnees:
      "Dépistage de la dysphagie anormal et atteinte neurologique aiguë.",
    directives: [
      "Maintenir sans prise orale jusqu’à la validation spécialisée.",
      "Respecter le plan d’alimentation individualisé lorsqu’il est établi.",
      "Surveiller les manifestations respiratoires et signaler tout signe de difficulté à avaler.",
    ],
  },
  {
    constat:
      "Mobilité réduite et risque de chute associés à une hémiparésie droite.",
    donnees:
      "Force musculaire diminuée au membre supérieur et inférieur droits.",
    directives: [
      "Respecter le niveau d’assistance établi pour les transferts et la mobilisation.",
      "Installer la cloche d’appel du côté accessible.",
      "Soutenir le membre supérieur atteint lors du positionnement et des déplacements.",
    ],
  },
  {
    constat:
      "Communication verbale altérée associée à une aphasie.",
    donnees:
      "Difficulté à trouver les mots et à formuler des phrases.",
    directives: [
      "Utiliser des phrases courtes et des consignes simples.",
      "Accorder suffisamment de temps pour répondre.",
      "Utiliser des moyens de communication adaptés selon les recommandations de l’orthophoniste.",
    ],
  },
];

const questions = [
  {
    question:
      "Quelle est la priorité devant une apparition soudaine de signes neurologiques?",
    reponse:
      "Considérer la possibilité d’un AVC, effectuer rapidement une évaluation initiale, vérifier les fonctions vitales et activer la trajectoire AVC. La rapidité de prise en charge est essentielle.",
  },
  {
    question:
      "Pourquoi faut-il connaître l’heure de début des symptômes?",
    reponse:
      "L’heure de début ou la dernière heure connue sans symptôme contribue à déterminer les options thérapeutiques possibles. Elle fait partie des informations essentielles transmises à l’équipe AVC.",
  },
  {
    question:
      "Pourquoi vérifier la glycémie capillaire devant un déficit neurologique soudain?",
    reponse:
      "Une hypoglycémie peut provoquer des manifestations ressemblant à un AVC. La mesure de la glycémie aide à reconnaître cette possibilité sans retarder la trajectoire AVC.",
  },
  {
    question:
      "Pourquoi Madame L. ne peut-elle pas boire de l’eau à son admission?",
    reponse:
      "L’AVC peut altérer la déglutition et entraîner une aspiration, parfois silencieuse. La prise orale doit attendre un dépistage approprié et, si celui-ci est anormal, une évaluation spécialisée.",
  },
  {
    question:
      "Pourquoi l’AAS n’est-il pas administré immédiatement après la thrombolyse?",
    reponse:
      "Le risque hémorragique est augmenté après la thrombolyse. L’antiplaquettaire est généralement différé pendant les premières 24 heures, puis envisagé après une imagerie de contrôle excluant une hémorragie et selon l’ordonnance.",
  },
  {
    question:
      "La patiente présente soudainement une céphalée intense et devient somnolente. Que fais-tu?",
    reponse:
      "Réévaluer immédiatement les fonctions vitales et l’état neurologique, alerter l’équipe et appliquer les procédures d’urgence. Une complication hémorragique intracrânienne doit notamment être considérée.",
  },
  {
    question:
      "Pourquoi ne faut-il pas chercher à normaliser rapidement la tension artérielle?",
    reponse:
      "Les objectifs tensionnels en phase aiguë dépendent de la situation et des traitements reçus. Une diminution inappropriée peut nuire à la perfusion cérébrale. Il faut respecter les paramètres établis par l’équipe traitante.",
  },
  {
    question:
      "Quelle est la différence entre aphasie et dysarthrie?",
    reponse:
      "L’aphasie est un trouble du langage qui peut affecter l’expression ou la compréhension. La dysarthrie est un trouble de l’articulation lié au contrôle moteur de la parole.",
  },
  {
    question:
      "Pourquoi faut-il protéger l’épaule du côté paralysé?",
    reponse:
      "La faiblesse musculaire peut compromettre le soutien de l’articulation. Un positionnement inadéquat ou une traction lors des transferts peut contribuer à la douleur ou aux blessures.",
  },
  {
    question:
      "Pourquoi la réadaptation est-elle importante même si la force musculaire s’améliore?",
    reponse:
      "La récupération concerne aussi l’équilibre, la communication, la déglutition, les activités quotidiennes et la participation sociale. Les objectifs sont individualisés selon les besoins de la patiente.",
  },
];

const ressources = [
  {
    nom: "Gouvernement du Québec",
    titre: "Comprendre l’AVC",
    description:
      "Information sur les différents types d’AVC, les manifestations et les facteurs de risque.",
    url: "https://www.quebec.ca/sante/problemes-de-sante/a-z/accident-vasculaire-cerebral-avc/information-accident-vasculaire-cerebral-avc",
  },
  {
    nom: "Cœur + AVC",
    titre: "Reconnaître les signes de l’AVC",
    description:
      "Ressource éducative sur les signes VITE et les autres manifestations possibles.",
    url: "https://www.coeuretavc.ca/avc/signes-de-l-avc/existe-t-il-d-autres-signes-de-l-avc-que-vite",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Prise en charge à l’urgence",
    description:
      "Recommandations canadiennes sur l’évaluation et la prise en charge en phase aiguë.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prise-en-charge-de-lavc-en-phase-aigue/evaluation-et-prise-en-charge-de-lavc-en-phase-aigue-ou-de-laccident-ischemique-transitoire-par-le-service-des-urgences",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Prévention des complications",
    description:
      "Surveillance et prévention des complications pendant l’hospitalisation.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prise-en-charge-de-lavc-en-phase-aigue/prise-en-charge-et-prevention-des-complications-apres-un-avc-chez-les-patients-hospitalises-",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Dysphagie et alimentation",
    description:
      "Recommandations sur la déglutition, les apports nutritionnels et les soins buccodentaires.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prestation-de-soins-de-readaptation-post-avc/6-deglutition-alimentation-et-soins-buccodentaires",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Traitements antithrombotiques",
    description:
      "Comprendre les antiplaquettaires et les anticoagulants en contexte d’AVC aigu.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prise-en-charge-de-lavc-en-phase-aigue/traitement-antithrombotique-de-lavc-en-phase-aigue",
  },
  {
    nom: "Pratiques optimales AVC",
    titre: "Prévention des chutes",
    description:
      "Évaluation des risques et mesures de prévention après un AVC.",
    url: "https://www.pratiquesoptimalesavc.ca/recommandations/prestation-de-soins-de-readaptation-post-avc/5-prevention-et-prise-en-charge-des-chutes",
  },
  {
    nom: "Cœur + AVC",
    titre: "Activité physique et rétablissement",
    description:
      "Information sur le rôle de l’activité physique dans la récupération.",
    url: "https://www.coeuretavc.ca/articles/l-exercice-aide-au-retablissement-apres-l-avc",
  },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function AVCPage() {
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
                Système neurologique
              </p>

              <h1
                style={serif}
                className="mt-4 text-7xl leading-none md:text-9xl"
              >
                AVC.
              </h1>

              <h2 className="mt-5 text-2xl font-semibold md:text-3xl">
                Accident vasculaire cérébral
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-[#64566d]">
                De l’urgence neurologique à la réadaptation.
                Développe ton raisonnement clinique à travers
                une hospitalisation fictive et apprends à
                reconnaître les priorités infirmières.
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
              <Brain className="h-12 w-12 text-[#e4d9ed]" />

              <h2
                style={serif}
                className="mt-8 text-3xl md:text-4xl"
              >
                Chaque minute compte.
              </h2>

              <p className="mt-4 leading-7 text-[#e4d9ed]">
                L’AVC est une urgence médicale. La reconnaissance
                rapide des symptômes et la prise en charge
                précoce peuvent limiter les séquelles.
              </p>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="text-sm font-bold">
                  Priorités infirmières
                </p>

                <p className="mt-2 text-sm leading-7 text-[#e4d9ed]">
                  État neurologique · Perfusion cérébrale ·
                  Déglutition · Prévention des complications
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        {/* NAVIGATION */}

        <nav
          aria-label="Chapitres de la fiche AVC"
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
            Comprendre l’AVC
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Un AVC survient lorsque l’apport sanguin à une
            région du cerveau est interrompu ou lorsqu’un
            vaisseau sanguin cérébral se rompt.
            Les manifestations varient selon la région atteinte.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className={card}>
              <Brain className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                AVC ischémique
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Obstruction d’une artère cérébrale,
                réduisant l’apport sanguin et l’oxygénation
                d’une région du cerveau.
              </p>

              <div className="mt-5 space-y-2">
                {[
                  "Obstruction artérielle",
                  "Diminution de la perfusion",
                  "Ischémie cérébrale",
                  "Lésion neurologique",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-xl bg-[#f3edf7] p-3 text-center text-sm font-semibold">
                      {item}
                    </div>

                    {index < 3 && (
                      <p className="text-center text-[#765383]">
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <HeartPulse className="h-8 w-8 text-rose-700" />

              <h3 className="mt-5 text-2xl font-bold">
                AVC hémorragique
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                Rupture d’un vaisseau sanguin entraînant
                un saignement dans le cerveau ou autour
                de celui-ci.
              </p>

              <div className="mt-5 space-y-2">
                {[
                  "Rupture vasculaire",
                  "Accumulation de sang",
                  "Atteinte du tissu cérébral",
                  "Déficits neurologiques",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-xl bg-rose-50 p-3 text-center text-sm font-semibold">
                      {item}
                    </div>

                    {index < 3 && (
                      <p className="text-center text-rose-700">
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <Clock className="h-8 w-8 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                AIT
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                L’accident ischémique transitoire est un
                épisode de dysfonction neurologique
                transitoire lié à une ischémie, sans
                infarctus aigu selon sa définition.
              </p>

              <div className="mt-5 rounded-xl bg-amber-50 p-4">
                <p className="font-bold text-amber-900">
                  Même si les symptômes disparaissent...
                </p>

                <p className="mt-2 text-sm leading-6 text-amber-900">
                  Une évaluation médicale urgente demeure
                  nécessaire en raison du risque d’AVC.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNES VITE */}

        <section className="mt-10 rounded-[28px] bg-[#493056] p-7 text-white md:p-10">
          <h2 style={serif} className="text-4xl">
            Pense VITE.
          </h2>

          <p className="mt-3 text-[#e4d9ed]">
            Reconnaître rapidement les signes de l’AVC.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              {
                lettre: "V",
                titre: "Visage",
                texte: "Est-il affaissé?",
              },
              {
                lettre: "I",
                titre: "Incapacité",
                texte: "Peut-elle lever les deux bras?",
              },
              {
                lettre: "T",
                titre: "Trouble de la parole",
                texte: "Parle-t-elle normalement?",
              },
              {
                lettre: "E",
                titre: "Extrême urgence",
                texte: "Appeler le 9-1-1.",
              },
            ].map((item) => (
              <div
                key={item.lettre}
                className="rounded-2xl bg-white p-5 text-[#33213e]"
              >
                <p style={serif} className="text-6xl text-[#765383]">
                  {item.lettre}
                </p>

                <p className="mt-3 font-bold">
                  {item.titre}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#64566d]">
                  {item.texte}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${card} mt-6`}>
          <h2 className="text-2xl font-bold">
            Autres manifestations possibles
          </h2>

          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {signes.map((signe) => (
              <li
                key={signe}
                className="flex items-start gap-3 text-sm leading-7 text-[#64566d]"
              >
                <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#765383]" />
                {signe}
              </li>
            ))}
          </ul>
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
                Une hospitalisation pour AVC ischémique
              </h2>

              <p className="mt-4 text-[#e4d9ed]">
                Unité de neurologie · Admission récente
              </p>
            </div>

            <div className="p-6 md:p-10">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed]">
                  <UserRound className="h-8 w-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-bold">
                    Madame L.
                  </h3>

                  <p className="text-[#64566d]">
                    72 ans · Patiente fictive
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#f6f1f8] p-6">
                <h3 className="text-xl font-bold">
                  Histoire de la maladie actuelle
                </h3>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Madame L. déjeune avec son conjoint lorsqu’elle
                  développe soudainement une faiblesse du bras
                  droit et une difficulté à s’exprimer.
                  Son conjoint remarque également une asymétrie
                  faciale droite.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Il communique immédiatement avec les services
                  d’urgence. Les symptômes ont été observés pour
                  la première fois à 8 h 15. La dernière heure
                  connue sans symptôme est 8 h 10.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  À son arrivée à l’urgence, Madame L. est éveillée,
                  mais éprouve des difficultés à trouver ses mots.
                  Elle présente une hémiparésie droite et nécessite
                  une assistance pour ses déplacements.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  L’imagerie cérébrale initiale exclut une
                  hémorragie intracrânienne. Après évaluation
                  spécialisée, elle reçoit une thrombolyse
                  intraveineuse et est transférée à l’unité
                  de neurologie pour surveillance rapprochée.
                </p>
              </div>

              {/* ANTÉCÉDENTS */}

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Antécédents médicaux
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Hypertension artérielle</li>
                    <li>• Diabète de type 2</li>
                    <li>• Dyslipidémie</li>
                    <li>• Aucun AVC antérieur connu</li>
                    <li>• Aucune allergie connue</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Habitudes de vie
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Ancienne fumeuse</li>
                    <li>• Activité physique limitée</li>
                    <li>• Prise irrégulière de sa médication antihypertensive</li>
                    <li>• Vit avec son conjoint</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Autonomie habituelle
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Autonome dans ses AVQ et AVD</li>
                    <li>• Marche sans aide technique</li>
                    <li>• Aucun trouble connu du langage</li>
                    <li>• Aucun trouble de déglutition connu</li>
                  </ul>
                </div>
              </div>

              {/* SIGNES VITAUX */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <HeartPulse className="h-6 w-6 text-[#765383]" />
                Signes vitaux à l’arrivée
              </h3>

              <p className="mt-2 text-sm text-[#64566d]">
                Données recueillies avant la thrombolyse.
              </p>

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

              {/* ÉVALUATION NEUROLOGIQUE */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <Brain className="h-6 w-6 text-[#765383]" />
                Évaluation neurologique initiale
              </h3>

              <div className="mt-4 rounded-2xl bg-[#e4d9ed] p-5">
                <p className="font-bold">
                  Diagnostic médical
                </p>

                <p className="mt-2 leading-7">
                  AVC ischémique du territoire de l’artère
                  cérébrale moyenne gauche.
                </p>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {evaluationNeuro.map((item) => (
                  <div
                    key={item.titre}
                    className="rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5"
                  >
                    <h4 className="font-bold">
                      {item.titre}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[#64566d]">
                      {item.resultat}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="font-bold text-amber-900">
                  Fais le lien avec la physiopathologie.
                </p>

                <p className="mt-2 text-sm leading-7 text-amber-900">
                  Une atteinte de l’hémisphère gauche peut
                  expliquer les déficits moteurs du côté droit
                  ainsi que les difficultés de langage observées
                  chez cette patiente.
                </p>
              </div>

              {/* EXAMENS */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <FileText className="h-6 w-6 text-[#765383]" />
                Examens et investigations
              </h3>

              <div className="mt-5 space-y-3">
                {examens.map((item) => (
                  <div
                    key={item.examen}
                    className="rounded-2xl border border-[#ded4e1] p-5"
                  >
                    <p className="font-bold">
                      {item.examen}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-[#64566d]">
                      {item.resultat}
                    </p>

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
            </div>
          </div>
        </section>

        {/* MÉDICATION */}

        <section
          id="medication"
          className="mt-16 scroll-mt-32"
        >
          <Pill className="h-8 w-8 text-[#765383]" />

          <h2
            style={serif}
            className="mt-4 text-4xl md:text-5xl"
          >
            Comprendre la médication
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Fais le lien entre les facteurs de risque
            cardiovasculaires, les traitements reçus et les
            surveillances nécessaires.
          </p>

          <h3 className="mt-8 text-2xl font-bold">
            Médication habituelle
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {medicationsHabituelles.map((medicament) => (
              <article key={medicament.nom} className={card}>
                <h4 className="text-2xl font-bold">
                  {medicament.nom}
                </h4>

                <p className="mt-2 text-sm font-semibold text-[#765383]">
                  {medicament.classe}
                </p>

                <p className="mt-4 font-bold">
                  Indication
                </p>

                <p className="mt-2 text-sm leading-6 text-[#64566d]">
                  {medicament.indication}
                </p>

                <div className="mt-5 rounded-xl bg-[#f3edf7] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    Surveillance infirmière
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">
                    {medicament.surveillance}
                  </p>
                </div>
              </article>
            ))}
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
            Les traitements présentés sont propres au scénario.
            Aucun médicament ne doit être administré sans
            validation de l’ordonnance, de la voie d’administration
            et de la condition clinique.
          </p>
        </section>

        {/* SOINS INFIRMIERS */}

        <section
          id="soins"
          className="mt-16 scroll-mt-32"
        >
          <Stethoscope className="h-8 w-8 text-[#765383]" />

          <h2
            style={serif}
            className="mt-4 text-4xl md:text-5xl"
          >
            La prise en charge infirmière
          </h2>

          <h3 className="mt-8 text-2xl font-bold">
            Surveillances et justifications cliniques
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
              Interventions infirmières pertinentes
            </h3>

            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {interventions.map((intervention) => (
                <li
                  key={intervention}
                  className="flex items-start gap-3 rounded-xl bg-[#f6f1f8] p-4 text-sm leading-7"
                >
                  <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#765383]" />
                  {intervention}
                </li>
              ))}
            </ul>
          </div>

          {/* DÉTÉRIORATION */}

          <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-7 w-7 text-rose-700" />

              <h3 className="text-2xl font-bold text-rose-900">
                Reconnaître la détérioration neurologique
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-rose-900">
              Ces manifestations nécessitent une réévaluation
              immédiate et l’application des procédures
              d’urgence du milieu.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Diminution de l’état de conscience",
                "Aggravation de la faiblesse musculaire",
                "Nouvelle asymétrie pupillaire",
                "Céphalée soudaine et intense",
                "Vomissements nouveaux",
                "Convulsions",
                "Aggravation du langage",
                "Saignement important",
                "Détresse respiratoire",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white p-4 text-sm font-bold text-rose-900"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DÉGLUTITION */}

        <section className="mt-12 rounded-[28px] bg-[#e4d9ed] p-7 md:p-10">
          <h2 style={serif} className="text-3xl md:text-4xl">
            Focus clinique : la dysphagie.
          </h2>

          <p className="mt-4 max-w-3xl leading-8">
            Un AVC peut perturber les mécanismes de la
            déglutition. Une aspiration peut aussi survenir
            sans toux apparente. L’absence de toux ne suffit
            donc pas à confirmer une déglutition sécuritaire.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                titre: "Avant la prise orale",
                texte:
                  "Effectuer un dépistage validé par une personne formée avant les aliments, liquides et médicaments oraux.",
              },
              {
                titre: "Si le dépistage est anormal",
                texte:
                  "Maintenir les restrictions orales et obtenir une évaluation spécialisée selon la trajectoire du milieu.",
              },
              {
                titre: "Après l’évaluation",
                texte:
                  "Respecter les textures, les consignes de positionnement et le niveau d’assistance recommandés.",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-2xl bg-white p-5"
              >
                <h3 className="font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </div>
            ))}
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
            adaptés à la situation clinique de Madame L.
            Ils doivent être individualisés selon les résultats
            de l’évaluation infirmière.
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

        {/* ÉVOLUTION */}

        <section className="mt-16 rounded-[28px] bg-[#e4d9ed] p-7 md:p-10">
          <Activity className="h-8 w-8" />

          <h2 style={serif} className="mt-4 text-3xl md:text-4xl">
            Après 48 heures...
          </h2>

          <p className="mt-4 leading-8">
            Madame L. présente une amélioration partielle de
            ses déficits neurologiques. Elle demeure éveillée.
            L’imagerie de contrôle réalisée après 24 heures
            ne montre pas de transformation hémorragique.
          </p>

          <p className="mt-4 leading-8">
            Elle commence progressivement la réadaptation
            après validation de sa stabilité clinique.
            Une évaluation spécialisée de la déglutition
            permet d’établir un plan alimentaire individualisé.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                titre: "Force du bras droit",
                avant: "2/5",
                apres: "3/5",
              },
              {
                titre: "Force de la jambe droite",
                avant: "3/5",
                apres: "4/5",
              },
              {
                titre: "Communication",
                avant: "Phrases difficiles",
                apres: "Amélioration partielle",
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

          <p className="mt-6 text-sm leading-7">
            Cette évolution favorable ne signifie pas que
            la patiente a retrouvé son autonomie habituelle.
            Les besoins de surveillance, d’assistance et
            de réadaptation doivent être réévalués.
          </p>
        </section>

        {/* RÉADAPTATION */}

        <section className="mt-16">
          <GraduationCap className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Réadaptation et retour à domicile
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                titre: "Physiothérapie",
                texte:
                  "Travailler la force, la mobilité, les transferts, l’équilibre et la marche.",
              },
              {
                titre: "Ergothérapie",
                texte:
                  "Favoriser l’autonomie dans les activités quotidiennes et déterminer les adaptations nécessaires.",
              },
              {
                titre: "Orthophonie",
                texte:
                  "Évaluer et soutenir la communication ainsi que la déglutition selon les besoins.",
              },
              {
                titre: "Nutrition",
                texte:
                  "Adapter les apports nutritionnels et les textures aux besoins de la patiente.",
              },
              {
                titre: "Soutien psychosocial",
                texte:
                  "Accompagner la patiente et ses proches dans l’adaptation aux changements et aux limitations.",
              },
              {
                titre: "Prévention secondaire",
                texte:
                  "Renforcer l’adhésion aux traitements, le suivi de la tension artérielle et la gestion des facteurs de risque.",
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

          <div className={`${card} mt-6`}>
            <h3 className="text-2xl font-bold">
              Enseignement avant le congé
            </h3>

            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                "Reconnaître les signes VITE et appeler le 9-1-1 si des symptômes réapparaissent.",
                "Comprendre le rôle de chaque médicament prescrit.",
                "Respecter les recommandations liées à la déglutition.",
                "Connaître les mesures de prévention des chutes à domicile.",
                "Maintenir le suivi du diabète et de l’hypertension.",
                "Participer aux activités de réadaptation recommandées.",
                "Connaître les rendez-vous et ressources de suivi.",
                "Vérifier la compréhension de la patiente et de ses proches.",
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

        {/* QUESTIONS INTERACTIVES */}

        <section
          id="questions"
          className="mt-16 scroll-mt-32 rounded-[30px] bg-[#493056] p-6 text-white md:p-10"
        >
          <Brain className="h-9 w-9 text-[#e4d9ed]" />

          <h2
            style={serif}
            className="mt-4 text-4xl md:text-5xl"
          >
            À toi de raisonner.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[#e4d9ed]">
            Tu es responsable de Madame L. pendant ton quart
            de travail. Analyse la situation et tente de
            répondre avant d’afficher la correction.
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

        {/* RESSOURCES EXTERNES */}

        <section
          id="references"
          className="mt-16 scroll-mt-32"
        >
          <BookOpen className="h-8 w-8 text-[#765383]" />

          <h2
            style={serif}
            className="mt-4 text-4xl md:text-5xl"
          >
            Aller plus loin.
          </h2>

          <p className="mt-4 leading-7 text-[#64566d]">
            Des références cliniques et éducatives pour
            approfondir tes connaissances et préparer
            ton enseignement aux patients.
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
                La situation clinique, les données et les
                résultats présentés sont fictifs.
                Les exemples de PTI et de traitements ne
                constituent pas des ordonnances ou des
                protocoles de soins. Ils doivent être
                validés selon l’évaluation clinique, les
                normes professionnelles, les politiques
                locales et l’encadrement d’une personne qualifiée.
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