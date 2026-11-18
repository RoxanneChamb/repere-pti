
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import {
  Calculator,
  Crown,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Syringe,
  Droplets,
  FlaskConical,
  Activity,
  ClipboardCheck,
  Brain,
  GraduationCap,
  Target,
  Trophy,
  Clock,
  BookOpen,
  Lightbulb,
  ShieldCheck,
  Lock,
  RefreshCw,
  Loader2,
  CircleAlert,
  Minus,
  Plus,
  Heart,
  Play,
} from "lucide-react";

type Statut =
  | "chargement"
  | "premium"
  | "gratuit"
  | "deconnecte"
  | "erreur";

type Apercu = "pratique" | "examen" | "laboratoire";

const boutonPrincipal =
  "inline-flex items-center justify-center gap-3 rounded-2xl bg-violet-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-900";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-white px-5 py-3 text-sm font-bold text-violet-800 transition hover:bg-violet-50";

// =====================================================
// LES TROIS MODES D'APPRENTISSAGE
// =====================================================

const modes = [
  {
    id: "pratique" as Apercu,
    titre: "Je veux pratiquer",
    sousTitre: "À mon rythme",
    description:
      "Travaille les notions qui te donnent du fil à retordre, avec des indices et des corrections détaillées.",
    icon: Calculator,
    couleur: "bg-violet-100 text-violet-800",
  },
  {
    id: "examen" as Apercu,
    titre: "Je veux me tester",
    sousTitre: "Mode examen",
    description:
      "Mets tes connaissances à l'épreuve avec des examens de difficulté progressive et des cas cliniques complexes.",
    icon: ClipboardCheck,
    couleur: "bg-pink-100 text-pink-700",
  },
  {
    id: "laboratoire" as Apercu,
    titre: "Je veux manipuler",
    sousTitre: "Laboratoire virtuel",
    description:
      "Prépare des seringues, réalise des dilutions, compte les gouttes et programme une pompe virtuelle.",
    icon: FlaskConical,
    couleur: "bg-blue-100 text-blue-800",
  },
];

// =====================================================
// LES CINQ ATELIERS
// =====================================================

const ateliers = [
  {
    numero: "01",
    titre: "Comptage des gouttes IV",
    description:
      "Observe une véritable animation de gouttes et calcule le débit par minute.",
    icon: Droplets,
    couleur: "bg-blue-100 text-blue-700",
  },
  {
    numero: "02",
    titre: "Lecture de seringues",
    description:
      "Apprends à lire les graduations des seringues de différentes capacités, avec une option de zoom.",
    icon: Syringe,
    couleur: "bg-violet-100 text-violet-800",
  },
  {
    numero: "03",
    titre: "Préparation de seringues",
    description:
      "Analyse une prescription, lis l'étiquette du médicament et ajuste ton piston.",
    icon: Syringe,
    couleur: "bg-pink-100 text-pink-700",
  },
  {
    numero: "04",
    titre: "Pompe volumétrique",
    description:
      "Calcule le débit et programme les paramètres sur une pompe virtuelle.",
    icon: Activity,
    couleur: "bg-emerald-100 text-emerald-700",
  },
  {
    numero: "05",
    titre: "Dilution de médicaments",
    description:
      "Calcule la concentration, prélève la solution mère et ajoute le diluant.",
    icon: FlaskConical,
    couleur: "bg-amber-100 text-amber-700",
  },
];

// =====================================================
// LES QUATRE NIVEAUX
// =====================================================

const niveaux = [
  {
    numero: "01",
    titre: "Débutant",
    description: "Conversions, comprimés et médicaments liquides.",
    icon: GraduationCap,
    couleur: "bg-emerald-50 text-emerald-700",
  },
  {
    numero: "02",
    titre: "Intermédiaire",
    description: "Injectables, concentrations et reconstitution.",
    icon: Syringe,
    couleur: "bg-amber-50 text-amber-700",
  },
  {
    numero: "03",
    titre: "Avancé",
    description: "Débits, perfusions et calculs à plusieurs étapes.",
    icon: Droplets,
    couleur: "bg-violet-50 text-violet-700",
  },
  {
    numero: "04",
    titre: "Expert",
    description: "Pédiatrie, soins critiques et calculs complexes.",
    icon: Brain,
    couleur: "bg-pink-50 text-pink-700",
  },
];

// =====================================================
// ILLUSTRATION D'UNE SERINGUE
// =====================================================

