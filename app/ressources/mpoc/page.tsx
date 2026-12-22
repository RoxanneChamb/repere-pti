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
  UserRound,
  Pill,
  BookOpen,
  Brain,
  ExternalLink,
  ChevronDown,
  FileText,
  CheckCircle,
} from "lucide-react";

const signes = [
  "Dyspnée progressive",
  "Toux chronique",
  "Expectorations fréquentes",
  "Respiration sifflante",
  "Expiration prolongée",
  "Diminution de la tolérance à l’effort",
  "Utilisation des muscles accessoires",
  "Fatigue respiratoire",
];

const signesVitaux = [
  { label: "SpO₂", value: "86 %", note: "Air ambiant", abnormal: true },
  { label: "FR", value: "28/min", note: "Tachypnée", abnormal: true },
  { label: "FC", value: "108/min", note: "Tachycardie", abnormal: true },
  { label: "TA", value: "138/78", note: "mmHg", abnormal: false },
  { label: "Température", value: "37,8 °C", note: "À surveiller", abnormal: false },
  { label: "Dyspnée", value: "7/10", note: "Au repos", abnormal: true },
];

const medicationsHabituelles = [
  {
    nom: "Tiotropium",
    classe: "Bronchodilatateur anticholinergique à longue action",
    indication: "Traitement d’entretien de la MPOC.",
    surveillance:
      "Technique d’inhalation, sécheresse buccale et efficacité du traitement.",
  },
  {
    nom: "Salbutamol PRN",
    classe: "Bêta-2 agoniste à courte action",
    indication: "Soulagement rapide du bronchospasme.",
    surveillance:
      "Fréquence cardiaque, tremblements, dyspnée et réponse respiratoire.",
  },
  {
    nom: "Metformine",
    classe: "Antidiabétique oral",
    indication: "Diabète de type 2.",
    surveillance:
      "Glycémies, fonction rénale et réévaluation de la médication en contexte aigu.",
  },
  {
    nom: "Amlodipine",
    classe: "Bloqueur des canaux calciques",
    indication: "Hypertension artérielle.",
    surveillance:
      "Tension artérielle, étourdissements et œdèmes périphériques.",
  },
];

const traitementsHospitaliers = [
  {
    nom: "Oxygénothérapie contrôlée",
    raison: "Corriger l’hypoxémie.",
    surveillance:
      "SpO₂, état de conscience, travail respiratoire et résultats de gazométrie. Respecter la cible prescrite.",
  },
  {
    nom: "Salbutamol",
    raison: "Diminuer le bronchospasme.",
    surveillance:
      "Fréquence cardiaque, tremblements, auscultation et amélioration de la dyspnée.",
  },
  {
    nom: "Ipratropium",
    raison: "Favoriser la bronchodilatation.",
    surveillance:
      "Réponse respiratoire, technique d’administration et effets indésirables.",
  },
  {
    nom: "Prednisone",
    raison: "Réduire l’inflammation lors de l’exacerbation.",
    surveillance:
      "Glycémies, tolérance au traitement et signes d’infection.",
  },
  {
    nom: "Antibiothérapie si indiquée",
    raison:
      "Traiter une exacerbation d’origine bactérienne présumée, selon l’évaluation médicale.",
    surveillance:
      "Allergies, température, évolution des expectorations et effets indésirables.",
  },
];

const surveillances = [
  {
    titre: "État respiratoire",
    elements: "FR, SpO₂, dyspnée, amplitude et muscles accessoires.",
    raison:
      "Détecter une augmentation du travail respiratoire ou une détérioration de l’oxygénation.",
  },
  {
    titre: "Auscultation pulmonaire",
    elements: "Sibilances, diminution du murmure vésiculaire et bruits adventices.",
    raison:
      "Évaluer les changements respiratoires et la réponse aux traitements.",
  },
  {
    titre: "État neurologique",
    elements: "Orientation, vigilance, agitation, confusion et somnolence.",
    raison:
      "Repérer une détérioration pouvant notamment être associée à l’hypoxémie ou à l’hypercapnie.",
  },
  {
    titre: "Sécrétions",
    elements: "Quantité, couleur, consistance et capacité à expectorer.",
    raison:
      "Apprécier l’évolution de l’exacerbation et l’efficacité du dégagement des voies respiratoires.",
  },
  {
    titre: "Glycémies capillaires",
    elements: "Surveillance selon les ordonnances et le protocole.",
    raison:
      "Le diabète, la maladie aiguë et la prednisone peuvent contribuer à une hyperglycémie.",
  },
  {
    titre: "Tolérance aux activités",
    elements: "Dyspnée, fatigue, désaturation et autonomie.",
    raison:
      "Adapter les soins et les déplacements à la capacité respiratoire du patient.",
  },
];

