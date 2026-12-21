"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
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
  premium?: boolean;
  nouveau?: boolean;
};

// =====================================================
// OUTILS
// =====================================================

const groupes: { titre: string; outils: Outil[] }[] = [
  {
    titre: "Outils cliniques",
    outils: [
      {
        href: "/generer",
        label: "Générer un PTI",
        description: "Structure tes constats et directives.",
        icon: ClipboardList,
      },
      {
        href: "/corriger",
        label: "Corriger un PTI",
        description: "Développe ton raisonnement clinique.",
        icon: WandSparkles,
        premium: true,
      },
    ],
  },
  {
    titre: "Étude et pratique",
    outils: [
      {
        href: "/quiz",
        label: "Quiz cliniques",
        description: "Teste tes connaissances.",
        icon: Brain,
      },
      {
        href: "/calculs",
        label: "Calculs de médicaments",
        description: "Exercices, examens et simulations.",
        icon: Calculator,
        premium: true,
        nouveau: true,
      },
    ],
  },
];

const liens = [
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

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9366c3] focus-visible:ring-offset-2";

// =====================================================
// COMPOSANT LIEN OUTIL
// =====================================================

function LienOutil({
  outil,
  actif,
  fermerMenus,
}: {
  outil: Outil;
  actif: boolean;
  fermerMenus: () => void;
}) {
  const Icon = outil.icon;

  return (
    <Link
      href={outil.href}
      onClick={fermerMenus}
      aria-current={actif ? "page" : undefined}
      className={`
        group flex items-start gap-3 rounded-xl
        px-3 py-3 transition ${focus}
        ${
          actif
            ? "bg-[#e8ddef]"
            : "hover:bg-[#f1eaf4]"
        }
      `}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e4d9ed] text-[#493056]">
        <Icon
          className="h-5 w-5"
          aria-hidden="true"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">

          <span className="text-sm font-bold text-[#33213e]">
            {outil.label}
          </span>

          {outil.premium && (
            <Crown
              className="h-4 w-4 shrink-0 text-[#9b6a27]"
              aria-label="Premium"
            />
          )}

          {outil.nouveau && (
            <span className="rounded-full bg-[#eed9e6] px-2 py-0.5 text-[11px] font-bold text-[#75506c]">
              Nouveau
            </span>
          )}

        </div>

        <p className="mt-1 text-[13px] leading-5 text-[#64566d]">
          {outil.description}
        </p>
      </div>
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

  const headerRef = useRef<HTMLElement>(null);
  const menuOutilsRef = useRef<HTMLDivElement>(null);
  const boutonOutilsRef = useRef<HTMLButtonElement>(null);
  const boutonMobileRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();

  // ===================================================
  // AUTHENTIFICATION SUPABASE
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
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (actif) {
          setConnecte(!!session?.user);
        }
      }
    );

    return () => {
      actif = false;
      subscription.unsubscribe();
    };
  }, []);

  // ===================================================
  // FERMETURE DES MENUS
  // ===================================================

  const fermerMenus = () => {
    setMenuOuvert(false);
    setOutilsOuverts(false);
  };

  useEffect(() => {
    setMenuOuvert(false);
    setOutilsOuverts(false);
  }, [pathname]);

  useEffect(() => {
    const clicExterieur = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;

      if (
        menuOutilsRef.current &&
        !menuOutilsRef.current.contains(event.target)
      ) {
        setOutilsOuverts(false);
      }

      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOuvert(false);
      }
    };

    const echap = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (outilsOuverts) {
        boutonOutilsRef.current?.focus();
      }

      if (menuOuvert) {
        boutonMobileRef.current?.focus();
      }

      setOutilsOuverts(false);
      setMenuOuvert(false);
    };

    document.addEventListener(
      "pointerdown",
      clicExterieur
    );

    document.addEventListener("keydown", echap);

    return () => {
      document.removeEventListener(
        "pointerdown",
        clicExterieur
      );

      document.removeEventListener("keydown", echap);
    };
  }, [outilsOuverts, menuOuvert]);

  // ===================================================
  // DÉCONNEXION
  // ===================================================

  const deconnexion = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(
        "Erreur déconnexion :",
        error.message
      );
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

  const outilActif = groupes.some((groupe) =>
    groupe.outils.some((outil) =>
      estActif(outil.href)
    )
  );

  const styleLien = (actif: boolean) =>
    `
      inline-flex items-center gap-1.5 rounded-md
      px-3 py-2.5 text-sm font-semibold transition
      ${focus}
      ${
        actif
          ? "text-[#33213e] underline underline-offset-[7px]"
          : "text-[#64566d] hover:text-[#33213e]"
      }
    `;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#e2dbe4] bg-[#fbf9f6] text-[#33213e]"
    >
      <div className="mx-auto flex h-[72px] max-w-[1560px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* LOGO */}

        <Link
          href="/"
          onClick={fermerMenus}
          aria-label="Repère PTI — Accueil"
          aria-current={estActif("/") ? "page" : undefined}
          className={`flex shrink-0 items-center gap-2.5 rounded-md ${focus}`}
        >
          <Image
            src="/icon-192.png"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-cover"
          />

          <span className="whitespace-nowrap text-[1.35rem] font-extrabold tracking-[-0.065em]">
            Repère{" "}
            <span className="text-[#79558b]">
              PTI
            </span>
          </span>
        </Link>

        {/* NAVIGATION ORDINATEUR */}

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-3 lg:flex"
        >

          {/* MENU DÉROULANT OUTILS */}

          <div
            ref={menuOutilsRef}
            className="relative"
          >
            <button
              ref={boutonOutilsRef}
              type="button"
              onClick={() =>
                setOutilsOuverts((prev) => !prev)
              }
              aria-expanded={outilsOuverts}
              aria-controls={
                outilsOuverts
                  ? "menu-outils-desktop"
                  : undefined
              }
              className={styleLien(
                outilsOuverts || outilActif
              )}
            >
              Outils

              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform ${
                  outilsOuverts ? "rotate-180" : ""
                }`}
              />
            </button>

            {outilsOuverts && (
              <div
                id="menu-outils-desktop"
                className="absolute left-1/2 top-full mt-4 w-[min(640px,85vw)] -translate-x-1/2 rounded-xl border border-[#e2dbe4] bg-[#fbf9f6] p-5 shadow-[0_20px_48px_#33213e1a]"
              >
                <div className="grid grid-cols-2 gap-5">

                  {groupes.map((groupe) => (
                    <section key={groupe.titre}>

                      <p className="mb-3 px-3 text-xs font-bold uppercase tracking-[0.12em] text-[#79558b]">
                        {groupe.titre}
                      </p>

                      {groupe.outils.map((outil) => (
                        <LienOutil
                          key={outil.href}
                          outil={outil}
                          actif={estActif(outil.href)}
                          fermerMenus={fermerMenus}
                        />
                      ))}

                    </section>
                  ))}

                </div>

                <Link
                  href="/installer"
                  onClick={fermerMenus}
                  className={`mt-4 flex items-center gap-2 border-t border-[#e2dbe4] px-3 pt-4 text-sm font-semibold text-[#64566d] transition hover:text-[#33213e] ${focus}`}
                >
                  <Smartphone
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Installer Repère PTI
                </Link>

              </div>
            )}
          </div>

          {/* MES PTI ET RESSOURCES */}

          {liens.map((lien) => (
            <Link
              key={lien.href}
              href={lien.href}
              onClick={fermerMenus}
              aria-current={
                estActif(lien.href)
                  ? "page"
                  : undefined
              }
              className={styleLien(estActif(lien.href))}
            >
              {lien.label}
            </Link>
          ))}

          {/* PREMIUM */}

          <Link
            href="/premium"
            onClick={fermerMenus}
            aria-current={
              estActif("/premium") ? "page" : undefined
            }
            className={`ml-1 inline-flex items-center gap-2 rounded-full bg-[#493056] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#60406f] ${focus}`}
          >
            <Crown
              className="h-4 w-4"
              aria-hidden="true"
            />

            Premium
          </Link>

        </nav>

        {/* ESPACE UTILISATEUR ORDINATEUR */}

        <div className="hidden shrink-0 items-center gap-3 lg:flex">

          {connecte ? (
            <>
              <Link
                href="/dashboard"
                onClick={fermerMenus}
                aria-current={
                  estActif("/dashboard")
                    ? "page"
                    : undefined
                }
                className={styleLien(
                  estActif("/dashboard")
                )}
              >
                <LayoutDashboard
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                Mon espace
              </Link>

              <button
                type="button"
                onClick={deconnexion}
                title="Déconnexion"
                aria-label="Se déconnecter"
                className={`grid h-10 w-10 place-items-center rounded-full border border-[#d8cadf] transition hover:bg-[#f2e4e8] hover:text-[#8c3647] ${focus}`}
              >
                <LogOut
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            </>
          ) : (
            <Link
              href="/login"
              onClick={fermerMenus}
              aria-current={
                estActif("/login")
                  ? "page"
                  : undefined
              }
              className={`inline-flex items-center gap-2 rounded-full border border-[#bba9c6] px-5 py-2.5 text-sm font-semibold transition hover:bg-[#e9dff0] ${focus}`}
            >
              Connexion
            </Link>
          )}

        </div>

        {/* BOUTONS MOBILES */}

        <div className="flex items-center gap-2 lg:hidden">

          {connecte && (
            <Link
              href="/dashboard"
              onClick={fermerMenus}
              aria-label="Mon tableau de bord"
              className={`grid h-11 w-11 place-items-center rounded-full hover:bg-[#e9dff0] ${focus}`}
            >
              <LayoutDashboard
                className="h-5 w-5"
                aria-hidden="true"
              />
            </Link>
          )}

          <button
            ref={boutonMobileRef}
            type="button"
            onClick={() => {
              setOutilsOuverts(false);
              setMenuOuvert((prev) => !prev);
            }}
            aria-label={
              menuOuvert
                ? "Fermer le menu"
                : "Ouvrir le menu"
            }
            aria-expanded={menuOuvert}
            aria-controls={
              menuOuvert
                ? "navigation-mobile"
                : undefined
            }
            className={`grid h-11 w-11 place-items-center rounded-full border border-[#d8cadf] transition hover:bg-[#e9dff0] ${focus}`}
          >
            {menuOuvert ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>
      </div>

      {/* ============================================= */}
      {/* MENU MOBILE */}
      {/* ============================================= */}

      {menuOuvert && (
        <nav
          id="navigation-mobile"
          aria-label="Navigation mobile"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-[#e2dbe4] bg-[#fbf9f6] px-4 py-5 lg:hidden"
        >

          <Link
            href="/"
            onClick={fermerMenus}
            aria-current={
              estActif("/") ? "page" : undefined
            }
            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#eee5f1] ${focus}`}
          >
            <Home
              className="h-5 w-5"
              aria-hidden="true"
            />

            Accueil
          </Link>

          {/* OUTILS MOBILES */}

          {groupes.map((groupe) => (
            <section
              key={groupe.titre}
              className="mt-5"
            >
              <p className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.12em] text-[#79558b]">
                {groupe.titre}
              </p>

              {groupe.outils.map((outil) => (
                <LienOutil
                  key={outil.href}
                  outil={outil}
                  actif={estActif(outil.href)}
                  fermerMenus={fermerMenus}
                />
              ))}
            </section>
          ))}

          {/* AUTRES LIENS */}

          <section className="mt-5 space-y-1 border-t border-[#e2dbe4] pt-4">

            {liens.map((lien) => {
              const Icon = lien.icon;

              return (
                <Link
                  key={lien.href}
                  href={lien.href}
                  onClick={fermerMenus}
                  aria-current={
                    estActif(lien.href)
                      ? "page"
                      : undefined
                  }
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#eee5f1] ${focus} ${
                    estActif(lien.href)
                      ? "bg-[#e8ddef]"
                      : ""
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    aria-hidden="true"
                  />

                  {lien.label}
                </Link>
              );
            })}

            <Link
              href="/installer"
              onClick={fermerMenus}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold hover:bg-[#eee5f1] ${focus}`}
            >
              <Smartphone
                className="h-5 w-5"
                aria-hidden="true"
              />

              Installer l’application
            </Link>

          </section>

          {/* PREMIUM ET CONNEXION */}

          <div className="mt-5 grid gap-3 border-t border-[#e2dbe4] pt-5">

            <Link
              href="/premium"
              onClick={fermerMenus}
              className={`flex items-center justify-center gap-2 rounded-full bg-[#493056] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#60406f] ${focus}`}
            >
              <Crown
                className="h-4 w-4"
                aria-hidden="true"
              />

              Découvrir Premium
            </Link>

            {connecte ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={fermerMenus}
                  className={`flex items-center justify-center gap-2 rounded-full border border-[#bba9c6] px-5 py-3.5 text-sm font-semibold hover:bg-[#e9dff0] ${focus}`}
                >
                  <LayoutDashboard
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Mon espace
                </Link>

                <button
                  type="button"
                  onClick={deconnexion}
                  className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#8c3647] hover:bg-[#f2e4e8] ${focus}`}
                >
                  <LogOut
                    className="h-4 w-4"
                    aria-hidden="true"
                  />

                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={fermerMenus}
                className={`flex items-center justify-center gap-2 rounded-full border border-[#bba9c6] px-5 py-3.5 text-sm font-semibold hover:bg-[#e9dff0] ${focus}`}
              >
                <LogIn
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                Connexion
              </Link>
            )}

          </div>
        </nav>
      )}

    </header>
  );
}