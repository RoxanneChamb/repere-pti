
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import {
  Check,
  CheckCircle,
  Sparkles,
  Crown,
  FileText,
  Brain,
  Lock,
  Infinity,
  Download,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Settings,
  XCircle,
  Target,
  Calculator,
  Syringe,
  Droplets,
  FlaskConical,
  Activity,
  ClipboardCheck,
  GraduationCap,
  Heart,
  Clock,
  Trophy,
  BookOpen,
  Plus,
  Loader2,
  RefreshCw,
  CircleAlert,
  Stethoscope,
  Zap,
} from "lucide-react";

// =====================================================
// STYLES COMMUNS
// =====================================================

const boutonPrincipal =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-900 disabled:cursor-not-allowed disabled:opacity-50";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-white px-5 py-4 text-sm font-bold text-violet-800 transition hover:bg-violet-50 disabled:opacity-50";

const carte =
  "rounded-[30px] border border-white bg-white/90 p-6 shadow-sm";

const titreSection =
  "text-xs font-black uppercase tracking-[0.18em] text-violet-700";

type Statut = "chargement" | "gratuit" | "premium" | "deconnecte" | "erreur";

// =====================================================
// FONCTIONNALITÉS PREMIUM
// =====================================================

const fonctionnalites = [
  {
    titre: "PTI illimités",
    description:
      "Développe ton raisonnement clinique, structure tes constats et travaille tes directives infirmières sans limite.",
    icon: FileText,
    couleur: "bg-violet-100 text-violet-800",
    etiquette: "Raisonnement clinique",
  },
  {
    titre: "Quiz cliniques illimités",
    description:
      "Révise tes connaissances avec des situations cliniques et des questions qui stimulent ta réflexion.",
    icon: Brain,
    couleur: "bg-pink-100 text-pink-700",
    etiquette: "Révision",
  },
  {
    titre: "Quiz par spécialité",
    description:
      "Périnatalité, urgence, santé mentale, cardiologie, respiratoire et plus encore.",
    icon: Stethoscope,
    couleur: "bg-blue-100 text-blue-700",
    etiquette: "Apprentissage ciblé",
  },
  {
    titre: "Cas cliniques complexes",
    description:
      "Travaille les priorités, les risques, la surveillance avancée et la détérioration clinique.",
    icon: Target,
    couleur: "bg-amber-100 text-amber-700",
    etiquette: "Raisonnement avancé",
  },
  {
    titre: "Export PDF",
    description:
      "Télécharge tes PTI dans un format professionnel pour les conserver et les relire.",
    icon: Download,
    couleur: "bg-emerald-100 text-emerald-700",
    etiquette: "Organisation",
  },
  {
    titre: "Historique complet",
    description:
      "Retrouve tes PTI précédents pour revoir ton travail et poursuivre ton apprentissage.",
    icon: BookOpen,
    couleur: "bg-purple-100 text-purple-700",
    etiquette: "Progression",
  },
];

// =====================================================
// REPÈRE CALCULS
// =====================================================

const outilsCalculs = [
  {
    titre: "Mode pratique",
    description:
      "Quatre niveaux, exercices renouvelables, indices et corrections détaillées.",
    icon: Calculator,
    couleur: "bg-violet-100 text-violet-800",
    href: "/calculs",
  },
  {
    titre: "Mode examen",
    description:
      "10, 20 ou 30 questions, chronomètre facultatif et situations cliniques complexes.",
    icon: ClipboardCheck,
    couleur: "bg-pink-100 text-pink-700",
    href: "/calculs/examen",
  },
  {
    titre: "Laboratoire virtuel",
    description:
      "Manipule du matériel virtuel et pratique tes préparations de médicaments.",
    icon: FlaskConical,
    couleur: "bg-blue-100 text-blue-700",
    href: "/calculs/simulateur",
  },
];

const ateliers = [
  {
    titre: "Comptage des gouttes IV",
    description: "Observe les gouttes et calcule ton débit.",
    icon: Droplets,
    couleur: "bg-blue-100 text-blue-700",
  },
  {
    titre: "Lecture de seringues",
    description: "Lis les graduations avec une option de zoom.",
    icon: Syringe,
    couleur: "bg-violet-100 text-violet-800",
  },
  {
    titre: "Préparation de seringues",
    description: "Analyse une prescription et ajuste ton piston.",
    icon: Syringe,
    couleur: "bg-pink-100 text-pink-700",
  },
  {
    titre: "Pompe volumétrique",
    description: "Programme le débit et le volume à perfuser.",
    icon: Activity,
    couleur: "bg-emerald-100 text-emerald-700",
  },
  {
    titre: "Dilution de médicaments",
    description: "Calcule et prépare une solution diluée.",
    icon: FlaskConical,
    couleur: "bg-amber-100 text-amber-700",
  },
];

// =====================================================
// COMPARATIF GRATUIT / PREMIUM
// =====================================================

const comparatif = [
  {
    titre: "Génération de PTI",
    gratuit: "10 / année scolaire",
    premium: "Illimitée",
  },
  {
    titre: "Quiz cliniques",
    gratuit: "Accès limité",
    premium: "Illimités",
  },
  {
    titre: "Quiz par spécialité",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Cas cliniques complexes Premium",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Export PDF professionnel",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Historique complet",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Repère Calculs — exercices",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Quatre niveaux de calculs",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Examens de calculs de médicaments",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Examens avec cas cliniques complexes",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Laboratoire virtuel — cinq ateliers",
    gratuit: false,
    premium: true,
  },
  {
    titre: "Nouveautés Premium en priorité",
    gratuit: false,
    premium: true,
  },
];

// =====================================================
// QUESTIONS FRÉQUENTES
// =====================================================