function IllustrationSeringue() {
  const position = 55 + 230 * 0.6;

  return (
    <svg
      viewBox="0 0 210 365"
      className="mx-auto h-[260px] w-full sm:h-[320px]"
      role="img"
      aria-label="Illustration pédagogique d'une seringue de 3 mL contenant 1,8 mL"
    >
      {/* EMBOUT */}
      <rect
        x="108"
        y="8"
        width="14"
        height="24"
        rx="3"
        fill="#cbd5e1"
        stroke="#94a3b8"
      />

      <path
        d="M103 32 H127 V43 H103Z"
        fill="#e2e8f0"
        stroke="#94a3b8"
      />

      {/* CYLINDRE */}
      <rect
        x="78"
        y="43"
        width="74"
        height="255"
        rx="5"
        fill="#ffffff"
        stroke="#94a3b8"
        strokeWidth="2"
      />

      {/* LIQUIDE */}
      <rect
        x="81"
        y="55"
        width="68"
        height={position - 55}
        fill="#c4b5fd"
      />

      <rect
        x="86"
        y="55"
        width="8"
        height={position - 55}
        fill="#ffffff"
        opacity="0.4"
      />

      {/* PISTON */}
      <path
        d={`M115 ${position + 8} V${position + 22 + 230}`}
        stroke="#94a3b8"
        strokeWidth="12"
      />

      <path
        d={`M115 ${position + 8} V350`}
        stroke="#94a3b8"
        strokeWidth="12"
      />

      <rect
        x="81"
        y={position}
        width="68"
        height="8"
        rx="2"
        fill="#334155"
      />

      {/* GRADUATIONS */}
      {Array.from({ length: 31 }, (_, i) => {
        const y = 55 + (i * 230) / 30;
        const principale = i % 5 === 0;

        return (
          <g key={i}>
            <line
              x1={principale ? 51 : 65}
              x2="78"
              y1={y}
              y2={y}
              stroke="#334155"
              strokeWidth={principale ? 1.5 : 0.8}
            />

            {principale && (
              <text
                x="45"
                y={y + 3}
                textAnchor="end"
                fontSize="11"
                fontWeight="bold"
                fill="#475569"
              >
                {(i / 10).toLocaleString("fr-CA")}
              </text>
            )}
          </g>
        );
      })}

      {/* AILETTES */}
      <path
        d="M64 298 H166"
        stroke="#94a3b8"
        strokeWidth="7"
        strokeLinecap="round"
      />

      <path
        d="M80 350 H150"
        stroke="#94a3b8"
        strokeWidth="8"
        strokeLinecap="round"
      />

      <text
        x="163"
        y="50"
        fontSize="11"
        fontWeight="bold"
        fill="#64748b"
      >
        mL
      </text>

      {/* REPÈRE VISUEL */}
      <path
        d={`M153 ${position} H179`}
        stroke="#7c3aed"
        strokeDasharray="3 3"
        strokeWidth="1.5"
      />

      <circle
        cx="180"
        cy={position}
        r="3"
        fill="#7c3aed"
      />
    </svg>
  );
}

// =====================================================
// ILLUSTRATION D'UNE FIOLE
// =====================================================

function IllustrationFiole() {
  return (
    <svg
      viewBox="0 0 130 185"
      className="h-[135px] w-auto"
      role="img"
      aria-label="Fiole de médicament fictif"
    >
      <ellipse
        cx="65"
        cy="177"
        rx="43"
        ry="5"
        fill="#94a3b8"
        opacity="0.2"
      />

      <rect
        x="38"
        y="8"
        width="54"
        height="22"
        rx="5"
        fill="#8b5cf6"
      />

      <rect
        x="40"
        y="29"
        width="50"
        height="20"
        rx="3"
        fill="#94a3b8"
      />

      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={i}
          x1={44 + i * 6}
          x2={44 + i * 6}
          y1="32"
          y2="46"
          stroke="#e2e8f0"
        />
      ))}

      <path
        d="M43 49 H87 V60 L104 75 V160 Q104 172 92 172 H38 Q26 172 26 160 V75 L43 60Z"
        fill="#f8fafc"
        stroke="#94a3b8"
        strokeWidth="1.5"
      />

      <path
        d="M31 130 Q65 126 99 130 V159 Q99 167 91 167 H39 Q31 167 31 159Z"
        fill="#ddd6fe"
      />

      <path
        d="M34 77 V160"
        stroke="#ffffff"
        strokeWidth="5"
        opacity="0.8"
      />

      <rect
        x="26"
        y="82"
        width="78"
        height="66"
        fill="#ffffff"
        stroke="#cbd5e1"
      />

      <rect
        x="26"
        y="82"
        width="78"
        height="13"
        fill="#334155"
      />

      <text
        x="65"
        y="91"
        textAnchor="middle"
        fontSize="7"
        fontWeight="bold"
        fill="white"
      >
        REPÈRE LAB
      </text>

      <text
        x="65"
        y="111"
        textAnchor="middle"
        fontSize="9"
        fontWeight="bold"
        fill="#0f172a"
      >
        Médicament X
      </text>

      <text
        x="65"
        y="124"
        textAnchor="middle"
        fontSize="8"
        fill="#475569"
      >
        Fiole fictive
      </text>

      <rect
        x="26"
        y="137"
        width="78"
        height="11"
        fill="#8b5cf6"
      />

      <text
        x="65"
        y="145"
        textAnchor="middle"
        fontSize="6"
        fontWeight="bold"
        fill="white"
      >
        SIMULATION
      </text>
    </svg>
  );
}

// =====================================================
// APERÇU DU LABORATOIRE
// =====================================================

