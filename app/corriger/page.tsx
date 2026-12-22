"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Crown,
  Loader2,
  Lock,
  Sparkles,
  UploadCloud,
  FileText,
  ShieldCheck,
  Copy,
  X,
  AlertTriangle,
  Brain,
  ClipboardList,
} from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_TEXT_LENGTH = 30000;
const MAX_CONTEXT_LENGTH = 6000;

const policeTitre = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

const bouton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-6 py-3 text-sm font-semibold text-[#493056] transition hover:bg-[#f2ecf5]";

async function extrairePDF(fichier: File) {
  const pdfjs = await import("pdfjs-dist");

  pdfjs.GlobalWorkerOptions.workerSrc =
    "/pdf.worker.min.mjs";

  const buffer = await fichier.arrayBuffer();

  const chargement = pdfjs.getDocument({
    data: new Uint8Array(buffer),
  });

  try {
    const pdf = await chargement.promise;

    if (pdf.numPages > 25) {
      throw new Error(
        "Le document dépasse la limite de 25 pages."
      );
    }

    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const contenu = await page.getTextContent();

      const texte = contenu.items
        .map((item) => {
          if ("str" in item) {
            return item.str +
              (item.hasEOL ? "\n" : " ");
          }

          return "";
        })
        .join("");

      // Lecture des champs de formulaire PDF remplissables.

      const annotations = await page.getAnnotations();

      const champs: string[] = [];

      for (const annotation of annotations) {
        if (
          annotation.fieldType === "Tx" &&
          typeof annotation.fieldValue === "string" &&
          annotation.fieldValue.trim()
        ) {
          const libelle =
            annotation.alternativeText ||
            annotation.fieldName ||
            "Champ du formulaire";

          champs.push(
            `${libelle} : ${annotation.fieldValue}`
          );
        }
      }

      pages.push(
        [
          `--- Page ${i} ---`,
          texte,
          champs.length > 0
            ? "\nChamps remplis :\n" +
              champs.join("\n")
            : "",
        ].join("\n")
      );
    }

    return pages.join("\n\n");
  } finally {
    await chargement.destroy();
  }
}

async function extraireWord(fichier: File) {
  const module = await import("mammoth");
  const mammoth = module.default ?? module;

  const buffer = await fichier.arrayBuffer();

  const resultat = await mammoth.extractRawText({
    arrayBuffer: buffer,
  });

  return resultat.value;
}