const questionsFrequentes = [
  {
    question: "Qu'est-ce qui est inclus dans mon abonnement ?",
    reponse:
      "Un seul abonnement donne accès aux fonctionnalités Premium de Repère PTI : PTI illimités, quiz cliniques, quiz par spécialité, export PDF, cas complexes, historique complet et l'ensemble de Repère Calculs.",
  },
  {
    question: "Repère Calculs est-il inclus dans le prix ?",
    reponse:
      "Oui ! Les exercices de calculs, le mode examen et les cinq ateliers du laboratoire virtuel sont compris dans ton abonnement Premium. Aucun abonnement supplémentaire n'est nécessaire.",
  },
  {
    question: "Est-ce que je peux annuler mon abonnement ?",
    reponse:
      "Oui. Ton abonnement est mensuel et tu peux demander son annulation en tout temps depuis le portail sécurisé Stripe, accessible sur cette page.",
  },
  {
    question: "Est-ce adapté à ma première session ?",
    reponse:
      "Absolument. Repère Calculs propose quatre niveaux de difficulté, des conversions de base aux situations cliniques complexes. Tu peux avancer à ton rythme.",
  },
  {
    question: "Est-ce que les exercices sont toujours les mêmes ?",
    reponse:
      "Les exercices de calculs utilisent des modèles dont les valeurs sont générées aléatoirement. Tu peux ainsi pratiquer plusieurs fois une même notion avec des données différentes.",
  },
  {
    question: "Puis-je utiliser Repère PTI sur mon téléphone ?",
    reponse:
      "L'interface est conçue pour s'adapter aux ordinateurs, aux tablettes et aux téléphones. Certains exercices de manipulation sont toutefois plus confortables sur un grand écran.",
  },
  {
    question: "Est-ce un outil clinique officiel ?",
    reponse:
      "Non. Repère PTI est un outil pédagogique indépendant qui soutient l'apprentissage. Il ne remplace pas les références cliniques, ton jugement professionnel ou l'encadrement pédagogique.",
  },
  {
    question: "Comment puis-je gérer mon paiement ?",
    reponse:
      "Le paiement est traité par Stripe. Une fois abonnée, tu peux accéder à ton portail pour consulter tes factures, modifier ton moyen de paiement ou gérer ton abonnement.",
  },
];

// =====================================================
// ILLUSTRATION DU LABORATOIRE VIRTUEL
// =====================================================

