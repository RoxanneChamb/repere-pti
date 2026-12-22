import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Brain,
  BookOpen,
  ClipboardList,
  ShieldCheck,
  Target,
  Stethoscope,
  Pill,
  HeartPulse,
  CalendarDays,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Calculator,
  ChevronDown,
} from "lucide-react";
import QuizOIIQ from "./quiz-oiiq";

export const metadata: Metadata = {
  title: "Préparation à l’examen OIIQ",
  description:
    "Prépare ton examen professionnel de l’OIIQ avec un plan d’étude, des stratégies de raisonnement clinique, des situations cliniques et un mini-examen interactif.",
};

const chapitres = [
  { label: "Comprendre l’examen", href: "#examen" },
  { label: "Plan de révision", href: "#plan" },
  { label: "Notions essentielles", href: "#notions" },
  { label: "Raisonnement clinique", href: "#raisonnement" },
  { label: "Responsabilités professionnelles", href: "#profession" },
  { label: "Mini-examen", href: "#simulation" },
  { label: "Ressources officielles", href: "#references" },
];

const semaines = [
  {
    numero: "01",
    titre: "Revoir les fondements",
    objectif:
      "Consolider les connaissances essentielles et identifier tes difficultés.",
    items: [
      "Évaluation clinique et signes vitaux",
      "Systèmes respiratoire et cardiovasculaire",
      "Système neurologique",
      "Diabète et déséquilibres métaboliques",
      "Interprétation des résultats de laboratoire",
      "Effectuer un premier quiz diagnostique",
    ],
  },
  {
    numero: "02",
    titre: "Approfondir les soins",
    objectif:
      "Faire des liens entre les pathologies, les médicaments et les interventions.",
    items: [
      "Pharmacologie et surveillance des médicaments",
      "Calculs de doses et de perfusions",
      "Soins préopératoires et postopératoires",
      "Santé mentale",
      "Pédiatrie et périnatalité",
      "Gériatrie et perte d’autonomie",
    ],
  },
  {
    numero: "03",
    titre: "Développer ton jugement",
    objectif:
      "Appliquer tes connaissances aux situations complexes.",
    items: [
      "Reconnaissance de la détérioration",
      "Priorisation de plusieurs patients",
      "Évaluation et intervention infirmières",
      "PTI et documentation",
      "Consentement et responsabilités professionnelles",
      "Mises en situation avec corrections expliquées",
    ],
  },
  {
    numero: "04",
    titre: "Simuler et consolider",
    objectif:
      "Développer ton endurance et ta capacité à prendre des décisions.",
    items: [
      "Réaliser des simulations chronométrées",
      "Analyser les erreurs récurrentes",
      "Revoir les notions les moins maîtrisées",
      "Consulter les exemples officiels de l’OIIQ",
      "Réviser les consignes de la journée d’examen",
      "Prévoir du repos avant l’examen",
    ],
  },
];

