
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import PTIResultat from "@/components/PTIResultat";
import jsPDF from "jspdf";
import {
  ClipboardList,
  Sparkles,
  Crown,
  ShieldCheck,
  FileText,
  Download,
  Lock,
  ArrowRight,
  Stethoscope,
} from "lucide-react";

type SectionsPDF = {
  resume: boolean;
  donnees: boolean;
  pti: boolean;
  justification: boolean;
  validation: boolean;
  retenir: boolean;
  premium: boolean;
  avertissement: boolean;
};

const LIMITE_GRATUITE = 10;

function getSchoolYear() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  const year = Number(
    parts.find((p) => p.type === "year")?.value
  );

  const month = Number(
    parts.find((p) => p.type === "month")?.value
  );

  return month >= 9 ? year : year - 1;
}

export default function GenererPage() {
  const [userId, setUserId] = useState("");
  const [premium, setPremium] = useState(false);
  const [situation, setSituation] = useState("");
  const [resultat, setResultat] = useState("");
  const [chargement, setChargement] = useState(false);
  const [modeComplexe, setModeComplexe] = useState(false);
  const [generationReussie, setGenerationReussie] = useState(false);

  const [schoolYear, setSchoolYear] = useState(getSchoolYear);
  const [quotaUsed, setQuotaUsed] = useState<number | null>(null);
  const [actualisation, setActualisation] = useState(0);
  const [statutCharge, setStatutCharge] = useState(false);

  const quotaAtteint =
    !premium &&
    quotaUsed !== null &&
    quotaUsed >= LIMITE_GRATUITE;

  const [sectionsPDF, setSectionsPDF] = useState<SectionsPDF>({
    resume: true,
    donnees: true,
    pti: true,
    justification: true,
    validation: true,
    retenir: true,
    premium: true,
    avertissement: true,
  });

  // RÉCUPÉRATION DU PROFIL ET DU QUOTA ANNUEL

  useEffect(() => {
    let actif = true;

    const getUser = async () => {
      const annee = getSchoolYear();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!actif) return;

      setSchoolYear(annee);

      if (!user) {
        setUserId("");
        setPremium(false);
        setQuotaUsed(null);
        setModeComplexe(false);
        setStatutCharge(true);
        return;
      }

      setUserId(user.id);

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("premium")
        .eq("id", user.id)
        .maybeSingle();

      if (!actif) return;

      if (profileError || !profile) {
        setPremium(false);
        setQuotaUsed(null);
        setModeComplexe(false);
        setStatutCharge(true);
        return;
      }

      const isPremium = profile.premium === true;

      setPremium(isPremium);

      if (!isPremium) {
        setModeComplexe(false);
      }

      if (isPremium) {
        setQuotaUsed(null);
      } else {
        const { data: usage, error } = await supabase
          .from("pti_annual_usage")
          .select("used")
          .eq("user_id", user.id)
          .eq("school_year", annee)
          .maybeSingle();

        if (!actif) return;

        if (error) {
          console.error("Erreur quota :", error.message);
          setQuotaUsed(null);
        } else {
          setQuotaUsed(usage?.used ?? 0);
        }
      }

      setStatutCharge(true);
    };

    void getUser();

    window.addEventListener("focus", getUser);

    return () => {
      actif = false;
      window.removeEventListener("focus", getUser);
    };
  }, [actualisation]);

  // GÉNÉRATION DU PTI

  const genererPTI = async () => {
    if (chargement || !statutCharge) return;

    if (quotaAtteint) {
      return;
    }

    setGenerationReussie(false);

    try {
      if (!situation.trim()) {
        setResultat(
          "Décris une situation clinique avant de générer un PTI."
        );
        return;
      }

      setChargement(true);
      setResultat("Génération en cours...");

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setResultat(
          "Tu dois être connectée pour générer un PTI."
        );
        return;
      }

      const response = await fetch("/api/generer-pti", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          situation,
          modeComplexe,
        }),
      });

      const data = await response.json();

      // ACTUALISATION DU QUOTA

      if (data.quota && typeof data.quota.used === "number") {
        setPremium(false);
        setQuotaUsed(data.quota.used);
        setSchoolYear(data.quota.schoolYear);
      } else if (response.ok && data.quota === null) {
        setPremium(true);
        setQuotaUsed(null);
      }

      if (!response.ok) {
        setResultat(
          data.error || "Erreur lors de la génération."
        );
        return;
      }

      setResultat(data.resultat);
      setGenerationReussie(true);

      // GOOGLE ANALYTICS

      if (typeof window !== "undefined") {
        // @ts-ignore
        window.gtag?.("event", "pti_generated", {
          mode: modeComplexe ? "complexe" : "standard",
        });
      }

      // SAUVEGARDE DU PTI

      const currentUserId = session.user.id;

      const { error } = await supabase.from("ptis").insert({
        user_id: currentUserId,
        situation,
        resultat: data.resultat,
      });

      if (error) {
        console.error("Erreur Supabase :", error.message);
        return;
      }

      // STATISTIQUES GÉNÉRALES DU PROFIL

      const { data: profile } = await supabase
        .from("profiles")
        .select("pti_count")
        .eq("id", currentUserId)
        .maybeSingle();

      if (!profile) {
        await supabase.from("profiles").insert({
          id: currentUserId,
          pti_count: 1,
        });
      } else {
        await supabase
          .from("profiles")
          .update({
            pti_count: (profile.pti_count || 0) + 1,
          })
          .eq("id", currentUserId);
      }
    } catch (error) {
      console.error(error);

      setGenerationReussie(false);

      setResultat(
        "Erreur de connexion avec l'API."
      );
    } finally {
      setChargement(false);
      setActualisation((n) => n + 1);
    }
  };

  // PERSONNALISATION DU PDF

  const changerSectionPDF = (section: keyof SectionsPDF) => {
    setSectionsPDF((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const filtrerSectionsPourPDF = () => {
    const sections = [
      {
        key: "resume",
        titres: [
          "# Résumé de la situation",
          "Résumé de la situation",
        ],
      },
      {
        key: "donnees",
        titres: [
          "# Données significatives",
          "Données significatives",
        ],
      },
      {
        key: "pti",
        titres: ["# PTI suggéré", "PTI suggéré"],
      },
      {
        key: "justification",
        titres: [
          "# Justification clinique globale",
          "Justification clinique globale",
        ],
      },
      {
        key: "validation",
        titres: [
          "# Éléments à valider",
          "Éléments à valider",
        ],
      },
      {
        key: "retenir",
        titres: [
          "# À retenir pour l’étudiante",
          "À retenir pour l’étudiante",
        ],
      },
      {
        key: "premium",
        titres: ["# Mode Premium", "Mode Premium"],
      },
      {
        key: "avertissement",
        titres: [
          "# Avertissement éducatif",
          "Avertissement éducatif",
        ],
      },
    ] as const;

    const lignes = resultat.split("\n");
    const lignesFiltrees: string[] = [];

    let garderSection = true;

    for (const ligne of lignes) {
      const ligneNettoyee = ligne.trim();

      const sectionTrouvee = sections.find((section) =>
        section.titres.some((titre) =>
          ligneNettoyee.startsWith(titre)
        )
      );

      if (sectionTrouvee) {
        garderSection =
          sectionsPDF[sectionTrouvee.key as keyof SectionsPDF];
      }

      if (garderSection) {
        lignesFiltrees.push(ligne);
      }
    }

    const texteFinal = lignesFiltrees.join("\n").trim();

    return (
      texteFinal ||
      "Aucune section sélectionnée pour le PDF."
    );
  };

  const ajouterTexteAvecPages = (
    doc: jsPDF,
    texte: string,
    x: number,
    yDepart: number,
    largeur: number
  ) => {
    const lignes = doc.splitTextToSize(texte, largeur);

    let y = yDepart;

    lignes.forEach((ligne: string) => {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }

      doc.text(ligne, x, y);

      y += 5;
    });

    return y;
  };

  const telechargerPDF = () => {
    if (!premium) {
      alert(
        "L’export PDF est réservé aux utilisateurs Premium."
      );
      return;
    }

    if (!resultat || !generationReussie) {
      alert("Génère d’abord un PTI.");
      return;
    }

    const contenuPDF = filtrerSectionsPourPDF();

    if (
      contenuPDF ===
      "Aucune section sélectionnée pour le PDF."
    ) {
      alert(
        "Sélectionne au moins une section à inclure dans le PDF."
      );
      return;
    }

    const doc = new jsPDF();

    const date = new Date().toLocaleDateString("fr-CA");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Repère PTI", 20, 20);

    doc.setFontSize(13);
    doc.text(
      "Plan thérapeutique infirmier suggéré",
      20,
      30
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);

    doc.text(`Date : ${date}`, 20, 38);

    doc.text(
      "Outil éducatif - Ne remplace pas le jugement clinique.",
      20,
      44
    );

    doc.setDrawColor(91, 33, 182);
    doc.line(20, 50, 190, 50);

    let y = 60;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);

    doc.text("Situation clinique fournie :", 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);

    y = ajouterTexteAvecPages(
      doc,
      situation,
      20,
      y,
      170
    );

    y += 10;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    doc.setFont("helvetica", "bold");

    doc.text("PTI sélectionné :", 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");

    ajouterTexteAvecPages(
      doc,
      contenuPDF,
      20,
      y,
      170
    );

    doc.save("repere-pti.pdf");
  };

  const resultatPret =
    generationReussie && Boolean(resultat);

  const optionsPDF: {
    key: keyof SectionsPDF;
    label: string;
    description: string;
  }[] = [
    {
      key: "resume",
      label: "Résumé de la situation",
      description: "Titre clinique court.",
    },
    {
      key: "donnees",
      label: "Données significatives",
      description: "Données subjectives, objectives et contexte.",
    },
    {
      key: "pti",
      label: "Constats et directives",
      description: "Le cœur du PTI.",
    },
    {
      key: "justification",
      label: "Justification clinique",
      description: "Raisonnement global.",
    },
    {
      key: "validation",
      label: "Éléments à valider",
      description: "Protocoles, outils et encadrement.",
    },
    {
      key: "retenir",
      label: "À retenir",
      description: "Points pédagogiques pour l’étudiante.",
    },
    {
      key: "premium",
      label: "Analyse avancée",
      description: "Sections Premium si présentes.",
    },
    {
      key: "avertissement",
      label: "Avertissement éducatif",
      description: "Mention de prudence.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf9f6] text-[#33213e]">
      <section className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">



        <div className="relative z-10">

          {/* EN-TÊTE */}

          <div className="mb-6 grid gap-5 lg:mb-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">

            <div className="flex flex-col justify-center rounded-2xl bg-[#dfd4ee] px-6 py-10 sm:p-10 lg:px-12">

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
                <Sparkles className="h-4 w-4" />
                Assistant clinique IA
              </p>

              <h1
                className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight text-[#33213e] sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}
              >
                Générer un <span className="italic">PTI.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#493056] md:text-lg md:leading-8">
                Décris une situation clinique anonymisée et obtiens une ébauche
                structurée pour soutenir ton apprentissage, tes stages et ton
                raisonnement clinique.
              </p>

              <div className="mt-6 flex items-start gap-3 border-t border-[#b49fbf] pt-5 text-sm leading-6 text-[#493056]">
                <Lock className="mt-0.5 h-5 w-5 shrink-0" />
                <p id="rappel-confidentialite">
                  Aucune information permettant d’identifier un patient ne doit
                  être inscrite.
                </p>
              </div>

            </div>

            {/* STATUT DU COMPTE */}

            <div className="rounded-2xl border border-[#ded4e1] bg-white p-6 md:p-8">

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#684775]">

                Statut

              </p>

              <h2 className="mt-3 text-2xl font-bold text-[#33213e]">

                {!statutCharge
                  ? "Chargement…"
                  : premium
                    ? "Premium actif"
                    : "Version gratuite"}

              </h2>

              <p className="mt-3 text-sm leading-6 text-[#64566d]">

                {premium
                  ? "PTI illimités, cas complexes et export PDF personnalisé débloqués."
                  : "La version gratuite permet de générer 10 PTI par année scolaire."}

              </p>

              {/* COMPTEUR ANNUEL */}

              {!premium && statutCharge && userId && (

                <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5">

                  {quotaUsed === null ? (

                    <p className="text-sm text-[#6d6073]">

                      Compteur temporairement indisponible.

                    </p>

                  ) : (

                    <>

                      <div className="flex items-center justify-between gap-3">

                        <p className="text-sm font-semibold text-[#493056]">

                          Mes générations gratuites

                        </p>

                        <span className="text-xl font-bold text-[#493056]">

                          {quotaUsed}/{LIMITE_GRATUITE}

                        </span>

                      </div>

                      {/* BARRE DE PROGRESSION */}

                      <div
                        className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e4d9ed]"
                        role="progressbar"
                        aria-label="PTI gratuits utilisés"
                        aria-valuemin={0}
                        aria-valuemax={LIMITE_GRATUITE}
                        aria-valuenow={Math.min(quotaUsed, LIMITE_GRATUITE)}
                      >

                        <div

                          className={`h-full rounded-full transition-all duration-500 ${
                            quotaAtteint
                              ? "bg-red-500"
                              : "bg-[#79558b]"
                          }`}

                          style={{
                            width: `${Math.min(
                              100,
                              (quotaUsed / LIMITE_GRATUITE) * 100
                            )}%`,
                          }}

                        />

                      </div>

                      <p
                        className={`mt-3 text-sm font-medium ${
                          quotaAtteint
                            ? "text-red-700"
                            : "text-[#64566d]"
                        }`}
                      >

                        {quotaAtteint
                          ? "Tu as atteint ta limite annuelle."
                          : `Il te reste ${Math.max(
                              0,
                              LIMITE_GRATUITE - quotaUsed
                            )} PTI gratuits.`}

                      </p>

                      <p className="mt-2 text-xs text-[#6d6073]">

                        Renouvellement le 1er septembre {schoolYear + 1}.

                      </p>

                      {quotaAtteint && (

                        <div className="mt-4 rounded-2xl bg-[#f2ecf5] p-4">

                          <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">

                            <Crown className="h-4 w-4" />

                            Prête pour ton prochain stage ?

                          </p>

                          <p className="mt-2 text-sm leading-6 text-[#64566d]">

                            Continue de développer ton raisonnement clinique
                            sans limite avec Repère PTI Premium.

                          </p>

                        </div>

                      )}

                    </>

                  )}

                  <button

                    type="button"

                    onClick={() =>
                      setActualisation((n) => n + 1)
                    }

                    className="mt-3 text-xs font-semibold text-[#493056] underline"

                  >

                    Actualiser mon compteur

                  </button>

                </div>

              )}

              {/* AVANTAGES PREMIUM */}

              {premium && (

                <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#f2ecf5] p-5">

                  <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">

                    <Crown className="h-5 w-5" />

                    Générations illimitées

                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">

                    Profite de Repère PTI sans limite annuelle.

                  </p>

                </div>

              )}

              <div className="mt-5 rounded-xl bg-[#e4d9ed] p-5">

                <p className="flex items-start gap-2 text-sm font-semibold text-[#493056]">

                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />

                  Outil éducatif

                </p>

                <p className="mt-2 text-sm leading-6 text-[#64566d]">

                  Ne remplace pas le jugement clinique, les politiques locales
                  ou la validation par une personne qualifiée.

                </p>

              </div>

              {!premium && (

                <a

                  href="/premium"

                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#60406f]"

                >

                  <Crown className="h-4 w-4" />

                  Passer Premium

                  <ArrowRight className="h-4 w-4" />

                </a>

              )}

            </div>

          </div>

          {/* FORMULAIRE ET RÉSULTATS */}

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">

            <div className="min-w-0 rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-7">

              <div className="flex items-start gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e4d9ed]">

                  <Stethoscope className="h-6 w-6 text-[#493056]" />

                </div>

                <div>

                  <h2 id="titre-situation" className="text-2xl font-bold text-[#33213e]">

                    Situation clinique

                  </h2>

                  <p id="aide-situation" className="mt-2 text-sm leading-6 text-[#6d6073]">

                    Décris les signes, symptômes, antécédents et le contexte,
                    sans nom, date de naissance ou information identifiable.

                  </p>

                </div>

              </div>

              <textarea

                aria-labelledby="titre-situation"
                aria-describedby="aide-situation rappel-confidentialite"
                className="mt-6 min-h-[240px] w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5 text-base leading-7 text-[#33213e] outline-none transition placeholder:text-[#827488] focus:border-[#79558b] focus:ring-2 focus:ring-[#dfd4ee] disabled:cursor-not-allowed disabled:opacity-70 md:min-h-[310px]"

                placeholder="Ex. Patient de 72 ans, insuffisance cardiaque, SpO₂ 89 %, dyspnée, prise de poids de 2 kg en 2 jours..."

                value={situation}

                onChange={(e) => setSituation(e.target.value)}

                disabled={chargement}

              />

              {/* MODE CAS COMPLEXE */}

              <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#f2ecf5] p-4">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <div className="flex flex-wrap items-center gap-2">

                      <p className="font-bold text-[#33213e]">

                        Cas complexe

                      </p>

                      <span className="inline-flex items-center gap-1 rounded-full bg-[#33213e] px-3 py-1 text-xs font-semibold text-white">

                        <Crown className="h-3.5 w-3.5" />

                        Premium

                      </span>

                    </div>

                    <p className="mt-2 text-sm leading-6 text-[#6d6073]">

                      Analyse plus poussée : priorités, complications possibles,
                      surveillance avancée et signes de détérioration.

                    </p>

                  </div>

                  <button

                    type="button"

                    disabled={chargement || !statutCharge}

                    onClick={() => {

                      if (!premium) {
                        window.location.href = "/premium";
                        return;
                      }

                      setModeComplexe(!modeComplexe);

                    }}

                    className={`relative h-8 w-14 shrink-0 rounded-full transition ${
                      modeComplexe
                        ? "bg-[#33213e]"
                        : "bg-[#c8bdcb]"
                    } disabled:opacity-60`}

                    role="switch"

                    aria-label="Activer le mode cas complexe"

                    aria-checked={modeComplexe}

                  >

                    <span

                      className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition ${
                        modeComplexe ? "left-7" : "left-1"
                      }`}

                    />

                  </button>

                </div>

              </div>

              {/* BOUTON DE GÉNÉRATION */}

              <button

                onClick={genererPTI}

                disabled={
                  chargement ||
                  !statutCharge ||
                  quotaAtteint
                }

                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-8 py-4 font-semibold text-white transition hover:bg-[#60406f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79558b] disabled:cursor-not-allowed disabled:opacity-60"

              >

                {chargement
                  ? "Génération..."
                  : !statutCharge
                    ? "Chargement..."
                    : quotaAtteint
                      ? "Limite annuelle atteinte"
                      : modeComplexe
                        ? "Générer le PTI complexe"
                        : "Générer le PTI"}

                {!chargement && !quotaAtteint && (

                  <ArrowRight className="h-4 w-4" />

                )}

                {quotaAtteint && (

                  <Lock className="h-4 w-4" />

                )}

              </button>

              {/* MESSAGE LORSQUE LE QUOTA EST ATTEINT */}

              {quotaAtteint && (

                <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#e4d9ed] p-5">

                  <p className="flex items-center gap-2 font-semibold text-[#493056]">

                    <Crown className="h-5 w-5" />

                    Ton apprentissage ne s’arrête pas ici.

                  </p>

                  <p className="mt-3 text-sm leading-6 text-[#64566d]">

                    Tu as utilisé tes 10 générations gratuites pour cette
                    année scolaire. Tes anciens PTI restent accessibles.

                    Passe Premium pour continuer à générer des PTI sans limite
                    et profiter de toutes les fonctionnalités avancées.

                  </p>

                  <a

                    href="/premium"

                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#60406f]"

                  >

                    Découvrir Repère PTI Premium

                    <ArrowRight className="h-4 w-4" />

                  </a>

                </div>

              )}

            </div>

            {/* SECTION RÉSULTATS */}

            <div className="min-w-0 rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-7">

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e4d9ed]">

                    <ClipboardList className="h-6 w-6 text-[#493056]" />

                  </div>

                  <div>

                    <h2 className="text-2xl font-bold text-[#33213e]">

                      PTI suggéré

                    </h2>

                    <p className="mt-2 text-sm text-[#6d6073]">

                      Ton plan apparaîtra ici après génération.

                    </p>

                  </div>

                </div>

                {modeComplexe && (

                  <span className="w-fit rounded-full bg-[#e4d9ed] px-4 py-2 text-xs font-semibold text-[#493056]">

                    👑 Cas complexe

                  </span>

                )}

              </div>

              <div className="mt-6 min-h-[360px] rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-3 md:min-h-[430px] md:p-5">

                {resultat ? (

                  resultatPret ? (

                    <PTIResultat contenu={resultat} />

                  ) : (

                    <div role="status" className="flex min-h-[300px] items-center justify-center text-center text-sm font-semibold text-[#684775] md:min-h-[360px]">

                      {resultat}

                    </div>

                  )

                ) : (

                  <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 text-center text-sm text-[#64566d] md:min-h-[360px]">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e4d9ed] text-[#493056]">
                      <ClipboardList className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <p className="max-w-xs leading-6">
                      Génère un PTI pour voir les résultats ici.
                    </p>
                  </div>

                )}

              </div>

              {resultatPret && (

                <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">

                  ⚠️ Ce PTI est une ébauche éducative. Valide toujours avec les
                  consignes de ton programme, les outils officiels, les
                  politiques du milieu et le jugement clinique.

                </p>

              )}

              {/* EXPORT PDF */}

              {resultatPret && (

                <div className="mt-4 rounded-2xl border border-[#ded4e1] bg-white p-4 sm:p-5">

                  <p className="flex items-center gap-2 font-bold text-[#493056]">

                    <FileText className="h-5 w-5" />

                    Personnaliser mon PDF {premium ? "" : "— Premium"}

                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#6d6073]">

                    Coche les sections que tu veux inclure dans ton PDF.

                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">

                    {optionsPDF.map((option) => (

                      <label

                        key={option.key}

                        className="flex cursor-pointer gap-3 rounded-2xl bg-[#f2ecf5] p-3 text-sm text-[#493056] transition hover:bg-[#e4d9ed]"

                      >

                        <input

                          type="checkbox"

                          checked={sectionsPDF[option.key]}

                          onChange={() =>
                            changerSectionPDF(option.key)
                          }

                          className="mt-1 h-4 w-4 shrink-0 accent-[#493056]"

                        />

                        <span>

                          <span className="block font-semibold">

                            {option.label}

                          </span>

                          <span className="mt-0.5 block text-xs leading-5 text-[#6d6073]">

                            {option.description}

                          </span>

                        </span>

                      </label>

                    ))}

                  </div>

                  {premium ? (

                    <button

                      onClick={telechargerPDF}

                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#60406f] sm:w-auto"

                    >

                      <Download className="h-4 w-4" />

                      Télécharger le PDF personnalisé

                    </button>

                  ) : (

                    <div className="mt-5 rounded-2xl bg-[#f2ecf5] p-4 text-sm text-[#493056]">

                      <p className="flex items-center gap-2 font-semibold">

                        <Lock className="h-4 w-4" />

                        Export PDF Premium

                      </p>

                      <p className="mt-1">

                        Passe Premium pour télécharger un PDF personnalisé.

                      </p>

                      <a

                        href="/premium"

                        className="mt-3 inline-flex font-semibold text-[#493056] hover:text-[#33213e]"

                      >

                        Débloquer l’export PDF →

                      </a>

                    </div>

                  )}

                </div>

              )}

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