function IllustrationLaboratoire() {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-pink-50 p-4 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-violet-700">
          <FlaskConical className="h-4 w-4" />
          Repère Lab
        </p>

        <span className="rounded-full bg-white px-3 py-2 text-[10px] font-bold text-slate-500">
          Aperçu
        </span>
      </div>

      <svg
        viewBox="0 0 480 340"
        className="mx-auto mt-3 h-auto w-full"
        role="img"
        aria-label="Illustration d'une perfusion, d'une seringue graduée et d'une pompe volumétrique virtuelle"
      >
        {/* PERFUSION IV */}

        <path
          d="M80 8 V25"
          stroke="#94a3b8"
          strokeWidth="5"
        />

        <rect
          x="30" y="25" width="100" height="85"
          rx="13" fill="white"
          stroke="#a78bfa" strokeWidth="2"
        />

        <path
          d="M35 65 Q80 59 125 65 V97 Q125 105 115 105 H45 Q35 105 35 97Z"
          fill="#ddd6fe"
        />

        <rect
          x="43" y="38" width="74" height="42"
          rx="5" fill="white" stroke="#ede9fe"
        />

        <text
          x="80" y="54"
          fontSize="10" textAnchor="middle"
          fontWeight="bold" fill="#64748b"
        >
          SOLUTÉ IV
        </text>

        <text
          x="80" y="68"
          fontSize="8" textAnchor="middle"
          fill="#7c3aed"
        >
          SIMULATION
        </text>

        <path
          d="M80 110 V135"
          stroke="#a78bfa"
          strokeWidth="7"
        />

        <rect
          x="55" y="129" width="50" height="18"
          rx="5" fill="#c4b5fd"
        />

        <rect
          x="52" y="146" width="56" height="112"
          rx="17" fill="white"
          stroke="#a78bfa" strokeWidth="2"
        />

        <path
          d="M80 147 V159"
          stroke="#a78bfa"
          strokeWidth="5"
        />

        <path
          d="M80 173 Q68 186 74 192 Q80 199 86 192 Q92 186 80 173Z"
          fill="#8b5cf6"
        />

        <path
          d="M57 233 Q80 229 103 233 V242 Q103 253 91 253 H69 Q57 253 57 242Z"
          fill="#c4b5fd"
        />

        <path
          d="M80 258 V302"
          stroke="#a78bfa"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <text
          x="80" y="328" textAnchor="middle"
          fontSize="12" fontWeight="bold"
          fill="#64748b"
        >
          Gouttes IV
        </text>

        {/* SERINGUE */}

        <rect
          x="226" y="18" width="13" height="25"
          rx="3" fill="#cbd5e1"
          stroke="#94a3b8"
        />

        <path
          d="M222 43 H243 V54 H222Z"
          fill="#e2e8f0"
          stroke="#94a3b8"
        />

        <rect
          x="201" y="54" width="63" height="220"
          rx="5" fill="white"
          stroke="#94a3b8" strokeWidth="2"
        />

        {/* Volume illustré : 1,8 mL sur 3 mL */}

        <rect
          x="204" y="64"
          width="57" height="118.8"
          fill="#c4b5fd"
        />

        <rect
          x="209" y="64"
          width="6" height="118.8"
          fill="white" opacity="0.4"
        />

        <path
          d="M232.5 190.8 V306"
          stroke="#94a3b8"
          strokeWidth="10"
        />

        <rect
          x="204" y="182.8"
          width="57" height="8"
          rx="2" fill="#334155"
        />

        {Array.from({ length: 31 }, (_, i) => {
          const y = 64 + i * 6.6;

          return (
            <g key={i}>
              <line
                x1={i % 5 === 0 ? 178 : 190}
                x2="201"
                y1={y}
                y2={y}
                stroke="#475569"
                strokeWidth={i % 5 === 0 ? 1.6 : 0.8}
              />

              {i % 5 === 0 && (
                <text
                  x="173"
                  y={y + 3}
                  textAnchor="end"
                  fontSize="10"
                  fontWeight="bold"
                  fill="#475569"
                >
                  {(i / 10).toLocaleString("fr-CA")}
                </text>
              )}
            </g>
          );
        })}

        <path
          d="M189 274 H276"
          stroke="#94a3b8"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <path
          d="M208 306 H257"
          stroke="#94a3b8"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <text
          x="272" y="59"
          fontSize="10" fontWeight="bold"
          fill="#64748b"
        >
          mL
        </text>

        <text
          x="232" y="328" textAnchor="middle"
          fontSize="12" fontWeight="bold"
          fill="#64748b"
        >
          Seringues
        </text>

        {/* POMPE VOLUMÉTRIQUE */}

        <rect
          x="325" y="55"
          width="140" height="246"
          rx="19" fill="#e2e8f0"
          stroke="#94a3b8" strokeWidth="2"
        />

        <text
          x="395" y="72" textAnchor="middle"
          fontSize="8" fontWeight="bold"
          fill="#64748b"
        >
          REPÈRE INFUSION LAB
        </text>

        <rect
          x="337" y="82"
          width="116" height="92"
          rx="8" fill="#1e293b"
        />

        <text
          x="347" y="99"
          fontSize="9" fontWeight="bold"
          fill="#67e8f9"
        >
          DÉBIT
        </text>

        <text
          x="347" y="119"
          fontSize="23" fontWeight="bold"
          fill="white"
        >
          125
        </text>

        <text
          x="418" y="119"
          fontSize="9" fill="#cbd5e1"
        >
          mL/h
        </text>

        <line
          x1="347" x2="443"
          y1="130" y2="130"
          stroke="#475569"
        />

        <text
          x="347" y="142"
          fontSize="8" fill="#67e8f9"
        >
          VOLUME À PERFUSER
        </text>

        <text
          x="347" y="160"
          fontSize="17" fontWeight="bold"
          fill="white"
        >
          500 mL
        </text>

        {Array.from({ length: 12 }, (_, i) => {
          const touches = [
            "1", "2", "3",
            "4", "5", "6",
            "7", "8", "9",
            ",", "0", "C",
          ];

          const x = 337 + (i % 3) * 39;
          const y = 183 + Math.floor(i / 3) * 22;

          return (
            <g key={i}>
              <rect
                x={x} y={y}
                width="36" height="19"
                rx="4"
                fill={i === 11 ? "#fef3c7" : "white"}
                stroke="#cbd5e1"
              />

              <text
                x={x + 18} y={y + 13}
                textAnchor="middle"
                fontSize="10" fontWeight="bold"
                fill="#334155"
              >
                {touches[i]}
              </text>
            </g>
          );
        })}

        <rect
          x="337" y="274"
          width="116" height="17"
          rx="5" fill="#059669"
        />

        <text
          x="395" y="286"
          textAnchor="middle"
          fontSize="8" fontWeight="bold"
          fill="white"
        >
          VALIDER
        </text>

        <text
          x="395" y="328"
          textAnchor="middle"
          fontSize="12" fontWeight="bold"
          fill="#64748b"
        >
          Pompe virtuelle
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {["Observe", "Manipule", "Comprends"].map((texte) => (
          <div
            key={texte}
            className="rounded-xl bg-white px-2 py-3 text-xs font-black text-violet-700"
          >
            {texte}
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-[10px] text-slate-400">
        Illustrations pédagogiques du laboratoire virtuel.
      </p>
    </div>
  );
}

// =====================================================
// APERÇU DE SERINGUE ANIMÉ
// Démonstration visuelle uniquement
// =====================================================

function ApercuSeringue() {
  const [cran, setCran] = useState(12);

  const volume = cran / 10;
  const position = 40 + cran * 5.4;

  return (
    <div className="rounded-[28px] border border-violet-100 bg-white p-5 shadow-lg shadow-violet-100">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-violet-700">
          <Syringe className="h-4 w-4" />
          Aperçu interactif
        </p>

        <span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-bold text-violet-700">
          Démonstration
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 items-center gap-4">
        <div className="rounded-2xl bg-gradient-to-b from-violet-50 to-white p-2">
          <svg
            viewBox="0 0 165 270"
            className="mx-auto h-[240px] w-full"
            role="img"
            aria-label={`Démonstration d'une seringue contenant ${volume.toLocaleString("fr-CA")} mL`}
          >
            <rect
              x="91" y="8" width="12" height="20"
              rx="3" fill="#cbd5e1"
              stroke="#94a3b8"
            />

            <rect
              x="68" y="28" width="58" height="186"
              rx="4" fill="white"
              stroke="#94a3b8" strokeWidth="1.5"
            />

            <rect
              x="71" y="40" width="52"
              height={position - 40}
              fill="#c4b5fd"
            />

            <path
              d={`M97 ${position + 7} V250`}
              stroke="#94a3b8"
              strokeWidth="9"
            />

            <rect
              x="71" y={position}
              width="52" height="7"
              rx="1" fill="#334155"
            />

            {Array.from({ length: 31 }, (_, i) => (
              <g key={i}>
                <line
                  x1={i % 5 === 0 ? 46 : 58}
                  x2="68"
                  y1={40 + i * 5.4}
                  y2={40 + i * 5.4}
                  stroke="#475569"
                  strokeWidth={i % 5 === 0 ? 1.5 : 0.7}
                />

                {i % 5 === 0 && (
                  <text
                    x="41"
                    y={43 + i * 5.4}
                    textAnchor="end"
                    fontSize="9"
                    fontWeight="bold"
                    fill="#475569"
                  >
                    {(i / 10).toLocaleString("fr-CA")}
                  </text>
                )}
              </g>
            ))}

            <path
              d="M54 214 H140 M75 250 H119"
              stroke="#94a3b8"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <text
              x="135" y="35"
              fontSize="9" fill="#64748b"
            >
              mL
            </text>
          </svg>
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-500">
            Volume illustré
          </p>

          <p className="mt-2 text-4xl font-black tabular-nums text-violet-800">
            {volume.toLocaleString("fr-CA")}
            <span className="ml-1 text-base">mL</span>
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCran((n) => Math.max(0, n - 1))}
              disabled={cran === 0}
              aria-label="Diminuer le volume illustré"
              className="rounded-xl border border-violet-100 bg-violet-50 py-3 text-xl font-black text-violet-800 disabled:opacity-40"
            >
              −
            </button>

            <button
              type="button"
              onClick={() => setCran((n) => Math.min(30, n + 1))}
              disabled={cran === 30}
              aria-label="Augmenter le volume illustré"
              className="rounded-xl bg-violet-800 py-3 text-xl font-black text-white disabled:opacity-40"
            >
              +
            </button>
          </div>

          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={cran}
            onChange={(e) => setCran(Number(e.target.value))}
            aria-label="Position du piston de démonstration"
            aria-valuetext={`${volume.toLocaleString("fr-CA")} mL`}
            className="mt-5 w-full cursor-pointer accent-violet-800"
          />

          <div className="mt-2 flex justify-between text-xs text-slate-400">
            <span>0 mL</span>
            <span>3 mL</span>
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            Essaie de déplacer le piston !
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-violet-50 p-3">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-violet-700" />

        <p className="text-xs leading-5 text-violet-700">
          Les prescriptions, les exercices, le zoom et les
          corrections sont accessibles avec Premium.
        </p>
      </div>
    </div>
  );
}

// =====================================================
// BANDEAU D'ERREUR
// =====================================================

function MessageErreur({
  message,
}: {
  message: string;
}) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="mt-4 flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
    >
      <CircleAlert className="h-5 w-5 shrink-0" />
      <p>{message}</p>
    </div>
  );
}

