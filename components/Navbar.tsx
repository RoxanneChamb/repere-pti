
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import {
  Menu,
  X,
  Home,
  ClipboardList,
  Brain,
  BookOpen,
  Crown,
  LayoutDashboard,
  LogOut,
  LogIn,
  Smartphone,
  WandSparkles,
  Calculator,
  ChevronDown,
  LayoutGrid,
  ArrowRight,
  FolderOpen,
  type LucideIcon,
} from "lucide-react";

// =====================================================
// TYPES
// =====================================================

type Outil = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  premium: boolean;
  nouveau: boolean;
};

// =====================================================
// OUTILS CLINIQUES
// =====================================================

const outilsCliniques: Outil[] = [
  {
    href: "/generer",
    label: "Générer un PTI",
    description: "Crée ton ébauche de PTI.",
    icon: ClipboardList,
    premium: false,
    nouveau: false,
  },
  {
    href: "/corriger",
    label: "Corriger un PTI",
    description: "Améliore ton raisonnement clinique.",
    icon: WandSparkles,
    premium: true,
    nouveau: false,
  },
];

// =====================================================
// OUTILS D'ÉTUDE
// =====================================================

const outilsEtude: Outil[] = [
  {
    href: "/quiz",
    label: "Quiz cliniques",
    description: "Teste tes connaissances.",
    icon: Brain,
    premium: false,
    nouveau: false,
  },
  {
    href: "/calculs",
    label: "Calculs de médicaments",
    description: "Exercices, simulations et examens.",
    icon: Calculator,
    premium: true,
    nouveau: true,
  },
];

// =====================================================
// LIENS PRINCIPAUX
// =====================================================

const liensPrincipaux = [
  {
    href: "/mes-pti",
    label: "Mes PTI",
    icon: FolderOpen,
  },
  {
    href: "/ressources",
    label: "Ressources",
    icon: BookOpen,
  },
];

// =====================================================
// COMPOSANT LIEN OUTIL
// =====================================================

