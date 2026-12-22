
"use client";

import { useEffect, useRef, useState, useId, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Droplets,
  Syringe,
  Activity,
  FlaskConical,
  Clock,
  Play,
  RefreshCw,
  CheckCircle,
  XCircle,
  Trophy,
  Target,
  ShieldCheck,
  Lightbulb,
  ClipboardCheck,
  Crown,
  Minus,
  Plus,
  type LucideIcon,
} from "lucide-react";

// =====================================================
// OUTILS ET STYLES COMMUNS
// =====================================================

const choisir = <T,>(liste: T[]): T =>
  liste[Math.floor(Math.random() * liste.length)];

const entier = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const arrondir = (n: number, decimales = 2) =>
  Math.round((n + Number.EPSILON) * 10 ** decimales) /
  10 ** decimales;

const format = (n: number) =>
  n.toLocaleString("fr-CA", {
    maximumFractionDigits: 4,
  });

function lireNombre(texte: string) {
  const valeur = texte.trim().replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(valeur)) return NaN;
  return Number(valeur);
}

function comparer(texte: string, attendu: number) {
  const valeur = lireNombre(texte);
  return (
    Number.isFinite(valeur) &&
    Math.abs(valeur - attendu) < 1e-8
  );
}

const boutonPrincipal =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] transition hover:bg-[#f3edf7] disabled:cursor-not-allowed disabled:opacity-40";

const carteAtelier =
  "rounded-[24px] border border-[#ded4e1] bg-white p-5 md:p-8";

const carte =
  "min-w-0 rounded-2xl border border-[#ded4e1] bg-white p-5";

const champReponse =
  "min-w-0 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-4 font-semibold text-[#493056] outline-none transition focus:border-[#987ba5] focus:ring-2 focus:ring-[#e4d9ed] disabled:bg-slate-50";

const titreEtape =
  "text-xs font-semibold uppercase tracking-[0.15em] text-[#765383]";

type Enregistrer = (correct: boolean) => void;

// =====================================================
// COMPOSANTS COMMUNS
// =====================================================

function EnteteAtelier({
  numero,
  titre,
  description,
  icon: Icon,
}: {
  numero: string;
  titre: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-800">
        <Icon className="h-7 w-7" />
      </div>

      <div>
        <p className={titreEtape}>Atelier {numero}</p>

        <h2 className="mt-1 text-2xl font-black text-slate-950">
          {titre}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function ChampNumerique({
  valeur,
  modifier,
  unite = "mL",
  label,
  bloque = false,
}: {
  valeur: string;
  modifier: (valeur: string) => void;
  unite?: string;
  label: string;
  bloque?: boolean;
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-sm font-bold text-slate-700">
        {label}
      </label>

      <div className="mt-3 flex items-center gap-3">
        <input
          id={id}
          value={valeur}
          onChange={(e) => modifier(e.target.value)}
          disabled={bloque}
          inputMode="decimal"
          placeholder="Ton résultat"
          className={champReponse}
        />

        <span className="shrink-0 text-sm font-black text-violet-800">
          {unite}
        </span>
      </div>
    </div>
  );
}

function ChangerSituation({
  action,
}: {
  action: () => void;
}) {
  return (
    <button
      type="button"
      onClick={action}
      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:underline"
    >
      <RefreshCw className="h-4 w-4" />
      Changer de situation
    </button>
  );
}

function Etape({
  titre,
  children,
}: {
  titre: string;
  children: ReactNode;
}) {
  return (
    <div className={carte}>
      <p className={titreEtape}>{titre}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Correction({
  correct,
  titre,
  etapes,
  suivant,
}: {
  correct: boolean;
  titre: string;
  etapes: string[];
  suivant: () => void;
}) {
  return (
    <div className="mt-6 space-y-4" aria-live="polite">
      <div
        className={`rounded-[28px] p-5 ${
          correct
            ? "bg-emerald-50 text-emerald-800"
            : "bg-red-50 text-red-800"
        }`}
      >
        <div className="flex items-center gap-3">
          {correct ? (
            <CheckCircle className="h-7 w-7 shrink-0" />
          ) : (
            <XCircle className="h-7 w-7 shrink-0" />
          )}

          <p className="text-lg font-black">
            {correct ? "Excellent travail !" : "Pas tout à fait !"}
          </p>
        </div>

        <p className="mt-3 text-2xl font-black">{titre}</p>
      </div>

      <div className={carte}>
        <p className="flex items-center gap-2 font-black text-violet-800">
          <Lightbulb className="h-5 w-5" />
          Comprendre le résultat
        </p>

        <div className="mt-4 space-y-3">
          {etapes.map((etape, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-800">
                {index + 1}
              </span>

              <p className="pt-1 text-sm leading-6 text-slate-600">
                {etape}
              </p>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={suivant}
        className={`${boutonPrincipal} w-full`}
      >
        Nouvelle simulation
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}

function ResultatPartiel({
  titre,
  valeur,
  correct,
}: {
  titre: string;
  valeur: string;
  correct: boolean;
}) {
  return (
    <div
      className={`rounded-[24px] p-5 ${
        correct
          ? "bg-emerald-50 text-emerald-800"
          : "bg-red-50 text-red-800"
      }`}
    >
      <div className="flex items-center gap-2">
        {correct ? (
          <CheckCircle className="h-6 w-6 shrink-0" />
        ) : (
          <XCircle className="h-6 w-6 shrink-0" />
        )}

        <p className="text-sm font-black">{titre}</p>
      </div>

      <p className="mt-3 text-2xl font-black">{valeur}</p>

      <p className="mt-2 text-xs font-bold">
        {correct ? "Correct" : "À revoir"}
      </p>
    </div>
  );
}

// =====================================================
// ATELIER 1 — COMPTAGE DES GOUTTES
// =====================================================

function SimulateurGouttes({
  enregistrer,
}: {
  enregistrer: Enregistrer;
}) {
  const [debit, setDebit] = useState(40);
  const [duree, setDuree] = useState(15);
  const [temps, setTemps] = useState(0);
  const [compteur, setCompteur] = useState(0);

  const [statut, setStatut] = useState<
    "pret" | "actif" | "termine" | "interrompu"
  >("pret");

  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);

  const debutRef = useRef(0);
  const gradientId = useId();

  const actif = statut === "actif";
  const attendu = (debit * duree) / 60;
  const correct =
  compteur === attendu &&
  comparer(reponse, debit);

  useEffect(() => {
    if (!actif) return;

    let animation = 0;

    const animer = (maintenant: number) => {
      const ecoule = Math.max(
        0,
        (maintenant - debutRef.current) / 1000
      );

      if (ecoule >= duree) {
        setTemps(duree);
        setStatut("termine");
        return;
      }

      setTemps(ecoule);
      animation = requestAnimationFrame(animer);
    };

    animation = requestAnimationFrame(animer);

    const verifierVisibilite = () => {
      if (document.hidden) {
        cancelAnimationFrame(animation);
        setStatut("interrompu");
      }
    };

    document.addEventListener(
      "visibilitychange",
      verifierVisibilite
    );

    return () => {
      cancelAnimationFrame(animation);

      document.removeEventListener(
        "visibilitychange",
        verifierVisibilite
      );
    };
  }, [actif, duree]);

  function commencer() {
    setDebit(choisir([24, 32, 40, 48, 60, 72, 80]));
    setTemps(0);
    setCompteur(0);
    setReponse("");
    setCorrige(false);

    debutRef.current = performance.now();

    setStatut("actif");
  }

  function recommencer() {
    setStatut("pret");
    setTemps(0);
    setCompteur(0);
    setReponse("");
    setCorrige(false);
  }

  function compter() {
    if (
      actif &&
      performance.now() - debutRef.current < duree * 1000
    ) {
      setCompteur((n) => n + 1);
    }
  }

  function verifier() {
    if (
      statut !== "termine" ||
      corrige ||
      !Number.isFinite(lireNombre(reponse))
    ) return;

    setCorrige(true);
    enregistrer(correct);
  }

  const periode = 60 / debit;
  const phase = (temps % periode) / periode;

  const goutteVisible =
    actif && phase >= 0.15 && phase < 0.85;

  const positionGoutte =
    155 + ((phase - 0.15) / 0.7) * 120;

  return (
    <section className={carteAtelier}>
      <EnteteAtelier
        numero="01"
        titre="Comptage des gouttes IV"
        description="Observe la chambre compte-gouttes, compte les gouttes et calcule le débit par minute."
        icon={Droplets}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* PERFUSION VIRTUELLE */}

        <div className="rounded-[30px] bg-gradient-to-b from-violet-50 via-white to-pink-50 p-4">
          <svg
            viewBox="0 0 300 380"
            className="mx-auto h-[380px] w-full"
            role="img"
            aria-label="Chambre compte-gouttes virtuelle"
          >
            <defs>
              <linearGradient id={gradientId}>
                <stop offset="0%" stopColor="#ddd6fe" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#c4b5fd" />
              </linearGradient>
            </defs>

            <path
              d="M150 0 V15"
              stroke="#94a3b8"
              strokeWidth="5"
            />

            <rect
              x="100" y="15" width="100" height="92"
              rx="16" fill="white"
              stroke="#a78bfa" strokeWidth="2"
            />

            <path
              d="M105 60 Q150 54 195 60 V91 Q195 102 183 102 H117 Q105 102 105 91Z"
              fill="#ddd6fe"
            />

            <rect
              x="116" y="30" width="68" height="44"
              rx="6" fill="white" stroke="#ede9fe"
            />

            <text
              x="150" y="46" textAnchor="middle"
              fontSize="9" fill="#64748b"
            >
              SOLUTÉ IV
            </text>

            <text
              x="150" y="63" textAnchor="middle"
              fontSize="11" fontWeight="bold" fill="#5b21b6"
            >
              SIMULATION
            </text>

            <path
              d="M150 107 V128"
              stroke="#a78bfa"
              strokeWidth="8"
            />

            <rect
              x="111" y="123" width="78" height="22"
              rx="6" fill="#c4b5fd"
            />

            <rect
              x="109" y="143" width="82" height="165"
              rx="21" fill={`url(#${gradientId})`}
              stroke="#a78bfa" strokeWidth="2"
            />

            <path
              d="M150 143 V153"
              stroke="#a78bfa"
              strokeWidth="5"
            />

            <path
              d="M115 284 Q150 279 185 284 V289 Q185 302 171 302 H129 Q115 302 115 289Z"
              fill="#c4b5fd"
            />

            {goutteVisible && (
              <path
                d="M0 -8 Q-8 2 -5 7 Q0 13 5 7 Q8 2 0 -8"
                fill="#7c3aed"
                transform={`translate(150 ${positionGoutte})`}
              />
            )}

            <path
              d="M150 308 V376"
              stroke="#a78bfa"
              strokeWidth="8"
              strokeLinecap="round"
            />

            <path
              d="M192 205 H218"
              stroke="#94a3b8"
              strokeDasharray="4 4"
            />

            <text x="223" y="202" fontSize="10" fill="#64748b">
              Chambre
            </text>

            <text x="223" y="216" fontSize="10" fill="#64748b">
              compte-
            </text>

            <text x="223" y="230" fontSize="10" fill="#64748b">
              gouttes
            </text>
          </svg>

          <p className="text-center text-xs font-black uppercase tracking-widest text-violet-600">
            Laboratoire virtuel
          </p>
        </div>

        {/* COMMANDES */}

        <div>
          <p className="text-sm font-black text-slate-700">
            Durée du comptage
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[15, 30, 60].map((secondes) => (
              <button
                key={secondes}
                type="button"
                disabled={statut !== "pret"}
                onClick={() => setDuree(secondes)}
                aria-pressed={duree === secondes}
                className={`rounded-2xl border px-3 py-3 text-sm font-extrabold disabled:opacity-50 ${
                  duree === secondes
                    ? "border-violet-300 bg-violet-100 text-violet-800"
                    : "border-violet-100 bg-white text-slate-600"
                }`}
              >
                {secondes} s
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-3xl bg-violet-50 p-5">
              <Clock className="h-5 w-5 text-violet-700" />

              <p className="mt-3 text-xs font-bold text-slate-500">
                Temps restant
              </p>

              <p className="mt-1 text-3xl font-black tabular-nums text-violet-800">
                {Math.max(0, Math.ceil(duree - temps))} s
              </p>
            </div>

            <div className="rounded-3xl bg-pink-50 p-5">
              <Droplets className="h-5 w-5 text-pink-700" />

              <p className="mt-3 text-xs font-bold text-slate-500">
                Gouttes comptées
              </p>

              <p className="mt-1 text-3xl font-black text-pink-700">
                {compteur}
              </p>
            </div>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-violet-100">
            <div
              className="h-full rounded-full bg-violet-700"
              style={{
                width: `${Math.min(100, (temps / duree) * 100)}%`,
              }}
            />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={commencer}
              disabled={statut !== "pret"}
              className={boutonPrincipal}
            >
              <Play className="h-4 w-4" />
              Commencer
            </button>

            <button
              type="button"
              onClick={compter}
              disabled={!actif}
              className="flex items-center justify-center gap-2 rounded-2xl bg-pink-100 px-3 py-4 text-sm font-extrabold text-pink-800 transition hover:bg-pink-200 active:scale-95 disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
              Une goutte
            </button>
          </div>

          <button
            type="button"
            onClick={recommencer}
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:underline"
          >
            <RefreshCw className="h-4 w-4" />
            Réinitialiser
          </button>

          {statut === "pret" && (
            <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              Clique sur « Commencer », puis sur « Une goutte »
              chaque fois que tu observes une nouvelle goutte.
            </p>
          )}

          {actif && (
            <p className="mt-5 rounded-2xl bg-violet-50 p-4 text-sm font-bold text-violet-800">
              Observe la chambre. Le comptage est en cours !
            </p>
          )}

          {statut === "interrompu" && (
            <p className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
              Simulation interrompue à la suite d&apos;un changement
              d&apos;onglet. Réinitialise pour recommencer.
            </p>
          )}

          {statut === "termine" && (
            <div className="mt-5 rounded-[28px] bg-violet-50 p-5">
              <p className="mb-4 text-sm text-slate-600">
                Tu as compté {compteur} goutte(s) en {duree} secondes.
              </p>

              <ChampNumerique
                valeur={reponse}
                modifier={setReponse}
                label="Quel est le débit par minute ?"
                unite="gouttes/min"
                bloque={corrige}
              />

              {!corrige && (
                <button
                  type="button"
                  disabled={!Number.isFinite(lireNombre(reponse))}
                  onClick={verifier}
                  className={`${boutonPrincipal} mt-4 w-full`}
                >
                  Vérifier ma réponse
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {corrige && (
        <Correction
          correct={correct}
          titre={`${debit} gouttes/min`}
          etapes={[
            `La simulation contenait ${attendu} gouttes en ${duree} secondes.`,
            `Tu as compté ${compteur} goutte(s).`,
            "Débit = nombre de gouttes × 60 ÷ durée en secondes.",
            `(${attendu} × 60) ÷ ${duree} = ${debit} gouttes/min.`,
            compteur === attendu
              ? "Ton comptage était exact."
              : "Ton comptage diffère du nombre de gouttes simulées.",
          ]}
          suivant={recommencer}
        />
      )}
    </section>
  );
}

// =====================================================
// MODÈLES DE SERINGUES
// =====================================================

const seringues = [
  {
    capacite: 1,
    graduation: 0.01,
    divisions: 100,
    majeure: 10,
  },
  {
    capacite: 3,
    graduation: 0.1,
    divisions: 30,
    majeure: 5,
  },
  {
    capacite: 5,
    graduation: 0.2,
    divisions: 25,
    majeure: 5,
  },
  {
    capacite: 10,
    graduation: 0.2,
    divisions: 50,
    majeure: 5,
  },
];

type ModeleSeringue = (typeof seringues)[number];

// =====================================================
// SERINGUE VIRTUELLE AVEC ZOOM
// =====================================================

function SeringueVisuelle({
  modele,
  cran,
}: {
  modele: ModeleSeringue;
  cran: number;
}) {
  const [zoom, setZoom] = useState(1);

  const verreId = useId();
  const liquideId = useId();

  const debut = 60;
  const longueur = 290;

  const position =
    debut + (cran / modele.divisions) * longueur;

  const largeurVue = Math.max(120, 260 / zoom);
  const hauteurVue = 430 / zoom;

  const positionX =
    (zoom === 1 ? 130 : 112) - largeurVue / 2;

  const positionY = Math.max(
    0,
    Math.min(
      430 - hauteurVue,
      position - hauteurVue / 2
    )
  );

  const viewBox =
    `${positionX} ${positionY} ${largeurVue} ${hauteurVue}`;

  return (
    <div className="min-w-0">
      {/* CONTRÔLES DU ZOOM */}

      <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(1, z - 1))}
          disabled={zoom === 1}
          aria-label="Réduire le zoom"
          className={`${boutonSecondaire} h-10 w-10 !p-0`}
        >
          <Minus className="h-5 w-5" />
        </button>

        <div className="rounded-xl bg-violet-100 px-3 py-3 text-sm font-black text-violet-800">
          {zoom * 100} %
        </div>

        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(4, z + 1))}
          disabled={zoom === 4}
          aria-label="Agrandir le zoom"
          className={`${boutonSecondaire} h-10 w-10 !p-0`}
        >
          <Plus className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setZoom(1)}
          aria-label="Réinitialiser le zoom"
          className={`${boutonSecondaire} h-10 w-10 !p-0`}
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="overflow-hidden rounded-[24px] bg-white/70">
        <svg
          viewBox={viewBox}
          className="mx-auto h-[350px] w-full sm:h-[430px]"
          role="img"
          aria-label={`Seringue graduée de ${modele.capacite} mL`}
        >
          <defs>
            <linearGradient id={verreId}>
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="25%" stopColor="#ffffff" />
              <stop offset="75%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>

            <linearGradient id={liquideId}>
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="50%" stopColor="#ddd6fe" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>

          {/* EMBOUT */}

          <rect
            x="124" y="12" width="12" height="24"
            rx="3" fill="#cbd5e1" stroke="#94a3b8"
          />

          <path
            d="M118 36 H142 V48 H118Z"
            fill="#e2e8f0"
            stroke="#94a3b8"
          />

          {/* CYLINDRE */}

          <rect
            x="94" y="48" width="72" height="315"
            rx="5"
            fill={`url(#${verreId})`}
            stroke="#94a3b8"
            strokeWidth="2"
          />

          {/* LIQUIDE DYNAMIQUE */}

          <rect
            x="97"
            y={debut}
            width="66"
            height={Math.max(0, position - debut)}
            fill={`url(#${liquideId})`}
            opacity="0.85"
          />

          <rect
            x="102"
            y={debut}
            width="6"
            height={Math.max(0, position - debut)}
            fill="white"
            opacity="0.25"
          />

          {/* PISTON */}

          <path
            d={`M130 ${position + 8} V${position + 58}`}
            stroke="#94a3b8"
            strokeWidth="12"
          />

          <path
            d={`M128 ${position + 8} V${position + 58}`}
            stroke="#e2e8f0"
            strokeWidth="3"
          />

          <path
            d={`M104 ${position + 58} H156`}
            stroke="#94a3b8"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <rect
            x="97"
            y={position}
            width="66"
            height="8"
            rx="1.5"
            fill="#334155"
          />

          <line
            x1="94"
            x2="163"
            y1={position}
            y2={position}
            stroke="#0f172a"
            strokeWidth="0.8"
          />

          {/* GRADUATIONS */}

          {Array.from(
            { length: modele.divisions + 1 },
            (_, i) => {
              const y =
                debut + (i / modele.divisions) * longueur;

              const principale =
                i % modele.majeure === 0;

              const intermediaire =
                modele.capacite === 1 && i % 5 === 0;

              const valeur =
                arrondir(i * modele.graduation);

              return (
                <g key={i}>
                  <line
                    x1={
                      principale
                        ? 70
                        : intermediaire
                          ? 80
                          : 85
                    }
                    x2="94"
                    y1={y}
                    y2={y}
                    stroke="#334155"
                    strokeWidth={
                      principale
                        ? 1.5
                        : intermediaire
                          ? 1
                          : 0.7
                    }
                  />

                  {principale && (
                    <text
                      x="66"
                      y={y + 3}
                      textAnchor="end"
                      fontSize={modele.capacite === 1 ? 8 : 10}
                      fontWeight="700"
                      fill="#334155"
                    >
                      {format(valeur)}
                    </text>
                  )}
                </g>
              );
            }
          )}

          {/* AILETTES */}

          <path
            d="M78 363 H182"
            stroke="#94a3b8"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <text
            x="175" y="52"
            fontSize="10"
            fontWeight="bold"
            fill="#64748b"
          >
            mL
          </text>
        </svg>
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        {zoom === 1
          ? "Utilise le bouton + pour agrandir les graduations."
          : "Le zoom est centré sur le piston."}
      </p>
    </div>
  );
}

function CarteSeringue({
  modele,
  cran,
}: {
  modele: ModeleSeringue;
  cran: number;
}) {
  return (
    <div className="min-w-0 rounded-[28px] border border-violet-100 bg-gradient-to-b from-violet-50 via-white to-pink-50 p-4">
      <SeringueVisuelle modele={modele} cran={cran} />

      <p className="mt-4 text-center text-xs font-black uppercase tracking-widest text-violet-600">
        Seringue de {modele.capacite} mL
      </p>

      <p className="mt-2 text-center text-xs text-slate-500">
        Une graduation = {format(modele.graduation)} mL
      </p>
    </div>
  );
}

// =====================================================
// COMMANDES DE VOLUME RÉUTILISABLES
// =====================================================

function CommandeVolume({
  titre,
  cran,
  maximum,
  graduation,
  modifier,
  bloque,
  bleu = false,
}: {
  titre: string;
  cran: number;
  maximum: number;
  graduation: number;
  modifier: (cran: number) => void;
  bloque: boolean;
  bleu?: boolean;
}) {
  const volume = arrondir(cran * graduation);
  const volumeMax = arrondir(maximum * graduation);
  const pourcentage = (cran / maximum) * 100;

  const couleur = bleu ? "text-blue-800" : "text-violet-800";
  const fond = bleu ? "bg-blue-50" : "bg-violet-50";

  function ajuster(variation: number) {
    if (bloque) return;

    modifier(
      Math.max(0, Math.min(maximum, cran + variation))
    );
  }

  return (
    <div className={carte}>
      <p className="text-center text-xs font-black uppercase tracking-widest text-slate-500">
        {titre}
      </p>

      <p
        className={`mt-4 text-center text-5xl font-black tabular-nums ${couleur}`}
        aria-live="polite"
      >
        {format(volume)}
        <span className="ml-2 text-xl">mL</span>
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          type="button"
          disabled={bloque || cran === 0}
          onClick={() => ajuster(-1)}
          aria-label={`Diminuer : ${titre}`}
          className={boutonSecondaire}
        >
          <Minus className="h-5 w-5" />
          {format(graduation)} mL
        </button>

        <button
          type="button"
          disabled={bloque || cran === maximum}
          onClick={() => ajuster(1)}
          aria-label={`Augmenter : ${titre}`}
          className={boutonPrincipal}
        >
          <Plus className="h-5 w-5" />
          {format(graduation)} mL
        </button>
      </div>

      <input
        type="range"
        min={0}
        max={maximum}
        step={1}
        value={cran}
        onChange={(e) => modifier(Number(e.target.value))}
        disabled={bloque}
        aria-label={titre}
        aria-valuetext={`${format(volume)} mL`}
        className={`mt-6 w-full cursor-pointer ${
          bleu ? "accent-blue-700" : "accent-violet-800"
        }`}
      />

      <div className="mt-3 flex justify-between text-xs font-bold text-slate-500">
        <span>0 mL</span>
        <span>{format(volumeMax)} mL</span>
      </div>

      <div className={`mt-6 rounded-2xl p-4 ${fond}`}>
        <div className={`flex justify-between text-xs font-black ${couleur}`}>
          <span>Remplissage</span>
          <span>{Math.round(pourcentage)} %</span>
        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full ${
              bleu ? "bg-blue-500" : "bg-violet-600"
            }`}
            style={{
              width: `${pourcentage}%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Chaque ajustement représente {format(graduation)} mL.
        </p>
      </div>

      {!bloque && (
        <button
          type="button"
          onClick={() => modifier(0)}
          className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-bold text-violet-700 hover:underline"
        >
          <RefreshCw className="h-4 w-4" />
          Remettre à zéro
        </button>
      )}
    </div>
  );
}

// =====================================================
// PRESCRIPTIONS PÉDAGOGIQUES
// =====================================================

type ScenarioPreparation = {
  patient: string;
  medicament: string;
  voie: string;
  frequence: string;
  indication: string;
  quantiteContenant: number;
  volumeAmpoule: number;
  dosePrescrite: number;
};

function creerPrescription(
  medicament: string,
  voie: string,
  indication: string,
  quantiteContenant: number,
  volumeAmpoule: number,
  dosePrescrite: number
): ScenarioPreparation {
  return {
    patient: "A. Tremblay",
    medicament,
    voie,
    frequence: "Dose unique",
    indication,
    quantiteContenant,
    volumeAmpoule,
    dosePrescrite,
  };
}

// Situations fictives pour le calcul uniquement.

const banquePreparations: ScenarioPreparation[] = [
  creerPrescription("Diménhydrinate", "IM", "Nausées", 50, 1, 25),
  creerPrescription("Diménhydrinate", "IM", "Nausées", 50, 1, 50),
  creerPrescription("Furosémide", "IV", "Surcharge liquidienne", 40, 4, 20),
  creerPrescription("Furosémide", "IV", "Surcharge liquidienne", 40, 4, 40),
  creerPrescription("Hydromorphone", "SC", "Douleur", 2, 1, 0.4),
  creerPrescription("Hydromorphone", "SC", "Douleur", 2, 1, 0.5),
  creerPrescription("Morphine", "SC", "Douleur", 10, 1, 2.5),
  creerPrescription("Morphine", "SC", "Douleur", 10, 1, 5),
  creerPrescription("Ondansétron", "IV", "Nausées", 4, 2, 4),
];

function volumePreparation(scenario: ScenarioPreparation) {
  return (
    scenario.dosePrescrite *
    scenario.volumeAmpoule /
    scenario.quantiteContenant
  );
}

function genererScenarioPreparation(
  modele: ModeleSeringue,
  precedent?: ScenarioPreparation
): ScenarioPreparation {
  const compatibles = banquePreparations.filter((cas) => {
    const volume = volumePreparation(cas);

    const crans = volume / modele.graduation;

    return (
      volume > 0 &&
      volume <= modele.capacite &&
      volume <= cas.volumeAmpoule &&
      Math.abs(crans - Math.round(crans)) < 1e-8
    );
  });

  const autres = compatibles.filter(
    (cas) =>
      !precedent ||
      cas.medicament !== precedent.medicament ||
      cas.dosePrescrite !== precedent.dosePrescrite
  );

  const base = choisir(
    autres.length ? autres : compatibles
  );

  return {
    ...base,
    patient: choisir([
      "A. Tremblay",
      "L. Gagnon",
      "M. Roy",
      "S. Bouchard",
      "C. Lefebvre",
      "J. Caron",
    ]),
  };
}

// =====================================================
// FIOLE DE MÉDICAMENT
// =====================================================

function FioleMedicament({
  nom,
  quantite,
  volume,
  diluant = false,
}: {
  nom: string;
  quantite: number;
  volume: number;
  diluant?: boolean;
}) {
  const verreId = useId();
  const bouchonId = useId();

  const bande = diluant ? "#2563eb" : "#8b5cf6";
  const liquide = diluant ? "#bfdbfe" : "#c4b5fd";

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 180 265"
        className="mx-auto h-auto w-full max-w-[170px] drop-shadow-md"
        role="img"
        aria-label={`${nom}, ${format(quantite)} mg dans ${format(volume)} mL, simulation`}
      >
        <defs>
          <linearGradient id={verreId}>
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="25%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          <linearGradient id={bouchonId}>
            <stop offset="0%" stopColor="#475569" />
            <stop offset="35%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <ellipse
          cx="90" cy="250" rx="57" ry="9"
          fill="#64748b" opacity="0.16"
        />

        {/* BOUCHON */}

        <rect
          x="49" y="11" width="82" height="25"
          rx="6" fill={bande}
        />

        <rect
          x="51" y="34" width="78" height="27"
          rx="3" fill={`url(#${bouchonId})`}
        />

        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1={56 + i * 6}
            x2={56 + i * 6}
            y1="37" y2="57"
            stroke="white"
            opacity="0.25"
          />
        ))}

        {/* CORPS EN VERRE */}

        <path
          d="M56 60 H124 V72 Q124 82 136 90 Q150 100 150 120 V228 Q150 242 136 242 H44 Q30 242 30 228 V120 Q30 100 44 90 Q56 82 56 72Z"
          fill={`url(#${verreId})`}
          stroke="#94a3b8"
          strokeWidth="1.8"
        />

        <path
          d="M35 180 Q90 174 145 180 V226 Q145 236 135 236 H45 Q35 236 35 226Z"
          fill={liquide}
          opacity="0.85"
        />

        <path
          d="M42 112 V224"
          stroke="white"
          strokeWidth="7"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* ÉTIQUETTE */}

        <rect
          x="30" y="105" width="120" height="104"
          fill="white" stroke="#cbd5e1"
        />

        <rect
          x="30" y="105" width="120" height="17"
          fill="#334155"
        />

        <text
          x="90" y="116" textAnchor="middle"
          fontSize="7" fontWeight="bold" fill="white"
        >
          REPÈRE LAB
        </text>

        <text
          x="90" y="141" textAnchor="middle"
          fontSize={nom.length > 12 ? 9 : 11}
          fontWeight="bold" fill="#0f172a"
        >
          {nom}
        </text>

        <text
          x="90" y="153" textAnchor="middle"
          fontSize="7" fill="#64748b"
        >
          Solution simulée
        </text>

        <line
          x1="40" x2="140"
          y1="160" y2="160"
          stroke="#c4b5fd"
        />

        <text
          x="90" y="177" textAnchor="middle"
          fontSize="11" fontWeight="bold" fill="#0f172a"
        >
          {diluant
            ? `${format(volume)} mL`
            : `${format(quantite)} mg / ${format(volume)} mL`}
        </text>

        <text
          x="90" y="190" textAnchor="middle"
          fontSize="9" fill="#475569"
        >
          {format(quantite / volume)} mg/mL
        </text>

        <rect
          x="30" y="197" width="120" height="12"
          fill={bande}
        />

        <text
          x="90" y="205.5" textAnchor="middle"
          fontSize="6.5" fontWeight="bold" fill="white"
        >
          SIMULATION
        </text>
      </svg>

      <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
        Fiole pédagogique
      </p>
    </div>
  );
}

// =====================================================
// ÉTIQUETTE AVEC FIOLE
// =====================================================

function EtiquetteMedicament({
  nom,
  quantite,
  volume,
  titre,
  diluant = false,
}: {
  nom: string;
  quantite: number;
  volume: number;
  titre: string;
  diluant?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-[28px] border border-violet-100 bg-slate-50 p-4 sm:p-5">
      <p className={titreEtape}>{titre}</p>

      <div className="mt-5 grid grid-cols-[85px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[125px_minmax(0,1fr)]">
        <FioleMedicament
          nom={nom}
          quantite={quantite}
          volume={volume}
          diluant={diluant}
        />

        <div className="min-w-0 overflow-hidden rounded-2xl border-2 border-slate-300 bg-white shadow-sm">
          <div className="bg-slate-800 px-3 py-2 text-[10px] font-bold tracking-wide text-white">
            REPÈRE LAB • SIMULATION
          </div>

          <div className="p-3 sm:p-4">
            <p className="text-[10px] uppercase tracking-wide text-slate-500">
              {diluant ? "Diluant fictif" : "Solution simulée"}
            </p>

            <p className="mt-2 break-words text-lg font-black leading-tight text-slate-950">
              {nom}
            </p>

            <p className="mt-3 border-y border-violet-200 py-3 text-xl font-black text-slate-900">
              {diluant
                ? `${format(volume)} mL`
                : `${format(quantite)} mg / ${format(volume)} mL`}
            </p>

            <p className="mt-3 font-black text-slate-700">
              {format(quantite / volume)} mg/mL
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Contenant de {format(volume)} mL
            </p>

            <p className="mt-3 border-t border-slate-200 pt-3 text-[10px] leading-4 text-slate-500">
              Étiquette fictive. Usage pédagogique uniquement.
            </p>
          </div>

          <div className={`h-2 ${diluant ? "bg-blue-500" : "bg-violet-500"}`} />
        </div>
      </div>
    </div>
  );
}

// =====================================================
// ATELIERS 2 ET 3 — LECTURE ET PRÉPARATION
// =====================================================

function SimulateurSeringue({
  mode,
  enregistrer,
}: {
  mode: "lecture" | "preparation";
  enregistrer: Enregistrer;
}) {
  const [indexModele, setIndexModele] = useState(1);
  const [cran, setCran] = useState(mode === "lecture" ? 18 : 0);
  const [cranLecture, setCranLecture] = useState(18);

  const [scenario, setScenario] =
    useState<ScenarioPreparation>(banquePreparations[2]);

  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);
  const [revision, setRevision] = useState(0);

  const modele = seringues[indexModele];

  const concentration =
    scenario.quantiteContenant / scenario.volumeAmpoule;

  const volumeAttendu =
    mode === "lecture"
      ? arrondir(cranLecture * modele.graduation)
      : volumePreparation(scenario);

  const volumeSelectionne =
    arrondir(cran * modele.graduation);

  const cranAttendu =
    Math.round(volumeAttendu / modele.graduation);

  const bonCalcul = comparer(reponse, volumeAttendu);
  const bonPiston = cran === cranAttendu;

  const correct =
    mode === "lecture"
      ? bonCalcul
      : bonCalcul && bonPiston;

  function nouveau(nouvelIndex = indexModele) {
    const nouveauModele = seringues[nouvelIndex];

    setIndexModele(nouvelIndex);

    if (mode === "lecture") {
      const nouveauCran = entier(
        2,
        nouveauModele.divisions - 2
      );

      setCranLecture(nouveauCran);
      setCran(nouveauCran);
    } else {
      setScenario(
        genererScenarioPreparation(nouveauModele, scenario)
      );

      setCran(0);
    }

    setReponse("");
    setCorrige(false);
    setRevision((n) => n + 1);
  }

  function verifier() {
    if (
      corrige ||
      !Number.isFinite(lireNombre(reponse))
    ) return;

    setCorrige(true);
    enregistrer(correct);
  }

  return (
    <section className={carteAtelier}>
      <EnteteAtelier
        numero={mode === "lecture" ? "02" : "03"}
        titre={
          mode === "lecture"
            ? "Lecture d'une seringue graduée"
            : "Préparation d'une seringue"
        }
        description={
          mode === "lecture"
            ? "Observe les graduations et identifie le volume indiqué."
            : "Lis la prescription, analyse l'étiquette, calcule le volume et prépare ta seringue."
        }
        icon={Syringe}
      />

      {/* CHOIX DE LA SERINGUE */}

      <p className="mt-6 text-sm font-black text-slate-700">
        Capacité de la seringue
      </p>

      {mode === "preparation" && (
        <p className="mt-2 text-xs leading-5 text-slate-500">
          Chaque capacité génère une situation compatible avec ses
          graduations. Ce choix est pédagogique et ne constitue pas
          une recommandation de matériel clinique.
        </p>
      )}

      <div className="mt-3 grid grid-cols-4 gap-2">
        {seringues.map((item, index) => (
          <button
            key={item.capacite}
            type="button"
            onClick={() => nouveau(index)}
            aria-pressed={indexModele === index}
            className={`rounded-2xl border px-2 py-4 text-sm font-extrabold ${
              indexModele === index
                ? "border-violet-400 bg-violet-100 text-violet-800"
                : "border-violet-100 bg-white text-slate-600 hover:bg-violet-50"
            }`}
          >
            {item.capacite} mL
          </button>
        ))}
      </div>

      {/* MODE LECTURE */}

      {mode === "lecture" ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <CarteSeringue
            key={revision}
            modele={modele}
            cran={cran}
          />

          <div className="rounded-[28px] bg-violet-50 p-6">
            <h3 className="text-lg font-black text-slate-900">
              Quel volume contient cette seringue ?
            </h3>

            <p className="mt-3 mb-5 text-sm leading-6 text-slate-600">
              Observe le bord du piston noir situé du côté de
              l&apos;embout de la seringue.
            </p>

            <ChampNumerique
              valeur={reponse}
              modifier={setReponse}
              label="Volume contenu dans la seringue"
              bloque={corrige}
            />

            {!corrige && (
              <button
                type="button"
                onClick={verifier}
                disabled={!Number.isFinite(lireNombre(reponse))}
                className={`${boutonPrincipal} mt-5 w-full`}
              >
                Vérifier ma réponse
              </button>
            )}
          </div>
        </div>
      ) : (
        /* MODE PRÉPARATION */

        <div className="mt-6 space-y-5">
          <div className="grid items-stretch gap-5 xl:grid-cols-2">
            {/* PRESCRIPTION */}

            <Etape titre="01 — Prescription simulée">
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <div className="border-b border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-500">
                    Ordonnance médicale
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Simulation pédagogique
                  </p>
                </div>

                <div className="space-y-4 p-4">
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-400">
                      Patient fictif
                    </p>

                    <p className="mt-1 font-black text-slate-800">
                      {scenario.patient} — adulte
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase text-slate-400">
                      Indication du scénario
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-700">
                      {scenario.indication}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-violet-50 p-4">
                    <p className="text-xs font-bold uppercase text-violet-700">
                      Prescription
                    </p>

                    <p className="mt-2 text-xl font-black text-slate-950">
                      {scenario.medicament}{" "}
                      {format(scenario.dosePrescrite)} mg{" "}
                      {scenario.voie}
                    </p>

                    <p className="mt-2 text-sm text-slate-600">
                      {scenario.frequence}
                    </p>
                  </div>

                  <p className="text-xs leading-5 text-slate-500">
                    Calcul du volume de solution non diluée.
                    La pertinence clinique de la prescription
                    n&apos;est pas évaluée.
                  </p>
                </div>
              </div>
            </Etape>

            {/* FIOLE ET ÉTIQUETTE */}

            <EtiquetteMedicament
              titre="02 — Lire l'étiquette"
              nom={scenario.medicament}
              quantite={scenario.quantiteContenant}
              volume={scenario.volumeAmpoule}
            />
          </div>

          {/* CALCUL */}

          <Etape titre="03 — Calculer le volume à prélever">
            <div className="grid items-center gap-5 md:grid-cols-2">
              <p className="text-sm leading-6 text-slate-600">
                À partir de la prescription et de l&apos;étiquette,
                calcule le volume de solution non diluée correspondant
                à la dose prescrite.
              </p>

              <ChampNumerique
                valeur={reponse}
                modifier={setReponse}
                label="Volume calculé"
                bloque={corrige}
              />
            </div>
          </Etape>

          {/* SERINGUE ET COMMANDES */}

          <div className="rounded-[30px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-pink-50 p-4 sm:p-6">
            <p className={titreEtape}>
              04 — Préparer la seringue
            </p>

            <h3 className="mt-3 text-2xl font-black text-slate-950">
              Ajuste ton piston
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Utilise les boutons ou le curseur pour reproduire
              ton résultat. Observe la seringue se remplir.
            </p>

            <div className="mt-6 grid items-center gap-5 md:grid-cols-2">
              <CarteSeringue
                key={revision}
                modele={modele}
                cran={cran}
              />

              <div className="space-y-4">
                <CommandeVolume
                  titre="Volume préparé"
                  cran={cran}
                  maximum={modele.divisions}
                  graduation={modele.graduation}
                  modifier={setCran}
                  bloque={corrige}
                />

                {volumeSelectionne > scenario.volumeAmpoule && (
                  <p className="rounded-2xl bg-amber-50 p-4 text-sm font-bold text-amber-800">
                    Le volume sélectionné dépasse le volume
                    disponible dans la fiole.
                  </p>
                )}

                <div className="flex items-start gap-3 rounded-2xl bg-amber-50 p-4">
                  <Lightbulb className="h-5 w-5 shrink-0 text-amber-700" />

                  <p className="text-xs leading-5 text-amber-800">
                    Lis le volume au bord du piston noir situé
                    le plus près de l&apos;embout. Utilise le zoom
                    pour mieux voir les graduations.
                  </p>
                </div>

                {!corrige && (
                  <button
                    type="button"
                    disabled={!Number.isFinite(lireNombre(reponse))}
                    onClick={verifier}
                    className={`${boutonPrincipal} w-full`}
                  >
                    <ClipboardCheck className="h-5 w-5" />
                    Valider ma préparation
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {!corrige && (
        <ChangerSituation action={() => nouveau()} />
      )}

      {/* RÉSULTATS DISTINCTS */}

      {corrige && mode === "preparation" && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <ResultatPartiel
            titre="Calcul du volume"
            valeur={`${reponse} mL`}
            correct={bonCalcul}
          />

          <ResultatPartiel
            titre="Positionnement du piston"
            valeur={`${format(volumeSelectionne)} mL`}
            correct={bonPiston}
          />
        </div>
      )}

      {corrige && (
        <Correction
          correct={correct}
          titre={`${format(volumeAttendu)} mL`}
          etapes={
            mode === "lecture"
              ? [
                  `Capacité de la seringue : ${modele.capacite} mL.`,
                  `Chaque graduation représente ${format(modele.graduation)} mL.`,
                  `Le piston est positionné à la graduation ${cranAttendu}.`,
                  `${cranAttendu} × ${format(modele.graduation)} = ${format(volumeAttendu)} mL.`,
                ]
              : [
                  `Prescription : ${scenario.medicament} ${format(scenario.dosePrescrite)} mg ${scenario.voie}.`,
                  `Étiquette : ${format(scenario.quantiteContenant)} mg dans ${format(scenario.volumeAmpoule)} mL.`,
                  `Concentration = ${format(scenario.quantiteContenant)} ÷ ${format(scenario.volumeAmpoule)} = ${format(concentration)} mg/mL.`,
                  "Volume à prélever = dose prescrite ÷ concentration.",
                  `${format(scenario.dosePrescrite)} ÷ ${format(concentration)} = ${format(volumeAttendu)} mL.`,
                  `Ton calcul : ${reponse} mL — ${bonCalcul ? "correct" : "à revoir"}.`,
                  `Ton piston : ${format(volumeSelectionne)} mL — ${bonPiston ? "correct" : "à revoir"}.`,
                  "Ce calcul ne valide pas la prescription, la dilution ni les modalités d'administration.",
                ]
          }
          suivant={() => nouveau()}
        />
      )}
    </section>
  );
}

// =====================================================
// ATELIER 4 — POMPE VOLUMÉTRIQUE
// =====================================================

function SimulateurPompe({
  enregistrer,
}: {
  enregistrer: Enregistrer;
}) {
  const [scenario, setScenario] = useState({
    volume: 500,
    minutes: 240,
    dejaPerfuse: 0,
  });

  const [debitEntre, setDebitEntre] = useState("");
  const [volumeEntre, setVolumeEntre] = useState("");

  const [champActif, setChampActif] =
    useState<"debit" | "volume">("debit");

  const [corrige, setCorrige] = useState(false);

  const restant = scenario.volume - scenario.dejaPerfuse;

  const debitAttendu = arrondir(
    (restant * 60) / scenario.minutes,
    1
  );

  const bonDebit = comparer(debitEntre, debitAttendu);
  const bonVolume = comparer(volumeEntre, restant);
  const correct = bonDebit && bonVolume;

  const valide =
    Number.isFinite(lireNombre(debitEntre)) &&
    Number.isFinite(lireNombre(volumeEntre));

  function nouveau() {
    const volume = choisir([250, 500, 750, 1000]);

    setScenario({
      volume,
      dejaPerfuse: choisir([0, volume * 0.2, volume * 0.4]),
      minutes: choisir([30, 45, 60, 90, 120, 180, 240, 360, 480]),
    });

    setDebitEntre("");
    setVolumeEntre("");
    setChampActif("debit");
    setCorrige(false);
  }

  function appuyer(touche: string) {
    if (corrige) return;

    const modifier = (ancien: string) => {
      if (touche === "C") return "";
      if (touche === "," && ancien.includes(",")) return ancien;
      if (ancien.length >= 8) return ancien;
      if (touche === "," && ancien === "") return "0,";
      return ancien + touche;
    };

    if (champActif === "debit") {
      setDebitEntre(modifier);
    } else {
      setVolumeEntre(modifier);
    }
  }

  function verifier() {
    if (corrige || !valide) return;
    setCorrige(true);
    enregistrer(correct);
  }

  const heures = Math.floor(scenario.minutes / 60);
  const minutes = scenario.minutes % 60;

  const dureeTexte = [
    heures > 0 ? `${heures} h` : "",
    minutes > 0 ? `${minutes} min` : "",
  ].filter(Boolean).join(" ");

  return (
    <section className={carteAtelier}>
      <EnteteAtelier
        numero="04"
        titre="Pompe volumétrique"
        description="Calcule le débit et le volume à perfuser, puis programme la pompe virtuelle."
        icon={Activity}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* SITUATION */}

        <div>
          <Etape titre="Situation simulée">
            <h3 className="text-xl font-black text-slate-950">
              Programmer une perfusion
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Un soluté fictif de {scenario.volume} mL est disponible.
              {" "}
              {scenario.dejaPerfuse > 0
                ? `${scenario.dejaPerfuse} mL ont déjà été perfusés.`
                : "La perfusion n'a pas encore commencé."}
              {" "}Le volume restant doit être perfusé en {dureeTexte}.
            </p>
          </Etape>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              ["Volume initial", `${scenario.volume} mL`],
              ["Déjà perfusé", `${scenario.dejaPerfuse} mL`],
              ["Temps disponible", dureeTexte],
              ["Arrondissement", "0,1 mL/h"],
            ].map(([titre, valeur]) => (
              <div key={titre} className={carte}>
                <p className="text-xs font-bold text-slate-500">
                  {titre}
                </p>

                <p className="mt-2 text-xl font-black text-violet-800">
                  {valeur}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-3xl bg-violet-50 p-5">
            <p className="font-black text-violet-800">
              Ta mission
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Entre le débit en mL/h, arrondi à une décimale,
              ainsi que le volume restant à perfuser (VTBI).
              N&apos;arrondis qu&apos;à la fin de tes calculs.
            </p>
          </div>

          {!corrige && (
            <ChangerSituation action={nouveau} />
          )}
        </div>

        {/* POMPE VIRTUELLE */}

        <div className="rounded-[30px] bg-gradient-to-br from-violet-100 via-slate-50 to-white p-4 sm:p-5">
          <div className="mx-auto max-w-sm rounded-[32px] border-2 border-slate-300 bg-slate-200 p-5 shadow-xl">
            <p className="text-center text-[10px] font-black uppercase tracking-[0.25em] text-slate-500">
              Repère Infusion Lab
            </p>

            {/* ÉCRAN */}

            <div className="mt-4 rounded-[22px] border-4 border-slate-400 bg-slate-900 p-4 text-white">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Mode simulation
                </p>

                <span className="h-2 w-2 rounded-full bg-amber-400" />
              </div>

              {([
                ["debit", "Débit", debitEntre, "mL/h"],
                ["volume", "Volume à perfuser", volumeEntre, "mL"],
              ] as const).map(([champ, titre, valeur, unite]) => (
                <button
                  key={champ}
                  type="button"
                  onClick={() => setChampActif(champ)}
                  disabled={corrige}
                  aria-pressed={champActif === champ}
                  className={`mt-3 w-full rounded-xl border p-3 text-left ${
                    champActif === champ
                      ? "border-violet-400 bg-slate-800"
                      : "border-slate-700"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-300">
                    {titre}
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="break-all text-3xl font-black tabular-nums">
                      {valeur || "—"}
                    </span>

                    <span className="text-xs font-bold text-slate-400">
                      {unite}
                    </span>
                  </div>
                </button>
              ))}

              <p className="mt-4 text-center text-[10px] font-bold uppercase text-amber-300">
                {corrige
                  ? "Simulation terminée"
                  : "En attente de validation"}
              </p>
            </div>

            {/* CLAVIER */}

            <div className="mt-5 grid grid-cols-3 gap-2">
              {[
                "1", "2", "3",
                "4", "5", "6",
                "7", "8", "9",
                ",", "0", "C",
              ].map((touche) => (
                <button
                  key={touche}
                  type="button"
                  disabled={corrige}
                  onClick={() => appuyer(touche)}
                  aria-label={touche === "C" ? "Effacer" : touche}
                  className={`rounded-xl border border-slate-300 py-4 text-xl font-black shadow-sm disabled:opacity-50 ${
                    touche === "C"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-white text-slate-700 hover:bg-violet-50"
                  }`}
                >
                  {touche}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={corrige}
                onClick={() =>
                  setChampActif(
                    champActif === "debit" ? "volume" : "debit"
                  )
                }
                className="rounded-xl bg-slate-300 px-3 py-4 text-xs font-black text-slate-700 disabled:opacity-40"
              >
                Champ suivant
              </button>

              <button
                type="button"
                disabled={corrige || !valide}
                onClick={verifier}
                className="rounded-xl bg-emerald-600 px-3 py-4 text-xs font-black text-white disabled:opacity-40"
              >
                Valider
              </button>
            </div>

            <p className="mt-5 text-center text-[10px] font-bold text-slate-500">
              APPAREIL FICTIF — SIMULATION
            </p>
          </div>
        </div>
      </div>

      {corrige && (
        <Correction
          correct={correct}
          titre={`${format(debitAttendu)} mL/h — ${format(restant)} mL`}
          etapes={[
            `Volume restant : ${scenario.volume} − ${scenario.dejaPerfuse} = ${format(restant)} mL.`,
            `Durée disponible : ${scenario.minutes} minutes.`,
            "Débit = volume restant × 60 ÷ durée en minutes.",
            `(${format(restant)} × 60) ÷ ${scenario.minutes} = ${format(debitAttendu)} mL/h après arrondissement.`,
            `Ton débit : ${debitEntre} mL/h — ${bonDebit ? "correct" : "incorrect"}.`,
            `Ton volume : ${volumeEntre} mL — ${bonVolume ? "correct" : "incorrect"}.`,
            "Cette programmation concerne uniquement une pompe virtuelle.",
          ]}
          suivant={nouveau}
        />
      )}
    </section>
  );
}

// =====================================================
// ATELIER 5 — BANQUE DE DILUTIONS
// =====================================================

type ScenarioDilution = {
  concentrationInitiale: number;
  concentrationFinale: number;
  volumeFinal: number;
  volumeFiole: number;
};

const banqueDilutions: ScenarioDilution[] = [
  {
    concentrationInitiale: 40,
    concentrationFinale: 10,
    volumeFinal: 20,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 50,
    concentrationFinale: 10,
    volumeFinal: 10,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 100,
    concentrationFinale: 20,
    volumeFinal: 25,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 100,
    concentrationFinale: 10,
    volumeFinal: 50,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 50,
    concentrationFinale: 5,
    volumeFinal: 20,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 20,
    concentrationFinale: 5,
    volumeFinal: 40,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 25,
    concentrationFinale: 5,
    volumeFinal: 30,
    volumeFiole: 10,
  },
  {
    concentrationInitiale: 40,
    concentrationFinale: 5,
    volumeFinal: 32,
    volumeFiole: 10,
  },
];

// =====================================================
// CONTENANT DE DILUTION VIRTUEL
// =====================================================

function ContenantDilution({
  medicament,
  diluant,
  objectif,
  capacite,
}: {
  medicament: number;
  diluant: number;
  objectif: number;
  capacite: number;
}) {
  const verreId = useId();

  const fond = 240;
  const hauteur = 200;

  const hauteurMedicament =
    (medicament / capacite) * hauteur;

  const hauteurDiluant =
    (diluant / capacite) * hauteur;

  const positionObjectif =
    fond - (objectif / capacite) * hauteur;

  const graduations = Array.from(
    { length: Math.floor(capacite / 5) + 1 },
    (_, i) => i * 5
  );

  return (
    <div className={carte}>
      <svg
        viewBox="0 0 240 290"
        className="mx-auto h-[320px] w-full"
        role="img"
        aria-label={`Contenant virtuel de ${format(medicament + diluant)} mL`}
      >
        <defs>
          <linearGradient id={verreId}>
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="30%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        {/* BOUCHON */}

        <rect
          x="85" y="5" width="70" height="22"
          rx="5" fill="#64748b"
        />

        <rect
          x="90" y="25" width="60" height="15"
          rx="3" fill="#cbd5e1"
        />

        {/* CONTENANT */}

        <rect
          x="55" y="32" width="130" height="218"
          rx="12"
          fill={`url(#${verreId})`}
          stroke="#94a3b8"
          strokeWidth="2"
        />

        {/* SOLUTION MÈRE */}

        <rect
          x="61"
          y={fond - hauteurMedicament}
          width="118"
          height={hauteurMedicament}
          fill="#a78bfa"
        />

        {/* DILUANT */}

        <rect
          x="61"
          y={fond - hauteurMedicament - hauteurDiluant}
          width="118"
          height={hauteurDiluant}
          fill="#bfdbfe"
        />

        {/* REFLET */}

        <rect
          x="67" y="43" width="7" height="190"
          rx="3" fill="white" opacity="0.5"
        />

        {/* GRADUATIONS */}

        {graduations.map((volume) => {
          const y =
            fond - (volume / capacite) * hauteur;

          return (
            <g key={volume}>
              <line
                x1="163" x2="185"
                y1={y} y2={y}
                stroke="#475569"
                strokeWidth="1.4"
              />

              <text
                x="191" y={y + 3}
                fontSize="10"
                fontWeight="600"
                fill="#475569"
              >
                {volume}
              </text>
            </g>
          );
        })}

        {/* VOLUME FINAL DEMANDÉ */}

        <line
          x1="45" x2="185"
          y1={positionObjectif}
          y2={positionObjectif}
          stroke="#7c3aed"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        <text
          x="40"
          y={positionObjectif + 4}
          textAnchor="end"
          fontSize="10"
          fontWeight="bold"
          fill="#7c3aed"
        >
          {objectif}
        </text>

        <text
          x="205" y="25"
          fontSize="10"
          fontWeight="bold"
          fill="#64748b"
        >
          mL
        </text>

        <text
          x="120" y="275"
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="#64748b"
        >
          CONTENANT VIRTUEL
        </text>
      </svg>

      <div className="flex flex-wrap justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-violet-400" />

          <span className="text-xs font-bold text-slate-600">
            Solution mère
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-300" />

          <span className="text-xs font-bold text-slate-600">
            Diluant
          </span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs leading-5 text-slate-500">
        La ligne pointillée indique le volume final demandé.
        Les couleurs distinguent les volumes ajoutés,
        et non une séparation réelle des liquides.
      </p>
    </div>
  );
}

// =====================================================
// SIMULATEUR DE DILUTION
// =====================================================

function SimulateurDilution({
  enregistrer,
}: {
  enregistrer: Enregistrer;
}) {
  const [scenario, setScenario] =
    useState<ScenarioDilution>(banqueDilutions[0]);

  const [reponseMedicament, setReponseMedicament] =
    useState("");

  const [reponseDiluant, setReponseDiluant] =
    useState("");

  const [cranMedicament, setCranMedicament] =
    useState(0);

  const [volumeDiluant, setVolumeDiluant] =
    useState(0);

  const [corrige, setCorrige] = useState(false);
  const [revision, setRevision] = useState(0);

  const modele = seringues[3];

  const c1 = scenario.concentrationInitiale;
  const c2 = scenario.concentrationFinale;
  const v2 = scenario.volumeFinal;

  // RÉPONSES ATTENDUES

  const medicamentAttendu =
    arrondir((c2 * v2) / c1);

  const diluantAttendu =
    arrondir(v2 - medicamentAttendu);

  // VOLUMES PRÉPARÉS

  const volumeMedicament =
    arrondir(cranMedicament * modele.graduation);

  const volumeTotal =
    arrondir(volumeMedicament + volumeDiluant);

  const quantiteMedicament =
    arrondir(volumeMedicament * c1);

  const concentrationObtenue =
    volumeTotal > 0
      ? quantiteMedicament / volumeTotal
      : 0;

  // VALIDATIONS

  const bonCalculMedicament = comparer(
    reponseMedicament,
    medicamentAttendu
  );

  const bonCalculDiluant = comparer(
    reponseDiluant,
    diluantAttendu
  );

  const bonPrelevement =
    Math.abs(volumeMedicament - medicamentAttendu) < 1e-8;

  const bonDiluant =
    Math.abs(volumeDiluant - diluantAttendu) < 1e-8;

  const bonVolumeFinal =
    Math.abs(volumeTotal - v2) < 1e-8;

  const correct =
    bonCalculMedicament &&
    bonCalculDiluant &&
    bonPrelevement &&
    bonDiluant &&
    bonVolumeFinal;

  const valide =
    Number.isFinite(lireNombre(reponseMedicament)) &&
    Number.isFinite(lireNombre(reponseDiluant));

  function nouveau() {
    setScenario(
      choisir(
        banqueDilutions.filter((item) => item !== scenario)
      )
    );

    setReponseMedicament("");
    setReponseDiluant("");
    setCranMedicament(0);
    setVolumeDiluant(0);
    setCorrige(false);
    setRevision((n) => n + 1);
  }

  function verifier() {
    if (corrige || !valide) return;

    setCorrige(true);
    enregistrer(correct);
  }

  return (
    <section className={carteAtelier}>
      <EnteteAtelier
        numero="05"
        titre="Dilution de médicaments"
        description="Calcule les volumes nécessaires, prélève la solution mère et ajoute le diluant pour obtenir la concentration demandée."
        icon={FlaskConical}
      />

      <div className="mt-6 space-y-5">
        {/* ÉTAPE 1 — PRESCRIPTION */}

        <Etape titre="01 — Prescription simulée">
          <div className="rounded-2xl bg-violet-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-700">
              Médicament X — produit fictif
            </p>

            <p className="mt-3 text-xl font-black leading-relaxed text-slate-950 sm:text-2xl">
              Préparer {v2} mL d&apos;une solution à{" "}
              {format(c2)} mg/mL.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Pour cet exercice, considère que les volumes sont
              additifs et que le diluant ne contient aucun
              médicament.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-500">
                Concentration demandée
              </p>

              <p className="mt-2 text-2xl font-black text-violet-800">
                {format(c2)} mg/mL
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-4">
              <p className="text-xs font-bold text-slate-500">
                Volume final
              </p>

              <p className="mt-2 text-2xl font-black text-blue-800">
                {v2} mL
              </p>
            </div>
          </div>
        </Etape>

        {/* ÉTAPE 2 — FIOLES */}

        <div>
          <p className={titreEtape}>
            02 — Lire les étiquettes
          </p>

          <div className="mt-4 grid gap-5 xl:grid-cols-2">
            <EtiquetteMedicament
              titre="Solution mère"
              nom="Médicament X"
              quantite={c1 * scenario.volumeFiole}
              volume={scenario.volumeFiole}
            />

            <EtiquetteMedicament
              titre="Diluant disponible"
              nom="Diluant"
              quantite={0}
              volume={100}
              diluant
            />
          </div>
        </div>

        {/* ÉTAPE 3 — CALCULS */}

        <Etape titre="03 — Effectuer les calculs">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-violet-50 p-5">
              <ChampNumerique
                valeur={reponseMedicament}
                modifier={setReponseMedicament}
                label="Volume de solution mère à prélever"
                bloque={corrige}
              />
            </div>

            <div className="rounded-3xl bg-blue-50 p-5">
              <ChampNumerique
                valeur={reponseDiluant}
                modifier={setReponseDiluant}
                label="Volume de diluant à ajouter"
                bloque={corrige}
              />
            </div>
          </div>

          {!corrige && (
            <details className="mt-5 rounded-2xl bg-amber-50 p-4">
              <summary className="cursor-pointer font-bold text-amber-800">
                Besoin d&apos;un indice ?
              </summary>

              <div className="mt-4 space-y-3 text-sm leading-6 text-amber-900">
                <p>C1 : concentration initiale</p>
                <p>V1 : volume de solution mère</p>
                <p>C2 : concentration finale</p>
                <p>V2 : volume final</p>

                <div className="rounded-xl bg-white p-4 text-center">
                  <p className="text-xl font-black">
                    C1 × V1 = C2 × V2
                  </p>

                  <p className="mt-3 font-black">
                    V1 = (C2 × V2) ÷ C1
                  </p>
                </div>

                <p>
                  Volume de diluant = volume final − volume
                  de solution mère.
                </p>
              </div>
            </details>
          )}
        </Etape>

        {/* ÉTAPE 4 — PRÉLÈVEMENT */}

        <div className="rounded-[30px] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-pink-50 p-4 sm:p-6">
          <p className={titreEtape}>
            04 — Prélever la solution mère
          </p>

          <h3 className="mt-3 text-2xl font-black text-slate-950">
            Ajuste ta seringue
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Reproduis le volume calculé en ajustant le piston.
          </p>

          <div className="mt-6 grid items-center gap-5 md:grid-cols-2">
            <CarteSeringue
              key={revision}
              modele={modele}
              cran={cranMedicament}
            />

            <div className="space-y-4">
              <CommandeVolume
                titre="Solution mère prélevée"
                cran={cranMedicament}
                maximum={modele.divisions}
                graduation={modele.graduation}
                modifier={setCranMedicament}
                bloque={corrige}
              />

              <div className="rounded-2xl bg-violet-100 p-4">
                <p className="text-xs font-bold text-violet-700">
                  Quantité de médicament prélevée
                </p>

                <p className="mt-2 text-2xl font-black text-violet-900">
                  {format(quantiteMedicament)} mg
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ÉTAPE 5 — DILUTION */}

        <div className="rounded-[30px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-violet-50 p-4 sm:p-6">
          <p className={titreEtape}>
            05 — Ajouter le diluant
          </p>

          <h3 className="mt-3 text-2xl font-black text-slate-950">
            Prépare ta solution finale
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Le volume prélevé à l&apos;étape précédente est reporté
            dans le contenant virtuel. Ajuste maintenant le volume
            de diluant.
          </p>

          <div className="mt-6 grid items-center gap-5 md:grid-cols-2">
            <ContenantDilution
              medicament={volumeMedicament}
              diluant={volumeDiluant}
              objectif={v2}
              capacite={v2 + modele.capacite}
            />

            <div className="space-y-4">
              <CommandeVolume
                titre="Diluant ajouté"
                cran={volumeDiluant}
                maximum={v2}
                graduation={1}
                modifier={setVolumeDiluant}
                bloque={corrige}
                bleu
              />

              {/* COMPOSITION FINALE */}

              <div className={carte}>
                <p className="font-black text-slate-950">
                  Composition de ta préparation
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-violet-50 p-3">
                    <span className="text-sm font-bold text-violet-700">
                      Solution mère
                    </span>

                    <span className="font-black text-violet-800">
                      {format(volumeMedicament)} mL
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-blue-50 p-3">
                    <span className="text-sm font-bold text-blue-700">
                      Diluant
                    </span>

                    <span className="font-black text-blue-800">
                      {format(volumeDiluant)} mL
                    </span>
                  </div>

                  <div className="rounded-2xl bg-slate-900 p-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-300">
                      Volume final obtenu
                    </p>

                    <p className="mt-2 text-4xl font-black">
                      {format(volumeTotal)} mL
                    </p>

                    <p className="mt-2 text-xs text-slate-300">
                      Volume demandé : {v2} mL
                    </p>
                  </div>

                  {volumeTotal > v2 && (
                    <p className="rounded-xl bg-amber-50 p-3 text-xs font-bold text-amber-800">
                      Attention, ton volume dépasse le volume
                      final demandé.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* VALIDATION */}

        {!corrige && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => {
                setCranMedicament(0);
                setVolumeDiluant(0);
              }}
              className={`${boutonSecondaire} w-full`}
            >
              <RefreshCw className="h-4 w-4" />
              Vider la préparation
            </button>

            <button
              type="button"
              disabled={!valide}
              onClick={verifier}
              className={`${boutonPrincipal} w-full`}
            >
              <ClipboardCheck className="h-5 w-5" />
              Valider ma dilution
            </button>

            {!valide && (
              <p className="text-center text-xs text-slate-500">
                Complète les deux calculs de l&apos;étape 3
                avant de valider.
              </p>
            )}
          </div>
        )}
      </div>

      {!corrige && (
        <ChangerSituation action={nouveau} />
      )}

      {/* RÉSULTATS PAR COMPÉTENCE */}

      {corrige && (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <ResultatPartiel
            titre="Calcul de la solution mère"
            valeur={`${reponseMedicament} mL`}
            correct={bonCalculMedicament}
          />

          <ResultatPartiel
            titre="Calcul du diluant"
            valeur={`${reponseDiluant} mL`}
            correct={bonCalculDiluant}
          />

          <ResultatPartiel
            titre="Prélèvement de la solution mère"
            valeur={`${format(volumeMedicament)} mL`}
            correct={bonPrelevement}
          />

          <ResultatPartiel
            titre="Ajout du diluant"
            valeur={`${format(volumeDiluant)} mL`}
            correct={bonDiluant}
          />

          <ResultatPartiel
            titre="Volume final"
            valeur={`${format(volumeTotal)} mL`}
            correct={bonVolumeFinal}
          />

          <ResultatPartiel
            titre="Concentration obtenue"
            valeur={
              volumeTotal > 0
                ? `${format(arrondir(concentrationObtenue, 3))} mg/mL`
                : "Non calculable"
            }
            correct={
              volumeTotal > 0 &&
              Math.abs(concentrationObtenue - c2) < 1e-8
            }
          />
        </div>
      )}

      {/* CORRECTION COMPLÈTE */}

      {corrige && (
        <Correction
          correct={correct}
          titre={`${format(medicamentAttendu)} mL de solution mère + ${format(diluantAttendu)} mL de diluant`}
          etapes={[
            `Concentration initiale C1 : ${format(c1)} mg/mL.`,
            `Concentration finale C2 : ${format(c2)} mg/mL.`,
            `Volume final demandé V2 : ${v2} mL.`,
            "Formule : C1 × V1 = C2 × V2.",
            "Volume de solution mère : V1 = (C2 × V2) ÷ C1.",
            `(${format(c2)} × ${v2}) ÷ ${format(c1)} = ${format(medicamentAttendu)} mL.`,
            `Volume de diluant : ${v2} − ${format(medicamentAttendu)} = ${format(diluantAttendu)} mL.`,
            `Quantité de médicament attendue : ${format(c1)} × ${format(medicamentAttendu)} = ${format(c2 * v2)} mg.`,
            `Concentration finale : ${format(c2 * v2)} ÷ ${v2} = ${format(c2)} mg/mL.`,
            "Le volume final comprend le volume de solution mère et le volume de diluant.",
            "Simulation mathématique uniquement. En clinique, il faut vérifier la compatibilité, le diluant, la stabilité et les modalités de préparation.",
          ]}
          suivant={nouveau}
        />
      )}
    </section>
  );
}

// =====================================================
// LISTE DES CINQ ATELIERS
// =====================================================

type Atelier =
  | "gouttes"
  | "lecture"
  | "preparation"
  | "pompe"
  | "dilution";

const ateliers: {
  id: Atelier;
  numero: string;
  titre: string;
  description: string;
  icon: LucideIcon;
  couleur: string;
}[] = [
  {
    id: "gouttes",
    numero: "01",
    titre: "Comptage des gouttes",
    description: "Observe et calcule un débit IV.",
    icon: Droplets,
    couleur: "bg-violet-100 text-violet-800",
  },
  {
    id: "lecture",
    numero: "02",
    titre: "Lecture de seringues",
    description: "Identifie le volume sur les graduations.",
    icon: Syringe,
    couleur: "bg-pink-100 text-pink-700",
  },
  {
    id: "preparation",
    numero: "03",
    titre: "Préparation de seringues",
    description: "Lis une prescription et prépare la seringue.",
    icon: FlaskConical,
    couleur: "bg-amber-100 text-amber-800",
  },
  {
    id: "pompe",
    numero: "04",
    titre: "Pompe volumétrique",
    description: "Programme une perfusion virtuelle.",
    icon: Activity,
    couleur: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "dilution",
    numero: "05",
    titre: "Dilution de médicaments",
    description: "Calcule et prépare une solution diluée.",
    icon: FlaskConical,
    couleur: "bg-blue-100 text-blue-800",
  },
];

// =====================================================
// PAGE PRINCIPALE
// =====================================================

const serifLaboratoire = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

/*
  Palette locale du laboratoire.
  Les couleurs des autres pages ne sont pas modifiées.
*/

const paletteLaboratoire = {
  "--color-violet-50": "#f6f1f8",
  "--color-violet-100": "#e4d9ed",
  "--color-violet-200": "#d8c7e3",
  "--color-violet-300": "#c4afd2",
  "--color-violet-400": "#b49fbf",
  "--color-violet-500": "#987ba5",
  "--color-violet-600": "#79558b",
  "--color-violet-700": "#765383",
  "--color-violet-800": "#493056",
  "--color-violet-900": "#33213e",
  "--color-violet-950": "#271b30",

  "--color-pink-50": "#fbf1f3",
  "--color-pink-100": "#f1dfe2",
  "--color-pink-200": "#e8c8ce",
  "--color-pink-400": "#c98798",
  "--color-pink-700": "#854557",
  "--color-pink-800": "#854557",

  "--color-slate-50": "#fbf9f6",
  "--color-slate-400": "#827389",
  "--color-slate-500": "#74667c",
  "--color-slate-600": "#64566d",
  "--color-slate-700": "#493d50",
  "--color-slate-950": "#33213e",
} as import("react").CSSProperties;

/* CONSEILS PÉDAGOGIQUES */

const conseilsAteliers: Record<Atelier, string> = {
  gouttes:
    "Observe attentivement la chambre compte-gouttes. Compte chaque goutte, puis utilise la durée du comptage pour déterminer le débit par minute.",

  lecture:
    "Prends le temps d’identifier la valeur de chaque petite graduation. Observe le bord du piston situé du côté de l’embout.",

  preparation:
    "Vérifie d’abord la dose prescrite, la quantité disponible, la concentration et les unités. Effectue ton calcul avant de préparer la seringue.",

  pompe:
    "Distingue le volume initial, le volume restant et le temps restant. Convertis correctement les minutes en heures avant de calculer le débit.",

  dilution:
    "Distingue la concentration initiale de la concentration finale. Le volume final comprend à la fois le médicament prélevé et le diluant ajouté.",
};

const objectifsAteliers: Record<Atelier, string[]> = {
  gouttes: [
    "Observer le débit réel simulé.",
    "Compter les gouttes avec précision.",
    "Convertir le résultat en gouttes par minute.",
  ],

  lecture: [
    "Identifier la capacité de la seringue.",
    "Comprendre ses graduations.",
    "Lire précisément le volume indiqué.",
  ],

  preparation: [
    "Interpréter une prescription fictive.",
    "Lire une étiquette de médicament.",
    "Calculer et préparer le volume attendu.",
  ],

  pompe: [
    "Calculer le volume restant.",
    "Convertir le temps disponible.",
    "Programmer les paramètres demandés.",
  ],

  dilution: [
    "Calculer le volume de solution mère.",
    "Déterminer le volume de diluant.",
    "Vérifier le volume et la concentration finale.",
  ],
};

/* STATISTIQUES INITIALES */

function creerStatistiquesInitiales(): Record<
  Atelier,
  { total: number; reussis: number }
> {
  return {
    gouttes: { total: 0, reussis: 0 },
    lecture: { total: 0, reussis: 0 },
    preparation: { total: 0, reussis: 0 },
    pompe: { total: 0, reussis: 0 },
    dilution: { total: 0, reussis: 0 },
  };
}

/* PAGE PRINCIPALE */

export default function SimulateurPage() {
  const [atelier, setAtelier] =
    useState<Atelier>("gouttes");

  const [statistiques, setStatistiques] = useState(
    creerStatistiquesInitiales
  );

  const [objectif, setObjectif] = useState(3);

  const [revision, setRevision] = useState(0);

  const [aideVisible, setAideVisible] =
    useState(false);

  const atelierActuel =
    ateliers.find((item) => item.id === atelier) ||
    ateliers[0];

  const IconAtelier = atelierActuel.icon;

  const total = Object.values(statistiques).reduce(
    (somme, stat) => somme + stat.total,
    0
  );

  const reussis = Object.values(statistiques).reduce(
    (somme, stat) => somme + stat.reussis,
    0
  );

  const precision =
    total > 0
      ? Math.round((reussis / total) * 100)
      : 0;

  const ateliersCommences = ateliers.filter(
    (item) => statistiques[item.id].total > 0
  ).length;

  const ateliersCompletes = ateliers.filter(
    (item) =>
      statistiques[item.id].reussis >= objectif
  ).length;

  const totalObjectif =
    objectif * ateliers.length;

  const progressionObjectif = ateliers.reduce(
    (somme, item) =>
      somme +
      Math.min(
        statistiques[item.id].reussis,
        objectif
      ),
    0
  );

  const pourcentageObjectif = Math.round(
    (progressionObjectif / totalObjectif) * 100
  );

  const atelierRecommande = ateliers.find(
    (item) =>
      statistiques[item.id].reussis < objectif
  );

  const statActuelle = statistiques[atelier];

  const objectifActuel = Math.min(
    statActuelle.reussis,
    objectif
  );

  const progressionActuelle = Math.round(
    (objectifActuel / objectif) * 100
  );

  function enregistrer(correct: boolean) {
    setStatistiques((anciennes) => ({
      ...anciennes,
      [atelier]: {
        total: anciennes[atelier].total + 1,
        reussis:
          anciennes[atelier].reussis +
          (correct ? 1 : 0),
      },
    }));
  }

  function changerAtelier(nouvelAtelier: Atelier) {
    if (nouvelAtelier === atelier) return;

    setAtelier(nouvelAtelier);
    setAideVisible(false);
  }

  function atelierSuivant() {
    const indexActuel = ateliers.findIndex(
      (item) => item.id === atelier
    );

    const prochain =
      ateliers[(indexActuel + 1) % ateliers.length];

    changerAtelier(prochain.id);
  }

  function reinitialiserSession() {
    const confirmer = window.confirm(
      "Veux-tu recommencer ta session ? Tes résultats actuels seront réinitialisés."
    );

    if (!confirmer) return;

    setStatistiques(creerStatistiquesInitiales());
    setAtelier("gouttes");
    setAideVisible(false);
    setRevision((ancienne) => ancienne + 1);
  }

  return (
    <main
      style={paletteLaboratoire}
      className="min-h-screen bg-[#fbf9f6] text-[#33213e]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-10">

        {/* RETOUR */}

        <Link
          href="/calculs"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] transition hover:text-[#33213e]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à Repère Calculs
        </Link>

        {/* HERO */}

        <header className="mt-6 overflow-hidden rounded-[28px] bg-[#dfd4ee]">
          <div className="grid lg:grid-cols-[1.35fr_0.65fr]">

            <div className="p-7 sm:p-12 lg:p-14">

              <div className="flex flex-wrap items-center gap-3">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#493056]">
                  <FlaskConical className="h-4 w-4" />
                  Repère Calculs
                </p>

                <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#493056]">
                  <Crown className="h-3.5 w-3.5 text-[#ad8850]" />
                  Premium
                </span>
              </div>

              <h1
                className="mt-6 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
                style={serifLaboratoire}
              >
                Le laboratoire
                <span className="block italic">
                  virtuel.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#493056] sm:text-lg">
                Manipule, calcule et développe tes réflexes.
                Prépare-toi à tes prochains laboratoires
                et stages grâce à des exercices interactifs
                que tu peux répéter à ton rythme.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#atelier-actif"
                  className={boutonPrincipal}
                >
                  Commencer mon entraînement
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#progression"
                  className={boutonSecondaire}
                >
                  Ma progression
                </a>
              </div>
            </div>

            <aside className="flex flex-col justify-between bg-[#493056] p-8 text-white sm:p-10">
              <Syringe
                className="h-20 w-20 text-[#dfd4ee]"
                strokeWidth={1}
              />

              <div className="mt-10">
                <p
                  className="text-5xl"
                  style={serifLaboratoire}
                >
                  5 ateliers.
                </p>

                <p className="mt-4 text-base leading-7 text-[#e4d9ed]">
                  Des compétences essentielles pour
                  gagner en aisance avant de manipuler
                  du matériel en milieu clinique.
                </p>

                <div className="mt-7 border-t border-white/20 pt-6">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <CheckCircle className="h-4 w-4 text-[#c9dccf]" />
                    Exercices interactifs
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-sm font-medium">
                    <CheckCircle className="h-4 w-4 text-[#c9dccf]" />
                    Corrections détaillées
                  </p>

                  <p className="mt-3 flex items-center gap-2 text-sm font-medium">
                    <CheckCircle className="h-4 w-4 text-[#c9dccf]" />
                    Entraînement à ton rythme
                  </p>
                </div>
              </div>
            </aside>

          </div>
        </header>

        {/* TABLEAU DE BORD DE SESSION */}

        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              titre: "Exercices complétés",
              valeur: total,
              icon: FlaskConical,
              couleur: "bg-[#e4d9ed] text-[#493056]",
            },
            {
              titre: "Réponses réussies",
              valeur: reussis,
              icon: CheckCircle,
              couleur: "bg-[#dfe9e2] text-[#4c6855]",
            },
            {
              titre: "Taux de réussite",
              valeur: total ? `${precision} %` : "—",
              icon: Target,
              couleur: "bg-[#eee6d8] text-[#78664b]",
            },
            {
              titre: "Objectifs atteints",
              valeur: `${ateliersCompletes}/5`,
              icon: Trophy,
              couleur: "bg-[#f1dfe2] text-[#854557]",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.titre}
                className={`rounded-2xl p-5 sm:p-6 ${item.couleur}`}
              >
                <Icon
                  className="h-6 w-6"
                  strokeWidth={1.5}
                />

                <p
                  className="mt-4 text-4xl"
                  style={serifLaboratoire}
                >
                  {item.valeur}
                </p>

                <p className="mt-2 text-xs font-semibold leading-6 sm:text-sm">
                  {item.titre}
                </p>
              </div>
            );
          })}
        </section>

        {/* OBJECTIF D’ENTRAÎNEMENT */}

        <section className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>
              <h2
                className="text-3xl"
                style={serifLaboratoire}
              >
                Ton objectif de session.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-[#64566d]">
                Choisis le nombre d’exercices réussis
                que tu souhaites atteindre dans chaque atelier.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[1, 3, 5].map((nombre) => (
                <button
                  key={nombre}
                  type="button"
                  aria-pressed={objectif === nombre}
                  onClick={() => setObjectif(nombre)}
                  className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                    objectif === nombre
                      ? "border-[#493056] bg-[#493056] text-white"
                      : "border-[#ded4e1] bg-[#fbf9f6] text-[#64566d] hover:bg-[#e4d9ed]"
                  }`}
                >
                  {nombre} {nombre > 1 ? "réussites" : "réussite"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-[#765383]">
              {progressionObjectif} / {totalObjectif} objectifs
            </p>

            <p className="font-semibold text-[#493056]">
              {pourcentageObjectif} %
            </p>
          </div>

          <div className="mt-3 h-3 overflow-hidden rounded-full bg-[#e4d9ed]">
            <div
              className="h-full rounded-full bg-[#789587] transition-all duration-500"
              style={{
                width: `${pourcentageObjectif}%`,
              }}
            />
          </div>

          {pourcentageObjectif === 100 && (
            <div
              aria-live="polite"
              className="mt-5 flex items-center gap-3 rounded-xl bg-[#dfe9e2] p-5 text-sm font-semibold text-[#4c6855]"
            >
              <Trophy className="h-5 w-5 shrink-0" />

              Bravo ! Tu as atteint ton objectif
              dans les cinq ateliers.
            </div>
          )}
        </section>

        {/* SÉLECTEUR D’ATELIERS */}

        <section className="mt-12">

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-4xl sm:text-5xl"
                style={serifLaboratoire}
              >
                Choisis ton atelier.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Travaille chaque compétence indépendamment
                ou complète l’ensemble du parcours.
              </p>
            </div>

            <p className="text-sm font-semibold text-[#765383]">
              {ateliersCommences}/5 ateliers pratiqués
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">

            {ateliers.map((item) => {
              const Icon = item.icon;

              const actif = atelier === item.id;

              const stat = statistiques[item.id];

              const objectifAtteint =
                stat.reussis >= objectif;

              const progression = Math.min(
                (stat.reussis / objectif) * 100,
                100
              );

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={actif}
                  onClick={() =>
                    changerAtelier(item.id)
                  }
                  className={`group flex min-w-0 flex-col rounded-2xl border p-5 text-left transition ${
                    actif
                      ? "border-[#493056] bg-[#493056] text-white"
                      : "border-[#ded4e1] bg-white text-[#33213e] hover:-translate-y-1 hover:border-[#987ba5]"
                  }`}
                >

                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        actif
                          ? "bg-white/15 text-white"
                          : item.couleur
                      }`}
                    >
                      <Icon
                        className="h-6 w-6"
                        strokeWidth={1.6}
                      />
                    </div>

                    {objectifAtteint && (
                      <CheckCircle
                        className={`h-5 w-5 shrink-0 ${
                          actif
                            ? "text-[#dfe9e2]"
                            : "text-[#4c6855]"
                        }`}
                      />
                    )}
                  </div>

                  <h3
                    className="mt-5 text-xl leading-tight sm:text-2xl"
                    style={serifLaboratoire}
                  >
                    {item.titre}
                  </h3>

                  <p
                    className={`mt-3 flex-1 text-xs leading-6 ${
                      actif
                        ? "text-[#dfd4ee]"
                        : "text-[#64566d]"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div
                    className={`mt-5 h-1.5 overflow-hidden rounded-full ${
                      actif
                        ? "bg-white/20"
                        : "bg-[#e4d9ed]"
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all ${
                        objectifAtteint
                          ? "bg-[#91b59d]"
                          : actif
                            ? "bg-[#dfd4ee]"
                            : "bg-[#987ba5]"
                      }`}
                      style={{
                        width: `${progression}%`,
                      }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold ${
                        actif
                          ? "text-[#dfd4ee]"
                          : "text-[#765383]"
                      }`}
                    >
                      {Math.min(stat.reussis, objectif)}/{objectif}
                    </span>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        actif
                          ? "text-white"
                          : "text-[#765383]"
                      }`}
                    />
                  </div>
                </button>
              );
            })}

          </div>

          <p className="mt-3 text-xs leading-6 text-[#765383]">
            Changer d’atelier réinitialise l’exercice
            en cours, mais conserve les résultats des
            exercices déjà complétés pendant la session.
          </p>
        </section>

        {/* ATELIER EN COURS */}

        <section
          id="atelier-actif"
          className="mt-10 scroll-mt-28"
        >

          <div className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">

            <div className="flex flex-col gap-5 bg-[#e4d9ed] p-6 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#493056] text-white">
                  <IconAtelier className="h-7 w-7" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#765383]">
                    Atelier en cours
                  </p>

                  <h2
                    className="mt-2 text-3xl"
                    style={serifLaboratoire}
                  >
                    {atelierActuel.titre}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                aria-expanded={aideVisible}
                onClick={() =>
                  setAideVisible(!aideVisible)
                }
                className={boutonSecondaire}
              >
                <Lightbulb className="h-4 w-4" />

                {aideVisible
                  ? "Masquer l’aide"
                  : "Besoin d’un indice ?"}
              </button>
            </div>

            {aideVisible && (
              <div className="border-b border-[#ded4e1] bg-[#eee6d8] p-6">
                <p className="flex items-center gap-2 font-semibold text-[#78664b]">
                  <Lightbulb className="h-5 w-5" />
                  Conseil pédagogique
                </p>

                <p className="mt-3 text-sm leading-7 text-[#78664b]">
                  {conseilsAteliers[atelier]}
                </p>

                <ul className="mt-5 space-y-3">
                  {objectifsAteliers[atelier].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-[#78664b]"
                    >
                      <CheckCircle className="mt-1 h-4 w-4 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#64566d]">
                  Objectif de cet atelier
                </p>

                <p className="text-sm font-semibold text-[#493056]">
                  {objectifActuel} / {objectif}
                </p>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e4d9ed]">
                <div
                  className="h-full rounded-full bg-[#789587] transition-all"
                  style={{
                    width: `${progressionActuelle}%`,
                  }}
                />
              </div>

              {statActuelle.reussis >= objectif && (
                <div
                  aria-live="polite"
                  className="mt-4 flex items-center gap-3 rounded-xl bg-[#dfe9e2] p-4 text-sm font-semibold text-[#4c6855]"
                >
                  <CheckCircle className="h-5 w-5 shrink-0" />

                  Objectif atteint ! Tu peux continuer
                  à pratiquer ou passer au prochain atelier.
                </div>
              )}
            </div>
          </div>

          {/* AFFICHAGE DES SIMULATEURS ORIGINAUX */}

          <div
            key={`${atelier}-${revision}`}
            className="mt-5"
          >

            {atelier === "gouttes" && (
              <SimulateurGouttes
                enregistrer={enregistrer}
              />
            )}

            {atelier === "lecture" && (
              <SimulateurSeringue
                mode="lecture"
                enregistrer={enregistrer}
              />
            )}

            {atelier === "preparation" && (
              <SimulateurSeringue
                mode="preparation"
                enregistrer={enregistrer}
              />
            )}

            {atelier === "pompe" && (
              <SimulateurPompe
                enregistrer={enregistrer}
              />
            )}

            {atelier === "dilution" && (
              <SimulateurDilution
                enregistrer={enregistrer}
              />
            )}

          </div>

          {/* PASSER À L’ATELIER SUIVANT */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ded4e1] bg-white p-5">
            <p className="text-sm leading-7 text-[#64566d]">
              Envie de travailler une autre compétence ?
            </p>

            <button
              type="button"
              onClick={atelierSuivant}
              className={boutonSecondaire}
            >
              Atelier suivant
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* RECOMMANDATION */}

        {atelierRecommande && (
          <section className="mt-8 rounded-2xl bg-[#e4d9ed] p-6 sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#765383]">
                  <Target className="h-4 w-4" />
                  Prochain objectif
                </p>

                <h2
                  className="mt-3 text-3xl"
                  style={serifLaboratoire}
                >
                  {atelierRecommande.titre}
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#493056]">
                  Il te reste{" "}
                  {objectif -
                    statistiques[atelierRecommande.id].reussis}{" "}
                  exercice(s) à réussir dans cet atelier
                  pour atteindre ton objectif actuel.
                </p>
              </div>

              <a
                href="#atelier-actif"
                onClick={() =>
                  changerAtelier(atelierRecommande.id)
                }
                className={boutonPrincipal}
              >
                Pratiquer cet atelier
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </section>
        )}

        {/* PROGRESSION DÉTAILLÉE */}

        <section
          id="progression"
          className="mt-16 scroll-mt-28"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-4xl sm:text-5xl"
                style={serifLaboratoire}
              >
                Mes résultats.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#64566d]">
                Consulte tes réussites et identifie
                les compétences à pratiquer davantage.
              </p>
            </div>

            <button
              type="button"
              onClick={reinitialiserSession}
              className={boutonSecondaire}
            >
              <RefreshCw className="h-4 w-4" />
              Nouvelle session
            </button>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">
            {ateliers.map((item) => {
              const Icon = item.icon;

              const stat = statistiques[item.id];

              const taux =
                stat.total > 0
                  ? Math.round(
                      (stat.reussis / stat.total) * 100
                    )
                  : 0;

              return (
                <div
                  key={item.id}
                  className="border-b border-[#ded4e1] p-6 last:border-0 sm:p-8"
                >
                  <div className="grid items-center gap-5 md:grid-cols-[1.3fr_0.7fr_1fr]">

                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.couleur}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      <div>
                        <h3 className="font-semibold">
                          {item.titre}
                        </h3>

                        <p className="mt-1 text-xs text-[#765383]">
                          {stat.total === 0
                            ? "Pas encore pratiqué"
                            : `${stat.total} exercice(s) complété(s)`}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div>
                        <p className="text-xs text-[#765383]">
                          Réussites
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-[#4c6855]">
                          {stat.reussis}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-[#765383]">
                          À revoir
                        </p>

                        <p className="mt-1 text-2xl font-semibold text-[#854557]">
                          {stat.total - stat.reussis}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between gap-2">
                        <p className="text-xs font-semibold text-[#765383]">
                          Taux de réussite
                        </p>

                        <span className="text-xs font-semibold">
                          {stat.total ? `${taux} %` : "—"}
                        </span>
                      </div>

                      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e4d9ed]">
                        <div
                          className={`h-full rounded-full transition-all ${
                            taux >= 80
                              ? "bg-[#789587]"
                              : taux >= 60
                                ? "bg-[#987ba5]"
                                : "bg-[#c5a573]"
                          }`}
                          style={{
                            width: `${taux}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <p
                      className={`text-xs font-semibold ${
                        stat.reussis >= objectif
                          ? "text-[#4c6855]"
                          : "text-[#765383]"
                      }`}
                    >
                      {stat.reussis >= objectif
                        ? "Objectif de session atteint"
                        : `${Math.min(stat.reussis, objectif)}/${objectif} exercices réussis`}
                    </p>

                    <a
                      href="#atelier-actif"
                      onClick={() =>
                        changerAtelier(item.id)
                      }
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#765383] transition hover:text-[#33213e]"
                    >
                      Pratiquer
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs leading-6 text-[#765383]">
            Les résultats sont conservés pendant cette session.
            Ils ne représentent pas une validation officielle
            de compétence clinique.
          </p>
        </section>

        {/* AUTRES OUTILS */}

        <section className="mt-12">
          <h2
            className="text-3xl"
            style={serifLaboratoire}
          >
            Poursuis ton entraînement.
          </h2>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Link
              href="/calculs"
              className="group flex flex-col rounded-[24px] bg-[#e4d9ed] p-7 transition hover:-translate-y-1"
            >
              <Calculator
                className="h-9 w-9 text-[#493056]"
                strokeWidth={1.5}
              />

              <h3
                className="mt-6 text-3xl"
                style={serifLaboratoire}
              >
                Exercices de calcul
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#493056]">
                Révise les formules, les conversions,
                les doses et les calculs de perfusion.
              </p>

              <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
                Pratiquer les calculs
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </p>
            </Link>

            <Link
              href="/calculs/examen"
              className="group flex flex-col rounded-[24px] bg-[#493056] p-7 text-white transition hover:-translate-y-1"
            >
              <ClipboardCheck
                className="h-9 w-9 text-[#dfd4ee]"
                strokeWidth={1.5}
              />

              <h3
                className="mt-6 text-3xl"
                style={serifLaboratoire}
              >
                Mode examen
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-[#e4d9ed]">
                Mets tes connaissances à l’épreuve
                et prépare-toi à une évaluation de
                calculs de médicaments.
              </p>

              <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
                Commencer un examen
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </p>
            </Link>
          </div>
        </section>

        {/* AVERTISSEMENT */}

        <footer className="mt-12 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#765383]" />

            <div>
              <h2 className="font-semibold">
                Un laboratoire conçu pour apprendre.
              </h2>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Les prescriptions, étiquettes, seringues,
                pompes, concentrations et situations
                présentées sont fictives et destinées
                exclusivement à l’apprentissage.
              </p>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Cet outil ne doit pas être utilisé pour
                déterminer, préparer, diluer, administrer
                ou ajuster un traitement chez un véritable
                patient. Les modalités de préparation,
                concentrations, graduations et compatibilités
                doivent être validées avec les références
                professionnelles appropriées.
              </p>

              <p className="mt-3 text-xs leading-7 text-[#64566d]">
                Le laboratoire ne remplace pas les
                monographies, les instructions des fabricants,
                les protocoles, les doubles vérifications
                requises ni le jugement clinique.
              </p>

              <p className="mt-4 text-xs font-semibold text-[#765383]">
                Repère PTI · Repère Calculs
              </p>
            </div>
          </div>
        </footer>

      </div>
    </main>
  );
}