function ApercuLaboratoire() {
  return (
    <div className="overflow-hidden rounded-[30px] border border-violet-100 bg-white p-4 shadow-xl shadow-violet-100/50 sm:p-6">

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-violet-700">
          <FlaskConical className="h-4 w-4" />
          Repère Lab
        </span>

        <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-2 text-[10px] font-bold text-slate-500">
          <Lock className="h-3 w-3" />
          Aperçu
        </span>
      </div>

      <h3 className="mt-4 text-xl font-black text-slate-950">
        Ajuste ton piston
      </h3>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        Préparation virtuelle d'une seringue
      </p>

      <div className="mt-5 grid grid-cols-2 items-center gap-3">

        <div className="rounded-[24px] bg-gradient-to-b from-violet-50 via-white to-pink-50 p-2">

          <div className="flex items-center justify-center gap-2">
            <span className="rounded-lg bg-white p-2 text-violet-700">
              <Minus className="h-3 w-3" />
            </span>

            <span className="text-[10px] font-black text-violet-700">
              100 %
            </span>

            <span className="rounded-lg bg-white p-2 text-violet-700">
              <Plus className="h-3 w-3" />
            </span>
          </div>

          <IllustrationSeringue />

          <p className="text-center text-[10px] font-black uppercase tracking-wide text-violet-700">
            Seringue 3 mL
          </p>

        </div>

        <div className="min-w-0">

          <IllustrationFiole />

          <p className="mt-3 text-xs font-bold text-slate-500">
            Volume illustré
          </p>

          <p className="mt-2 text-4xl font-black text-violet-800">
            1,8
            <span className="ml-1 text-lg">mL</span>
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="flex justify-center rounded-xl border border-violet-100 bg-violet-50 p-3 text-violet-700">
              <Minus className="h-5 w-5" />
            </div>

            <div className="flex justify-center rounded-xl bg-violet-800 p-3 text-white">
              <Plus className="h-5 w-5" />
            </div>
          </div>

          <div className="relative mt-5 h-2 rounded-full bg-violet-100">
            <div
              className="h-full w-[60%] rounded-full bg-violet-600"
            />

            <div className="absolute left-[60%] top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-violet-700 shadow" />
          </div>

          <div className="mt-3 flex justify-between text-[10px] font-bold text-slate-400">
            <span>0 mL</span>
            <span>3 mL</span>
          </div>

          <div className="mt-4 rounded-xl bg-violet-50 p-3">
            <p className="text-[10px] font-bold text-violet-700">
              Remplissage
            </p>

            <p className="mt-1 text-lg font-black text-violet-800">
              60 %
            </p>
          </div>

        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-slate-50 p-3 text-center text-xs text-slate-500">
        <Lock className="h-4 w-4 shrink-0" />
        Illustration du simulateur disponible avec Premium.
      </div>

    </div>
  );
}

// =====================================================
// APERÇU DU MODE PRATIQUE
// =====================================================

function ApercuPratique() {
  return (
    <div className="rounded-[30px] border border-violet-100 bg-white p-5 shadow-xl shadow-violet-100/50 md:p-7">

      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-violet-100 px-3 py-2 text-[10px] font-black uppercase text-violet-800">
          Calculs de médicaments
        </span>

        <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
          <Lock className="h-3 w-3" />
          Aperçu
        </span>
      </div>

      <div className="mt-5 rounded-[24px] bg-gradient-to-br from-violet-50 to-pink-50 p-5">

        <BookOpen className="h-7 w-7 text-violet-800" />

        <p className="mt-4 text-xs font-black uppercase tracking-widest text-violet-700">
          Situation clinique simulée
        </p>

        <h3 className="mt-3 text-xl font-black leading-8 text-slate-900">
          Quelle quantité de médicament dois-tu prélever ?
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Analyse la prescription et la concentration disponible,
          puis calcule le volume demandé.
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex-1 rounded-2xl border border-violet-100 bg-white px-4 py-4 text-sm font-semibold text-slate-400">
            Ta réponse...
          </div>

          <span className="font-black text-violet-800">
            mL
          </span>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-violet-800 p-4 text-sm font-bold text-white">
          <Lock className="h-4 w-4" />
          Valider ma réponse
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-violet-700">
          <Lightbulb className="h-4 w-4" />
          J'ai besoin d'un indice
        </div>

      </div>

      <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">

        <p className="flex items-center gap-2 text-sm font-black text-emerald-800">
          <CheckCircle className="h-5 w-5" />
          Apprends de chaque réponse
        </p>

        <p className="mt-2 text-xs leading-5 text-emerald-800">
          Chaque exercice comprend une formule, une démarche
          de résolution et une correction expliquée.
        </p>

      </div>

    </div>
  );
}

// =====================================================
// APERÇU DU MODE EXAMEN
// =====================================================

function ApercuExamen() {
  return (
    <div className="rounded-[30px] border border-violet-100 bg-white p-5 shadow-xl shadow-violet-100/50 md:p-7">

      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-violet-700">
          <ClipboardCheck className="h-4 w-4" />
          Mode examen
        </span>

        <span className="flex items-center gap-1 text-xs font-bold text-slate-400">
          <Lock className="h-3 w-3" />
          Aperçu
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-violet-50 p-4">

        <div>
          <p className="text-xs font-bold text-slate-500">
            Exemple de progression
          </p>

          <p className="mt-1 text-lg font-black text-violet-800">
            12 / 20 questions
          </p>
        </div>

        <div className="flex items-center gap-2 font-black text-violet-800">
          <Clock className="h-5 w-5" />
          18:42
        </div>

      </div>

      <div className="mt-3 h-2 rounded-full bg-violet-100">
        <div className="h-full w-[60%] rounded-full bg-violet-700" />
      </div>

      <div className="mt-5 rounded-[24px] bg-gradient-to-br from-violet-50 to-pink-50 p-5">

        <span className="rounded-full bg-pink-100 px-3 py-2 text-[10px] font-black uppercase text-pink-700">
          Niveau expert
        </span>

        <h3 className="mt-4 text-lg font-black leading-7 text-slate-900">
          Cas clinique complexe
        </h3>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          Conversion du poids, calcul de concentration,
          posologie et débit de perfusion : combines-tu
          correctement toutes les étapes ?
        </p>

      </div>

      <p className="mt-5 text-xs font-black uppercase tracking-wide text-slate-500">
        Navigation de l'examen
      </p>

      <div className="mt-3 grid grid-cols-5 gap-2">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className={`relative flex aspect-square items-center justify-center rounded-xl border text-sm font-black ${
              i === 12
                ? "border-violet-800 bg-violet-800 text-white"
                : i < 12
                  ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                  : "border-slate-100 bg-slate-50 text-slate-400"
            }`}
          >
            {i + 1}

            {i === 8 && (
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-400" />
            )}
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Examens personnalisables et corrections accessibles
        après la remise.
      </p>

    </div>
  );
}