function LienOutil({
  outil,
  actif,
  fermerMenus,
  mobile = false,
}: {
  outil: Outil;
  actif: boolean;
  fermerMenus: () => void;
  mobile?: boolean;
}) {
  const Icon = outil.icon;

  return (
    <Link
      href={outil.href}
      onClick={fermerMenus}
      aria-current={actif ? "page" : undefined}
      className={
        mobile
          ? `group flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-sm transition ${
              actif
                ? "border-violet-200 bg-violet-100"
                : "border-white/80 bg-white/75 hover:bg-white"
            }`
          : `group flex items-center gap-3 rounded-2xl p-3 transition ${
              actif ? "bg-violet-50" : "hover:bg-violet-50"
            }`
      }
    >
      {/* ICÔNE */}

      <div
        className={`flex shrink-0 items-center justify-center bg-violet-100 text-violet-800 transition group-hover:bg-violet-200 ${
          mobile
            ? "h-10 w-10 rounded-xl"
            : "h-11 w-11 rounded-2xl"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>

      {/* TITRE ET DESCRIPTION */}

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <p className="text-sm font-extrabold text-slate-800">
            {outil.label}
          </p>

          {/* COURONNE PREMIUM */}

          {outil.premium && (
            <Crown
              className="h-3.5 w-3.5 shrink-0 text-amber-500"
              aria-label="Fonctionnalité Premium"
            />
          )}

          {/* MENTION NOUVEAU */}

          {outil.nouveau && (
            <span className="shrink-0 rounded-full bg-pink-100 px-2 py-0.5 text-[9px] font-black uppercase tracking-wide text-pink-700">
              Nouveau
            </span>
          )}
        </div>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {outil.description}
        </p>
      </div>

      {!mobile && (
        <ArrowRight className="h-4 w-4 shrink-0 text-violet-400 opacity-0 transition group-hover:opacity-100" />
      )}
    </Link>
  );
}

// =====================================================
// NAVBAR
// =====================================================

export default function Navbar() {
  const [connecte, setConnecte] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [outilsOuverts, setOutilsOuverts] = useState(false);

  const menuOutilsRef = useRef<HTMLDivElement>(null);
  const boutonOutilsRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();

  // ===================================================
  // VÉRIFICATION DE LA CONNEXION
  // ===================================================

  useEffect(() => {
    let actif = true;

    const verifierConnexion = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (actif) {
        setConnecte(!!user);
      }
    };

    void verifierConnexion();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (actif) {
        setConnecte(!!session?.user);
      }
    });

    return () => {
      actif = false;
      subscription.unsubscribe();
    };
  }, []);

  // ===================================================
  // FERMETURE DES MENUS AU CHANGEMENT DE PAGE
  // ===================================================

  useEffect(() => {
    setMenuOuvert(false);
    setOutilsOuverts(false);
  }, [pathname]);

  // ===================================================
  // FERMETURE AU CLIC EXTÉRIEUR OU AVEC ÉCHAP
  // ===================================================

  useEffect(() => {
    const fermerMenu = (event: PointerEvent) => {
      if (
        menuOutilsRef.current &&
        event.target instanceof Node &&
        !menuOutilsRef.current.contains(event.target)
      ) {
        setOutilsOuverts(false);
      }
    };

    const fermerAvecEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (outilsOuverts) {
          boutonOutilsRef.current?.focus();
        }

        setOutilsOuverts(false);
        setMenuOuvert(false);
      }
    };

    document.addEventListener("pointerdown", fermerMenu);
    document.addEventListener("keydown", fermerAvecEchap);

    return () => {
      document.removeEventListener("pointerdown", fermerMenu);
      document.removeEventListener("keydown", fermerAvecEchap);
    };
  }, [outilsOuverts]);

  const fermerMenus = () => {
    setMenuOuvert(false);
    setOutilsOuverts(false);
  };

  // ===================================================
  // DÉCONNEXION
  // ===================================================

  const deconnexion = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Erreur déconnexion :", error.message);
      return;
    }

    fermerMenus();
    window.location.href = "/";
  };

  // ===================================================
  // PAGE ACTIVE
  // ===================================================

  const estActif = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  const outilActif = [
    ...outilsCliniques,
    ...outilsEtude,
  ].some((outil) => estActif(outil.href));

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100/70 bg-[#fbf8fd]/90 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

        {/* LOGO */}

        <Link
          href="/"
          onClick={fermerMenus}
          className="flex shrink-0 items-center gap-3"
          aria-label="Repère PTI — Accueil"
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-[18px] shadow-lg shadow-violet-100 ring-1 ring-violet-100/70">
            <img
              src="/icon-192.png"
              alt="Repère PTI"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-base font-black tracking-tight text-slate-950">
            Repère PTI
          </p>
        </Link>

        {/* ============================================= */}
        {/* NAVIGATION ORDINATEUR */}
        {/* ============================================= */}

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/70 p-1 shadow-sm backdrop-blur lg:flex"
        >

          {/* MENU DÉROULANT OUTILS */}

          <div
            ref={menuOutilsRef}
            className="relative"
          >
            <button
              ref={boutonOutilsRef}
              type="button"
              onClick={() => setOutilsOuverts((prev) => !prev)}
              aria-expanded={outilsOuverts}
              aria-controls="menu-outils-desktop"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${
                outilsOuverts || outilActif
                  ? "bg-violet-100 text-violet-800"
                  : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />

              Outils

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  outilsOuverts ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* CONTENU DU MENU DÉROULANT */}

            {outilsOuverts && (
              <div
                id="menu-outils-desktop"
                className="absolute left-0 top-full mt-4 w-[340px] rounded-[28px] border border-violet-100 bg-white p-4 shadow-2xl shadow-violet-200/50"
              >

                {/* OUTILS CLINIQUES */}

                <p className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                  Outils cliniques
                </p>

                <div className="space-y-1">
                  {outilsCliniques.map((outil) => (
                    <LienOutil
                      key={outil.href}
                      outil={outil}
                      actif={estActif(outil.href)}
                      fermerMenus={fermerMenus}
                    />
                  ))}
                </div>

                <div className="my-3 h-px bg-violet-100" />

                {/* ÉTUDE ET PRATIQUE */}

                <p className="px-3 pb-2 pt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                  Étude et pratique
                </p>

                <div className="space-y-1">
                  {outilsEtude.map((outil) => (
                    <LienOutil
                      key={outil.href}
                      outil={outil}
                      actif={estActif(outil.href)}
                      fermerMenus={fermerMenus}
                    />
                  ))}
                </div>

                {/* INSTALLER L'APPLICATION */}

                <div className="mt-3 border-t border-violet-100 pt-3">
                  <Link
                    href="/installer"
                    onClick={fermerMenus}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 text-xs font-bold text-slate-500 transition hover:bg-violet-50 hover:text-violet-800"
                  >
                    <Smartphone className="h-4 w-4" />

                    Installer Repère PTI
                  </Link>
                </div>

              </div>
            )}
          </div>

          {/* LIENS PRINCIPAUX */}

          {liensPrincipaux.map((lien) => {
            const Icon = lien.icon;

            return (
              <Link
                key={lien.href}
                href={lien.href}
                onClick={fermerMenus}
                aria-current={estActif(lien.href) ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${
                  estActif(lien.href)
                    ? "bg-violet-100 text-violet-800"
                    : "text-slate-500 hover:bg-violet-50 hover:text-violet-700"
                }`}
              >
                <Icon className="h-4 w-4" />

                {lien.label}
              </Link>
            );
          })}

          {/* PREMIUM */}

          <Link
            href="/premium"
            onClick={fermerMenus}
            className="inline-flex items-center gap-2 rounded-full bg-violet-800 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-violet-900"
          >
            <Crown className="h-4 w-4" />

            Premium
          </Link>

        </nav>

        {/* ============================================= */}
        {/* ESPACE UTILISATEUR ORDINATEUR */}
        {/* ============================================= */}

        <div className="hidden shrink-0 items-center gap-2 lg:flex">

          {connecte ? (
            <>
              <Link
                href="/dashboard"
                onClick={fermerMenus}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-extrabold shadow-sm transition ${
                  estActif("/dashboard")
                    ? "border-violet-200 bg-violet-100 text-violet-800"
                    : "border-violet-100 bg-white/80 text-violet-700 hover:bg-white hover:shadow-md"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />

                Mon espace
              </Link>

              <button
                type="button"
                onClick={deconnexion}
                title="Déconnexion"
                aria-label="Se déconnecter"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white/70 text-slate-500 shadow-sm transition hover:bg-red-50 hover:text-red-500"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={fermerMenus}
              className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white/80 px-5 py-2.5 text-sm font-extrabold text-violet-700 shadow-sm transition hover:bg-white hover:shadow-md"
            >
              <LogIn className="h-4 w-4" />

              Connexion
            </Link>
          )}

        </div>

        {/* ============================================= */}
        {/* BOUTON MENU MOBILE */}
        {/* ============================================= */}

        <div className="flex items-center gap-2 lg:hidden">

          {connecte && (
            <Link
              href="/dashboard"
              onClick={fermerMenus}
              aria-label="Mon tableau de bord"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-100 bg-white/80 text-violet-800 shadow-sm"
            >
              <LayoutDashboard className="h-5 w-5" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => {
              setOutilsOuverts(false);
              setMenuOuvert((prev) => !prev);
            }}
            aria-label={
              menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
            }
            aria-expanded={menuOuvert}
            aria-controls="navigation-mobile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-100 bg-white/80 text-violet-800 shadow-sm transition hover:bg-white"
          >
            {menuOuvert ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>

      </div>

      {/* =============================================== */}
      {/* MENU MOBILE */}
      {/* =============================================== */}

      {menuOuvert && (
        <div
          id="navigation-mobile"
          className="max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-violet-100/70 bg-[#fbf8fd]/95 px-4 pb-6 pt-4 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Navigation mobile"
            className="mx-auto grid max-w-6xl gap-2"
          >

            {/* ACCUEIL */}

            <Link
              href="/"
              onClick={fermerMenus}
              className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm font-extrabold text-slate-600 shadow-sm transition hover:bg-white"
            >
              <Home className="h-5 w-5 text-violet-700" />

              Accueil
            </Link>

            {/* OUTILS CLINIQUES */}

            <p className="mb-1 mt-4 px-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
              Outils cliniques
            </p>

            {outilsCliniques.map((outil) => (
              <LienOutil
                key={outil.href}
                outil={outil}
                actif={estActif(outil.href)}
                fermerMenus={fermerMenus}
                mobile
              />
            ))}

            {/* MES PTI */}

            <Link
              href="/mes-pti"
              onClick={fermerMenus}
              className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm font-extrabold text-slate-600 shadow-sm transition hover:bg-white"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-800">
                <FolderOpen className="h-5 w-5" />
              </div>

              Mes PTI
            </Link>

            {/* ÉTUDE ET PRATIQUE */}

            <p className="mb-1 mt-4 px-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
              Étude et pratique
            </p>

            {outilsEtude.map((outil) => (
              <LienOutil
                key={outil.href}
                outil={outil}
                actif={estActif(outil.href)}
                fermerMenus={fermerMenus}
                mobile
              />
            ))}

            {/* RESSOURCES */}

            <Link
              href="/ressources"
              onClick={fermerMenus}
              className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm font-extrabold text-slate-600 shadow-sm transition hover:bg-white"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-800">
                <BookOpen className="h-5 w-5" />
              </div>

              Ressources cliniques
            </Link>

            {/* REPÈRE PTI */}

            <p className="mb-1 mt-4 px-2 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
              Repère PTI
            </p>

            {/* PREMIUM */}

            <Link
              href="/premium"
              onClick={fermerMenus}
              className="flex items-center justify-between rounded-2xl bg-violet-800 px-4 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-100"
            >
              <span className="flex items-center gap-3">
                <Crown className="h-5 w-5" />

                Découvrir Premium
              </span>

              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* INSTALLER L'APPLICATION */}

            <Link
              href="/installer"
              onClick={fermerMenus}
              className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3 text-sm font-extrabold text-slate-600 shadow-sm"
            >
              <Smartphone className="h-5 w-5 text-violet-700" />

              Installer l'application
            </Link>

            {/* ESPACE UTILISATEUR MOBILE */}

            <div className="mt-4 border-t border-violet-100 pt-4">

              {connecte ? (
                <div className="grid gap-2">

                  <Link
                    href="/dashboard"
                    onClick={fermerMenus}
                    className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-white px-4 py-3 text-sm font-extrabold text-violet-800 shadow-sm"
                  >
                    <LayoutDashboard className="h-5 w-5" />

                    Mon tableau de bord
                  </Link>

                  <button
                    type="button"
                    onClick={deconnexion}
                    className="flex items-center gap-3 rounded-2xl border border-red-100 bg-white px-4 py-3 text-left text-sm font-extrabold text-red-500 shadow-sm"
                  >
                    <LogOut className="h-5 w-5" />

                    Déconnexion
                  </button>

                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={fermerMenus}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-violet-800 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-violet-200"
                >
                  <LogIn className="h-5 w-5" />

                  Connexion
                </Link>
              )}

            </div>

          </nav>
        </div>
      )}

    </header>
  );
}
