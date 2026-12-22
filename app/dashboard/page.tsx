
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import {
  BarChart3,
  Brain,
  CheckCircle,
  Crown,
  FileText,
  LogOut,
  Pencil,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";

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

export default function DashboardPage() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("Étudiante Repère PTI");
  const [avatarImage, setAvatarImage] = useState("/avatars/avatar1.png");
  const [ptiCount, setPtiCount] = useState(0);
  const [savedPti, setSavedPti] = useState(0);
  const [score, setScore] = useState(0);
  const [bonnes, setBonnes] = useState(0);
  const [mauvaises, setMauvaises] = useState(0);
  const [userId, setUserId] = useState("");
  const [premium, setPremium] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [messageSauvegarde, setMessageSauvegarde] = useState("");

  // QUOTA ANNUEL DE PTI

  const [schoolYear, setSchoolYear] = useState(getSchoolYear);
  const [quotaUsed, setQuotaUsed] = useState<number | null>(null);
  const [quotaErreur, setQuotaErreur] = useState(false);
  const [statutCharge, setStatutCharge] = useState(false);
  const [statutErreur, setStatutErreur] = useState(false);
  const [actualisationQuota, setActualisationQuota] = useState(0);

  const quotaAtteint =
    !premium &&
    quotaUsed !== null &&
    quotaUsed >= LIMITE_GRATUITE;

  const quotaRestant =
    quotaUsed === null
      ? null
      : Math.max(0, LIMITE_GRATUITE - quotaUsed);

  const progressionQuota =
    quotaUsed === null
      ? 0
      : Math.min(100, Math.max(0, (quotaUsed / LIMITE_GRATUITE) * 100));

  const avatars = [
    "/avatars/avatar1.png",
    "/avatars/avatar2.png",
    "/avatars/avatar3.png",
    "/avatars/avatar4.png",
    "/avatars/avatar5.png",
  ];

  const totalQuiz = bonnes + mauvaises;

  const precision =
    totalQuiz > 0 ? Math.round((bonnes / totalQuiz) * 100) : 0;

  // NIVEAU CLINIQUE

  let niveau = "🌱 Junior";
  let prochainPalier = 15;
  let prochainNiveau = "Intermédiaire";

  if (ptiCount >= 15 && ptiCount < 30) {
    niveau = "🌸 Intermédiaire";
    prochainPalier = 30;
    prochainNiveau = "Sénior";
  } else if (ptiCount >= 30 && ptiCount < 60) {
    niveau = "⭐ Sénior";
    prochainPalier = 60;
    prochainNiveau = "Experte";
  } else if (ptiCount >= 60) {
    niveau = "👑 Experte";
    prochainPalier = 60;
    prochainNiveau = "Max";
  }

  const progression =
    ptiCount >= 60
      ? 100
      : Math.min((ptiCount / prochainPalier) * 100, 100);

  // CHARGEMENT DU DASHBOARD

  useEffect(() => {
    const chargerDashboard = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setIsLoggedIn(false);
        return;
      }

      setIsLoggedIn(true);
      setUserId(user.id);
      setEmail(user.email || "");

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("pti_count, avatar_image, display_name, premium")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        console.error("Erreur profil :", profileError.message);
        setStatutErreur(true);
      } else if (!profile) {
        const { error: creationError } = await supabase
          .from("profiles")
          .insert({
            id: user.id,
            pti_count: 0,
            avatar_image: "/avatars/avatar1.png",
            display_name: "Étudiante Repère PTI",
            premium: false,
          });

        if (creationError) {
          console.error("Erreur création profil :", creationError.message);
          setStatutErreur(true);
        }

        setPtiCount(0);
        setAvatarImage("/avatars/avatar1.png");
        setDisplayName("Étudiante Repère PTI");
        setPremium(false);
      } else {
        setPtiCount(profile.pti_count || 0);
        setAvatarImage(profile.avatar_image || "/avatars/avatar1.png");
        setDisplayName(profile.display_name || "Étudiante Repère PTI");
        setPremium(profile.premium === true);
      }

      setStatutCharge(true);

      // PTI ENREGISTRÉS

      const { data: ptis } = await supabase
        .from("ptis")
        .select("id")
        .eq("user_id", user.id);

      setSavedPti(ptis?.length || 0);

      // STATISTIQUES QUIZ

      const { data: stats } = await supabase
        .from("quiz_stats")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (stats) {
        setScore(stats.score || 0);
        setBonnes(stats.bonnes_reponses || 0);
        setMauvaises(stats.mauvaises_reponses || 0);
      }
    };

    chargerDashboard();
  }, []);

  // RÉCUPÉRATION DU QUOTA ANNUEL

  useEffect(() => {
    if (!userId || !statutCharge || statutErreur || premium) {
      return;
    }

    let actif = true;
    let version = 0;

    const chargerQuota = async () => {
      const requete = ++version;
      const annee = getSchoolYear();

      setSchoolYear(annee);
      setQuotaErreur(false);
      setQuotaUsed(null);

      try {
        const { data: usage, error } = await supabase
          .from("pti_annual_usage")
          .select("used")
          .eq("user_id", userId)
          .eq("school_year", annee)
          .maybeSingle();

        if (!actif || requete !== version) return;

        if (error) {
          console.error("Erreur quota :", error.message);
          setQuotaErreur(true);
          setQuotaUsed(null);
          return;
        }

        setQuotaUsed(usage?.used ?? 0);
      } catch (error) {
        if (!actif || requete !== version) return;

        console.error("Erreur quota :", error);
        setQuotaErreur(true);
        setQuotaUsed(null);
      }
    };

    void chargerQuota();

    window.addEventListener("focus", chargerQuota);
    window.addEventListener("pageshow", chargerQuota);

    return () => {
      actif = false;
      window.removeEventListener("focus", chargerQuota);
      window.removeEventListener("pageshow", chargerQuota);
    };
  }, [
    userId,
    premium,
    statutCharge,
    statutErreur,
    actualisationQuota,
  ]);

  // SAUVEGARDE DU NOM

  const sauvegarderNom = async () => {
    if (!userId) return;

    const nom = displayName.trim() || "Étudiante Repère PTI";

    setDisplayName(nom);
    setMessageSauvegarde("");

    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: nom,
      })
      .eq("id", userId);

    if (error) {
      console.error("Erreur sauvegarde nom :", error.message);
      alert("Le nom n’a pas pu être sauvegardé.");
      return;
    }

    setMessageSauvegarde("Nom sauvegardé ✅");

    setTimeout(() => {
      setMessageSauvegarde("");
    }, 2500);
  };

  // PERSONNALISATION DE L'AVATAR

  const changerAvatar = async (image: string) => {
    setAvatarImage(image);

    if (!userId) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        avatar_image: image,
      })
      .eq("id", userId);

    if (error) {
      console.error("Erreur sauvegarde avatar :", error.message);
      alert("L’avatar n’a pas pu être sauvegardé.");
    }
  };

  // SUPPRESSION DU COMPTE

  const supprimerCompte = async () => {
    const confirmation = confirm(
      "Cette action supprimera définitivement ton compte et tes données enregistrées. Continuer ?"
    );

    if (!confirmation) return;

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      alert("Tu dois être connectée pour supprimer ton compte.");
      return;
    }

    const response = await fetch("/api/delete-account", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.error || "Erreur lors de la suppression du compte.");
      return;
    }

    alert("Compte supprimé.");
    window.location.href = "/";
  };

  // ÉCRAN DE CHARGEMENT

  if (isLoggedIn === null) {
    return (
      <main className="min-h-screen overflow-hidden bg-[#fbf9f6] text-[#33213e]">
        <div className="mx-4 mt-20 max-w-xl rounded-2xl border border-[#ded4e1] bg-white p-8 text-center sm:mx-auto">
          <p role="status" className="font-semibold text-[#493056]">
            Chargement...
          </p>
        </div>
      </main>
    );
  }

  // CONNEXION REQUISE

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen overflow-hidden bg-[#fbf9f6] text-[#33213e]">

        <div className="mx-4 mt-20 max-w-xl rounded-2xl border border-[#ded4e1] bg-white p-8 text-center sm:mx-auto">

          <h1 className="text-5xl font-medium leading-tight text-[#33213e]" style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}>
            Connexion requise
          </h1>

          <p className="mt-4 text-[#64566d]">
            Tu dois être connectée pour accéder à ton tableau de bord.
          </p>

          <a
            href="/login"
            className="mt-6 inline-flex rounded-full bg-[#33213e] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#60406f]"
          >
            Me connecter
          </a>

        </div>

      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf9f6] text-[#33213e]">

      <section className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">



        <div className="relative z-10">

          <a
            href="/"
            className="inline-flex text-sm font-bold text-[#684775] transition hover:text-[#33213e]"
          >
            ← Retour à l'accueil
          </a>

          {/* EN-TÊTE */}

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">

            <section className="flex flex-col justify-center rounded-2xl bg-[#dfd4ee] px-6 py-12 sm:p-10 lg:px-12">

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
                <Sparkles className="h-4 w-4" />
                Tableau de bord
              </p>

              <h1
                className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight text-[#33213e] sm:text-6xl lg:text-7xl"
                style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}
              >
                Ton espace{" "}
                <span className="italic">clinique.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-7 text-[#493056] md:text-lg md:leading-8">
                Suis ta progression, personnalise ton profil, consulte tes
                statistiques et accède rapidement aux outils Repère PTI.
              </p>

            </section>

            {/* STATUT DU COMPTE */}

            <section className="rounded-2xl border border-[#ded4e1] bg-white p-6 md:p-8">

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#684775]">
                Statut
              </p>

              <h2 className="mt-3 flex items-center gap-2 text-2xl font-bold text-[#33213e]">

                {!statutCharge ? (
                  "Chargement..."
                ) : statutErreur ? (
                  "Statut indisponible"
                ) : premium ? (
                  <>
                    <Crown className="h-6 w-6 text-[#493056]" />
                    Premium actif
                  </>
                ) : (
                  <>
                    <Sparkles className="h-6 w-6 text-[#493056]" />
                    Version gratuite
                  </>
                )}

              </h2>

              <p className="mt-3 text-sm leading-6 text-[#64566d]">

                {!statutCharge
                  ? "Vérification de ton abonnement..."
                  : statutErreur
                    ? "Impossible de vérifier ton abonnement. Actualise la page."
                    : premium
                      ? "Tu as accès aux PTI illimités, quiz illimités, cas complexes et export PDF."
                      : "Tu peux générer 10 PTI gratuitement par année scolaire, pratiquer avec les quiz et explorer les ressources."}

              </p>

              {/* NOUVEAU COMPTEUR ANNUEL */}

              {!premium && statutCharge && !statutErreur && (

                <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#fbf9f6] p-5">

                  {quotaErreur ? (

                    <p className="text-sm text-[#6d6073]">
                      Compteur temporairement indisponible.
                    </p>

                  ) : quotaUsed === null ? (

                    <p className="text-sm font-medium text-[#684775]">
                      Chargement de ton compteur...
                    </p>

                  ) : (

                    <>

                      <div className="flex items-center justify-between gap-3">

                        <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">

                          <FileText className="h-4 w-4 shrink-0" />

                          Mes générations gratuites

                        </p>

                        <span className="shrink-0 text-2xl font-bold text-[#493056]">

                          {quotaUsed}/{LIMITE_GRATUITE}

                        </span>

                      </div>

                      {/* BARRE DE DÉCOMPTE */}

                      <div
                        className="mt-4 h-3 overflow-hidden rounded-full bg-[#e4d9ed]"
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
                            width: `${progressionQuota}%`,
                          }}
                        />

                      </div>

                      <p
                        className={`mt-3 text-sm font-semibold ${
                          quotaAtteint
                            ? "text-red-700"
                            : "text-[#64566d]"
                        }`}
                      >

                        {quotaAtteint
                          ? "Tu as atteint ta limite annuelle."
                          : `Il te reste ${quotaRestant} PTI gratuits cette année.`}

                      </p>

                      <p className="mt-2 text-xs leading-5 text-[#6d6073]">

                        Année scolaire {schoolYear}–{schoolYear + 1}

                      </p>

                      <p className="mt-1 text-xs leading-5 text-[#6d6073]">

                        Renouvellement le 1er septembre {schoolYear + 1}.

                      </p>

                      {/* MESSAGE SI LIMITE ATTEINTE */}

                      {quotaAtteint && (

                        <div className="mt-4 rounded-2xl bg-[#f2ecf5] p-4">

                          <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">

                            <Crown className="h-4 w-4 shrink-0" />

                            Ton apprentissage ne s’arrête pas ici.

                          </p>

                          <p className="mt-2 text-xs leading-6 text-[#64566d]">

                            Tes anciens PTI restent accessibles.
                            Passe Premium pour continuer à générer
                            des PTI sans limite.

                          </p>

                        </div>

                      )}

                    </>

                  )}

                  <button
                    type="button"
                    onClick={() => setActualisationQuota((n) => n + 1)}
                    className="mt-3 text-xs font-semibold text-[#493056] underline transition hover:text-[#33213e]"
                  >

                    Actualiser mon compteur

                  </button>

                </div>

              )}

              {/* COMPTE PREMIUM */}

              {premium && statutCharge && !statutErreur && (

                <div className="mt-5 rounded-xl border border-[#ded4e1] bg-[#e4d9ed] p-5">

                  <p className="flex items-center gap-2 text-sm font-semibold text-[#493056]">

                    <Crown className="h-5 w-5" />

                    Générations illimitées

                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#64566d]">

                    Profite de tous les outils Repère PTI sans limite annuelle de PTI.

                  </p>

                </div>

              )}

              {/* BOUTON PREMIUM */}

              {statutCharge && !statutErreur && (

                <a
                  href="/premium"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#60406f]"
                >

                  <Crown className="h-4 w-4" />

                  {premium
                    ? "Gérer mon abonnement"
                    : quotaAtteint
                      ? "Passer Premium"
                      : "Explorer Premium"}

                </a>

              )}

            </section>

          </div>

          {/* CARTE ÉTUDIANTE */}

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">

            <section className="overflow-hidden rounded-2xl border border-[#ded4e1] bg-white">

              <div className="grid md:grid-cols-[160px_1fr]">

                <div className="flex items-end justify-between gap-4 bg-[#493056] p-6 text-white md:flex-col md:items-start">

                  <div>

                    <p className="text-4xl font-medium leading-[0.9] text-white" style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}>

                      Repère
                      <br />
                      PTI

                    </p>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#e4d9ed]">

                      Carte étudiante

                    </p>

                  </div>

                  <div className="md:mt-10">

                    <p className="text-sm font-semibold uppercase text-[#e4d9ed]">

                      Soins infirmiers

                    </p>


                  </div>

                </div>

                <div className="bg-white min-w-0 p-6 md:p-8">

                  <div className="flex flex-col gap-5 xl:flex-row xl:items-center">

                    <div className="mx-auto flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[#e4d9ed] p-2 xl:mx-0">

                      <img
                        src={avatarImage}
                        alt="Avatar"
                        className="h-full w-full rounded-full object-cover"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <label htmlFor="nom-affiche" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78697f]">

                        Nom affiché

                      </label>

                      <input
                        id="nom-affiche"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        onBlur={sauvegarderNom}
                        className="mt-2 w-full rounded-xl border border-[#ded4e1] bg-[#fbf9f6] px-4 py-3 text-xl font-semibold tracking-tight text-[#33213e] outline-none focus:border-[#79558b] focus:ring-2 focus:ring-[#dfd4ee] sm:text-2xl"
                      />

                      <button
                        onClick={sauvegarderNom}
                        className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#e4d9ed] px-4 py-2 text-sm font-semibold text-[#493056] transition hover:bg-[#dfd4ee]"
                      >

                        <Pencil className="h-4 w-4" />

                        Sauvegarder le nom

                      </button>

                      {messageSauvegarde && (

                        <p className="mt-2 text-sm font-semibold text-green-700">

                          {messageSauvegarde}

                        </p>

                      )}

                      <p className="mt-3 truncate text-sm font-medium text-[#6d6073]">

                        {email}

                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">

                        <span className="rounded-full bg-[#e4d9ed] px-5 py-2 text-sm font-semibold text-[#493056]">

                          {niveau}

                        </span>

                        <span className="rounded-full bg-[#f1dfe2] px-5 py-2 text-sm font-semibold text-[#854557]">

                          {!statutCharge
                            ? "Chargement..."
                            : statutErreur
                              ? "Statut indisponible"
                              : premium
                                ? "👑 Premium"
                                : "✨ Gratuit"}

                        </span>

                      </div>

                    </div>

                  </div>

                  <div className="mt-8 grid gap-5 border-t border-[#ded4e1] pt-6 sm:grid-cols-2 xl:grid-cols-3">

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78697f]">

                        ID étudiante

                      </p>

                      <p className="mt-2 text-lg font-bold text-[#493056]">

                        {userId
                          ? `RPTI-${userId.slice(0, 4).toUpperCase()}-${userId
                              .slice(4, 8)
                              .toUpperCase()}`
                          : "RPTI"}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78697f]">

                        Niveau

                      </p>

                      <p className="mt-2 text-lg font-bold text-[#493056]">

                        {niveau}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78697f]">

                        Statut

                      </p>

                      <p className="mt-2 text-lg font-bold text-[#493056]">

                        {!statutCharge
                          ? "Chargement..."
                          : statutErreur
                            ? "Indisponible"
                            : premium
                              ? "Premium"
                              : "Gratuit"}

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </section>

            {/* PERSONNALISATION DE L'AVATAR */}

            <aside className="space-y-5">

              <div className="rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-6">

                <p className="text-lg font-bold text-[#33213e]">

                  Personnalise ton avatar

                </p>

                <div className="mt-4 grid grid-cols-5 gap-2">

                  {avatars.map((image) => (

                    <button
                      key={image}
                      onClick={() => changerAvatar(image)}
                      aria-pressed={avatarImage === image}
                      aria-label={`Choisir l’avatar ${avatars.indexOf(image) + 1}`}
                      className={`min-w-0 rounded-full p-1 transition ${
                        avatarImage === image
                          ? "bg-[#e4d9ed] ring-2 ring-[#79558b]"
                          : "bg-white hover:bg-[#f2ecf5]"
                      }`}
                    >

                      <img
                        src={image}
                        alt="avatar"
                        className="aspect-square w-full rounded-full object-cover"
                      />

                    </button>

                  ))}

                </div>

              </div>

              {/* RAPPEL ÉDUCATIF */}

              <div className="rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-6">

                <p className="flex items-start gap-2 text-sm font-semibold text-[#493056]">

                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />

                  Rappel éducatif

                </p>

                <p className="mt-2 text-sm leading-6 text-[#64566d]">

                  Repère PTI soutient ton apprentissage, mais ne remplace jamais
                  le jugement clinique ou les consignes de ton milieu.

                </p>

              </div>

            </aside>

          </div>

          {/* BULLETIN CLINIQUE */}

          <section className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-8">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#684775]">

              Bulletin clinique

            </p>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

              <div>

                <h2 className="text-2xl font-bold text-[#33213e] md:text-3xl">

                  {niveau}

                </h2>

                <p className="mt-2 text-sm text-[#64566d] md:text-base">

                  {ptiCount} PTI générés au total

                </p>

              </div>

              <p className="text-sm font-medium text-[#6d6073]">

                {ptiCount < 60
                  ? `Encore ${prochainPalier - ptiCount} PTI avant le niveau ${prochainNiveau}.`
                  : "Niveau maximal atteint 👑"}

              </p>

            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#e4d9ed]">

              <div
                className="h-full rounded-full bg-[#33213e]"
                style={{
                  width: `${progression}%`,
                }}
              />

            </div>

          </section>

          {/* STATISTIQUES GÉNÉRALES */}

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">

            <div className="rounded-xl border border-[#ded4e1] bg-white p-4 md:p-6">

              <FileText className="h-5 w-5 text-[#493056]" />

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#684775]">

                PTI générés

              </p>

              <p className="mt-3 text-3xl font-semibold tabular-nums text-[#33213e] md:text-4xl">

                {ptiCount}

              </p>

            </div>

            <div className="rounded-xl border border-[#ded4e1] bg-white p-4 md:p-6">

              <CheckCircle className="h-5 w-5 text-[#493056]" />

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#684775]">

                PTI enregistrés

              </p>

              <p className="mt-3 text-3xl font-semibold tabular-nums text-[#33213e] md:text-4xl">

                {savedPti}

              </p>

            </div>

            <div className="rounded-xl border border-[#ded4e1] bg-white p-4 md:p-6">

              <Star className="h-5 w-5 text-[#493056]" />

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#684775]">

                Score clinique

              </p>

              <p className="mt-3 text-3xl font-semibold tabular-nums text-[#33213e] md:text-4xl">

                {score}

              </p>

            </div>

            <div className="rounded-xl border border-[#ded4e1] bg-white p-4 md:p-6">

              <BarChart3 className="h-5 w-5 text-[#493056]" />

              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#684775]">

                Précision quiz

              </p>

              <p className="mt-3 text-3xl font-semibold tabular-nums text-[#33213e] md:text-4xl">

                {precision}%

              </p>

            </div>

          </div>

          {/* STATISTIQUES QUIZ ET ACCÈS RAPIDES */}

          <section className="mt-5 rounded-2xl border border-[#ded4e1] bg-white p-5 md:p-8">

            <h2 className="flex items-center gap-2 text-xl font-bold text-[#33213e] md:text-2xl">

              <Brain className="h-6 w-6 text-[#493056]" />

              Statistiques quiz

            </h2>

            <p className="mt-4 text-sm text-[#64566d] md:text-base">

              ✅ {bonnes} bonnes réponses • ❌ {mauvaises} mauvaises réponses

            </p>

            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">

              <a
                href={quotaAtteint ? "/premium" : "/generer"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3 text-center text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#60406f] sm:w-auto"
              >

                {quotaAtteint && (

                  <Crown className="h-4 w-4" />

                )}

                {quotaAtteint
                  ? "Passer Premium"
                  : "Générer un PTI"}

              </a>

              <a
                href="/quiz"
                className="w-full rounded-full border border-[#ded4e1] bg-white px-6 py-3 text-center text-sm font-semibold text-[#493056] transition hover:-translate-y-0.5 hover:bg-[#f2ecf5] sm:w-auto"
              >

                Faire un quiz

              </a>

              <a
                href="/ressources"
                className="w-full rounded-full border border-[#ded4e1] bg-white px-6 py-3 text-center text-sm font-semibold text-[#493056] transition hover:-translate-y-0.5 hover:bg-[#f2ecf5] sm:w-auto"
              >

                Voir les ressources

              </a>

            </div>

            {/* SUPPRESSION DU COMPTE */}

            <div className="mt-8 border-t border-[#ded4e1] pt-6">

              <p className="flex items-center gap-2 text-sm font-semibold text-red-700">

                <Trash2 className="h-4 w-4" />

                Suppression du compte

              </p>

              <p className="mt-2 text-sm leading-6 text-[#6d6073]">

                La suppression est permanente et effacera vos PTI, statistiques
                et données enregistrées.

              </p>

              <button
                onClick={supprimerCompte}
                className="mt-4 w-full rounded-full border border-red-100 bg-red-50 px-5 py-3 font-semibold text-red-700 transition hover:bg-red-100 sm:w-auto"
              >

                Supprimer mon compte

              </button>

            </div>

          </section>

          {/* DÉCONNEXION */}

          <div className="mt-6 flex justify-center">

            <button
              onClick={async () => {
                await supabase.auth.signOut();
                window.location.href = "/login";
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#ded4e1] bg-white px-5 py-3 text-sm font-semibold text-[#493056] transition hover:-translate-y-0.5 hover:bg-white"
            >

              <LogOut className="h-4 w-4" />

              Me déconnecter

            </button>

          </div>

        </div>

      </section>

    </main>
  );
}