const interventions = [
  "Effectuer une évaluation respiratoire ciblée et établir les priorités de soins.",
  "Aviser rapidement l’équipe soignante et appliquer les protocoles devant l’hypoxémie initiale.",
  "Installer le patient en position Fowler ou semi-Fowler, selon sa tolérance.",
  "Administrer l’oxygène selon l’ordonnance ou le protocole applicable.",
  "Administrer les traitements inhalés prescrits et documenter leur efficacité.",
  "Encourager la respiration à lèvres pincées si elle est bien tolérée.",
  "Planifier les soins pour permettre des périodes de repos.",
  "Favoriser une hydratation adaptée à la condition clinique.",
  "Accompagner progressivement la mobilisation lorsque l’état respiratoire le permet.",
  "Collaborer avec l’inhalothérapeute et les autres membres de l’équipe.",
  "Documenter les interventions et réévaluer régulièrement l’état clinique.",
];

const questions = [
  {
    question: "Quelle est ta priorité lors de l’arrivée du patient?",
    reponse:
      "Évaluer rapidement l’état respiratoire et intervenir devant l’hypoxémie. La SpO₂ à 86 %, la tachypnée, la dyspnée au repos et l’utilisation des muscles accessoires indiquent une situation nécessitant une prise en charge rapide.",
  },
  {
    question: "Pourquoi ne vise-t-on pas systématiquement une SpO₂ de 100 %?",
    reponse:
      "En contexte d’exacerbation aiguë de MPOC, l’oxygénothérapie doit être contrôlée en raison du risque de rétention de CO₂. Une cible de 88 à 92 % est fréquemment utilisée initialement, puis adaptée selon la prescription, la gazométrie et l’état clinique.",
  },
  {
    question: "Pourquoi surveiller les glycémies de ce patient?",
    reponse:
      "Le patient présente un diabète de type 2. L’épisode aigu et l’administration de prednisone peuvent augmenter sa glycémie. Une surveillance adaptée permet de repérer un déséquilibre et d’en informer l’équipe traitante.",
  },
  {
    question: "Quelles données permettent d’évaluer l’efficacité du salbutamol?",
    reponse:
      "Comparer la dyspnée, la fréquence respiratoire, le travail respiratoire, l’auscultation et la saturation avant et après l’administration. Surveiller également la fréquence cardiaque et les effets indésirables.",
  },
  {
    question: "Le patient devient soudainement somnolent. Que dois-tu considérer?",
    reponse:
      "Une modification de l’état de conscience peut indiquer une détérioration respiratoire, notamment une hypoxémie ou une hypercapnie, sans exclure d’autres causes. Réévaluer immédiatement le patient et alerter l’équipe selon les procédures d’urgence du milieu.",
  },
  {
    question: "Les expectorations jaunâtres justifient-elles automatiquement un antibiotique?",
    reponse:
      "Non. Il faut considérer l’ensemble du tableau clinique, la gravité de l’exacerbation et les autres causes possibles. L’antibiothérapie dépend de l’évaluation du prescripteur.",
  },
  {
    question: "Quels éléments devraient être abordés avant le congé?",
    reponse:
      "La technique d’utilisation des inhalateurs, les différences entre traitements de secours et d’entretien, le plan d’action personnalisé, les signes de détérioration, le suivi clinique et la réadaptation pulmonaire.",
  },
];

