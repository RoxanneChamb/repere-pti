"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import {
  Lock,
  Mail,
  ArrowRight,
} from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  const creerProfilSiBesoin = async (userId: string) => {
    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", userId)
      .maybeSingle();

    if (!profile) {
      await supabase.from("profiles").insert({
        id: userId,
        pti_count: 0,
        display_name: "Étudiante Repère PTI",
        avatar_image: "/avatars/avatar1.png",
        premium: false,
      });
    }

    await supabase.from("quiz_stats").upsert({
      user_id: userId,
      score: 0,
      bonnes_reponses: 0,
      mauvaises_reponses: 0,
    });
  };

  const signUp = async () => {
    setErreur("");
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setErreur("Entre ton courriel et ton mot de passe.");
      return;
    }

    if (password.length < 6) {
      setErreur("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setChargement(true);

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: "https://repere-pti.ca/login",
      },
    });

    setChargement(false);

    if (error) {
      setErreur(error.message);
      return;
    }

    if (typeof window !== "undefined") {
      // @ts-ignore
      window.gtag?.("event", "account_created");
    }

    if (data.user) {
      await creerProfilSiBesoin(data.user.id);
    }

    if (data.session) {
      window.location.href = "/dashboard";
      return;
    }

    setMessage(
      "Compte créé! Vérifie tes courriels pour confirmer ton compte avant de te connecter."
    );
  };

  const signIn = async () => {
    setErreur("");
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setErreur("Entre ton courriel et ton mot de passe.");
      return;
    }

    setChargement(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setChargement(false);
      setErreur(error.message);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await creerProfilSiBesoin(user.id);
    }

    window.location.href = "/dashboard";
  };

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        <Link
          href="/"
          className="inline-flex text-sm font-semibold text-[#765383] underline-offset-4 transition hover:underline"
        >
          ← Retour à l’accueil
        </Link>

        <section className="mt-6 grid overflow-hidden rounded-2xl border border-[#ded4e1] lg:grid-cols-[1.05fr_0.95fr]">

          {/* PRÉSENTATION */}

          <div className="hidden flex-col justify-center bg-[#dfd4ee] px-10 py-14 lg:flex lg:p-14">
            <p
              className="text-6xl font-medium leading-[0.95] tracking-tight text-[#33213e] xl:text-7xl"
              style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}
            >
              Bienvenue sur{" "}
              <span className="italic">Repère PTI.</span>
            </p>

            <p className="mt-7 max-w-md text-base leading-8 text-[#493056] lg:text-lg">
              Retrouve tes outils en soins infirmiers, pratique ton
              raisonnement clinique et suis ta progression à ton rythme.
            </p>

            <ul className="mt-8 divide-y divide-[#b49fbf]/50 border-t border-[#b49fbf]/50 text-sm font-medium text-[#493056]">
              <li className="py-4">Génération de PTI structurés</li>
              <li className="py-4">Quiz cliniques et exercices</li>
              <li className="py-4">Tableau de bord personnalisé</li>
            </ul>
          </div>

          {/* CONNEXION ET INSCRIPTION */}

          <div className="flex min-w-0 flex-col justify-center bg-white px-6 py-10 sm:p-12 lg:p-14">

            <h1
              className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl"
              style={{ fontFamily: "var(--font-repere-serif, Georgia), serif" }}
            >
              Accéder à mon <span className="italic">espace.</span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#64566d]">
              Connecte-toi ou crée ton compte Repère PTI.
            </p>

            <div className="mt-7">
              {erreur && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
                >
                  {erreur}
                </div>
              )}

              {message && (
                <div
                  role="status"
                  className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800"
                >
                  {message}
                </div>
              )}

              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#493056]"
              >
                Courriel
              </label>

              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#d9cddf] bg-[#fbf9f6] px-4 py-3.5 transition focus-within:border-[#79558b] focus-within:ring-2 focus-within:ring-[#dfd4ee]">
                <Mail className="h-5 w-5 shrink-0 text-[#765383]" aria-hidden="true" />

                <input
                  id="email"
                  name="email"
                  className="min-w-0 w-full bg-transparent text-base text-[#33213e] outline-none placeholder:text-[#827488]"
                  placeholder="exemple@email.com"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <label
                htmlFor="password"
                className="mt-5 block text-sm font-semibold text-[#493056]"
              >
                Mot de passe
              </label>

              <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#d9cddf] bg-[#fbf9f6] px-4 py-3.5 transition focus-within:border-[#79558b] focus-within:ring-2 focus-within:ring-[#dfd4ee]">
                <Lock className="h-5 w-5 shrink-0 text-[#765383]" aria-hidden="true" />

                <input
                  id="password"
                  name="password"
                  className="min-w-0 w-full bg-transparent text-base text-[#33213e] outline-none placeholder:text-[#827488]"
                  placeholder="Minimum 6 caractères"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      signIn();
                    }
                  }}
                />
              </div>

              <button
                type="button"
                onClick={signIn}
                disabled={chargement}
                className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#33213e] px-6 py-4 font-semibold text-white transition hover:bg-[#60406f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79558b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {chargement ? "Chargement..." : "Me connecter"}
                {!chargement && <ArrowRight className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={signUp}
                disabled={chargement}
                className="mt-3 min-h-[52px] w-full rounded-full border border-[#b49fbf] bg-white px-6 py-4 font-semibold text-[#33213e] transition hover:bg-[#f2ecf5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79558b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {chargement ? "Chargement..." : "Créer mon compte"}
              </button>

              <p className="mt-6 flex items-start gap-2 rounded-xl bg-[#f2ecf5] p-4 text-xs leading-6 text-[#493056]">
                <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  N’inscris jamais d’information permettant d’identifier
                  un patient dans l’application.
                </span>
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3 text-xs text-[#64566d]">
                <Link
                  href="/politique-confidentialite"
                  className="underline-offset-4 hover:text-[#493056] hover:underline"
                >
                  Confidentialité
                </Link>

                <Link
                  href="/conditions-utilisation"
                  className="underline-offset-4 hover:text-[#493056] hover:underline"
                >
                  Conditions
                </Link>

                <Link
                  href="/contact"
                  className="underline-offset-4 hover:text-[#493056] hover:underline"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