export default function CorrigerPTIPage() {
  const [pti, setPti] = useState("");
  const [contexte, setContexte] = useState("");
  const [correction, setCorrection] = useState("");

  const [loading, setLoading] = useState(false);
  const [importation, setImportation] =
    useState(false);

  const [erreur, setErreur] = useState("");
  const [nomFichier, setNomFichier] =
    useState("");

  const [confidentialite, setConfidentialite] =
    useState(false);

  const [copie, setCopie] = useState(false);
  const [survol, setSurvol] = useState(false);

  const [loadingPremium, setLoadingPremium] =
    useState(true);

  const [connecte, setConnecte] =
    useState(false);

  const [estPremium, setEstPremium] =
    useState(false);

  const [erreurAcces, setErreurAcces] =
    useState("");

  const fichierRef = useRef<HTMLInputElement>(null);
  const resultatRef = useRef<HTMLElement>(null);

  // VÉRIFICATION DE L’ACCÈS

  useEffect(() => {
    let actif = true;

    async function verifierAcces() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (!actif) return;

        if (!user) {
          setConnecte(false);
          setEstPremium(false);
          return;
        }

        setConnecte(true);

        const { data, error } = await supabase
          .from("profiles")
          .select("premium")
          .eq("id", user.id)
          .maybeSingle();

        if (!actif) return;

        if (error) {
          setErreurAcces(
            "Impossible de vérifier ton abonnement pour le moment."
          );
          return;
        }

        setEstPremium(data?.premium === true);
      } catch {
        if (actif) {
          setErreurAcces(
            "La vérification de ton compte a échoué."
          );
        }
      } finally {
        if (actif) {
          setLoadingPremium(false);
        }
      }
    }

    verifierAcces();

    return () => {
      actif = false;
    };
  }, []);

  // IMPORTATION DU DOCUMENT

  async function importerFichier(fichier: File) {
    if (loading || importation) return;

    setErreur("");

    const nom = fichier.name.toLowerCase();

    const estPDF = nom.endsWith(".pdf");
    const estWord = nom.endsWith(".docx");

    if (!estPDF && !estWord) {
      setErreur(
        "Utilise un document PDF ou Word au format .docx."
      );
      return;
    }

    if (
      fichier.size === 0 ||
      fichier.size > MAX_FILE_SIZE
    ) {
      setErreur(
        "Le document doit être valide et ne pas dépasser 4 Mo."
      );
      return;
    }

    if (
      pti.trim() &&
      !window.confirm(
        "Remplacer le texte actuel par le contenu du fichier ?"
      )
    ) {
      return;
    }

    setImportation(true);

    try {
      let texte = "";

      if (estPDF) {
        texte = await extrairePDF(fichier);
      } else {
        texte = await extraireWord(fichier);
      }

      texte = texte.trim();

      const contenuReel = texte
        .replace(/--- Page \d+ ---/g, "")
        .trim();

      if (contenuReel.length < 20) {
        setErreur(
          "Aucun texte exploitable n’a été détecté. Si ton PDF est numérisé ou contient uniquement des images, exporte-le en PDF textuel ou utilise le document Word original."
        );
        return;
      }

      if (texte.length > MAX_TEXT_LENGTH) {
        setErreur(
          "Le document contient trop de texte. Importe seulement les pages pertinentes de ton PTI."
        );
        return;
      }

      setPti(texte);
      setNomFichier(fichier.name);
      setConfidentialite(false);
      setCorrection("");
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes("25 pages")
      ) {
        setErreur(error.message);
      } else {
        setErreur(
          "Impossible de lire ce document. Vérifie qu’il n’est pas endommagé ou protégé par un mot de passe."
        );
      }
    } finally {
      setImportation(false);
    }
  }

  // CORRECTION PAR INTELLIGENCE ARTIFICIELLE

  async function corrigerPTI() {
    if (
      loading ||
      importation ||
      pti.trim().length < 20 ||
      !confidentialite
    ) {
      return;
    }

    if (pti.length > MAX_TEXT_LENGTH) {
      setErreur(
        "Le PTI contient trop de texte."
      );
      return;
    }

    setLoading(true);
    setErreur("");
    setCorrection("");
    setCopie(false);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.access_token) {
        setErreur(
          "Ta session a expiré. Reconnecte-toi."
        );
        return;
      }

      const res = await fetch("/api/corriger-pti", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          pti: pti.trim(),
          contexte: contexte.trim(),
          confidentialite,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErreur(
          data.error ||
            "Une erreur est survenue."
        );
        return;
      }

      if (
        typeof data.correction !== "string" ||
        !data.correction.trim()
      ) {
        setErreur(
          "Aucune correction n’a été reçue."
        );
        return;
      }

      setCorrection(data.correction);

      setTimeout(() => {
        resultatRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);
    } catch {
      setErreur(
        "Impossible de corriger le PTI pour le moment."
      );
    } finally {
      setLoading(false);
    }
  }

  async function copierCorrection() {
    try {
      await navigator.clipboard.writeText(correction);
      setCopie(true);
    } catch {
      setErreur(
        "Impossible de copier automatiquement le texte."
      );
    }
  }

  function effacerDocument() {
    setPti("");
    setNomFichier("");
    setCorrection("");
    setConfidentialite(false);
    setErreur("");

    if (fichierRef.current) {
      fichierRef.current.value = "";
    }
  }

  // CHARGEMENT DE L’ABONNEMENT

  if (loadingPremium) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbf9f6] px-4">
        <div className="rounded-2xl border border-[#ded4e1] bg-white p-10 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#765383]" />

          <p className="mt-4 text-sm font-semibold text-[#64566d]">
            Vérification de ton accès...
          </p>
        </div>
      </main>
    );
  }

  // ERREUR DE VÉRIFICATION

  if (erreurAcces) {
    return (
      <main className="min-h-screen bg-[#fbf9f6] px-4 py-12 text-[#33213e]">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#ded4e1] bg-white p-8 text-center">
          <AlertTriangle className="mx-auto h-9 w-9 text-[#854557]" />

          <h1 className="mt-5 text-2xl font-bold">
            Vérification indisponible
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#64566d]">
            {erreurAcces}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className={`${bouton} mt-6`}
          >
            Réessayer
          </button>
        </div>
      </main>
    );
  }

  // CONNEXION OU PREMIUM REQUIS

  if (!connecte || !estPremium) {
    return (
      <main className="min-h-screen bg-[#fbf9f6] px-4 py-10 text-[#33213e]">
        <div className="mx-auto max-w-4xl">

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l’accueil
          </Link>

          <section className="mt-6 rounded-2xl bg-[#dfd4ee] p-8 sm:p-14">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#493056] text-white">

              {connecte ? (
                <Crown className="h-7 w-7" />
              ) : (
                <Lock className="h-7 w-7" />
              )}

            </div>

            <h1
              style={policeTitre}
              className="mt-6 text-4xl font-medium leading-tight sm:text-6xl"
            >
              Améliore ton PTI,
              <span className="italic">
                {" "}développe ton jugement clinique.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#493056]">

              {!connecte
                ? "Connecte-toi pour vérifier ton accès au correcteur Premium."
                : "Débloque le correcteur Premium pour analyser tes documents PDF et Word et recevoir une rétroaction pédagogique détaillée."}

            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <Link
                href={connecte ? "/premium" : "/login"}
                className={bouton}
              >
                {connecte
                  ? "Découvrir Premium"
                  : "Me connecter"}

                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/generer"
                className={boutonSecondaire}
              >
                Générer un PTI
              </Link>

            </div>

          </section>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">

            {[
              {
                titre: "Importation de documents",
                texte:
                  "Dépose ton PTI en PDF ou Word.",
                icon: FileText,
              },
              {
                titre: "Raisonnement clinique",
                texte:
                  "Comprends les points forts et les éléments à améliorer.",
                icon: Brain,
              },
              {
                titre: "Rétroaction détaillée",
                texte:
                  "Obtiens des suggestions et des explications pédagogiques.",
                icon: ClipboardList,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.titre}
                  className="rounded-2xl border border-[#ded4e1] bg-white p-6"
                >

                  <Icon className="h-7 w-7 text-[#765383]" />

                  <h2 className="mt-4 font-bold">
                    {item.titre}
                  </h2>

                  <p className="mt-2 text-sm leading-7 text-[#64566d]">
                    {item.texte}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </main>
    );
  }

  // PAGE DU CORRECTEUR

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à l’accueil
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 rounded-2xl bg-[#dfd4ee] p-7 sm:p-12">

          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#493056]">
            <Crown className="h-4 w-4" />
            Repère PTI · Premium
          </p>

          <h1
            style={policeTitre}
            className="mt-5 text-5xl font-medium leading-none tracking-tight sm:text-6xl"
          >
            Corrige ton PTI.
            <span className="block italic">
              Comprends tes choix.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#493056]">

            Dépose ton document ou colle ton texte
            pour recevoir une rétroaction éducative
            sur tes constats, tes directives et ton
            raisonnement clinique.

          </p>

        </header>

        <section className="mt-8 grid items-start gap-6 lg:grid-cols-[1.3fr_0.7fr]">

          <div className="rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-8">

            {/* IMPORTATION */}

            <h2
              style={policeTitre}
              className="text-3xl font-medium"
            >
              Dépose ton travail.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              Importe un document ou saisis
              directement le contenu de ton PTI.
            </p>

            <input
              ref={fichierRef}
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              disabled={loading || importation}
              onChange={(event) => {
                const fichier = event.target.files?.[0];

                event.target.value = "";

                if (fichier) {
                  void importerFichier(fichier);
                }
              }}
            />

            {/* GLISSER-DÉPOSER */}

            <div
              onDragOver={(event) => {
                event.preventDefault();
                setSurvol(true);
              }}
              onDragLeave={() => setSurvol(false)}
              onDrop={(event) => {
                event.preventDefault();
                setSurvol(false);

                const fichier =
                  event.dataTransfer.files?.[0];

                if (fichier) {
                  void importerFichier(fichier);
                }
              }}
              className={`mt-6 rounded-2xl border-2 border-dashed p-7 text-center transition sm:p-10 ${
                survol
                  ? "border-[#79558b] bg-[#e4d9ed]"
                  : "border-[#c6b4cf] bg-[#f7f3f8]"
              }`}
            >

              {importation ? (

                <>

                  <Loader2 className="mx-auto h-10 w-10 animate-spin text-[#765383]" />

                  <p className="mt-5 font-bold">
                    Lecture du document...
                  </p>

                  <p className="mt-2 text-sm text-[#64566d]">
                    Extraction du texte en cours.
                  </p>

                </>

              ) : (

                <>

                  <UploadCloud
                    className="mx-auto h-11 w-11 text-[#765383]"
                    strokeWidth={1.5}
                  />

                  <h3 className="mt-5 text-xl font-bold">
                    Glisse-dépose ton PTI
                  </h3>

                  <p className="mt-2 text-sm text-[#64566d]">
                    PDF ou Word (.docx) · Maximum 4 Mo
                  </p>

                  <button
                    type="button"
                    disabled={loading}
                    onClick={() =>
                      fichierRef.current?.click()
                    }
                    className={`${boutonSecondaire} mt-5`}
                  >
                    <FileText className="h-4 w-4" />
                    Parcourir mes fichiers
                  </button>

                </>

              )}

            </div>

            {/* FICHIER IMPORTÉ */}

            {nomFichier && (

              <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#dfe9e2] p-4 text-[#405c49]">

                <FileText className="h-6 w-6 shrink-0" />

                <div className="min-w-0 flex-1">

                  <p className="truncate text-sm font-bold">
                    {nomFichier}
                  </p>

                  <p className="mt-1 text-xs">

                    Texte extrait. Vérifie-le avant
                    de lancer l’analyse.

                  </p>

                </div>

                <button
                  type="button"
                  disabled={loading || importation}
                  onClick={effacerDocument}
                  aria-label="Supprimer le document"
                  className="rounded-full bg-white/70 p-2"
                >
                  <X className="h-4 w-4" />
                </button>

              </div>

            )}

            {/* TEXTE EXTRAIT OU SAISIE MANUELLE */}

            <div className="mt-7">

              <label
                htmlFor="pti"
                className="block text-base font-bold"
              >
                {nomFichier
                  ? "Vérifie le texte extrait"
                  : "Ton PTI à corriger"}
              </label>

              <p className="mt-2 text-xs leading-6 text-[#64566d]">

                Tu peux modifier le texte.
                Vérifie notamment que les constats
                sont associés aux bonnes directives.

                Les tableaux complexes peuvent
                perdre leur mise en page lors
                de l’extraction.

              </p>

              <textarea
                id="pti"
                value={pti}
                maxLength={MAX_TEXT_LENGTH}
                disabled={loading || importation}
                onChange={(event) => {
                  setPti(event.target.value);
                  setConfidentialite(false);
                  setCorrection("");
                }}
                placeholder="Inscris ou colle tes constats et tes directives infirmières..."
                className="mt-3 min-h-[280px] w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5 text-sm leading-7 outline-none transition focus:border-[#79558b]"
              />

              <p className="mt-2 text-right text-xs text-[#765383]">
                {pti.length}/{MAX_TEXT_LENGTH}
              </p>

            </div>

            {/* CONTEXTE CLINIQUE */}

            <div className="mt-6">

              <label
                htmlFor="contexte"
                className="block text-base font-bold"
              >
                Contexte clinique complémentaire

                <span className="ml-2 text-xs font-normal text-[#765383]">
                  Facultatif
                </span>
              </label>

              <p className="mt-2 text-xs leading-6 text-[#64566d]">

                Ajoute les informations pertinentes
                si elles ne sont pas déjà présentes
                dans le document.

              </p>

              <textarea
                id="contexte"
                value={contexte}
                rows={6}
                maxLength={MAX_CONTEXT_LENGTH}
                disabled={loading || importation}
                onChange={(event) => {
                  setContexte(event.target.value);
                  setConfidentialite(false);
                  setCorrection("");
                }}
                placeholder="Raison d’hospitalisation, antécédents, médicaments, bilans sanguins, signes vitaux, observations infirmières..."
                className="mt-3 w-full resize-y rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-4 text-sm leading-7 outline-none focus:border-[#79558b]"
              />

            </div>

            {/* CONFIDENTIALITÉ */}

            <div className="mt-6 rounded-xl bg-[#eee6d8] p-5">

              <h3 className="flex items-center gap-2 text-sm font-bold text-[#66543d]">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                Confidentialité
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#66543d]">

                Utilise une situation fictive ou
                un travail pédagogique complètement
                anonymisé et autorisé par ton programme.

                Retire toute information permettant
                d’identifier directement ou
                indirectement un patient.

                Seul le texte affiché, et non le
                fichier original, est transmis au
                service d’intelligence artificielle.

              </p>

              <label className="mt-4 flex cursor-pointer items-start gap-3">

                <input
                  type="checkbox"
                  checked={confidentialite}
                  disabled={loading || importation}
                  onChange={(event) =>
                    setConfidentialite(
                      event.target.checked
                    )
                  }
                  className="mt-1 h-4 w-4 shrink-0 accent-[#493056]"
                />

                <span className="text-sm font-semibold leading-6 text-[#66543d]">

                  J’ai vérifié le contenu et je
                  confirme qu’il ne contient aucun
                  renseignement permettant
                  d’identifier un patient.

                </span>

              </label>

              <Link
                href="/politique-confidentialite"
                className="mt-4 inline-block text-xs font-semibold text-[#66543d] underline"
              >
                Politique de confidentialité
              </Link>

            </div>

            {/* ANALYSER */}

            <button
              type="button"
              onClick={corrigerPTI}
              disabled={
                loading ||
                importation ||
                pti.trim().length < 20 ||
                !confidentialite
              }
              className={`${bouton} mt-6 w-full`}
            >

              {loading ? (

                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyse de ton PTI en cours...
                </>

              ) : (

                <>
                  <Sparkles className="h-5 w-5" />
                  Analyser mon PTI
                  <ArrowRight className="h-4 w-4" />
                </>

              )}

            </button>

            {loading && (
              <p className="mt-3 text-center text-xs text-[#64566d]">
                L’analyse peut prendre quelques instants.
              </p>
            )}

            {erreur && (

              <div
                role="alert"
                className="mt-5 flex items-start gap-3 rounded-xl bg-[#f1dfe2] p-4 text-sm leading-7 text-[#854557]"
              >

                <AlertTriangle className="mt-1 h-5 w-5 shrink-0" />

                {erreur}

              </div>

            )}

          </div>

          {/* INFORMATIONS DU CORRECTEUR */}

          <aside className="space-y-4">

            <section className="rounded-2xl bg-[#e4d9ed] p-6">

              <Brain
                className="h-8 w-8 text-[#493056]"
                strokeWidth={1.5}
              />

              <h2
                style={policeTitre}
                className="mt-5 text-3xl font-medium"
              >
                Apprendre de tes choix.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#493056]">

                Le correcteur t’aide à comprendre
                ton raisonnement clinique et à
                développer ta capacité à formuler
                un PTI individualisé.

              </p>

            </section>

            <section className="rounded-2xl border border-[#ded4e1] bg-white p-6">

              <h2 className="text-lg font-bold">
                Ce que nous analysons
              </h2>

              <div className="mt-5 space-y-4">

                {[
                  "Pertinence des constats infirmiers",
                  "Priorisation clinique",
                  "Cohérence entre constats et directives",
                  "Précision des surveillances",
                  "Individualisation du PTI",
                  "Omissions et risques potentiels",
                  "Terminologie professionnelle",
                  "Justification du raisonnement",
                ].map((item) => (

                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm leading-6"
                  >

                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#72917c]" />

                    {item}

                  </div>

                ))}

              </div>

            </section>

            <section className="rounded-2xl bg-[#dfe9e2] p-6 text-[#405c49]">

              <ShieldCheck className="h-6 w-6" />

              <h2 className="mt-4 font-bold">
                Une rétroaction éducative
              </h2>

              <p className="mt-3 text-sm leading-7">

                L’objectif est de t’aider à progresser,
                et non de remplacer ton enseignante,
                tes évaluations cliniques ou
                les exigences de ton programme.

              </p>

            </section>

          </aside>

        </section>

        {/* RÉSULTATS DE L’ANALYSE */}

        {correction && (

          <section
            ref={resultatRef}
            className="mt-8 scroll-mt-28 rounded-2xl border border-[#ded4e1] bg-white p-6 sm:p-9"
          >

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#765383]">

                  <Sparkles className="h-4 w-4" />
                  Rétroaction personnalisée

                </p>

                <h2
                  style={policeTitre}
                  className="mt-3 text-4xl font-medium"
                >
                  L’analyse de ton PTI.
                </h2>

              </div>

              <button
                type="button"
                onClick={copierCorrection}
                className={boutonSecondaire}
              >

                {copie ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}

                {copie
                  ? "Correction copiée"
                  : "Copier la correction"}

              </button>

            </div>

            {/* AFFICHAGE DU TEXTE DE CORRECTION */}

            <div className="mt-7 space-y-3 rounded-2xl bg-[#fbf9f6] p-5 sm:p-7">

              {correction.split("\n").map((ligne, i) => {

                if (ligne.startsWith("## ")) {
                  return (
                    <h3
                      key={i}
                      style={policeTitre}
                      className="mt-6 border-b border-[#ded4e1] pb-3 text-2xl font-medium text-[#493056]"
                    >
                      {ligne.replace(/^##\s*/, "")}
                    </h3>
                  );
                }

                if (!ligne.trim()) {
                  return null;
                }

                return (
                  <p
                    key={i}
                    className="whitespace-pre-wrap break-words text-sm leading-8 text-[#493056]"
                  >
                    {ligne.replace(/\*\*/g, "")}
                  </p>
                );
              })}

            </div>

            <div className="mt-6 rounded-xl bg-[#eee6d8] p-5 text-sm leading-7 text-[#66543d]">

              Cette rétroaction est générée par
              intelligence artificielle. Vérifie
              les propositions avec ton enseignante
              et les références appropriées.

            </div>

          </section>

        )}

        <footer className="mt-10 border-t border-[#ded4e1] pt-6 text-center">

          <p className="text-xs leading-6 text-[#64566d]">

            Repère PTI · Outil pédagogique de soutien
            au raisonnement clinique infirmier.

          </p>

        </footer>

      </div>

    </main>
  );
}