// =====================================================
// VITRINE PREMIUM
// =====================================================

function VitrinePremium({
  connecte,
  actualiser,
}: {
  connecte: boolean;
  actualiser: () => void;
}) {
  const [apercu, setApercu] =
    useState<Apercu>("laboratoire");

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8fd] text-slate-900">

      <div className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">

        {/* DÉCOR D'ARRIÈRE-PLAN */}
        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-200/50 blur-3xl" />

        <div className="pointer-events-none absolute -left-40 top-[500px] h-[400px] w-[400px] rounded-full bg-pink-100/70 blur-3xl" />

        <div className="relative z-10">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition hover:text-violet-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'accueil
          </Link>

          {/* ========================================= */}
          {/* HERO PRINCIPAL */}
          {/* ========================================= */}

          <section className="relative mt-6 overflow-hidden rounded-[40px] border border-white bg-gradient-to-br from-white via-violet-50/70 to-pink-50/80 p-6 shadow-xl shadow-violet-100/60 md:p-10 xl:p-12">

            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">

              {/* TEXTE PRINCIPAL */}

              <div>

                <div className="flex flex-wrap items-center gap-2">

                  <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-700">
                    <Calculator className="h-4 w-4" />
                    Repère Calculs
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-black text-amber-800">
                    <Crown className="h-4 w-4 text-amber-500" />
                    Premium
                  </span>

                </div>

                <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight text-slate-950 sm:text-5xl xl:text-6xl">

                  Et si les calculs de médicaments devenaient

                  <span className="mt-2 block bg-gradient-to-r from-violet-800 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    ta force ?
                  </span>

                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                  Fini de chercher des exercices un peu partout.
                  Retrouve tout ce dont tu as besoin pour pratiquer
                  tes calculs, comprendre tes erreurs et gagner
                  en confiance avant ton prochain stage.
                </p>

                <div className="mt-6 space-y-3">

                  {[
                    "Des exercices adaptés à ton niveau",
                    "Des situations inspirées de la pratique infirmière",
                    "Du matériel virtuel que tu peux manipuler",
                    "Des corrections pour comprendre, pas seulement mémoriser",
                  ].map((texte) => (
                    <div
                      key={texte}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />

                      <p className="text-sm font-semibold leading-6 text-slate-700">
                        {texte}
                      </p>
                    </div>
                  ))}

                </div>

                {/* APPELS À L'ACTION */}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

                  <Link
                    href="/premium"
                    className={boutonPrincipal}
                  >
                    <Crown className="h-5 w-5 text-amber-300" />
                    Débloquer Repère Calculs
                    <ArrowRight className="h-5 w-5" />
                  </Link>

                  {!connecte && (
                    <Link
                      href="/login"
                      className={boutonSecondaire}
                    >
                      Me connecter
                    </Link>
                  )}

                </div>

                <p className="mt-4 text-xs leading-5 text-slate-500">
                  Inclus dans ton abonnement Repère PTI Premium.
                </p>

              </div>

              {/* VISUEL PRINCIPAL */}

              <div className="relative min-w-0">

                <div className="absolute -right-3 -top-3 z-10 flex items-center gap-2 rounded-2xl border border-white bg-white px-4 py-3 shadow-lg shadow-violet-100">

                  <Sparkles className="h-5 w-5 text-pink-500" />

                  <p className="text-xs font-black text-violet-800">
                    Apprends autrement !
                  </p>

                </div>

                <ApercuLaboratoire />

              </div>

            </div>

          </section>

          {/* ========================================= */}
          {/* CHIFFRES CLÉS */}
          {/* ========================================= */}

          <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">

            {[
              {
                valeur: "4",
                titre: "Niveaux de difficulté",
                icon: GraduationCap,
              },
              {
                valeur: "5",
                titre: "Ateliers interactifs",
                icon: FlaskConical,
              },
              {
                valeur: "10 à 30",
                titre: "Questions par examen",
                icon: ClipboardCheck,
              },
              {
                valeur: "∞",
                titre: "Exercices renouvelables",
                icon: Sparkles,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.titre}
                  className="rounded-[28px] border border-white bg-white/90 p-5 text-center shadow-sm md:p-7"
                >
                  <Icon className="mx-auto h-6 w-6 text-violet-600" />

                  <p className="mt-3 text-3xl font-black text-violet-800 md:text-4xl">
                    {item.valeur}
                  </p>

                  <p className="mt-2 text-xs font-semibold text-slate-500">
                    {item.titre}
                  </p>
                </div>
              );
            })}

          </section>

          {/* ========================================= */}
          {/* TROIS FAÇONS DE PRATIQUER */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-xs font-black uppercase tracking-[0.2em] text-violet-700">
                À chacun sa façon d'apprendre
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                Aujourd'hui, de quoi as-tu besoin ?
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500 md:text-base">
                Que tu prépares un examen demain matin ou que
                tu souhaites simplement revoir les bases,
                choisis la méthode qui te convient.
              </p>

            </div>

            {/* SÉLECTION DES APERÇUS */}

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {modes.map((item) => {
                const Icon = item.icon;
                const actif = apercu === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setApercu(item.id)}
                    aria-pressed={actif}
                    className={`group relative rounded-[30px] border p-6 text-left transition duration-300 ${
                      actif
                        ? "border-violet-400 bg-white shadow-xl shadow-violet-100 ring-2 ring-violet-200"
                        : "border-white bg-white/85 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
                    }`}
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.couleur}`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>

                      {actif ? (
                        <CheckCircle className="h-5 w-5 text-violet-700" />
                      ) : (
                        <ArrowRight className="h-5 w-5 text-slate-300 transition group-hover:text-violet-700" />
                      )}

                    </div>

                    <p className="mt-5 text-xs font-black uppercase tracking-widest text-slate-400">
                      {item.sousTitre}
                    </p>

                    <h3 className="mt-2 text-xl font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <p className="mt-5 flex items-center gap-2 text-xs font-black text-violet-700">
                      <Play className="h-3 w-3" />
                      Voir l'aperçu
                    </p>

                  </button>
                );
              })}

            </div>

            {/* APERÇU SÉLECTIONNÉ */}

            <div className="mt-5 rounded-[36px] border border-white bg-gradient-to-br from-violet-100/60 via-white to-pink-50 p-5 md:p-9">

              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

                {/* APERÇU PRATIQUE */}

                {apercu === "pratique" && (
                  <>
                    <div>

                      <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase text-violet-700">
                        Mode pratique
                      </span>

                      <h3 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                        Un calcul à la fois.
                        <span className="block text-violet-700">
                          À ton rythme.
                        </span>
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        Tu bloques toujours sur les mêmes notions ?
                        Choisis précisément ce que tu souhaites travailler.
                        Recommence autant de fois que nécessaire avec
                        de nouvelles valeurs.
                      </p>

                      <div className="mt-6 space-y-3">
                        {[
                          "Exercices générés aléatoirement",
                          "Choix des catégories",
                          "Indices lorsque tu bloques",
                          "Corrections étape par étape",
                          "Statistiques pendant ta session",
                        ].map((texte) => (
                          <p
                            key={texte}
                            className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                          >
                            <CheckCircle className="h-5 w-5 shrink-0 text-violet-600" />
                            {texte}
                          </p>
                        ))}
                      </div>

                      <Link
                        href="/premium"
                        className={`${boutonPrincipal} mt-7`}
                      >
                        <Crown className="h-4 w-4 text-amber-300" />
                        Commencer à pratiquer
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                    </div>

                    <ApercuPratique />
                  </>
                )}

                {/* APERÇU EXAMEN */}

                {apercu === "examen" && (
                  <>
                    <div>

                      <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase text-pink-700">
                        Mode examen
                      </span>

                      <h3 className="mt-5 text-3xl font-black leading-tight text-slate-950">
                        Es-tu prête pour
                        <span className="block text-violet-700">
                          ton prochain examen ?
                        </span>
                      </h3>

                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        Mets-toi en situation d'évaluation.
                        Choisis ton niveau, ton nombre de questions
                        et le temps dont tu disposes.
                      </p>

                      <div className="mt-6 space-y-3">
                        {[
                          "Examens de 10, 20 ou 30 questions",
                          "Chronomètre facultatif",
                          "Situations cliniques complexes",
                          "Questions à marquer pour y revenir",
                          "Résultats et corrections par catégorie",
                        ].map((texte) => (
                          <p
                            key={texte}
                            className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                          >
                            <CheckCircle className="h-5 w-5 shrink-0 text-violet-600" />
                            {texte}
                          </p>
                        ))}
                      </div>

                      <Link
                        href="/premium"
                        className={`${boutonPrincipal} mt-7`}
                      >
                        <Crown className="h-4 w-4 text-amber-300" />
                        Me mettre au défi
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                    </div>

                    <ApercuExamen />
                  </>
                )}

                {/* APERÇU LABORATOIRE */}

                {apercu === "laboratoire" && (
                  <>
                    <div>

                      <span className="rounded-full bg-white px-4 py-2 text-xs font-black uppercase text-violet-700">
                        Laboratoire virtuel
                      </span>

                      <h3 className="mt-5 text-3xl font-black leading-tight text-slate-950">

                        Ton laboratoire.

                        <span className="block text-violet-700">
                          Même dans ton salon.
                        </span>

                      </h3>

                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        Parce que regarder des formules pendant
                        des heures n'est pas toujours la meilleure
                        façon d'apprendre.
                      </p>

                      <p className="mt-3 text-sm leading-7 text-slate-600">
                        Dans le laboratoire virtuel, tu peux observer
                        le matériel, manipuler les seringues et
                        reproduire les étapes de préparation d'un
                        médicament simulé.
                      </p>

                      <div className="mt-6 space-y-3">
                        {[
                          "Seringues de 1, 3, 5 et 10 mL",
                          "Graduations avec zoom",
                          "Prescriptions et fioles illustrées",
                          "Chambre compte-gouttes animée",
                          "Pompe et dilutions virtuelles",
                        ].map((texte) => (
                          <p
                            key={texte}
                            className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                          >
                            <CheckCircle className="h-5 w-5 shrink-0 text-violet-600" />
                            {texte}
                          </p>
                        ))}
                      </div>

                      <Link
                        href="/premium"
                        className={`${boutonPrincipal} mt-7`}
                      >
                        <Crown className="h-4 w-4 text-amber-300" />
                        Entrer dans le laboratoire
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                    </div>

                    <ApercuLaboratoire />
                  </>
                )}

              </div>

            </div>

          </section>

          {/* ========================================= */}
          {/* CINQ ATELIERS INTERACTIFS */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">

            <div className="flex flex-wrap items-end justify-between gap-4">

              <div>
                <p className="text-xs font-black uppercase tracking-widest text-violet-700">
                  Repère Lab
                </p>

                <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                  Cinq ateliers. Des défis à relever.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                  Explore le matériel que tu retrouveras
                  dans tes laboratoires et tes stages.
                </p>
              </div>

              <span className="flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-4 py-2 text-xs font-black text-amber-800">
                <Crown className="h-4 w-4 text-amber-500" />
                Inclus avec Premium
              </span>

            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">

              {ateliers.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.numero}
                    className="group flex flex-col rounded-[30px] border border-white bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100"
                  >

                    <div className="flex items-start justify-between">

                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.couleur}`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>

                      <Lock className="h-4 w-4 text-slate-300" />

                    </div>

                    <p className="mt-5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Atelier {item.numero}
                    </p>

                    <h3 className="mt-2 text-lg font-black leading-6 text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 flex-1 text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <Link
                      href="/premium"
                      className="mt-5 flex items-center justify-between rounded-xl bg-violet-50 px-3 py-3 text-xs font-black text-violet-800 transition hover:bg-violet-100"
                    >
                      Découvrir
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                  </div>
                );
              })}

            </div>

          </section>

          {/* ========================================= */}
          {/* NIVEAUX DE DIFFICULTÉ */}
          {/* ========================================= */}

          <section className="mt-14 rounded-[36px] border border-white bg-white/85 p-6 shadow-sm md:mt-20 md:p-10">

            <p className="text-xs font-black uppercase tracking-widest text-violet-700">
              Une progression adaptée à toi
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
              De tes premiers calculs aux soins critiques.
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
              Que tu sois à ta première session ou à quelques
              semaines de terminer ta formation, il y a toujours
              une nouvelle compétence à travailler.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {niveaux.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.numero}
                    className="rounded-[26px] border border-slate-100 bg-slate-50/60 p-5"
                  >

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.couleur}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <p className="mt-4 text-xs font-black uppercase tracking-widest text-slate-400">
                      Niveau {item.numero}
                    </p>

                    <h3 className="mt-2 text-lg font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>

                    <div className="mt-5 flex gap-1">
                      {Array.from({ length: 4 }, (_, i) => (
                        <span
                          key={i}
                          className={`h-2 flex-1 rounded-full ${
                            i <= index
                              ? "bg-violet-500"
                              : "bg-violet-100"
                          }`}
                        />
                      ))}
                    </div>

                  </div>
                );
              })}

            </div>

          </section>

          {/* ========================================= */}
          {/* CAS CLINIQUES COMPLEXES */}
          {/* ========================================= */}

          <section className="relative mt-14 overflow-hidden rounded-[36px] bg-[#24143e] p-6 text-white md:mt-20 md:p-10">

            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

              <div>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-200">
                  <Brain className="h-4 w-4" />
                  Cas cliniques complexes
                </span>

                <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">

                  Plus qu'une simple règle de trois.

                </h2>

                <p className="mt-5 text-sm leading-7 text-violet-100/80">

                  Les calculs en soins infirmiers ne se présentent
                  pas toujours sous la forme d'une équation toute
                  prête. Apprends à analyser une situation,
                  repérer les données importantes et combiner
                  plusieurs étapes de calcul.

                </p>

                <Link
                  href="/premium"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-black text-violet-900 transition hover:-translate-y-0.5 hover:bg-violet-100"
                >
                  Relever le défi
                  <ArrowRight className="h-5 w-5" />
                </Link>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  {
                    titre: "Pédiatrie",
                    description: "Posologie selon le poids",
                    icon: Heart,
                  },
                  {
                    titre: "Néonatalogie",
                    description: "Petits volumes et précision",
                    icon: Target,
                  },
                  {
                    titre: "Soins critiques",
                    description: "Perfusions complexes",
                    icon: Activity,
                  },
                  {
                    titre: "Dilutions",
                    description: "Concentrations finales",
                    icon: FlaskConical,
                  },
                  {
                    titre: "Médicaments",
                    description: "Calculs en plusieurs étapes",
                    icon: Syringe,
                  },
                  {
                    titre: "Débits",
                    description: "Conversions et perfusions",
                    icon: Droplets,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.titre}
                      className="rounded-[24px] border border-white/10 bg-white/10 p-4 backdrop-blur"
                    >

                      <Icon className="h-6 w-6 text-violet-300" />

                      <p className="mt-3 text-sm font-black text-white">
                        {item.titre}
                      </p>

                      <p className="mt-2 text-xs leading-5 text-violet-200">
                        {item.description}
                      </p>

                    </div>
                  );
                })}

              </div>

            </div>

          </section>

          {/* ========================================= */}
          {/* SECTION MOTIVATION */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">

            <div className="mx-auto max-w-3xl text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-pink-100 text-pink-600">
                <Heart className="h-8 w-8" />
              </div>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
                Tu n'as pas besoin d'être bonne en maths
                pour devenir bonne en calculs de médicaments.
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Tu as besoin d'une méthode, de pratique et d'un
                environnement dans lequel tu peux te tromper,
                comprendre et recommencer sans pression.
              </p>

            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {[
                {
                  icon: Lightbulb,
                  titre: "Comprendre",
                  description:
                    "Découvre la logique derrière les formules et les étapes de résolution.",
                },
                {
                  icon: RefreshCw,
                  titre: "Recommencer",
                  description:
                    "Pratique autant de fois que tu le souhaites, avec de nouvelles questions.",
                },
                {
                  icon: Trophy,
                  titre: "Gagner en confiance",
                  description:
                    "Observe ta progression et identifie les notions que tu maîtrises de mieux en mieux.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.titre}
                    className="rounded-[28px] border border-white bg-white p-6 text-center shadow-sm"
                  >

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
                      <Icon className="h-6 w-6" />
                    </div>

                    <h3 className="mt-4 text-lg font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </section>

          {/* ========================================= */}
          {/* DERNIÈRE SECTION PREMIUM */}
          {/* ========================================= */}

          <section className="relative mt-14 overflow-hidden rounded-[36px] border border-white bg-gradient-to-br from-violet-100 via-white to-pink-100 p-7 shadow-xl shadow-violet-100/60 md:mt-20 md:p-12">

            <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-purple-200/50 blur-3xl" />

            <div className="relative mx-auto max-w-3xl text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-white shadow-lg shadow-violet-100">
                <Crown className="h-8 w-8 text-amber-500" />
              </div>

              <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-violet-700">
                Repère PTI Premium
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
                Fais de ton prochain stage
                <span className="mt-2 block text-violet-700">
                  un nouveau départ.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
                Débloque l'ensemble de Repère Calculs et retrouve
                tes exercices, tes examens et ton laboratoire
                virtuel dans un seul espace.
              </p>

              <div className="mx-auto mt-7 grid max-w-xl gap-3 text-left sm:grid-cols-2">

                {[
                  "Exercices illimités",
                  "Quatre niveaux de difficulté",
                  "Examens personnalisables",
                  "Cas cliniques complexes",
                  "Cinq ateliers interactifs",
                  "Corrections détaillées",
                ].map((texte) => (
                  <div
                    key={texte}
                    className="flex items-center gap-3 rounded-xl bg-white/70 p-3"
                  >
                    <CheckCircle className="h-5 w-5 shrink-0 text-violet-600" />

                    <p className="text-sm font-bold text-slate-700">
                      {texte}
                    </p>
                  </div>
                ))}

              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-3">

                <Link
                  href="/premium"
                  className={boutonPrincipal}
                >
                  <Crown className="h-5 w-5 text-amber-300" />
                  Je veux commencer
                  <ArrowRight className="h-5 w-5" />
                </Link>

                {!connecte && (
                  <Link
                    href="/login"
                    className={boutonSecondaire}
                  >
                    J'ai déjà un compte
                  </Link>
                )}

              </div>

              <p className="mt-5 text-xs leading-6 text-slate-500">
                L'accès à Repère Calculs est réservé aux membres
                Premium de Repère PTI.
              </p>

              {connecte && (
                <button
                  type="button"
                  onClick={actualiser}
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-violet-700 hover:underline"
                >
                  <RefreshCw className="h-3 w-3" />
                  Déjà Premium ? Actualiser mon accès
                </button>
              )}

            </div>

          </section>

          {/* ========================================= */}
          {/* QUESTIONS FRÉQUENTES */}
          {/* ========================================= */}

          <section className="mx-auto mt-14 max-w-3xl md:mt-20">

            <h2 className="text-center text-2xl font-black text-slate-950">
              Quelques questions ?
            </h2>

            <div className="mt-6 space-y-3">

              {[
                {
                  question:
                    "Est-ce que Repère Calculs convient aux débutantes ?",
                  reponse:
                    "Oui. Le niveau débutant permet de revoir les conversions, les comprimés et les médicaments liquides avant de passer aux concentrations, aux injectables et aux calculs plus complexes.",
                },
                {
                  question:
                    "Est-ce que les exercices se répètent toujours ?",
                  reponse:
                    "Les exercices utilisent des modèles dont les valeurs sont générées aléatoirement. Tu peux ainsi refaire les mêmes types de calculs avec des données différentes.",
                },
                {
                  question:
                    "Puis-je pratiquer sans chronomètre ?",
                  reponse:
                    "Oui. Le mode pratique te permet d'avancer à ton rythme. Dans le mode examen, tu peux également choisir une durée ou travailler sans limite de temps.",
                },
                {
                  question:
                    "Est-ce que le laboratoire virtuel est inclus ?",
                  reponse:
                    "Oui. Les cinq ateliers de simulation, les exercices de calcul et le mode examen sont inclus dans l'accès Premium de Repère PTI.",
                },
                {
                  question:
                    "Est-ce que je peux utiliser Repère Calculs sur mon téléphone ?",
                  reponse:
                    "L'interface est conçue pour s'adapter aux ordinateurs, aux tablettes et aux téléphones. Un écran plus grand peut toutefois être plus confortable pour observer les graduations.",
                },
              ].map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-violet-100 bg-white p-5"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-black text-slate-800">

                    {item.question}

                    <Plus className="h-5 w-5 shrink-0 text-violet-700 transition group-open:rotate-45" />

                  </summary>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.reponse}
                  </p>

                </details>
              ))}

            </div>

          </section>

          {/* ========================================= */}
          {/* AVERTISSEMENT */}
          {/* ========================================= */}

          <section className="mt-12 rounded-[28px] border border-violet-100 bg-violet-50/80 p-5 md:p-6">

            <div className="flex items-start gap-4">

              <ShieldCheck className="h-6 w-6 shrink-0 text-violet-700" />

              <div>

                <p className="text-sm font-black text-violet-800">
                  Conçu pour apprendre.
                </p>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Repère Calculs est un outil pédagogique indépendant
                  destiné à l'entraînement en soins infirmiers.
                  Les situations cliniques sont simulées. Les aperçus
                  présentés sur cette page sont illustratifs.
                  L'outil ne remplace pas l'enseignement, les protocoles,
                  les monographies, le jugement clinique ni les
                  vérifications requises lors de l'administration
                  réelle d'un médicament.
                </p>

              </div>

            </div>

          </section>

        </div>

      </div>

    </main>
  );
}

