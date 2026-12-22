"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

import {
  ClipboardList,
  Star,
  Trash2,
  FileText,
  ArrowRight,
  LogOut,
} from "lucide-react";

export default function MesPTIPage() {
  const [ptis, setPtis] = useState<any[]>([]);
  const [message, setMessage] = useState("Chargement...");
  const [nbPTI, setNbPTI] = useState(0);
  const [email, setEmail] = useState("");

  let niveau = "🌱 Junior";
  let prochainPalier = 15;
  let prochainNiveau = "Intermédiaire";

  if (nbPTI >= 15 && nbPTI < 30) {
    niveau = "🌸 Intermédiaire";
    prochainPalier = 30;
    prochainNiveau = "Sénior";
  } else if (nbPTI >= 30 && nbPTI < 60) {
    niveau = "⭐ Infirmière sénior";
    prochainPalier = 60;
    prochainNiveau = "Experte clinique";
  } else if (nbPTI >= 60) {
    niveau = "👑 Experte clinique";
  }

  const progression =
    nbPTI >= 60
      ? 100
      : Math.min((nbPTI / prochainPalier) * 100, 100);

  // TRI DES PTI

  const trierPTI = (liste: any[]) => {
    return [...liste].sort((a, b) => {
      if (a.is_favorite && !b.is_favorite) return -1;
      if (!a.is_favorite && b.is_favorite) return 1;

      return (
        new Date(b.created_at).getTime() -
        new Date(a.created_at).getTime()
      );
    });
  };

  // CHARGEMENT DES PTI

  const chargerPTI = async () => {
    const authResult = await supabase.auth.getUser();
    const user = authResult.data.user;

    if (!user) {
      setMessage("Tu dois être connectée.");
      return;
    }

    setEmail(user.email || "");

    const { data: profile } = await supabase
      .from("profiles")
      .select("pti_count")
      .eq("id", user.id)
      .maybeSingle();

    setNbPTI(profile?.pti_count || 0);

    const { data, error } = await supabase
      .from("ptis")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setPtis(trierPTI(data || []));
    setMessage("");
  };

  useEffect(() => {
    chargerPTI();
  }, []);

  // FAVORIS

  const toggleFavori = async (
    id: string,
    valeurActuelle: boolean
  ) => {
    const { error } = await supabase
      .from("ptis")
      .update({ is_favorite: !valeurActuelle })
      .eq("id", id);

    if (error) {
      alert("Erreur : " + error.message);
      return;
    }

    setPtis((anciensPTI) =>
      trierPTI(
        anciensPTI.map((pti) =>
          pti.id === id
            ? { ...pti, is_favorite: !valeurActuelle }
            : pti
        )
      )
    );
  };

  // SUPPRESSION

  const supprimerPTI = async (id: string) => {
    const confirmation = confirm("Supprimer ce PTI ?");

    if (!confirmation) return;

    const { error } = await supabase
      .from("ptis")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Erreur : " + error.message);
      return;
    }

    setPtis((anciensPTI) =>
      anciensPTI.filter((pti) => pti.id !== id)
    );
  };

  // DÉCONNEXION

  const deconnexion = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        {/* NAVIGATION */}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="text-sm font-semibold text-[#765383] underline-offset-4 hover:underline"
          >
            ← Retour à l’accueil
          </Link>

          <button
            type="button"
            onClick={deconnexion}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ded4e1] bg-white px-4 py-2.5 text-sm font-semibold text-[#493056] transition hover:bg-[#f2ecf5]"
          >
            <LogOut className="h-4 w-4" />
            Me déconnecter
          </button>
        </div>

        {/* EN-TÊTE */}

        <header className="mt-6 grid overflow-hidden rounded-2xl lg:grid-cols-[1.25fr_0.75fr]">

          <div className="flex flex-col justify-center bg-[#dfd4ee] px-6 py-10 sm:p-12 lg:p-14">

            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#493056]">
              <ClipboardList className="h-4 w-4" />
              Historique personnel
            </p>

            <h1
              className="mt-5 text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              Mes <span className="italic">PTI.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-[#493056] md:text-lg">
              Retrouve tes plans thérapeutiques infirmiers
              générés, épingle tes favoris et suis ta
              progression clinique.
            </p>

            {email && (
              <p className="mt-4 break-words text-sm font-medium text-[#64566d]">
                {email}
              </p>
            )}

            <Link
              href="/generer"
              className="mt-7 inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#60406f]"
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

          {/* PROGRESSION CLINIQUE */}

          <section className="flex flex-col justify-center bg-[#493056] px-6 py-10 text-white sm:p-10 lg:p-12">

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e4d9ed]">
              Niveau actuel
            </p>

            <h2 className="mt-3 text-2xl font-semibold leading-snug md:text-3xl">
              {niveau}
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/20 py-5">

              <div>
                <p className="text-3xl font-semibold tabular-nums">
                  {nbPTI}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#e4d9ed]">
                  PTI généré{nbPTI > 1 ? "s" : ""}
                </p>
              </div>

              <div>
                <p className="text-3xl font-semibold tabular-nums">
                  {ptis.length}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#e4d9ed]">
                  PTI enregistré{ptis.length > 1 ? "s" : ""}
                </p>
              </div>

            </div>

            <div
              className="mt-6 h-2.5 overflow-hidden rounded-full bg-white/20"
              role="progressbar"
              aria-label="Progression clinique"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progression)}
            >
              <div
                className="h-full rounded-full bg-[#dfd4ee] transition-all"
                style={{ width: `${progression}%` }}
              />
            </div>

            {nbPTI < 60 ? (
              <p className="mt-3 text-sm leading-6 text-[#e4d9ed]">
                Encore{" "}
                <strong className="text-white">
                  {prochainPalier - nbPTI}
                </strong>{" "}
                PTI pour atteindre le niveau{" "}
                <strong className="text-white">
                  {prochainNiveau}
                </strong>
                .
              </p>
            ) : (
              <p className="mt-3 text-sm font-semibold text-[#e4d9ed]">
                Niveau maximal atteint 👑
              </p>
            )}

          </section>

        </header>

        {/* MESSAGE DE CHARGEMENT */}

        {message && (
          <div
            role="status"
            className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-5 text-sm text-[#64566d]"
          >
            {message}
          </div>
        )}

        {/* AUCUN PTI */}

        {!message && ptis.length === 0 && (
          <section className="mt-6 rounded-2xl border border-[#ded4e1] bg-white p-8 text-center sm:p-12">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e4d9ed] text-[#493056]">
              <FileText className="h-7 w-7" />
            </div>

            <h2
              className="mt-5 text-3xl font-medium"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              Aucun PTI enregistré pour l’instant.
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#64566d]">
              Génère ton premier PTI pour commencer ton
              historique.
            </p>

            <Link
              href="/generer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#60406f]"
            >
              Générer un PTI
              <ArrowRight className="h-4 w-4" />
            </Link>

          </section>
        )}

        {/* HISTORIQUE DES PTI */}

        {ptis.length > 0 && (
          <section className="mt-10">

            <h2
              className="text-4xl font-medium tracking-tight"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              Mon historique
            </h2>

            <div className="mt-5 space-y-4">

              {ptis.map((pti) => (
                <article
                  key={pti.id}
                  className={`min-w-0 overflow-hidden rounded-2xl border p-5 sm:p-7 ${
                    pti.is_favorite
                      ? "border-[#c8b7cf] bg-[#f5eff7]"
                      : "border-[#ded4e1] bg-white"
                  }`}
                >

                  {/* DATE ET FAVORIS */}

                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div className="min-w-0">

                      <p className="text-xs font-medium text-[#64566d] sm:text-sm">
                        {new Date(
                          pti.created_at
                        ).toLocaleDateString("fr-CA", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}

                        {" à "}

                        {new Date(
                          pti.created_at
                        ).toLocaleTimeString("fr-CA", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>

                      {pti.is_favorite && (
                        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#79558b]">
                          <Star className="h-3.5 w-3.5 fill-[#79558b] text-[#79558b]" />
                          Favori — épinglé en haut
                        </p>
                      )}

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        toggleFavori(pti.id, pti.is_favorite)
                      }
                      aria-pressed={Boolean(pti.is_favorite)}
                      className={`inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition sm:w-auto ${
                        pti.is_favorite
                          ? "bg-[#e4d9ed] text-[#493056] hover:bg-[#dfd4ee]"
                          : "border border-[#ded4e1] bg-white text-[#493056] hover:bg-[#f2ecf5]"
                      }`}
                    >
                      <Star
                        className={`h-4 w-4 ${
                          pti.is_favorite
                            ? "fill-[#79558b] text-[#79558b]"
                            : "text-[#79558b]"
                        }`}
                      />

                      Favori
                    </button>

                  </div>

                  {/* SITUATION CLINIQUE */}

                  <div className="mt-5">

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#765383]">
                      Situation
                    </p>

                    <h3 className="mt-2 break-words text-base font-semibold leading-7 sm:text-lg">
                      {pti.situation}
                    </h3>

                  </div>

                  {/* CONTENU DU PTI */}

                  <details className="mt-5 overflow-hidden rounded-xl border border-[#ded4e1] bg-[#fbf9f6]">

                    <summary className="cursor-pointer px-4 py-4 text-sm font-semibold text-[#493056] transition hover:bg-[#f2ecf5]">
                      Ouvrir le PTI
                    </summary>

                    <div className="whitespace-pre-wrap break-words border-t border-[#ded4e1] bg-white px-4 py-5 text-sm leading-7 text-[#493056] sm:p-6">
                      {pti.resultat}
                    </div>

                  </details>

                  {/* SUPPRESSION */}

                  <div className="mt-5 flex justify-end">

                    <button
                      type="button"
                      onClick={() => supprimerPTI(pti.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Supprimer
                    </button>

                  </div>

                </article>
              ))}

            </div>

          </section>
        )}

      </div>
    </main>
  );
}