const ressources = [
  {
    nom: "Poumon Québec",
    titre: "Comprendre la MPOC",
    description:
      "Dépliant éducatif sur la maladie, ses manifestations et sa prise en charge.",
    url: "https://poumonquebec.ca/wp-content/uploads/2020/11/MPOC_depliant-FR.pdf",
  },
  {
    nom: "INESSS",
    titre: "Exacerbation aiguë de la MPOC",
    description:
      "Guides québécois sur les traitements et outils d’aide à la décision.",
    url: "https://www.inesss.qc.ca/formations-et-outils-cliniques/outils-cliniques/outils-par-types/guides-dusage-optimal/outils/eampoc-infections-respiratoires.html",
  },
  {
    nom: "Poumon Québec",
    titre: "Réadaptation pulmonaire",
    description:
      "Guide complet d’enseignement et d’autogestion de la maladie.",
    url: "https://poumonquebec.ca/wp-content/uploads/2021/03/mon-guide-enseignement-et-de-readaptation-pulmonaire.pdf",
  },
  {
    nom: "Poumon Québec",
    titre: "Reconnaître une exacerbation",
    description:
      "Information destinée aux patients sur les exacerbations et les plans d’action.",
    url: "https://poumonquebec.ca/wp-content/uploads/2021/04/fiche-infopatient-mpoc_20210412.pdf",
  },
  {
    nom: "Diabète Québec",
    titre: "Médicaments hyperglycémiants",
    description:
      "Comprendre les effets de la prednisone et des corticostéroïdes sur la glycémie.",
    url: "https://www.diabete.qc.ca/le-diabete/la-gestion-du-diabete/medicaments/medicaments-hyperglycemiants/",
  },
  {
    nom: "NICE",
    titre: "Recommandations cliniques sur la MPOC",
    description:
      "Référence anglophone sur la qualité des soins, incluant l’oxygénothérapie en contexte aigu.",
    url: "https://www.nice.org.uk/guidance/qs10",
  },
];

const chapitres = [
  { label: "Comprendre la MPOC", href: "#physiopathologie" },
  { label: "Cas clinique", href: "#cas-clinique" },
  { label: "Médication", href: "#medication" },
  { label: "Soins infirmiers", href: "#soins" },
  { label: "Exemple de PTI", href: "#pti" },
  { label: "Teste tes connaissances", href: "#questions" },
  { label: "Ressources", href: "#references" },
];

const card =
  "rounded-[24px] border border-[#ded4e1] bg-white p-6 md:p-8";