// =====================================================
// ÉCRAN DE CHARGEMENT
// =====================================================

function ChargementPremium() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#fbf8fd] px-4">

      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-white shadow-xl shadow-violet-100">

          <Loader2 className="h-9 w-9 animate-spin text-violet-700" />

        </div>

        <h2 className="mt-6 text-xl font-black text-slate-900">
          Préparation de ton espace...
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          Vérification de ton accès à Repère Calculs.
        </p>

      </div>

    </main>
  );
}

// =====================================================
// ÉCRAN D'ERREUR
// =====================================================

function ErreurPremium({
  recommencer,
}: {
  recommencer: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#fbf8fd] px-4">

      <div className="w-full max-w-lg rounded-[36px] border border-violet-100 bg-white p-8 text-center shadow-xl shadow-violet-100">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-800">
          <CircleAlert className="h-8 w-8" />
        </div>

        <h2 className="mt-5 text-2xl font-black text-slate-950">
          Petit problème de connexion
        </h2>

        <p className="mt-4 text-sm leading-7 text-slate-600">
          Nous n'avons pas réussi à vérifier ton accès Premium.
          Cela ne signifie pas que ton abonnement est inactif.
          Réessaie la vérification.
        </p>

        <button
          type="button"
          onClick={recommencer}
          className={`${boutonPrincipal} mt-6 w-full`}
        >
          <RefreshCw className="h-5 w-5" />
          Réessayer
        </button>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l'accueil
        </Link>

      </div>

    </main>
  );
}

