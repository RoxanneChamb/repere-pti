import Link from "next/link";

const conditions = [
  {
    id: "outil-pedagogique",
    titre: "Outil pédagogique",
    texte:
      "Repère PTI est une plateforme éducative destinée à soutenir l’apprentissage du raisonnement clinique, la rédaction de plans thérapeutiques infirmiers (PTI) et la préparation aux stages en soins infirmiers.",
  },
  {
    id: "limitation-responsabilite",
    titre: "Limitation de responsabilité",
    texte:
      "Les contenus générés par Repère PTI sont fournis à titre éducatif seulement. Ils ne remplacent pas le jugement clinique, les politiques institutionnelles, les normes professionnelles ou l’avis d’un professionnel qualifié.",
  },
  {
    id: "responsabilite-utilisateur",
    titre: "Responsabilité de l’utilisateur",
    texte:
      "L’utilisateur demeure responsable des informations qu’il saisit dans la plateforme ainsi que de l’utilisation des contenus générés.",
  },
  {
    id: "confidentialite",
    titre: "Confidentialité",
    texte:
      "Aucune information permettant l’identification d’un patient ne doit être inscrite dans la plateforme.",
  },
  {
    id: "modification-service",
    titre: "Modification du service",
    texte:
      "Repère PTI se réserve le droit de modifier, améliorer ou retirer certaines fonctionnalités sans préavis.",
  },
  {
    id: "acceptation-conditions",
    titre: "Acceptation des conditions",
    texte:
      "En utilisant la plateforme, l’utilisateur accepte les présentes conditions d’utilisation.",
  },
];

export default function ConditionsUtilisationPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        <Link
          href="/"
          className="inline-flex text-sm font-semibold text-[#765383] underline-offset-4 transition hover:underline"
        >
          ← Retour à l’accueil
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 rounded-2xl bg-[#dfd4ee] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <h1
            className="max-w-3xl text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            style={{
              fontFamily: "var(--font-repere-serif, Georgia), serif",
            }}
          >
            Conditions{" "}
            <span className="italic">d’utilisation</span>
          </h1>

          <p className="mt-6 text-sm font-medium text-[#493056]">
            Dernière mise à jour : juin 2026
          </p>
        </header>

        {/* CONDITIONS D’UTILISATION */}

        <article className="mt-8 rounded-2xl border border-[#ded4e1] bg-white px-6 sm:px-10 lg:px-12">
          {conditions.map((condition) => (
            <section
              key={condition.id}
              aria-labelledby={condition.id}
              className="grid gap-3 border-b border-[#e8dfe9] py-8 last:border-b-0 md:grid-cols-[0.8fr_1.2fr] md:gap-8 md:py-10"
            >
              <h2
                id={condition.id}
                className="text-xl font-semibold leading-snug text-[#33213e] md:text-2xl"
              >
                {condition.titre}
              </h2>

              <p className="text-[15px] leading-7 text-[#64566d] md:text-base md:leading-8">
                {condition.texte}
              </p>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}