// =====================================================
// PAGE PRINCIPALE
// =====================================================

export default function PremiumPage() {
  const [statut, setStatut] =
    useState<Statut>("chargement");

  const [chargement, setChargement] = useState(false);
  const [chargementPortail, setChargementPortail] = useState(false);

  const [messageErreur, setMessageErreur] = useState("");
  const [revision, setRevision] = useState(0);

  const premium = statut === "premium";
  const connecte = statut === "premium" || statut === "gratuit";

  // ===================================================
  // VÉRIFICATION DU PROFIL SUPABASE
  // ===================================================

  useEffect(() => {
    let actif = true;
    let requete = 0;
    let minuterie: number | undefined;

    async function verifierPremium() {
      const idRequete = ++requete;

      const estActuelle = () =>
        actif && idRequete === requete;

      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (!estActuelle()) return;

        if (sessionError) {
          throw sessionError;
        }

        if (!session) {
          setStatut("deconnecte");
          return;
        }

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (!estActuelle()) return;

        if (userError) {
          if (userError.name === "AuthSessionMissingError") {
            setStatut("deconnecte");
            return;
          }

          throw userError;
        }

        if (!user) {
          setStatut("deconnecte");
          return;
        }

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
          throw profileError ||
            new Error("Profil introuvable.");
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

    void verifierPremium();

    const verifierAuRetour = () => {
      void verifierPremium();
    };

    window.addEventListener("focus", verifierAuRetour);

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!actif) return;

      if (
        event === "INITIAL_SESSION" ||
        event === "TOKEN_REFRESHED"
      ) {
        return;
      }

      requete++;

      if (minuterie !== undefined) {
        window.clearTimeout(minuterie);
      }

      if (event === "SIGNED_OUT" || !session) {
        setStatut("deconnecte");
        return;
      }

      setStatut("chargement");

      minuterie = window.setTimeout(() => {
        void verifierPremium();
      }, 0);
    });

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

  function actualiser() {
    setMessageErreur("");
    setStatut("chargement");
    setRevision((n) => n + 1);
  }

  // ===================================================
  // STRIPE — PAIEMENT ET PORTAIL
  // ===================================================

  async function ouvrirStripe(
    type: "checkout" | "portail"
  ) {
    if (chargement || chargementPortail) return;

    if (
      type === "checkout" &&
      statut !== "gratuit" &&
      statut !== "deconnecte"
    ) return;

    if (type === "portail" && !premium) return;

    setMessageErreur("");

    const setOccupation =
      type === "checkout"
        ? setChargement
        : setChargementPortail;

    setOccupation(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session) {
        window.location.href = "/login";
        return;
      }

      const endpoint =
        type === "checkout"
          ? "/api/create-checkout-session"
          : "/api/create-portal-session";

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      });

      const data = await response.json().catch(() => null);

      if (
        !response.ok ||
        typeof data?.url !== "string" ||
        !data.url
      ) {
        throw new Error(
          typeof data?.error === "string"
            ? data.error
            : "Impossible d'ouvrir Stripe. Réessaie."
        );
      }

      const destination = new URL(data.url);

      if (
        destination.protocol !== "https:" ||
        !(
          destination.hostname === "stripe.com" ||
          destination.hostname.endsWith(".stripe.com")
        )
      ) {
        throw new Error("Adresse de paiement invalide.");
      }

      window.location.href = destination.href;

    } catch (error) {
      console.error(error);

      setMessageErreur(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Réessaie."
      );

      setOccupation(false);
    }
  }

  const ouvrirCheckout = () =>
    ouvrirStripe("checkout");

  const ouvrirPortailAbonnement = () =>
    ouvrirStripe("portail");

  const allerAuPrix = () => {
    document
      .getElementById("abonnement")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  // ===================================================
  // ÉCRAN DE CHARGEMENT
  // ===================================================

  if (statut === "chargement") {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fbf8fd] px-4">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-white shadow-xl shadow-violet-100">
            <Loader2 className="h-9 w-9 animate-spin text-violet-700" />
          </div>

          <h2 className="mt-5 text-xl font-black text-slate-900">
            Préparation de ton espace...
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Vérification de ton abonnement Premium.
          </p>
        </div>
      </main>
    );
  }

  // ===================================================
  // ERREUR DE VÉRIFICATION
  // ===================================================

  if (statut === "erreur") {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#fbf8fd] px-4">
        <div className="w-full max-w-lg rounded-[36px] border border-violet-100 bg-white p-8 text-center shadow-xl shadow-violet-100">
          <CircleAlert className="mx-auto h-10 w-10 text-violet-700" />

          <h2 className="mt-5 text-2xl font-black">
            Petit problème de connexion
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            Nous n&apos;avons pas réussi à vérifier ton abonnement.
            Cela ne signifie pas que ton abonnement est inactif.
          </p>

          <button
            type="button"
            onClick={actualiser}
            className={`${boutonPrincipal} mt-6 w-full`}
          >
            <RefreshCw className="h-4 w-4" />
            Réessayer
          </button>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
    );
  }

  // ===================================================
  // INTERFACE PRINCIPALE
  // ===================================================

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8fd] text-slate-900">
      <section className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">

        {/* DÉCOR */}

        <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-violet-200/40 blur-3xl" />

        <div className="pointer-events-none absolute -left-40 top-[500px] h-[380px] w-[380px] rounded-full bg-pink-100/70 blur-3xl" />

        <div className="relative z-10">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>

          {/* ========================================= */}
          {/* SECTION HERO */}
          {/* ========================================= */}

          <section className="relative mt-6 overflow-hidden rounded-[40px] bg-[#28163f] p-6 text-white shadow-xl shadow-violet-200 md:p-10 xl:p-12">

            <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-pink-400/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">

              {/* TEXTE PRINCIPAL */}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-100">
                    <Crown className="h-4 w-4 text-amber-300" />
                    Repère PTI Premium
                  </span>

                  {premium && (
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-2 text-xs font-bold text-emerald-200">
                      <CheckCircle className="h-4 w-4" />
                      Ton accès est actif
                    </span>
                  )}
                </div>

                <h1 className="mt-7 text-4xl font-black leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">
                  {premium ? (
                    <>
                      Ton potentiel.
                      <span className="mt-2 block bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">
                        Sans limites.
                      </span>
                    </>
                  ) : (
                    <>
                      Moins de stress.
                      <span className="mt-2 block bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">
                        Plus de confiance.
                      </span>
                    </>
                  )}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-violet-100/85 md:text-lg">
                  {premium
                    ? "Ton espace Premium est prêt. Retrouve tes outils pour pratiquer, approfondir tes connaissances et développer ton raisonnement clinique."
                    : "Cours, laboratoires, examens, stages... La formation en soins infirmiers est exigeante. Retrouve enfin tes outils d'apprentissage au même endroit, pour avancer à ton rythme."}
                </p>

                <div className="mt-7 space-y-3">
                  {[
                    "Pratique ton raisonnement clinique sans limite.",
                    "Révise les notions qui te donnent du fil à retordre.",
                    "Manipule du matériel dans ton laboratoire virtuel.",
                    "Prépare tes examens de calculs de médicaments.",
                  ].map((texte) => (
                    <div
                      key={texte}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-violet-300" />

                      <p className="text-sm font-medium leading-6 text-violet-100">
                        {texte}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {premium ? (
                    <Link
                      href="/calculs"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-black text-violet-900 transition hover:bg-violet-100"
                    >
                      <Calculator className="h-5 w-5" />
                      Commencer à pratiquer
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={allerAuPrix}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-black text-violet-900 transition hover:-translate-y-0.5 hover:bg-violet-100"
                    >
                      <Crown className="h-5 w-5 text-amber-500" />
                      Je découvre Premium
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  )}

                  {!connecte && (
                    <Link
                      href="/login"
                      className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                    >
                      J&apos;ai déjà un compte
                    </Link>
                  )}
                </div>

                {!premium && (
                  <p className="mt-4 text-xs text-violet-200">
                    Un seul abonnement. Tous les outils Premium.
                  </p>
                )}
              </div>

              {/* CARTE TARIFAIRE */}

              <div
                id="abonnement"
                className="scroll-mt-28 rounded-[32px] bg-white p-6 text-slate-900 shadow-2xl md:p-8"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={titreSection}>
                      Repère PTI Premium
                    </p>

                    <h2 className="mt-2 text-2xl font-black">
                      {premium
                        ? "Ton abonnement"
                        : "L'accès complet"}
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100">
                    <Crown className="h-7 w-7 text-violet-800" />
                  </div>
                </div>

                {premium ? (
                  <div className="mt-6 rounded-[26px] bg-emerald-50 p-5">
                    <p className="flex items-center gap-2 font-black text-emerald-800">
                      <CheckCircle className="h-6 w-6" />
                      Abonnement actif
                    </p>

                    <p className="mt-3 text-sm leading-6 text-emerald-700">
                      Toutes les fonctionnalités Premium sont
                      accessibles dans ton espace.
                    </p>
                  </div>
                ) : (
                  <div className="mt-6 rounded-[26px] bg-gradient-to-br from-violet-100 via-violet-50 to-pink-50 p-5">
                    <div className="flex flex-wrap items-end gap-2">
                      <p className="text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
                        2,99 $
                      </p>

                      <p className="pb-1 text-sm font-bold text-slate-500">
                        / mois
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Un petit investissement dans ta formation.
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  {[
                    "PTI et quiz illimités",
                    "Quiz par spécialité",
                    "Cas cliniques complexes",
                    "Export PDF professionnel",
                    "Repère Calculs au complet",
                    "Mode examen personnalisé",
                    "Cinq ateliers de simulation",
                    "Historique complet",
                  ].map((texte) => (
                    <div
                      key={texte}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100">
                        <Check className="h-4 w-4 text-violet-800" />
                      </div>

                      <p className="text-sm font-semibold text-slate-700">
                        {texte}
                      </p>
                    </div>
                  ))}
                </div>

                {premium ? (
                  <div className="mt-7 space-y-3">
                    <button
                      type="button"
                      onClick={ouvrirPortailAbonnement}
                      disabled={chargementPortail}
                      className={`${boutonPrincipal} w-full`}
                    >
                      {chargementPortail ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <Settings className="h-5 w-5" />
                      )}

                      {chargementPortail
                        ? "Ouverture du portail..."
                        : "Gérer mon abonnement"}
                    </button>

                    <button
                      type="button"
                      onClick={ouvrirPortailAbonnement}
                      disabled={chargementPortail}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-100 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                    >
                      <XCircle className="h-4 w-4" />
                      Annuler mon abonnement
                    </button>

                    <p className="text-center text-xs leading-5 text-slate-400">
                      Gestion des paiements et annulation
                      directement dans Stripe.
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={ouvrirCheckout}
                    disabled={chargement}
                    className={`${boutonPrincipal} mt-7 w-full`}
                  >
                    {chargement ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Crown className="h-5 w-5 text-amber-300" />
                    )}

                    {chargement
                      ? "Ouverture du paiement..."
                      : "Je passe Premium"}

                    {!chargement && (
                      <ArrowRight className="h-5 w-5" />
                    )}
                  </button>
                )}

                <MessageErreur message={messageErreur} />

                <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
                  <Lock className="h-3 w-3 shrink-0" />
                  Paiement sécurisé par Stripe
                </p>

                {!premium && (
                  <p className="mt-2 text-center text-xs text-slate-500">
                    Abonnement mensuel, annulable en tout temps.
                  </p>
                )}

                <button
                  type="button"
                  onClick={actualiser}
                  className="mt-4 flex w-full items-center justify-center gap-1 text-xs font-bold text-violet-700 hover:underline"
                >
                  <RefreshCw className="h-3 w-3" />
                  Actualiser mon statut
                </button>
              </div>

            </div>
          </section>

          {/* ========================================= */}
          {/* CHIFFRES CLÉS */}
          {/* ========================================= */}

          <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                valeur: "∞",
                titre: "PTI et quiz",
                icon: Infinity,
              },
              {
                valeur: "4",
                titre: "Niveaux de calculs",
                icon: GraduationCap,
              },
              {
                valeur: "5",
                titre: "Ateliers virtuels",
                icon: FlaskConical,
              },
              {
                valeur: "10–30",
                titre: "Questions par examen",
                icon: ClipboardCheck,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.titre}
                  className="rounded-[28px] border border-white bg-white/90 p-5 text-center shadow-sm md:p-7"
                >
                  <Icon className="mx-auto h-6 w-6 text-violet-700" />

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
          {/* REPÈRE CALCULS EN VEDETTE */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">
            <div className="mx-auto max-w-3xl text-center">

              <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-xs font-black uppercase tracking-widest text-pink-700">
                <Sparkles className="h-4 w-4" />
                Nouveauté Premium
              </span>

              <h2 className="mt-5 text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                Repère{" "}
                <span className="bg-gradient-to-r from-violet-700 to-pink-500 bg-clip-text text-transparent">
                  Calculs
                </span>
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">
                Et si pratiquer tes calculs de médicaments devenait
                enfin quelque chose que tu as envie de faire ?
              </p>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Pas seulement une banque de questions.
                Un véritable espace pour apprendre, manipuler,
                recommencer et gagner en confiance.
              </p>
            </div>

            {/* PRÉSENTATION DES TROIS MODES */}

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {outilsCalculs.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.titre}
                    className="group flex flex-col rounded-[30px] border border-white bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.couleur}`}
                      >
                        <Icon className="h-7 w-7" />
                      </div>

                      <Crown className="h-5 w-5 text-amber-500" />
                    </div>

                    <h3 className="mt-5 text-xl font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>

                    <Link
                      href={item.href}
                      className="mt-6 flex items-center justify-between rounded-2xl bg-violet-50 px-4 py-3 text-sm font-black text-violet-800 transition hover:bg-violet-100"
                    >
                      {premium
                        ? "Commencer"
                        : "Découvrir l'outil"}

                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* LABORATOIRE VIRTUEL */}

            <div className="mt-6 rounded-[36px] border border-white bg-gradient-to-br from-violet-100/70 via-white to-pink-50 p-5 md:p-9">
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

                <div>
                  <p className={titreSection}>
                    Une autre façon d&apos;apprendre
                  </p>

                  <h3 className="mt-4 text-3xl font-black leading-tight text-slate-950 md:text-4xl">
                    Ton laboratoire.
                    <span className="mt-1 block text-violet-700">
                      Même dans ton salon.
                    </span>
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    Les soins infirmiers, ça ne s&apos;apprend pas
                    uniquement en lisant des notes de cours.
                  </p>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Dans ton laboratoire virtuel, observe les
                    graduations, lis les étiquettes de médicaments,
                    prépare des seringues et programme des pompes.
                    Tu peux te tromper, comprendre et recommencer,
                    sans la pression d&apos;être en stage.
                  </p>

                  <div className="mt-6 space-y-3">
                    {ateliers.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.titre}
                          className="flex items-center gap-3 rounded-2xl bg-white/75 p-3"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.couleur}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-sm font-black text-slate-800">
                              {item.titre}
                            </p>

                            <p className="mt-1 text-xs leading-5 text-slate-500">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Link
                    href="/calculs/simulateur"
                    className={`${boutonPrincipal} mt-6`}
                  >
                    <FlaskConical className="h-5 w-5" />
                    Découvrir le laboratoire
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <IllustrationLaboratoire />

              </div>
            </div>

            {/* DÉMONSTRATION INTERACTIVE */}

            <div className="mt-6 grid items-center gap-6 rounded-[36px] border border-white bg-white/85 p-5 md:p-9 lg:grid-cols-2">

              <ApercuSeringue />

              <div>
                <p className={titreSection}>
                  Essaie par toi-même
                </p>

                <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                  Regarder, c&apos;est bien.
                  <span className="block text-violet-700">
                    Manipuler, c&apos;est encore mieux.
                  </span>
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Déplace le piston de cette seringue de
                  démonstration et observe le volume changer.
                </p>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Dans la version complète, tu pourras choisir
                  différentes capacités de seringues, zoomer sur les
                  graduations et réaliser des exercices à partir de
                  prescriptions simulées.
                </p>

                {premium ? (
                  <Link
                    href="/calculs/simulateur"
                    className={`${boutonPrincipal} mt-6`}
                  >
                    Accéder au simulateur
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={allerAuPrix}
                    className={`${boutonPrincipal} mt-6`}
                  >
                    <Crown className="h-5 w-5 text-amber-300" />
                    Débloquer tous les ateliers
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* ========================================= */}
          {/* CAS CLINIQUES COMPLEXES */}
          {/* ========================================= */}

          <section className="relative mt-14 overflow-hidden rounded-[36px] bg-[#28163f] p-6 text-white md:mt-20 md:p-10">

            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

            <div className="relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-violet-200">
                  <Brain className="h-4 w-4" />
                  Défi clinique
                </span>

                <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
                  Prête à aller plus loin qu&apos;une simple règle de trois ?
                </h2>

                <p className="mt-5 text-sm leading-7 text-violet-100/80">
                  Travaille des situations inspirées des réalités
                  infirmières. Analyse les données, effectue les
                  conversions et combine plusieurs étapes de calcul.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Pédiatrie",
                    "Néonatalogie",
                    "Reconstitution",
                    "Dilutions",
                    "Héparine",
                    "Perfusions complexes",
                    "Soins critiques",
                    "Doses maximales",
                  ].map((texte) => (
                    <span
                      key={texte}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold text-violet-100"
                    >
                      {texte}
                    </span>
                  ))}
                </div>

                <Link
                  href="/calculs/examen"
                  className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-4 text-sm font-black text-violet-900 transition hover:bg-violet-100"
                >
                  Explorer le mode examen
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>

              {/* APERÇU D'UNE QUESTION */}

              <div className="rounded-[30px] bg-white p-5 text-slate-900 shadow-xl md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-pink-100 px-3 py-2 text-[10px] font-black uppercase text-pink-700">
                    Niveau expert
                  </span>

                  <span className="flex items-center gap-2 text-xs font-bold text-violet-700">
                    <Clock className="h-4 w-4" />
                    18:42
                  </span>
                </div>

                <p className="mt-5 text-xs font-black uppercase tracking-widest text-violet-700">
                  Aperçu d&apos;une situation clinique
                </p>

                <h3 className="mt-3 text-xl font-black">
                  Une perfusion à plusieurs étapes
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Dans une situation simulée, tu dois calculer
                  une dose selon le poids, convertir les unités,
                  déterminer la concentration disponible et
                  calculer le débit de la pompe.
                </p>

                <div className="mt-5 rounded-2xl bg-violet-50 p-4">
                  <p className="text-xs font-bold text-violet-700">
                    Compétences évaluées
                  </p>

                  <div className="mt-3 space-y-2">
                    {[
                      "Conversions multiples",
                      "Calcul de concentration",
                      "Posologie selon le poids",
                      "Calcul du débit volumique",
                    ].map((texte) => (
                      <p
                        key={texte}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-600"
                      >
                        <CheckCircle className="h-4 w-4 text-violet-600" />
                        {texte}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Progression illustrée</span>
                  <span>12 / 20</span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-violet-100">
                  <div className="h-full w-[60%] rounded-full bg-violet-700" />
                </div>

                <p className="mt-3 text-center text-[10px] text-slate-400">
                  Exemple d&apos;interface, non évalué.
                </p>
              </div>
            </div>
          </section>

          {/* ========================================= */}
          {/* AUTRES FONCTIONNALITÉS PREMIUM */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className={titreSection}>
                Bien plus que des calculs
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                Une session. Un abonnement.
                <span className="block text-violet-700">
                  Tous tes outils.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500 md:text-base">
                Que tu sois en train de préparer un PTI, de réviser
                une pathologie ou d&apos;étudier pour un examen,
                Repère PTI t&apos;accompagne dans ton apprentissage.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {fonctionnalites.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.titre}
                    className="group rounded-[30px] border border-white bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100"
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.couleur}`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>

                    <p className="mt-5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {item.etiquette}
                    </p>

                    <h3 className="mt-2 text-xl font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ========================================= */}
          {/* ESPACE MEMBRE PREMIUM */}
          {/* ========================================= */}

          {premium && (
            <section className="mt-14 rounded-[36px] border border-violet-100 bg-white p-6 shadow-sm md:mt-20 md:p-9">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100">
                  <Trophy className="h-7 w-7 text-violet-800" />
                </div>

                <div>
                  <p className={titreSection}>
                    Ton espace membre
                  </p>

                  <h2 className="mt-2 text-2xl font-black">
                    Qu&apos;est-ce qu&apos;on pratique aujourd&apos;hui ?
                  </h2>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  {
                    titre: "Générer un PTI",
                    href: "/generer",
                    icon: FileText,
                  },
                  {
                    titre: "Pratiquer mes calculs",
                    href: "/calculs",
                    icon: Calculator,
                  },
                  {
                    titre: "Commencer un examen",
                    href: "/calculs/examen",
                    icon: ClipboardCheck,
                  },
                  {
                    titre: "Entrer dans le laboratoire",
                    href: "/calculs/simulateur",
                    icon: FlaskConical,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-4 font-bold text-violet-800 transition hover:bg-violet-100"
                    >
                      <Icon className="h-5 w-5 shrink-0" />

                      <span className="flex-1">
                        {item.titre}
                      </span>

                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* ========================================= */}
          {/* COMPARAISON GRATUIT / PREMIUM */}
          {/* ========================================= */}

          {!premium && (
            <section className="mt-14 md:mt-20">
              <div className="mx-auto max-w-3xl text-center">
                <p className={titreSection}>
                  Compare les accès
                </p>

                <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                  Pourquoi passer Premium ?
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  Découvre ce qui est inclus dans chaque formule.
                  Pas besoin de plusieurs abonnements pour profiter
                  de tous nos outils Premium.
                </p>
              </div>

              <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-[30px] border border-violet-100 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[340px] border-collapse text-left">
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          className="bg-slate-50 p-4 text-xs font-black uppercase tracking-wide text-slate-500 sm:p-6"
                        >
                          Fonctionnalités
                        </th>

                        <th
                          scope="col"
                          className="w-[24%] bg-slate-50 p-3 text-center sm:p-6"
                        >
                          <p className="text-sm font-black text-slate-700">
                            Gratuit
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            0 $
                          </p>
                        </th>

                        <th
                          scope="col"
                          className="w-[27%] bg-violet-800 p-3 text-center text-white sm:p-6"
                        >
                          <Crown className="mx-auto mb-2 h-5 w-5 text-amber-300" />

                          <p className="text-sm font-black">
                            Premium
                          </p>

                          <p className="mt-1 text-xs text-violet-200">
                            2,99 $ / mois
                          </p>
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {comparatif.map((item) => (
                        <tr
                          key={item.titre}
                          className="border-t border-slate-100"
                        >
                          <th
                            scope="row"
                            className="p-3 text-xs font-semibold text-slate-700 sm:p-5 sm:text-sm"
                          >
                            {item.titre}
                          </th>

                          <td className="p-3 text-center text-xs text-slate-500 sm:text-sm">
                            {item.gratuit === true ? (
                              <Check
                                className="mx-auto h-5 w-5 text-emerald-600"
                                aria-label="Inclus"
                              />
                            ) : item.gratuit === false ? (
                              <span aria-label="Non inclus">—</span>
                            ) : (
                              item.gratuit
                            )}
                          </td>

                          <td className="bg-violet-50/80 p-3 text-center text-xs font-black text-violet-800 sm:text-sm">
                            {item.premium === true ? (
                              <CheckCircle
                                className="mx-auto h-5 w-5 text-violet-700"
                                aria-label="Inclus"
                              />
                            ) : (
                              item.premium
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="border-t border-violet-100 p-5 text-center">
                  <button
                    type="button"
                    onClick={allerAuPrix}
                    className={boutonPrincipal}
                  >
                    <Crown className="h-5 w-5 text-amber-300" />
                    Je choisis Premium
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* ========================================= */}
          {/* COMMENT UTILISER REPÈRE PTI */}
          {/* ========================================= */}

          <section className="mt-14 md:mt-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className={titreSection}>
                Ton compagnon de session
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                À chaque moment de ta formation.
              </h2>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  moment: "Avant tes cours",
                  titre: "Prépare-toi",
                  description:
                    "Révise une notion, une pathologie ou une spécialité à l'aide des quiz.",
                  icon: BookOpen,
                  couleur: "bg-blue-100 text-blue-700",
                },
                {
                  moment: "Avant tes laboratoires",
                  titre: "Manipule",
                  description:
                    "Entraîne-toi avec les seringues, les perfusions et les dilutions virtuelles.",
                  icon: Syringe,
                  couleur: "bg-pink-100 text-pink-700",
                },
                {
                  moment: "Avant tes examens",
                  titre: "Teste-toi",
                  description:
                    "Évalue tes connaissances et identifie les notions que tu maîtrises moins.",
                  icon: ClipboardCheck,
                  couleur: "bg-violet-100 text-violet-700",
                },
                {
                  moment: "Pendant tes stages",
                  titre: "Développe ta réflexion",
                  description:
                    "Travaille ton raisonnement clinique et la structure de tes PTI.",
                  icon: Stethoscope,
                  couleur: "bg-emerald-100 text-emerald-700",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.moment} className={carte}>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.couleur}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <p className="mt-4 text-xs font-bold text-slate-400">
                      {item.moment}
                    </p>

                    <h3 className="mt-2 text-lg font-black text-slate-950">
                      {item.titre}
                    </h3>

                    <p className="mt-3 text-xs leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ========================================= */}
          {/* MOT DE LA CRÉATRICE */}
          {/* ========================================= */}

          <section className="mt-14 rounded-[36px] border border-white bg-gradient-to-br from-pink-50 via-white to-violet-100/60 p-7 md:mt-20 md:p-12">
            <div className="mx-auto max-w-3xl text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-white text-pink-500 shadow-sm">
                <Heart className="h-8 w-8" />
              </div>

              <p className={`${titreSection} mt-6`}>
                Derrière Repère PTI
              </p>

              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-slate-950 md:text-4xl">
                Créé par une infirmière.
                <span className="mt-1 block text-violet-700">
                  Pensé pour les étudiantes.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Je sais à quel point les études en soins infirmiers
                peuvent être exigeantes. Les examens, les calculs
                de médicaments, les PTI, les préparations de stage...
                et cette impression de toujours avoir quelque chose
                à étudier.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                J&apos;ai créé Repère PTI pour rendre l&apos;apprentissage
                un peu plus accessible, un peu moins intimidant
                et surtout, plus concret.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                Mon objectif n&apos;est pas de faire le travail à ta place,
                mais de te donner des outils pour comprendre,
                pratiquer et devenir de plus en plus autonome
                dans ton raisonnement.
              </p>

              <div className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100">
                  <Stethoscope className="h-5 w-5 text-violet-800" />
                </div>

                <div className="text-left">
                  <p className="text-xs font-black text-slate-800">
                    La créatrice de Repère PTI
                  </p>

                  <p className="text-[10px] text-slate-500">
                    Infirmière clinicienne
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ========================================= */}
          {/* DERNIER APPEL À L'ACTION */}
          {/* ========================================= */}

          {!premium && (
            <section className="relative mt-14 overflow-hidden rounded-[40px] bg-[#28163f] p-7 text-center text-white md:mt-20 md:p-12">

              <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl" />

              <div className="relative mx-auto max-w-3xl">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] border border-white/10 bg-white/10">
                  <Crown className="h-9 w-9 text-amber-300" />
                </div>

                <h2 className="mt-6 text-3xl font-black tracking-tight md:text-5xl">
                  Investis dans ta confiance.
                </h2>

                <p className="mt-5 text-sm leading-7 text-violet-100 md:text-base">
                  Pour tes prochains examens. Pour tes prochains
                  stages. Pour la future infirmière que tu deviens.
                </p>

                <div className="mt-7 flex items-end justify-center gap-2">
                  <p className="text-6xl font-black tracking-tight">
                    2,99 $
                  </p>

                  <p className="pb-2 text-sm font-bold text-violet-300">
                    / mois
                  </p>
                </div>

                <p className="mt-3 text-sm text-violet-200">
                  Tous les outils Premium, dans un seul abonnement.
                </p>

                <button
                  type="button"
                  disabled={chargement}
                  onClick={ouvrirCheckout}
                  className="mt-8 inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 text-sm font-black text-violet-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-violet-100 disabled:opacity-50"
                >
                  {chargement ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}

                  {chargement
                    ? "Ouverture du paiement..."
                    : "Je débloque mon potentiel"}

                  {!chargement && (
                    <ArrowRight className="h-5 w-5" />
                  )}
                </button>

                <MessageErreur message={messageErreur} />

                <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-violet-200">
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4" />
                    Paiement sécurisé
                  </span>

                  <span className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Annulable en tout temps
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* ========================================= */}
          {/* FAQ */}
          {/* ========================================= */}

          <section className="mx-auto mt-14 max-w-3xl md:mt-20">
            <div className="text-center">
              <p className={titreSection}>
                Tout ce que tu dois savoir
              </p>

              <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                Encore quelques questions ?
              </h2>
            </div>

            <div className="mt-7 space-y-3">
              {questionsFrequentes.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-violet-100 bg-white p-5 transition hover:border-violet-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black text-slate-800">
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
          {/* AVERTISSEMENT PÉDAGOGIQUE */}
          {/* ========================================= */}

          <section className="mt-12 rounded-[28px] border border-violet-100 bg-violet-50 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 shrink-0 text-violet-700" />

              <div>
                <p className="font-black text-violet-800">
                  Conçu pour apprendre.
                </p>

                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Repère PTI est un outil éducatif indépendant
                  destiné à soutenir l&apos;apprentissage en soins
                  infirmiers. Les prescriptions et les situations
                  cliniques utilisées dans les exercices sont simulées.
                  L&apos;outil ne remplace pas le jugement clinique,
                  les monographies, les protocoles, les politiques
                  locales ni l&apos;encadrement pédagogique.
                </p>
              </div>
            </div>
          </section>

          <footer className="py-8 text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-bold text-violet-400">
              <Heart className="h-3 w-3" />
              Pensé avec soin, pour les soins infirmiers.
            </p>
          </footer>

        </div>
      </section>
    </main>
  );
}