// =====================================================
// LAYOUT PRINCIPAL — PROTECTION PREMIUM
// =====================================================

export default function CalculsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [statut, setStatut] =
    useState<Statut>("chargement");

  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let actif = true;
    let requete = 0;
    let utilisateurCourant: string | null = null;
    let minuterie: number | undefined;

    // VÉRIFICATION DE L'ABONNEMENT

    async function verifierPremium() {
      const idRequete = ++requete;

      const estActuelle = () =>
        actif && idRequete === requete;

      try {
        // Vérifier si une session existe.

        const {
          data: sessionData,
          error: sessionError,
        } = await supabase.auth.getSession();

        if (!estActuelle()) return;

        if (sessionError) {
          setStatut("erreur");
          return;
        }

        if (!sessionData.session) {
          utilisateurCourant = null;
          setStatut("deconnecte");
          return;
        }

        // Vérifier l'utilisateur auprès de Supabase.

        const {
          data: userData,
          error: userError,
        } = await supabase.auth.getUser();

        if (!estActuelle()) return;

        if (userError) {
          if (userError.name === "AuthSessionMissingError") {
            utilisateurCourant = null;
            setStatut("deconnecte");
          } else {
            setStatut("erreur");
          }

          return;
        }

        const user = userData.user;

        if (!user) {
          utilisateurCourant = null;
          setStatut("deconnecte");
          return;
        }

        utilisateurCourant = user.id;

        // Vérifier le statut Premium du profil.

        const {
          data: profile,
          error: profileError,
        } = await supabase
          .from("profiles")
          .select("premium")
          .eq("id", user.id)
          .maybeSingle();

        if (!estActuelle()) return;

        if (profileError || !profile) {
          console.error(
            "Impossible de vérifier le profil Premium.",
            profileError
          );

          setStatut("erreur");
          return;
        }

        setStatut(
          profile.premium === true
            ? "premium"
            : "gratuit"
        );

      } catch (error) {

        console.error(
          "Erreur de vérification Premium :",
          error
        );

        if (estActuelle()) {
          setStatut("erreur");
        }

      }
    }

    // Vérification initiale.

    void verifierPremium();

    // Actualisation lorsque l'utilisateur revient
    // sur la page, par exemple après un abonnement.

    const verifierAuRetour = () => {
      void verifierPremium();
    };

    window.addEventListener(
      "focus",
      verifierAuRetour
    );

    // Écouter les changements de connexion.

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {

        if (!actif) return;

        if (event === "INITIAL_SESSION") return;

        if (event === "TOKEN_REFRESHED") return;

        // Invalider toute ancienne vérification.

        requete++;

        if (minuterie !== undefined) {
          window.clearTimeout(minuterie);
        }

        if (event === "SIGNED_OUT" || !session) {

          utilisateurCourant = null;
          setStatut("deconnecte");

          return;
        }

        // En cas de changement de compte,
        // masquer immédiatement le contenu protégé.

        if (session.user.id !== utilisateurCourant) {
          setStatut("chargement");
        }

        // Exécuter la vérification en dehors
        // du callback d'authentification Supabase.

        minuterie = window.setTimeout(() => {
          void verifierPremium();
        }, 0);

      }
    );

    return () => {

      actif = false;
      requete++;

      if (minuterie !== undefined) {
        window.clearTimeout(minuterie);
      }

      subscription.unsubscribe();

      window.removeEventListener(
        "focus",
        verifierAuRetour
      );

    };

  }, [revision]);

  // Actualisation manuelle.

  function actualiser() {
    setStatut("chargement");
    setRevision((n) => n + 1);
  }

  // =============================================
  // AFFICHAGE SELON LE STATUT
  // =============================================

  if (statut === "chargement") {
    return <ChargementPremium />;
  }

  if (statut === "erreur") {
    return (
      <ErreurPremium
        recommencer={actualiser}
      />
    );
  }

  // Uniquement les abonnés Premium accèdent
  // aux véritables exercices et simulateurs.

  if (statut === "premium") {
    return <>{children}</>;
  }

  // Les non-abonnés voient la nouvelle vitrine.

  return (
    <VitrinePremium
      connecte={statut === "gratuit"}
      actualiser={actualiser}
    />
  );
}