const serif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function MPOCPage() {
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
                Système respiratoire
              </p>

              <h1
                style={serif}
                className="mt-4 text-7xl leading-none md:text-9xl"
              >
                MPOC.
              </h1>

              <h2 className="mt-5 max-w-xl text-2xl font-semibold md:text-3xl">
                Maladie pulmonaire obstructive chronique
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-[#64566d]">
                Comprends la physiopathologie, analyse une situation
                clinique et développe ton raisonnement infirmier à
                travers une hospitalisation fictive.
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
              <Wind className="h-12 w-12 text-[#e4d9ed]" />

              <h2
                style={serif}
                className="mt-8 text-3xl md:text-4xl"
              >
                La respiration avant tout.
              </h2>

              <p className="mt-4 leading-7 text-[#e4d9ed]">
                Lors d’une exacerbation, l’évaluation infirmière
                doit notamment permettre de reconnaître une
                détérioration de la ventilation ou de l’oxygénation.
              </p>

              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="text-sm font-bold">
                  Priorités de surveillance
                </p>

                <p className="mt-2 text-sm leading-7 text-[#e4d9ed]">
                  SpO₂ · FR · Travail respiratoire · État de conscience
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-12">

        {/* NAVIGATION */}

        <nav
          aria-label="Chapitres de la fiche MPOC"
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
            Comprendre la MPOC
          </h2>

          <div className="mt-6 grid gap-5 lg:grid-cols-2">
            <div className={card}>
              <Wind className="h-7 w-7 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                Physiopathologie
              </h3>

              <p className="mt-4 leading-7 text-[#64566d]">
                La MPOC est caractérisée par une obstruction
                persistante des voies respiratoires, notamment
                liée à des anomalies bronchiques et alvéolaires.
              </p>

              <p className="mt-4 leading-7 text-[#64566d]">
                L’inflammation, l’accumulation de mucus et la
                perte d’élasticité pulmonaire peuvent rendre
                l’expiration difficile et favoriser le piégeage
                de l’air dans les poumons.
              </p>

              <div className="mt-6 space-y-2">
                {[
                  "Obstruction des voies respiratoires",
                  "Difficulté à expirer complètement",
                  "Piégeage de l’air",
                  "Augmentation du travail respiratoire",
                  "Dyspnée et fatigue",
                ].map((item, index) => (
                  <div key={item}>
                    <div className="rounded-xl bg-[#f3edf7] p-4 text-center text-sm font-semibold">
                      {item}
                    </div>

                    {index < 4 && (
                      <p
                        aria-hidden="true"
                        className="py-1 text-center text-[#765383]"
                      >
                        ↓
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className={card}>
              <Activity className="h-7 w-7 text-[#765383]" />

              <h3 className="mt-5 text-2xl font-bold">
                Signes et symptômes
              </h3>

              <ul className="mt-5 space-y-4">
                {signes.map((signe) => (
                  <li
                    key={signe}
                    className="flex items-start gap-3 text-[#64566d]"
                  >
                    <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#765383]" />
                    {signe}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl bg-[#e4d9ed] p-5">
                <p className="font-bold">
                  Qu’est-ce qu’une exacerbation?
                </p>

                <p className="mt-2 text-sm leading-7">
                  Une aggravation des symptômes respiratoires
                  au-delà de l’état habituel du patient, pouvant
                  nécessiter une modification des traitements.
                </p>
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
                Une hospitalisation pour exacerbation de MPOC
              </h2>

              <p className="mt-4 text-[#e4d9ed]">
                Unité de médecine · Admission récente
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
                    69 ans · Patient fictif
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-[#f6f1f8] p-6">
                <h3 className="text-xl font-bold">
                  Histoire de la maladie actuelle
                </h3>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Monsieur L. se présente à l’urgence en raison
                  d’une augmentation progressive de sa dyspnée
                  depuis trois jours. Il rapporte une toux plus
                  fréquente, des expectorations jaunâtres en
                  quantité accrue et une diminution importante de
                  sa tolérance à l’effort.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  Il utilise son inhalateur de secours plus souvent
                  qu’à l’habitude, avec un soulagement limité.
                  Depuis ce matin, il éprouve de la difficulté à
                  effectuer ses soins d’hygiène sans prendre de pauses.
                </p>

                <p className="mt-4 leading-8 text-[#64566d]">
                  À son arrivée, il est éveillé et orienté, mais
                  anxieux et essoufflé au repos. Il parle en courtes
                  phrases et utilise ses muscles accessoires.
                  L’auscultation révèle des sibilances bilatérales.
                  Il est hospitalisé pour une exacerbation aiguë de MPOC.
                </p>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Antécédents médicaux
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• MPOC diagnostiquée il y a 8 ans</li>
                    <li>• Diabète de type 2</li>
                    <li>• Hypertension artérielle</li>
                    <li>• Hospitalisation pour MPOC il y a 1 an</li>
                    <li>• Aucune allergie connue dans ce scénario</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Habitudes de vie
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Ancien fumeur</li>
                    <li>• Environ 40 paquets-années</li>
                    <li>• Cessation tabagique il y a 2 ans</li>
                    <li>• Activité physique limitée</li>
                    <li>• Vit avec sa conjointe</li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#ded4e1] p-5">
                  <h3 className="font-bold">
                    Autonomie habituelle
                  </h3>

                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64566d]">
                    <li>• Autonome dans ses AVQ</li>
                    <li>• Se déplace sans aide technique</li>
                    <li>• Dyspnée habituelle dans les escaliers</li>
                    <li>• Aucune oxygénothérapie à domicile</li>
                  </ul>
                </div>
              </div>

              {/* SIGNES VITAUX */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <HeartPulse className="h-6 w-6 text-[#765383]" />
                Signes vitaux à l’arrivée
              </h3>

              <p className="mt-2 text-sm text-[#64566d]">
                Données recueillies avant les traitements.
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

              <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="flex items-center gap-2 font-bold text-amber-900">
                  <AlertTriangle className="h-5 w-5" />
                  Quelle est ta priorité?
                </p>

                <p className="mt-2 text-sm leading-7 text-amber-900">
                  L’hypoxémie et les signes d’augmentation du
                  travail respiratoire nécessitent une évaluation
                  et une prise en charge rapides.
                </p>
              </div>

              {/* INVESTIGATIONS */}

              <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
                <FileText className="h-6 w-6 text-[#765383]" />
                Examens et investigations
              </h3>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#ded4e1]">
                {[
                  {
                    examen: "Radiographie pulmonaire",
                    resultat:
                      "Hyperinflation pulmonaire, sans foyer de consolidation évident.",
                  },
                  {
                    examen: "Gazométrie artérielle",
                    resultat:
                      "Prescrite pour évaluer les échanges gazeux et rechercher une éventuelle rétention de CO₂. Résultat en attente.",
                  },
                  {
                    examen: "Formule sanguine complète",
                    resultat:
                      "Leucocytes : 12,8 × 10⁹/L. Résultat à interpréter avec le tableau clinique.",
                  },
                  {
                    examen: "Glycémie capillaire",
                    resultat:
                      "12,4 mmol/L après le début de la corticothérapie.",
                  },
                ].map((item) => (
                  <div
                    key={item.examen}
                    className="grid gap-2 border-b border-[#ded4e1] p-5 last:border-b-0 md:grid-cols-[1fr_2fr]"
                  >
                    <p className="font-bold">
                      {item.examen}
                    </p>

                    <p className="text-sm leading-6 text-[#64566d]">
                      {item.resultat}
                    </p>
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
            Ne mémorise pas uniquement le nom des médicaments.
            Fais le lien entre leur indication, les antécédents
            du patient et tes surveillances infirmières.
          </p>

          <h3 className="mt-8 text-2xl font-bold">
            Médication habituelle à domicile
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {medicationsHabituelles.map((medicament) => (
              <article key={medicament.nom} className={card}>
                <h4 className="text-2xl font-bold">
                  {medicament.nom}
                </h4>

                <p className="mt-2 text-sm font-semibold text-[#765383]">
                  {medicament.classe}
                </p>

                <p className="mt-4 text-sm font-bold">
                  Pourquoi ce médicament?
                </p>

                <p className="mt-1 text-sm leading-6 text-[#64566d]">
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
            Traitements en cours d’hospitalisation
          </h3>

          <div className="mt-5 space-y-3">
            {traitementsHospitaliers.map((traitement) => (
              <div
                key={traitement.nom}
                className="grid gap-4 rounded-2xl border border-[#ded4e1] bg-white p-6 md:grid-cols-[1fr_1fr_1.6fr]"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    Traitement
                  </p>

                  <p className="mt-2 font-bold">
                    {traitement.nom}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    Indication
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">
                    {traitement.raison}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    Surveillance
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">
                    {traitement.surveillance}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-6 text-[#64566d]">
            Médication présentée à titre éducatif. Les doses,
            fréquences, voies d’administration et décisions de
            poursuite des traitements habituels doivent être
            validées avec les ordonnances réelles.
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
            Que dois-tu surveiller et pourquoi?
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

          {/* SIGNES D’ALARME */}

          <div className="mt-6 rounded-[24px] border border-rose-200 bg-rose-50 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-7 w-7 text-rose-700" />

              <h3 className="text-2xl font-bold text-rose-900">
                Reconnaître la détérioration
              </h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-rose-900">
              Ces changements nécessitent une réévaluation immédiate
              et l’application des procédures d’alerte du milieu.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Détresse respiratoire croissante",
                "Désaturation malgré l’oxygène prescrit",
                "Confusion ou somnolence nouvelle",
                "Cyanose",
                "Épuisement respiratoire",
                "Diminution marquée de l’entrée d’air",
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

        {/* EXEMPLE PTI */}

        <section
          id="pti"
          className="mt-16 scroll-mt-32"
        >
          <h2 style={serif} className="text-4xl md:text-5xl">
            Construire le PTI
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-[#64566d]">
            Voici un exemple de constats et de directives adaptés
            à la situation de Monsieur L. Il s’agit d’une ébauche
            pédagogique à individualiser selon l’évaluation infirmière.
          </p>

          <div className="mt-6 space-y-5">
            {[
              {
                constat:
                  "Altération de l’oxygénation en contexte d’exacerbation de MPOC.",
                donnees:
                  "SpO₂ à 86 % à l’air ambiant, FR à 28/min, dyspnée au repos et utilisation des muscles accessoires.",
                directives: [
                  "Surveiller la SpO₂, la FR, le travail respiratoire et l’état de conscience selon l’état clinique et le plan de surveillance établi.",
                  "Maintenir l’oxygénothérapie selon la cible prescrite.",
                  "Aviser immédiatement en présence de signes de détérioration respiratoire.",
                ],
              },
              {
                constat:
                  "Risque de déséquilibre glycémique associé à la maladie aiguë et à la corticothérapie chez un patient diabétique.",
                donnees:
                  "Diabète de type 2, prednisone et glycémie à 12,4 mmol/L.",
                directives: [
                  "Effectuer les glycémies capillaires selon les ordonnances.",
                  "Surveiller les manifestations d’hypoglycémie et d’hyperglycémie.",
                  "Communiquer les résultats hors des paramètres établis.",
                ],
              },
              {
                constat:
                  "Diminution de la tolérance aux activités en contexte de dyspnée.",
                donnees:
                  "Essoufflement lors des soins d’hygiène et besoin de pauses fréquentes.",
                directives: [
                  "Assister le patient dans les AVQ selon son autonomie.",
                  "Prévoir des périodes de repos entre les activités.",
                  "Réévaluer la dyspnée et la tolérance respiratoire lors de la mobilisation.",
                ],
              },
            ].map((item, index) => (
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
                        <span className="mt-0.5 font-bold text-[#765383]">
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
              Pratiquer la rédaction d’un PTI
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
            Quelques heures plus tard...
          </h2>

          <p className="mt-4 leading-8">
            Après l’administration des traitements prescrits,
            Monsieur L. rapporte une diminution de sa dyspnée.
            Il demeure alerte et orienté. Sa saturation est
            maintenant à 91 % sous oxygénothérapie contrôlée,
            dans la cible prescrite pour ce scénario.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                titre: "SpO₂",
                avant: "86 % à l’air ambiant",
                apres: "91 % sous O₂",
              },
              {
                titre: "Fréquence respiratoire",
                avant: "28/min",
                apres: "22/min",
              },
              {
                titre: "Dyspnée",
                avant: "7/10",
                apres: "4/10",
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

                <p className="mt-2 text-xl font-bold text-[#493056]">
                  {item.apres}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm leading-7">
            L’amélioration des paramètres ne suffit pas à elle seule
            pour conclure à la résolution de l’exacerbation.
            Les surveillances et la réévaluation clinique se poursuivent.
          </p>
        </section>

        {/* ENSEIGNEMENT AU CONGÉ */}

        <section className="mt-16">
          <GraduationCap className="h-8 w-8 text-[#765383]" />

          <h2
            style={serif}
            className="mt-4 text-4xl md:text-5xl"
          >
            Préparer le congé
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                titre: "Technique d’inhalation",
                texte:
                  "Vérifier la compréhension du patient en lui demandant de démontrer l’utilisation de ses inhalateurs.",
              },
              {
                titre: "Plan d’action",
                texte:
                  "Réviser le plan personnalisé établi avec l’équipe traitante et les situations nécessitant une consultation.",
              },
              {
                titre: "Prévention des infections",
                texte:
                  "Discuter de l’hygiène des mains et de la vaccination selon les recommandations applicables.",
              },
              {
                titre: "Activité physique",
                texte:
                  "Encourager une reprise progressive adaptée et discuter des programmes de réadaptation pulmonaire.",
              },
              {
                titre: "Cessation tabagique",
                texte:
                  "Valoriser les efforts accomplis et offrir des ressources pour maintenir l’arrêt tabagique.",
              },
              {
                titre: "Continuité des soins",
                texte:
                  "Vérifier la compréhension de la médication, des rendez-vous de suivi et des ressources disponibles.",
              },
            ].map((item) => (
              <div key={item.titre} className={card}>
                <h3 className="text-xl font-bold">
                  {item.titre}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#64566d]">
                  {item.texte}
                </p>
              </div>
            ))}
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
            Tu es l’infirmière responsable de Monsieur L.
            Prends le temps de formuler ta réponse avant de
            consulter la correction.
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
            Des références pour approfondir tes connaissances
            et enrichir ton enseignement aux patients.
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
                Le cas clinique, les données et l’évolution du patient
                présentés sur cette page sont fictifs. Les exemples
                de traitements et de PTI ne constituent pas des
                ordonnances ni des protocoles de soins.
                Ils doivent être validés selon le contexte clinique,
                les normes professionnelles, les politiques locales
                et l’encadrement d’une personne qualifiée.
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