const domaines = [
  {
    titre: "Cardiovasculaire",
    icon: HeartPulse,
    items: [
      "Syndrome coronarien aigu",
      "Insuffisance cardiaque",
      "Arythmies",
      "États de choc",
      "Anticoagulants et risques hémorragiques",
    ],
    lien: "/ressources/insuffisance-cardiaque",
  },
  {
    titre: "Respiratoire",
    icon: Stethoscope,
    items: [
      "Évaluation respiratoire",
      "MPOC et exacerbations",
      "Asthme et pneumonie",
      "Oxygénothérapie",
      "Détresse respiratoire",
      "Embolie pulmonaire",
    ],
    lien: "/ressources/mpoc",
  },
  {
    titre: "Neurologique",
    icon: Brain,
    items: [
      "AVC et AIT",
      "Évaluation neurologique",
      "Convulsions",
      "Altération de la conscience",
      "Délirium et démence",
    ],
    lien: "/ressources/avc",
  },
  {
    titre: "Endocrinien et métabolique",
    icon: ActivityIcon,
    items: [
      "Diabète de type 1 et 2",
      "Hypoglycémie et hyperglycémie",
      "Insulinothérapie",
      "Acidocétose diabétique",
      "Déséquilibres électrolytiques",
    ],
    lien: "/ressources/diabete",
  },
  {
    titre: "Pharmacologie",
    icon: Pill,
    items: [
      "Effets thérapeutiques et indésirables",
      "Insulines",
      "Opioïdes",
      "Anticoagulants",
      "Antibiotiques",
      "Paramètres avant l’administration",
    ],
    lien: "/ressources/medicaments",
  },
  {
    titre: "Infections et immunité",
    icon: ShieldCheck,
    items: [
      "Prévention des infections",
      "Précautions additionnelles",
      "Sepsis et détérioration systémique",
      "Prélèvements et antibiothérapie",
      "Surveillance de la réponse",
    ],
    lien: "/ressources/sepsis",
  },
  {
    titre: "Chirurgie",
    icon: ClipboardList,
    items: [
      "Évaluation préopératoire",
      "Surveillance postopératoire",
      "Gestion de la douleur",
      "Hémorragie",
      "Complications respiratoires",
      "Prévention thromboembolique",
    ],
  },
  {
    titre: "Digestif et rénal",
    icon: BookOpen,
    items: [
      "Bilan hydrique",
      "Déshydratation",
      "Insuffisance rénale",
      "Hémorragie digestive",
      "Élimination intestinale et urinaire",
      "Surveillance des électrolytes",
    ],
  },
  {
    titre: "Périnatalité et néonatalogie",
    icon: HeartPulse,
    items: [
      "Surveillance prénatale",
      "Travail et accouchement",
      "Évaluation du post-partum",
      "Hémorragie post-partum",
      "Alimentation du nouveau-né",
      "Signes de détérioration néonatale",
    ],
  },
  {
    titre: "Pédiatrie",
    icon: Stethoscope,
    items: [
      "Signes vitaux selon l’âge",
      "Évaluation respiratoire",
      "Déshydratation",
      "Développement de l’enfant",
      "Calculs selon le poids",
      "Collaboration avec les parents",
    ],
  },
  {
    titre: "Gériatrie",
    icon: Brain,
    items: [
      "Délirium et démence",
      "Polypharmacie",
      "Risque de chute",
      "Autonomie fonctionnelle",
      "Lésions de pression",
      "Présentation atypique des maladies",
    ],
  },
  {
    titre: "Santé mentale",
    icon: Brain,
    items: [
      "Communication thérapeutique",
      "Dépression et anxiété",
      "Psychose",
      "Évaluation du risque suicidaire",
      "Gestion des situations de crise",
      "Sécurité et approche relationnelle",
    ],
  },
];

function ActivityIcon(props: React.ComponentProps<typeof HeartPulse>) {
  return <HeartPulse {...props} />;
}

const abcde = [
  {
    lettre: "A",
    titre: "Airway",
    traduction: "Voies respiratoires",
    evaluation:
      "Perméabilité des voies respiratoires, capacité à parler, obstruction et sécrétions.",
    alarmes:
      "Stridor, obstruction, incapacité à maintenir les voies respiratoires.",
  },
  {
    lettre: "B",
    titre: "Breathing",
    traduction: "Respiration",
    evaluation:
      "Fréquence respiratoire, saturation, amplitude, auscultation et travail respiratoire.",
    alarmes:
      "Détresse respiratoire, cyanose, désaturation, bradypnée ou épuisement.",
  },
  {
    lettre: "C",
    titre: "Circulation",
    traduction: "Circulation",
    evaluation:
      "Pouls, tension artérielle, perfusion périphérique et saignements.",
    alarmes:
      "Hypotension, hémorragie, signes de choc et hypoperfusion.",
  },
  {
    lettre: "D",
    titre: "Disability",
    traduction: "État neurologique",
    evaluation:
      "Vigilance, orientation, pupilles, glycémie et déficits neurologiques.",
    alarmes:
      "Confusion soudaine, diminution de la conscience, convulsions.",
  },
  {
    lettre: "E",
    titre: "Exposure",
    traduction: "Exposition et environnement",
    evaluation:
      "Examen ciblé du corps, peau, température, blessures et autres anomalies.",
    alarmes:
      "Traumatisme, infection étendue ou autres manifestations préoccupantes.",
  },
];

