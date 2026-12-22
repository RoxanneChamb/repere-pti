import Link from "next/link";

import {
  AlertTriangle,
  Brain,
  CheckCircle,
  GraduationCap,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

// =====================================================
// VALEURS
// =====================================================

const valeurs = [
  {
    titre: "Se préparer aux stages",
    description:
      "Apprends à organiser les données et à structurer les situations cliniques rencontrées en apprentissage.",
    icon: Stethoscope,
  },
  {
    titre: "Développer son raisonnement",
    description:
      "Réfléchis aux constats, aux priorités, aux risques et aux surveillances infirmières.",
    icon: Brain,
  },
  {
    titre: "Apprendre à ton rythme",
    description:
      "Révise, pratique et développe progressivement ta confiance dans un contexte pédagogique.",
    icon: GraduationCap,
  },
];

const precautions = [
  "Toujours valider les informations importantes.",
  "Vérifier les protocoles et les politiques de ton établissement.",
  "Ne jamais utiliser Repère PTI comme seule source de décision clinique.",
  "Consulter une personne enseignante, préceptrice ou professionnelle qualifiée en cas de doute.",
  "Ne jamais entrer de renseignements permettant d’identifier un patient.",
];

// =====================================================
// BOUTONS
// =====================================================

const boutonPrincipal =
  "inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#33213e] bg-[#33213e] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#60406f] hover:bg-[#60406f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9366c3]";

const boutonSecondaire =
  "inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#b49fbf] px-6 py-3 text-sm font-semibold text-[#33213e] transition hover:bg-[#e9dff0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9366c3]";

// =====================================================
// PAGE À PROPOS
// =====================================================

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">

      {/* RETOUR À L'ACCUEIL */}

      <div className="mx-auto max-w-[1560px] px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-sm font-semibold text-[#765383] underline-offset-4 hover:underline"
        >
          Retour à l’accueil
        </Link>
      </div>

      {/* HERO */}

      <section
        aria-labelledby="titre-a-propos"
        className="mx-auto mt-5 grid max-w-[1560px] px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8"
      >
        <div className="flex flex-col justify-center bg-[#dfd4ee] px-6 py-12 sm:p-12 lg:min-h-[510px] lg:p-16">

          <p className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-[#493056] sm:text-sm">
            À propos de Repère PTI
          </p>

          <h1
            id="titre-a-propos"
            className="text-[clamp(3.15rem,5.8vw,6.3rem)] leading-[0.95] font-bold tracking-[-0.055em]"
          >
            De l’étudiante
            <br />

            <span
              className="font-medium italic tracking-[-0.045em]"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              à l’infirmière.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#4b3954] sm:text-lg">
            Repère PTI est une plateforme éducative conçue
            pour t’aider à structurer tes connaissances,
            développer ton raisonnement clinique et avancer
            avec confiance dans tes études en soins infirmiers.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <Link
              href="/generer"
              className={boutonPrincipal}
            >
              Générer un PTI
            </Link>

            <Link
              href="/ressources"
              className={boutonSecondaire}
            >
              Explorer les ressources
            </Link>

          </div>
        </div>

        {/* NOTRE CONVICTION */}

        <div className="flex min-h-[280px] flex-col justify-center bg-[#493056] px-6 py-10 text-[#fbf9f6] sm:p-12 lg:min-h-[510px] lg:p-16">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#e3cdea] sm:text-sm">
            Notre conviction
          </p>

          <p
            className="text-4xl leading-[1.04] font-medium tracking-tight sm:text-5xl lg:text-6xl"
            style={{
              fontFamily:
                "var(--font-repere-serif, Georgia), serif",
            }}
          >
            La confiance clinique se développe, une situation
            à la fois.
          </p>

          <p className="mt-6 text-base leading-relaxed text-[#efe5f3]">
            Le but n’est pas de penser à ta place, mais de
            t’accompagner pendant que tu apprends à faire
            tes propres liens.
          </p>

        </div>
      </section>

      {/* MISSION ET FONDATRICE */}

      <section
        aria-labelledby="notre-mission"
        className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-20 lg:py-24"
      >

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-[#765383]">
          Notre raison d’être
        </p>

        <h2
          id="notre-mission"
          className="text-3xl leading-tight font-bold tracking-[-0.04em] sm:text-5xl"
        >
          L’apprentissage clinique,
          <br />

          <span
            className="font-medium italic"
            style={{
              fontFamily:
                "var(--font-repere-serif, Georgia), serif",
            }}
          >
            pensé pour toi.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#64566d] sm:text-lg">
          Créé par une infirmière clinicienne et ancienne
          enseignante en soins infirmiers, Repère PTI est né
          d’une envie simple : rendre l’apprentissage du
          raisonnement clinique plus accessible.
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#64566d] sm:text-lg">
          La plateforme t’aide à organiser les données,
          identifier des constats possibles et réfléchir aux
          priorités, aux surveillances et aux interventions.
          Elle est conçue pour soutenir ton apprentissage,
          sans remplacer le jugement clinique.
        </p>

      </section>

      {/* APPROCHE PÉDAGOGIQUE */}

      <section
        aria-label="Notre approche pédagogique"
        className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >

        <div className="grid border-y border-[#ded3e2] md:grid-cols-3 md:divide-x md:divide-[#ded3e2]">

          {valeurs.map((valeur) => {
            const Icon = valeur.icon;

            return (
              <article
                key={valeur.titre}
                className="border-b border-[#ded3e2] px-5 py-8 last:border-b-0 sm:px-8 md:border-b-0"
              >
                <Icon
                  className="mb-5 h-8 w-8 text-[#79558b]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <h3 className="text-xl font-bold tracking-tight">
                  {valeur.titre}
                </h3>

                <p className="mt-3 text-base leading-7 text-[#64566d]">
                  {valeur.description}
                </p>
              </article>
            );
          })}

        </div>
      </section>

      {/* DIVULGATION — INTELLIGENCE ARTIFICIELLE */}

      <section
        aria-labelledby="limites-ia"
        className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8"
      >

        <div className="grid gap-6 border border-[#e0cbb3] bg-[#f6eee5] p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-7">

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ead8c4] text-[#805124]">
            <AlertTriangle
              className="h-6 w-6"
              aria-hidden="true"
            />
          </div>

          <div>
            <h2
              id="limites-ia"
              className="text-2xl font-bold tracking-tight text-[#573a28] sm:text-3xl"
            >
              Intelligence artificielle : les limites
            </h2>

            <p className="mt-4 max-w-4xl leading-7 text-[#6e4c36]">
              Repère PTI utilise l’intelligence artificielle.
              Les réponses générées peuvent contenir des
              erreurs, des omissions ou des informations
              incomplètes. Elles doivent être vérifiées.
            </p>

            <p className="mt-4 max-w-4xl leading-7 text-[#6e4c36]">
              L’outil ne remplace jamais le jugement clinique,
              l’évaluation infirmière, les politiques et
              protocoles de ton milieu ni la supervision
              d’une personne qualifiée.
            </p>
          </div>

        </div>
      </section>

      {/* UTILISATION RESPONSABLE */}

      <section
        aria-labelledby="utilisation-responsable"
        className="mx-auto grid max-w-[1400px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8 lg:py-24"
      >

        <div>
          <ShieldCheck
            className="mb-5 h-9 w-9 text-[#79558b]"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <h2
            id="utilisation-responsable"
            className="text-3xl leading-tight font-bold tracking-[-0.04em] sm:text-4xl"
          >
            Une utilisation
            <br />

            <span
              className="font-medium italic"
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
            >
              responsable.
            </span>
          </h2>

          <p className="mt-5 max-w-md leading-7 text-[#64566d]">
            Repère PTI est destiné à un usage pédagogique :
            l’étude, la révision, la réflexion clinique et
            la préparation aux stages. Il n’est pas conçu
            pour prendre des décisions dans les situations
            réelles de soins.
          </p>
        </div>

        <div>

          <ul className="divide-y divide-[#ded3e2] border-y border-[#ded3e2]">

            {precautions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 py-4 text-base leading-7 text-[#64566d]"
              >
                <CheckCircle
                  className="mt-1 h-5 w-5 shrink-0 text-[#79558b]"
                  aria-hidden="true"
                />

                <span>{item}</span>
              </li>
            ))}

          </ul>

          {/* CONFIDENTIALITÉ */}

          <div className="mt-6 bg-[#e9dff0] p-6">

            <h3 className="font-bold">
              Confidentialité des situations cliniques
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#51415a]">
              N’inscris jamais de nom, date de naissance,
              numéro de dossier, adresse ou autre renseignement
              permettant d’identifier une personne.
              Anonymise toujours les situations utilisées.
            </p>

            <Link
              href="/politique-confidentialite"
              className="mt-4 inline-block text-sm font-semibold underline underline-offset-4"
            >
              Notre politique de confidentialité
            </Link>

          </div>
        </div>

      </section>

      {/* APPEL À L'ACTION */}

      <section className="bg-[#e9dff0] px-5 py-14 text-center sm:py-20">

        <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">
          On apprend ensemble.
        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#64566d]">
          Découvre les outils de Repère PTI et avance à ton
          rythme, du premier cours au dernier stage.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">

          <Link
            href="/generer"
            className={boutonPrincipal}
          >
            Générer un PTI
          </Link>

          <Link
            href="/ressources"
            className={boutonSecondaire}
          >
            Voir les ressources
          </Link>

          <Link
            href="/contact"
            className={boutonSecondaire}
          >
            Nous contacter
          </Link>

        </div>

      </section>
    </main>
  );
}