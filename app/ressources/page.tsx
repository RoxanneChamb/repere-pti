import Link from "next/link";

import {
  HeartPulse,
  Candy,
  Wind,
  Brain,
  Bug,
  ClipboardList,
  FileText,
  Pill,
  Stethoscope,
  BookOpen,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

export default function RessourcesPage() {
  const ressources = [
    {
      titre: "Insuffisance cardiaque",
      description:
        "Signes, symptômes, surveillances et interventions prioritaires.",
      lien: "/ressources/insuffisance-cardiaque",
      icon: HeartPulse,
      tag: "Cardio",
      couleur: "bg-[#f1dfe2] text-[#854557]",
    },
    {
      titre: "Diabète",
      description:
        "Hypoglycémie, hyperglycémie, surveillance et enseignement.",
      lien: "/ressources/diabete",
      icon: Candy,
      tag: "Endocrino",
      couleur: "bg-[#e4d9ed] text-[#493056]",
    },
    {
      titre: "MPOC",
      description:
        "Évaluation respiratoire et interventions infirmières.",
      lien: "/ressources/mpoc",
      icon: Wind,
      tag: "Respiratoire",
      couleur: "bg-[#e0e8ee] text-[#496675]",
    },
    {
      titre: "AVC",
      description:
        "Reconnaissance rapide et priorités de soins.",
      lien: "/ressources/avc",
      icon: Brain,
      tag: "Neuro",
      couleur: "bg-[#e4d9ed] text-[#493056]",
    },
    {
      titre: "Sepsis",
      description:
        "Signes d’alarme, surveillance et prise en charge.",
      lien: "/ressources/sepsis",
      icon: Bug,
      tag: "Urgence",
      couleur: "bg-[#f1dfe2] text-[#854557]",
    },
    {
      titre: "PTI et raisonnement clinique",
      description:
        "Guide rapide pour construire un PTI efficace.",
      lien: "/ressources/pti",
      icon: ClipboardList,
      tag: "PTI",
      couleur: "bg-[#e4d9ed] text-[#493056]",
    },
    {
  titre: "Préparation à l’examen OIIQ",
  description:
    "Plan de révision, priorisation clinique, pharmacologie et mini-examen interactif de 20 questions avec correction.",
  lien: "/ressources/etudier-examen-soins-infirmiers",
  icon: GraduationCap,
  tag: "Examen OIIQ",
  couleur: "bg-[#eee6d8] text-[#78664b]",
},
    {
      titre: "Exemples de PTI",
      description:
        "Exemples éducatifs : chute, dyspnée, douleur, diabète et plaie.",
      lien: "/ressources/exemple-pti",
      icon: FileText,
      tag: "Exemples",
      couleur: "bg-[#e4d9ed] text-[#493056]",
    },
    {
      titre: "Médicaments",
      description:
        "Administration sécuritaire et surveillance.",
      lien: "/ressources/medicaments",
      icon: Pill,
      tag: "Pharmaco",
      couleur: "bg-[#dfe9e2] text-[#4c6855]",
    },
    {
      titre: "Évaluation clinique",
      description:
        "Collecte de données et examen physique.",
      lien: "/ressources/evaluation-clinique",
      icon: Stethoscope,
      tag: "Évaluation",
      couleur: "bg-[#e0e8ee] text-[#496675]",
    },
    {
      titre: "Sources fiables",
      description:
        "OIIQ, INESSS, MSSS, INSPQ, CDC et autres références reconnues.",
      lien: "/ressources/sources-fiables",
      icon: BookOpen,
      tag: "Références",
      couleur: "bg-[#eee6d8] text-[#78664b]",
    },
  ];

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        {/* RETOUR À L'ACCUEIL */}

        <Link
          href="/"
          className="inline-flex text-sm font-semibold text-[#765383] underline-offset-4 transition hover:underline"
        >
          ← Retour à l’accueil
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 overflow-hidden rounded-2xl bg-[#dfd4ee]">

          <div className="grid items-center gap-6 px-6 py-12 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:p-14">

            <div>

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
                <BookOpen className="h-4 w-4" />
                Aide-mémoires cliniques
              </p>

              <h1
                className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={{
                  fontFamily:
                    "var(--font-repere-serif, Georgia), serif",
                }}
              >
                Ressources{" "}
                <span className="italic">
                  cliniques.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-[#493056] md:text-lg md:leading-8">
                Des fiches simples, visuelles et rapides
                pour réviser les priorités, les surveillances
                et les interventions infirmières.
              </p>

            </div>

            <div className="hidden justify-center lg:flex">

              <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#b49fbf]">

                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#493056] text-[#e4d9ed]">

                  <BookOpen
                    className="h-16 w-16"
                    strokeWidth={1.2}
                    aria-hidden="true"
                  />

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* BIBLIOTHÈQUE */}

        <section className="mt-10">

          <div className="flex flex-wrap items-end justify-between gap-3">

            <h2
              className="text-4xl font-medium tracking-tight"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              La bibliothèque
            </h2>

            <p className="text-sm text-[#64566d]">
              {ressources.length} ressources
            </p>

          </div>

          {/* GRILLE DES RESSOURCES */}

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {ressources.map((ressource) => {
              const Icon = ressource.icon;

              return (
                <Link
                  key={ressource.lien}
                  href={ressource.lien}
                  className="group flex min-w-0 flex-col rounded-2xl border border-[#ded4e1] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b49fbf] hover:bg-[#f9f5fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79558b]"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition duration-300 ${ressource.couleur}`}
                    >
                      <Icon
                        className="h-7 w-7"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <span className="rounded-full bg-[#f2ecf5] px-3 py-1.5 text-xs font-medium text-[#765383]">
                      {ressource.tag}
                    </span>

                  </div>

                  <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-[#33213e]">
                    {ressource.titre}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-[#64566d]">
                    {ressource.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#e8dfe9] pt-4">

                    <span className="text-sm font-semibold text-[#493056]">
                      Consulter la fiche
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2ecf5] text-[#493056] transition group-hover:bg-[#493056] group-hover:text-white">

                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />

                    </span>

                  </div>

                </Link>
              );
            })}

          </div>

        </section>

        {/* RAPPEL ÉDUCATIF */}

        <section className="mt-8 rounded-2xl bg-[#e4d9ed] p-6 sm:p-8">

          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#493056]">

                <ShieldCheck className="h-6 w-6" />

              </div>

              <div>

                <h2 className="text-lg font-semibold">
                  Des ressources pour apprendre.
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[#493056]">
                  Ces ressources sont éducatives et ne remplacent
                  pas les politiques du milieu, les normes
                  professionnelles ou la validation par une
                  personne qualifiée.
                </p>

              </div>

            </div>

            <Link
              href="/generer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f]"
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

        </section>

      </div>

    </main>
  );
}