const raisonnement = [
  {
    titre: "Recueillir les données",
    texte:
      "Lis toute la situation. Identifie les antécédents, les médicaments, les résultats, les symptômes et les changements récents.",
  },
  {
    titre: "Reconnaître les données significatives",
    texte:
      "Distingue ce qui est attendu de ce qui représente un changement inquiétant. Compare à l’état habituel du patient.",
  },
  {
    titre: "Identifier les problèmes possibles",
    texte:
      "Fais des liens entre les symptômes, la physiopathologie, les traitements et les complications potentielles.",
  },
  {
    titre: "Déterminer la priorité",
    texte:
      "Demande-toi quel problème représente la menace la plus immédiate pour la sécurité ou la condition clinique.",
  },
  {
    titre: "Choisir l’intervention",
    texte:
      "Sélectionne une intervention adaptée, réalisable, autorisée et sécuritaire dans le contexte présenté.",
  },
  {
    titre: "Réévaluer",
    texte:
      "Vérifie l’efficacité de l’intervention, les nouveaux résultats et la nécessité de modifier la prise en charge.",
  },
];

const responsabilites = [
  {
    titre: "Évaluation clinique",
    texte:
      "Recueillir les données pertinentes, exercer son jugement et reconnaître les changements de la condition de santé.",
  },
  {
    titre: "Surveillance clinique",
    texte:
      "Adapter les surveillances à la condition du patient, à ses risques et aux traitements reçus.",
  },
  {
    titre: "Administration sécuritaire",
    texte:
      "Évaluer la pertinence du médicament, vérifier l’ordonnance, les allergies, les paramètres cliniques et surveiller les effets.",
  },
  {
    titre: "Plan thérapeutique infirmier",
    texte:
      "Déterminer et ajuster les constats et les directives nécessaires au suivi clinique lorsque la situation le requiert.",
  },
  {
    titre: "Consentement aux soins",
    texte:
      "S’assurer que la personne comprend le soin proposé, respecter ses décisions et intervenir selon le cadre légal applicable.",
  },
  {
    titre: "Documentation",
    texte:
      "Consigner les évaluations, les interventions, les décisions cliniques, les communications et les réévaluations pertinentes.",
  },
  {
    titre: "Collaboration interprofessionnelle",
    texte:
      "Transmettre les données significatives, reconnaître ses limites et solliciter les professionnels appropriés.",
  },
  {
    titre: "Confidentialité",
    texte:
      "Protéger les renseignements personnels et respecter le secret professionnel ainsi que les règles d’accès au dossier.",
  },
];

const strategies = [
  {
    titre: "D’abord",
    texte:
      "La question cherche généralement la première étape ou l’action immédiate dans la situation présentée.",
  },
  {
    titre: "Prioritaire",
    texte:
      "Identifie le problème qui présente la menace la plus importante maintenant.",
  },
  {
    titre: "À surveiller",
    texte:
      "Choisis une donnée permettant de détecter une complication ou d’évaluer la réponse au traitement.",
  },
  {
    titre: "À aviser",
    texte:
      "Reconnais le changement significatif qui nécessite une communication ou une prise en charge rapide.",
  },
  {
    titre: "Le plus approprié",
    texte:
      "Plusieurs réponses peuvent sembler pertinentes. Choisis celle qui répond le mieux au contexte et à la question.",
  },
  {
    titre: "Enseignement",
    texte:
      "Recherche une réponse qui favorise la compréhension, l’autonomie et la sécurité du patient.",
  },
];

