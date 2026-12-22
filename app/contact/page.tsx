import Link from "next/link";

const inputClass =
  "w-full rounded-xl border border-[#d9cddf] bg-[#fbf9f6] px-4 py-3.5 text-base text-[#33213e] placeholder:text-[#827488] outline-none transition focus:border-[#79558b] focus:ring-2 focus:ring-[#dfd4ee]";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

        <Link
          href="/"
          className="inline-flex text-sm font-semibold text-[#765383] underline-offset-4 transition hover:underline"
        >
          ← Retour à l’accueil
        </Link>

        <section className="mt-6 grid overflow-hidden rounded-2xl border border-[#ded4e1] lg:grid-cols-[0.9fr_1.1fr]">

          {/* INTRODUCTION */}

          <div className="flex flex-col justify-center bg-[#dfd4ee] px-6 py-12 sm:p-12 lg:min-h-[560px] lg:p-14">
            <h1
              className="text-5xl font-medium leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
              style={{
                fontFamily: "var(--font-repere-serif, Georgia), serif",
              }}
            >
              Parlons<span className="italic"> ensemble.</span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-7 text-[#493056] sm:text-lg">
              Une question, une suggestion ou un problème avec Repère PTI ?
              Écris-nous.
            </p>
          </div>

          {/* FORMULAIRE */}

          <div className="bg-white px-6 py-10 sm:p-12 lg:p-14">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Nous contacter
            </h2>

            <form
              action="https://formspree.io/f/mpqeadlq"
              method="POST"
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="nom"
                  className="mb-2 block text-sm font-semibold text-[#493056]"
                >
                  Ton nom
                </label>

                <input
                  id="nom"
                  type="text"
                  name="nom"
                  autoComplete="name"
                  placeholder="Prénom et nom"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#493056]"
                >
                  Ton adresse courriel
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="exemple@courriel.ca"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#493056]"
                >
                  Ton message
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Comment peut-on t’aider ?"
                  required
                  rows={6}
                  aria-describedby="rappel-confidentialite"
                  className={`${inputClass} min-h-[150px] resize-y`}
                />

                <p
                  id="rappel-confidentialite"
                  className="mt-2 text-xs leading-5 text-[#64566d]"
                >
                  Ne transmets aucune information permettant d’identifier
                  un patient dans ton message.
                </p>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#33213e] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#79558b]"
              >
                Envoyer mon message
                <span aria-hidden="true" className="ml-3">
                  →
                </span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}