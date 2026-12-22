"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

import {
  Brain,
  CheckCircle,
  XCircle,
  Sparkles,
  Crown,
  GraduationCap,
  Target,
  Lock,
  ArrowRight,
  CircleHelp,
} from "lucide-react";

const boutonPrincipal =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] disabled:cursor-not-allowed disabled:opacity-60";

export default function QuizPage() {
  const [quiz, setQuiz] = useState<any>(null);
  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);
  const [chargement, setChargement] = useState(false);
  const [dejaVerifie, setDejaVerifie] = useState(false);
  const [score, setScore] = useState(0);
  const [bonnes, setBonnes] = useState(0);
  const [mauvaises, setMauvaises] = useState(0);
  const [premium, setPremium] = useState(false);
  const [specialite, setSpecialite] = useState("Général");

  const specialites = [
    "Général",
    "Urgence",
    "Pédiatrie",
    "Périnatalité",
    "Santé mentale",
    "Gériatrie / CHSLD",
    "Chirurgie",
    "Médecine",
    "Cardiologie",
    "Respiratoire",
    "Diabète / endocrinologie",
    "Pharmacologie",
  ];

  const total = bonnes + mauvaises;

  const precision =
    total > 0
      ? Math.round((bonnes / total) * 100)
      : 0;

  // CHARGEMENT DES STATISTIQUES

  const chargerScore = async () => {
    const authResult = await supabase.auth.getUser();
    const user = authResult.data.user;

    if (!user) return;

    const { data: profile } = await supabase
      .from("profiles")
      .select("premium")
      .eq("id", user.id)
      .maybeSingle();

    setPremium(profile?.premium === true);

    const { data } = await supabase
      .from("quiz_stats")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (data) {
      setScore(data.score || 0);
      setBonnes(data.bonnes_reponses || 0);
      setMauvaises(data.mauvaises_reponses || 0);
    }
  };

  useEffect(() => {
    chargerScore();
  }, []);

  // GÉNÉRATION DU QUIZ

  const genererQuiz = async () => {
    setChargement(true);
    setCorrige(false);
    setReponse("");
    setDejaVerifie(false);

    const sessionResult = await supabase.auth.getSession();
    const session = sessionResult.data.session;

    if (!session) {
      alert("Tu dois être connectée pour générer un quiz.");
      setChargement(false);
      return;
    }

    const response = await fetch("/api/generer-quiz", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({
        specialite,
      }),
    });

    const data = await response.json();

    if (data.quiz) {
      setQuiz(data.quiz);
    } else {
      alert(data.error || "Erreur lors de la génération.");
    }

    setChargement(false);
  };

  // ENREGISTREMENT DES RÉSULTATS

  const enregistrerResultat = async (bonne: boolean) => {
    const authResult = await supabase.auth.getUser();
    const user = authResult.data.user;

    if (!user) return;

    const { data: stats } = await supabase
      .from("quiz_stats")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!stats) {
      await supabase.from("quiz_stats").insert({
        user_id: user.id,
        score: bonne ? 10 : 0,
        bonnes_reponses: bonne ? 1 : 0,
        mauvaises_reponses: bonne ? 0 : 1,
      });
    } else {
      await supabase
        .from("quiz_stats")
        .update({
          score: stats.score + (bonne ? 10 : 0),
          bonnes_reponses:
            stats.bonnes_reponses + (bonne ? 1 : 0),
          mauvaises_reponses:
            stats.mauvaises_reponses + (bonne ? 0 : 1),
        })
        .eq("user_id", user.id);
    }

    await chargerScore();
  };

  // HISTORIQUE

  const enregistrerHistoriqueQuiz = async (
    bonne: boolean
  ) => {
    const authResult = await supabase.auth.getUser();
    const user = authResult.data.user;

    if (!user) return;

    await supabase.from("quiz_history").insert({
      user_id: user.id,
      categorie:
        quiz?.categorie || specialite || "Quiz clinique",
      score: bonne ? 1 : 0,
      total: 1,
    });
  };

  // VÉRIFICATION DE LA RÉPONSE

  const verifierReponse = async () => {
    if (!quiz || !reponse) {
      alert("Choisis une réponse avant de vérifier.");
      return;
    }

    setCorrige(true);

    if (!dejaVerifie) {
      const bonneReponse =
        reponse === quiz.bonneReponse;

      await enregistrerResultat(bonneReponse);
      await enregistrerHistoriqueQuiz(bonneReponse);

      if (typeof window !== "undefined") {
        // @ts-ignore
        window.gtag?.("event", "quiz_completed", {
          result: bonneReponse
            ? "correct"
            : "incorrect",
          specialite: quiz?.categorie || specialite,
        });
      }

      setDejaVerifie(true);
    }
  };

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        <Link
          href="/"
          className="inline-flex text-sm font-semibold text-[#765383] underline-offset-4 hover:underline"
        >
          ← Retour à l’accueil
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 grid overflow-hidden rounded-2xl lg:grid-cols-[1.3fr_0.7fr]">

          <div className="flex flex-col justify-center bg-[#dfd4ee] px-6 py-10 sm:p-12 lg:p-14">

            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
              <GraduationCap className="h-4 w-4" />
              Quiz clinique éducatif
            </p>

            <h1
              className="mt-5 text-5xl font-medium leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              Pratique ton{" "}
              <span className="italic">
                raisonnement clinique.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#493056] md:text-lg md:leading-8">
              Génère une mise en situation réaliste, choisis
              ta réponse et lis une explication claire pour
              mieux comprendre la logique clinique.
            </p>

          </div>

          {/* STATUT DU COMPTE */}

          <div className="flex flex-col justify-center bg-[#493056] px-6 py-10 text-white sm:p-10">

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <Crown className="h-6 w-6 text-[#e4d9ed]" />
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#e4d9ed]">
              Ton accès
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              {premium
                ? "Premium actif"
                : "Version gratuite"}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#e4d9ed]">
              {premium
                ? "Quiz illimités et quiz par spécialité débloqués."
                : "2 quiz par jour inclus."}
            </p>

            {!premium && (
              <Link
                href="/premium"
                className="mt-6 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#33213e] transition hover:bg-[#dfd4ee]"
              >
                Débloquer Premium
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

          </div>

        </header>

        {/* STATISTIQUES */}

        <section className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">

          {[
            {
              titre: "Score",
              valeur: score,
              description: "points",
              icon: Brain,
            },
            {
              titre: "Bonnes",
              valeur: bonnes,
              description: "réponses",
              icon: CheckCircle,
            },
            {
              titre: "Précision",
              valeur: `${precision}%`,
              description: `${mauvaises} erreur${
                mauvaises > 1 ? "s" : ""
              }`,
              icon: Target,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.titre}
                className="min-w-0 rounded-xl border border-[#ded4e1] bg-white p-3 sm:p-6"
              >
                <Icon className="h-5 w-5 text-[#79558b]" />

                <p className="mt-3 text-xs font-semibold text-[#64566d] sm:text-sm">
                  {item.titre}
                </p>

                <p className="mt-2 text-2xl font-semibold tabular-nums text-[#33213e] sm:text-4xl">
                  {item.valeur}
                </p>

                <p className="mt-1 text-xs text-[#64566d]">
                  {item.description}
                </p>

              </div>
            );
          })}

        </section>

        {/* SPÉCIALITÉ ET GÉNÉRATION */}

        <section className="mt-6 grid gap-5 rounded-2xl border border-[#ded4e1] bg-white p-6 md:p-8 lg:grid-cols-2">

          <div>

            <label
              htmlFor="specialite"
              className="text-lg font-semibold text-[#33213e]"
            >
              Choisis ta spécialité
            </label>

            <p className="mt-2 text-sm leading-6 text-[#64566d]">
              Pratique un thème précis selon tes besoins
              d’apprentissage.
            </p>

            <select
              id="specialite"
              value={specialite}
              onChange={(e) => setSpecialite(e.target.value)}
              disabled={!premium}
              className="mt-4 w-full rounded-xl border border-[#d9cddf] bg-[#fbf9f6] p-4 text-sm font-semibold text-[#493056] outline-none transition focus:border-[#79558b] focus:ring-2 focus:ring-[#dfd4ee] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {specialites.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {!premium && (
              <div className="mt-4 rounded-xl bg-[#f2ecf5] p-4 text-sm text-[#493056]">

                <p className="flex items-center gap-2 font-semibold">
                  <Lock className="h-4 w-4" />
                  Réservé Premium
                </p>

                <p className="mt-2 leading-6">
                  La version gratuite utilise le mode général.
                  Premium débloque les quiz par spécialité.
                </p>

              </div>
            )}

          </div>

          <div className="flex flex-col justify-center rounded-xl bg-[#f2ecf5] p-5 sm:p-6">

            <p className="text-lg font-semibold text-[#33213e]">
              Prête à te pratiquer ?
            </p>

            <p className="mt-2 text-sm leading-6 text-[#64566d]">
              Thème actuel :{" "}
              <span className="font-semibold text-[#493056]">
                {specialite}
              </span>
            </p>

            <button
              type="button"
              onClick={genererQuiz}
              disabled={chargement}
              className={`${boutonPrincipal} mt-5`}
            >
              {chargement
                ? "Génération..."
                : "Générer un quiz"}

              {!chargement && (
                <ArrowRight className="h-4 w-4" />
              )}
            </button>

          </div>

        </section>

        {/* AUCUN QUIZ */}

        {!quiz && (
          <section className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-8 text-center sm:p-12">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e4d9ed] text-[#493056]">
              <Sparkles className="h-7 w-7" />
            </div>

            <h2
              className="mt-5 text-3xl font-medium"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              {chargement
                ? "Préparation de ton quiz..."
                : "Ton prochain défi clinique."}
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#64566d]">
              Clique sur « Générer un quiz » pour commencer
              une mise en situation.
            </p>

          </section>
        )}

        {/* QUIZ GÉNÉRÉ */}

        {quiz && (
          <section className="mt-6 overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">

            {/* SITUATION CLINIQUE */}

            <div className="bg-[#dfd4ee] p-6 md:p-8">

              <div className="flex flex-wrap items-center gap-2">

                <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#493056]">
                  {quiz.categorie || specialite}
                </span>

                {premium && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#493056] px-4 py-2 text-xs font-semibold text-white">
                    <Crown className="h-3.5 w-3.5" />
                    Premium
                  </span>
                )}

              </div>

              <h2
                className="mt-5 text-3xl font-medium"
                style={{
                  fontFamily:
                    "var(--font-repere-serif, Georgia), serif",
                }}
              >
                Situation clinique
              </h2>

              <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-[#493056] md:text-base md:leading-8">
                {quiz.situation}
              </p>

            </div>

            <div className="p-6 md:p-8">

              {/* QUESTION */}

              <div className="flex items-start gap-3">

                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed]">
                  <CircleHelp className="h-5 w-5 text-[#493056]" />
                </div>

                <h2 className="text-xl font-semibold leading-8 text-[#33213e] md:text-2xl">
                  {quiz.question}
                </h2>

              </div>

              {/* CHOIX DE RÉPONSES */}

              <div className="mt-6 space-y-3">

                {Object.entries(quiz.choix).map(
                  ([lettre, texte]: any) => {

                    const bonneOption =
                      corrige &&
                      lettre === quiz.bonneReponse;

                    const mauvaiseOption =
                      corrige &&
                      reponse === lettre &&
                      lettre !== quiz.bonneReponse;

                    return (
                      <button
                        key={lettre}
                        type="button"
                        onClick={() => setReponse(lettre)}
                        disabled={corrige}
                        aria-pressed={reponse === lettre}
                        className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm leading-6 transition md:text-base ${
                          bonneOption
                            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                            : mauvaiseOption
                              ? "border-red-300 bg-red-50 text-red-900"
                              : reponse === lettre
                                ? "border-[#79558b] bg-[#f2ecf5] ring-2 ring-[#dfd4ee]"
                                : "border-[#ded4e1] bg-[#fbf9f6] hover:bg-[#f2ecf5]"
                        } disabled:cursor-default`}
                      >

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                            bonneOption
                              ? "bg-emerald-100 text-emerald-800"
                              : mauvaiseOption
                                ? "bg-red-100 text-red-800"
                                : reponse === lettre
                                  ? "bg-[#493056] text-white"
                                  : "bg-[#e4d9ed] text-[#493056]"
                          }`}
                        >
                          {lettre}
                        </span>

                        <span className="min-w-0 flex-1 break-words">
                          {texte}
                        </span>

                        {bonneOption && (
                          <CheckCircle className="h-5 w-5 shrink-0 text-emerald-700" />
                        )}

                        {mauvaiseOption && (
                          <XCircle className="h-5 w-5 shrink-0 text-red-700" />
                        )}

                      </button>
                    );
                  }
                )}

              </div>

              <button
                type="button"
                onClick={verifierReponse}
                disabled={corrige}
                className={`${boutonPrincipal} mt-6 sm:w-auto`}
              >
                Vérifier ma réponse
              </button>

              {/* CORRECTION */}

              {corrige && (
                <>

                  <div
                    aria-live="polite"
                    className={`mt-7 rounded-2xl border p-5 md:p-6 ${
                      reponse === quiz.bonneReponse
                        ? "border-emerald-200 bg-emerald-50"
                        : "border-red-200 bg-red-50"
                    }`}
                  >

                    {reponse === quiz.bonneReponse ? (
                      <p className="flex items-center gap-2 font-semibold text-emerald-800">
                        <CheckCircle className="h-5 w-5 shrink-0" />
                        Bonne réponse ! +10 points
                      </p>
                    ) : (
                      <p className="flex items-center gap-2 font-semibold text-red-800">
                        <XCircle className="h-5 w-5 shrink-0" />
                        Pas tout à fait. La bonne réponse est{" "}
                        {quiz.bonneReponse}.
                      </p>
                    )}

                    <div className="mt-4 rounded-xl bg-white p-5">

                      <h3
                        className="text-2xl font-medium text-[#33213e]"
                        style={{
                          fontFamily:
                            "var(--font-repere-serif, Georgia), serif",
                        }}
                      >
                        Comprendre la réponse
                      </h3>

                      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-[#493056] md:text-base">
                        {quiz.explication}
                      </p>

                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={genererQuiz}
                    className={`${boutonPrincipal} mt-5 sm:w-auto`}
                  >
                    Prochaine question
                    <ArrowRight className="h-4 w-4" />
                  </button>

                </>
              )}

            </div>

          </section>
        )}

        {/* RAPPEL ÉDUCATIF */}

        <p className="mt-8 border-t border-[#ded4e1] pt-6 text-center text-xs leading-6 text-[#64566d]">
          Repère PTI est un outil éducatif. Les réponses
          générées doivent être validées et ne remplacent
          pas le jugement clinique ni l’encadrement pédagogique.
        </p>

      </div>

    </main>
  );
}