const erreurs = [
  "Apprendre par cœur sans comprendre la physiopathologie.",
  "Choisir une réponse uniquement en reconnaissant un mot clé.",
  "Toujours choisir l’évaluation, même lorsqu’une urgence est déjà clairement identifiée.",
  "Toujours choisir d’aviser le médecin au lieu d’intervenir selon ses responsabilités.",
  "Oublier de vérifier les paramètres liés à un médicament.",
  "Confondre une condition chronique stable avec une détérioration aiguë.",
  "Ajouter à la situation des informations qui ne sont pas présentes.",
  "Négliger le consentement, l’autonomie et la confidentialité.",
];

const ressources = [
  {
    nom: "OIIQ",
    titre: "Examen professionnel",
    description:
      "Informations officielles sur le fonctionnement de l’examen et le parcours d’admission.",
    url: "https://www.oiiq.org/acceder-profession/parcours-etudiant/examen-professionnel",
  },
  {
    nom: "OIIQ",
    titre: "Préparation à l’examen",
    description:
      "Thèmes de l’examen, références, capsules vidéo et outils de préparation.",
    url: "https://www.oiiq.org/acceder-profession/parcours-etudiant/examen-professionnel/preparation-a-l-examen",
  },
  {
    nom: "OIIQ",
    titre: "Guide officiel de préparation",
    description:
      "Guide de préparation et situations cliniques publiés par l’Ordre.",
    url: "https://www.oiiq.org/fr/guide-de-preparation-a-l-examen-professionnel-de-l-ordre-des-infirmieres-et-infirmiers-du-quebec-6e-edition",
  },
  {
    nom: "OIIQ",
    titre: "Journée de l’examen",
    description:
      "Consignes officielles, matériel fourni et déroulement de la journée.",
    url: "https://www.oiiq.org/acceder-profession/parcours-etudiant/examen-professionnel/journee-de-l-examen",
  },
  {
    nom: "OIIQ",
    titre: "Plan thérapeutique infirmier",
    description:
      "Détermination du PTI, suivi clinique et directives infirmières.",
    url: "https://www.oiiq.org/pratique-professionnelle/encadrement-de-la-pratique/outils-cliniques/plan-therapeutique-infirmier",
  },
  {
    nom: "OIIQ",
    titre: "Administration des médicaments",
    description:
      "Norme d’exercice portant sur l’administration sécuritaire des médicaments.",
    url: "https://www.oiiq.org/administration-securitaire-des-medicaments",
  },
  {
    nom: "OIIQ",
    titre: "Documentation infirmière",
    description:
      "Norme d’exercice sur la documentation des soins infirmiers.",
    url: "https://www.oiiq.org/norme-exercice-documentation",
  },
  {
    nom: "OIIQ",
    titre: "Correction et résultats",
    description:
      "Informations officielles sur la correction et la détermination de la note de passage.",
    url: "https://www.oiiq.org/acceder-profession/parcours-etudiant/examen-professionnel/correction-et-envoi-des-resultats",
  },
];

const faq = [
  {
    question: "Quelle est la note de passage de l’examen OIIQ?",
    reponse:
      "La note de passage est déterminée après la tenue de l’examen. Elle peut varier d’une session à l’autre. Il ne faut donc pas considérer un pourcentage fixe comme une garantie de réussite.",
  },
  {
    question: "Dois-je apprendre tous les médicaments par cœur?",
    reponse:
      "Priorise les grandes classes pharmacologiques, leurs indications, leurs effets indésirables, les contre-indications importantes et les paramètres à surveiller.",
  },
  {
    question: "Est-ce que je dois commencer à étudier quatre semaines avant?",
    reponse:
      "Le plan présenté est une proposition adaptable. Selon tes acquis, tes disponibilités et tes difficultés, une préparation plus longue ou structurée autrement peut être pertinente.",
  },
  {
    question: "Dois-je toujours choisir une évaluation avant une intervention?",
    reponse:
      "Non. Une évaluation est souvent nécessaire, mais lorsqu’une urgence est déjà clairement identifiée, elle ne doit pas retarder les interventions immédiates nécessaires à la sécurité.",
  },
  {
    question: "Les questions de Repère PTI proviennent-elles de véritables examens?",
    reponse:
      "Non. Les situations cliniques sont originales et fictives. Repère PTI est une ressource indépendante et n’est pas affiliée à l’OIIQ.",
  },
  {
    question: "Est-ce qu’un bon résultat à la simulation garantit ma réussite?",
    reponse:
      "Non. Le mini-examen est un outil de révision. Il ne constitue pas une mesure officielle de compétence et ne permet pas de prédire un résultat à l’examen professionnel.",
  },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function EtudierExamenSoinsInfirmiersPage() {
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
                Préparation à l’examen professionnel
              </p>

              <h1
                style={serif}
                className="mt-5 text-5xl leading-[1.05] md:text-7xl"
              >
                Prête pour
                <span className="block italic text-[#765383]">
                  ton examen OIIQ?
                </span>
              </h1>

              <p className="mt-6 max-w-xl leading-8 text-[#64566d]">
                Révise intelligemment, développe ton jugement
                clinique et apprends à prendre des décisions
                sécuritaires dans des situations représentatives
                de la pratique infirmière.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#simulation"
                  className="inline-flex items-center gap-3 rounded-full bg-[#493056] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
                >
                  Commencer le mini-examen
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#plan"
                  className="rounded-full border border-[#493056] px-7 py-4 text-sm font-bold transition hover:bg-white"
                >
                  Voir le plan d’étude
                </a>
              </div>
            </div>

            <div className="rounded-[30px] bg-[#493056] p-8 text-white md:p-10">
              <GraduationCap className="h-12 w-12 text-[#e4d9ed]" />

              <h2 style={serif} className="mt-7 text-4xl">
                Comprendre.
                <span className="block">Prioriser.</span>
                <span className="block">Intervenir.</span>
              </h2>

              <p className="mt-5 leading-7 text-[#e4d9ed]">
                Le but n’est pas uniquement de connaître
                la matière. C’est d’être capable de reconnaître
                les situations préoccupantes et de choisir
                les interventions les plus pertinentes.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/20 pt-6">
                <div>
                  <p className="text-3xl font-bold">10</p>
                  <p className="mt-1 text-xs text-[#e4d9ed]">
                    Situations cliniques
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold">20</p>
                  <p className="mt-1 text-xs text-[#e4d9ed]">
                    Questions originales
                  </p>
                </div>
              </div>

              <p className="mt-6 text-xs leading-5 text-[#e4d9ed]">
                Ressource pédagogique indépendante,
                sans affiliation à l’OIIQ.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        <nav
          aria-label="Chapitres du guide"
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

        {/* COMPRENDRE L’EXAMEN */}

        <section id="examen" className="scroll-mt-32">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Comprendre l’examen professionnel
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#64566d]">
            L’examen professionnel vise à évaluer la capacité
            d’une personne à commencer sa pratique infirmière
            de façon autonome et sécuritaire, en appliquant
            ses connaissances aux situations cliniques.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                valeur: "30–40",
                titre: "Situations cliniques",
              },
              {
                valeur: "2–4",
                titre: "Questions par situation",
              },
              {
                valeur: "1",
                titre: "Point par question",
              },
              {
                valeur: "2",
                titre: "Parties dans la journée",
              },
            ].map((item) => (
              <div
                key={item.titre}
                className="rounded-[24px] border border-[#ded4e1] bg-white p-6"
              >
                <p style={serif} className="text-5xl">
                  {item.valeur}
                </p>

                <p className="mt-3 text-sm font-semibold text-[#64566d]">
                  {item.titre}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-[#e4d9ed] p-5">
            <p className="text-sm leading-7">
              Ces renseignements correspondent aux informations
              officielles consultées en décembre 2026.
              Vérifie toujours les modalités, les thèmes et
              les consignes propres à ta session d’examen.
            </p>

            <a
              href="https://www.oiiq.org/acceder-profession/parcours-etudiant/examen-professionnel"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold hover:underline"
            >
              Consulter les informations officielles
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* PLAN D’ÉTUDE */}

        <section id="plan" className="mt-16 scroll-mt-32">
          <CalendarDays className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Ton plan de préparation
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Voici une proposition de révision sur quatre
            semaines. Adapte-la selon tes connaissances,
            tes disponibilités et les thèmes officiels
            de ta session.
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {semaines.map((semaine) => (
              <article
                key={semaine.numero}
                className="rounded-[24px] border border-[#ded4e1] bg-white p-6"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                  Semaine
                </p>

                <p style={serif} className="mt-2 text-6xl">
                  {semaine.numero}
                </p>

                <h3 className="mt-5 text-xl font-bold">
                  {semaine.titre}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#64566d]">
                  {semaine.objectif}
                </p>

                <ul className="mt-5 space-y-3">
                  {semaine.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2 text-sm leading-6"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#765383]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] bg-[#493056] p-7 text-white">
            <h3 style={serif} className="text-3xl">
              Une séance de révision efficace
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  temps: "20 min",
                  titre: "Rappel actif",
                  texte: "Réponds sans regarder tes notes.",
                },
                {
                  temps: "30 min",
                  titre: "Compréhension",
                  texte: "Revois les notions difficiles.",
                },
                {
                  temps: "30 min",
                  titre: "Mises en situation",
                  texte: "Applique tes connaissances.",
                },
                {
                  temps: "10 min",
                  titre: "Correction",
                  texte: "Analyse tes erreurs.",
                },
              ].map((item) => (
                <div
                  key={item.titre}
                  className="rounded-xl bg-white/10 p-5"
                >
                  <p className="text-2xl font-bold text-[#e4d9ed]">
                    {item.temps}
                  </p>

                  <p className="mt-3 font-bold">
                    {item.titre}
                  </p>

                  <p className="mt-2 text-sm text-[#e4d9ed]">
                    {item.texte}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NOTIONS ESSENTIELLES */}

        <section id="notions" className="mt-16 scroll-mt-32">
          <BookOpen className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Que dois-tu réviser?
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Cette liste pédagogique couvre plusieurs domaines
            de la pratique infirmière. Elle ne remplace pas
            la liste officielle des thèmes publiée par l’OIIQ.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {domaines.map((domaine) => {
              const Icon = domaine.icon;

              return (
                <article
                  key={domaine.titre}
                  className={`${card} flex flex-col`}
                >
                  <Icon className="h-8 w-8 text-[#765383]" />

                  <h3 className="mt-4 text-xl font-bold">
                    {domaine.titre}
                  </h3>

                  <ul className="mt-4 flex-1 space-y-3">
                    {domaine.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2 text-sm leading-6 text-[#64566d]"
                      >
                        <span className="font-bold text-[#765383]">
                          •
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {domaine.lien && (
                    <Link
                      href={domaine.lien}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline"
                    >
                      Réviser cette notion
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-[24px] border border-[#ded4e1] bg-[#e4d9ed] p-6 md:p-8">
            <Calculator className="h-8 w-8" />

            <h3 className="mt-4 text-2xl font-bold">
              Ne néglige pas les calculs de médicaments.
            </h3>

            <p className="mt-3 max-w-3xl leading-7">
              Pratique les conversions, les concentrations,
              les doses selon le poids, les dilutions et les
              débits de perfusion. Vérifie toujours les unités
              et la plausibilité du résultat.
            </p>

            <Link
              href="/calculs"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
            >
              Pratiquer les calculs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* RAISONNEMENT CLINIQUE */}

        <section id="raisonnement" className="mt-16 scroll-mt-32">
          <Brain className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Penser comme une infirmière.
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {raisonnement.map((item, index) => (
              <article key={item.titre} className={card}>
                <p style={serif} className="text-5xl text-[#765383]">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-xl font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </article>
            ))}
          </div>

          {/* ABCDE */}

          <div className="mt-10 rounded-[28px] bg-[#493056] p-7 text-white md:p-10">
            <h3 style={serif} className="text-4xl">
              La méthode ABCDE
            </h3>

            <p className="mt-4 max-w-3xl leading-7 text-[#e4d9ed]">
              Une approche structurée permettant de rechercher
              et de prendre en charge les menaces vitales.
              Intervenir devant une menace identifiée avant
              de poursuivre l’évaluation, selon les procédures
              du milieu.
            </p>

            <div className="mt-7 space-y-3">
              {abcde.map((item) => (
                <div
                  key={item.lettre}
                  className="grid gap-4 rounded-2xl bg-white p-5 text-[#33213e] md:grid-cols-[70px_1fr_1.4fr_1.4fr]"
                >
                  <p style={serif} className="text-6xl text-[#765383]">
                    {item.lettre}
                  </p>

                  <div>
                    <p className="text-lg font-bold">
                      {item.titre}
                    </p>

                    <p className="mt-1 text-sm text-[#64566d]">
                      {item.traduction}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                      Évaluation
                    </p>

                    <p className="mt-2 text-sm leading-6">
                      {item.evaluation}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                      Signes préoccupants
                    </p>

                    <p className="mt-2 text-sm leading-6">
                      {item.alarmes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PRIORISATION */}

          <div className={`${card} mt-6`}>
            <Target className="h-8 w-8 text-[#765383]" />

            <h3 className="mt-4 text-2xl font-bold">
              Si tu dois choisir entre plusieurs patients
            </h3>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                {
                  titre: "Menace vitale",
                  texte:
                    "Détresse respiratoire, hémorragie importante, signes de choc ou détérioration neurologique.",
                  couleur: "bg-rose-50",
                },
                {
                  titre: "Changement clinique",
                  texte:
                    "Symptôme nouveau ou aggravation chez un patient auparavant stable.",
                  couleur: "bg-amber-50",
                },
                {
                  titre: "Soins planifiés",
                  texte:
                    "Évaluations régulières, enseignement et soins non urgents chez un patient stable.",
                  couleur: "bg-[#f3edf7]",
                },
              ].map((item) => (
                <div
                  key={item.titre}
                  className={`rounded-2xl p-5 ${item.couleur}`}
                >
                  <h4 className="font-bold">
                    {item.titre}
                  </h4>

                  <p className="mt-3 text-sm leading-7">
                    {item.texte}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#64566d]">
              Ces catégories sont des repères, et non une
              règle absolue. La priorité dépend toujours
              de la gravité réelle, du contexte et de
              l’évolution de la situation.
            </p>
          </div>
        </section>

        {/* STRATÉGIES */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Décoder les questions
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {strategies.map((item) => (
              <article key={item.titre} className={card}>
                <h3 className="text-2xl font-bold text-[#765383]">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 p-6 md:p-8">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-rose-900">
              <AlertTriangle className="h-6 w-6 shrink-0" />
              Les erreurs à éviter
            </h3>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {erreurs.map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-white p-4 text-sm leading-7 text-rose-900"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESPONSABILITÉS PROFESSIONNELLES */}

        <section id="profession" className="mt-16 scroll-mt-32">
          <ShieldCheck className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Tes responsabilités professionnelles
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Les compétences infirmières dépassent les connaissances
            médicales. Elles incluent la sécurité, les obligations
            professionnelles, la relation thérapeutique et la
            continuité des soins.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {responsabilites.map((item) => (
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

          <div className="mt-6 rounded-[24px] bg-[#e4d9ed] p-6 md:p-8">
            <h3 className="text-2xl font-bold">
              Pratique la rédaction du PTI
            </h3>

            <p className="mt-3 leading-7">
              Entraîne-toi à distinguer les données cliniques,
              les constats nécessitant un suivi et les directives
              infirmières pertinentes.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/generer"
                className="rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white"
              >
                Générer un PTI
              </Link>

              <Link
                href="/corriger"
                className="rounded-full border border-[#493056] px-6 py-4 text-sm font-bold"
              >
                Corriger mon PTI
              </Link>
            </div>
          </div>
        </section>

        {/* MINI-EXAMEN */}

        <section id="simulation" className="mt-16 scroll-mt-32">
          <QuizOIIQ />
        </section>

        {/* JOURNÉE DE L’EXAMEN */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Préparer la journée de l’examen
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                titre: "La veille",
                items: [
                  "Vérifie ta convocation.",
                  "Confirme le lieu et l’heure.",
                  "Prépare les documents demandés.",
                  "Évite les révisions intensives tardives.",
                  "Prévois une période de repos suffisante.",
                ],
              },
              {
                titre: "Pendant l’examen",
                items: [
                  "Lis attentivement les consignes.",
                  "Gère ton temps entre les situations.",
                  "Repère le véritable objectif de la question.",
                  "Réponds selon les données disponibles.",
                  "Évite de modifier tes réponses sans justification.",
                ],
              },
              {
                titre: "Entre les deux parties",
                items: [
                  "Profite de la pause prévue.",
                  "Hydrate-toi et mange suffisamment.",
                  "Évite de ruminer les questions précédentes.",
                  "Prépare-toi à la partie suivante.",
                ],
              },
            ].map((item) => (
              <div key={item.titre} className={card}>
                <h3 className="text-2xl font-bold">
                  {item.titre}
                </h3>

                <ul className="mt-5 space-y-3">
                  {item.items.map((texte) => (
                    <li
                      key={texte}
                      className="flex gap-2 text-sm leading-7"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#765383]" />
                      {texte}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* QUESTIONS FRÉQUENTES */}

        <section className="mt-16">
          <h2 style={serif} className="text-4xl md:text-5xl">
            Questions fréquentes
          </h2>

          <div className="mt-6 space-y-3">
            {faq.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-[#ded4e1] bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#64566d]">
                  {item.reponse}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RESSOURCES OFFICIELLES */}

        <section id="references" className="mt-16 scroll-mt-32">
          <BookOpen className="h-8 w-8 text-[#765383]" />

          <h2 style={serif} className="mt-4 text-4xl md:text-5xl">
            Tes références officielles
          </h2>

          <p className="mt-4 leading-7 text-[#64566d]">
            Consulte régulièrement les ressources de l’OIIQ
            pour connaître les exigences de ta session
            et les documents officiels de préparation.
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
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-[#765383]">
                    {item.nom}
                  </p>

                  <ExternalLink className="h-4 w-4 text-[#765383]" />
                </div>

                <h3 className="mt-4 text-xl font-bold">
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

        <section className="mt-12 rounded-[24px] border border-[#ded4e1] bg-[#f3edf7] p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <h2 className="font-bold">
                Ressource pédagogique indépendante
              </h2>

              <p className="mt-2 text-sm leading-7 text-[#64566d]">
                Repère PTI n’est pas affilié à l’OIIQ.
                Les situations cliniques sont fictives et
                originales. Les résultats des simulations
                ne constituent pas une évaluation officielle
                et ne garantissent pas la réussite à l’examen.
                Le contenu ne remplace ni les références
                officielles ni l’encadrement professionnel.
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