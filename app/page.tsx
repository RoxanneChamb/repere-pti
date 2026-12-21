import Image from "next/image";
import Link from "next/link";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main className={styles.home}>

      {/* HERO — SECTION PRINCIPALE */}

      <section
        className={styles.hero}
        aria-labelledby="titre-accueil"
      >
        <div className={styles.heroCopy}>

          <p className={styles.eyebrow}>
            Pour la prochaine génération d’infirmières
          </p>

          <h1
            id="titre-accueil"
            className={styles.heroTitle}
          >
            Moins de doute.
            <br />
            <span className={styles.serif}>
              Plus de confiance.
            </span>
          </h1>

          <p className={styles.heroDescription}>
            Du premier PTI au dernier stage. Des outils éducatifs
            pour pratiquer ton raisonnement clinique, réviser
            et progresser à ton rythme.
          </p>

          <div className={styles.actions}>
            <Link
              href="#outils"
              className={styles.primary}
            >
              Découvrir les outils
            </Link>

            <Link
              href="/generer"
              className={styles.secondary}
            >
              Générer un PTI
            </Link>
          </div>

        </div>

        <div className={styles.heroImage}>
          <Image
            src="/images/repere-hero.png"
            width={1122}
            height={1402}
            priority
            sizes="(max-width: 740px) 100vw, 50vw"
            alt="Deux étudiantes en soins infirmiers en uniformes mauves."
            className={styles.campaignImage}
          />
        </div>
      </section>

      {/* COMMUNAUTÉ */}

      <div className={styles.proof}>
        <strong>800+</strong>
        <span>
          étudiantes ont découvert Repère PTI.
        </span>
      </div>

      {/* COLLECTION D'OUTILS */}

      <section
        id="outils"
        className={styles.section}
        aria-labelledby="titre-outils"
      >
        <div className={styles.sectionHead}>

          <div>
            <p className={styles.sectionKicker}>
              Révise. Pratique. Progresse.
            </p>

            <h2
              id="titre-outils"
              className={styles.sectionTitle}
            >
              Les essentiels de tes études.
            </h2>

            <p className={styles.sectionLead}>
              Des outils qui t’aident à relier tes connaissances
              aux situations cliniques.
            </p>
          </div>

          <Link
            href="/ressources"
            className={styles.textLink}
          >
            Explorer les ressources
          </Link>

        </div>

        <div className={styles.cards}>

          {/* GÉNÉRATEUR DE PTI */}

          <Link
            className={styles.card}
            href="/generer"
          >
            <div
              className={`${styles.tile} ${styles.tile1}`}
              aria-hidden="true"
            >
              <div
                className={`${styles.art} ${styles.sheet}`}
              >
                <div className={styles.sheetTop}>
                  <strong>PTI.</strong>
                  <span>Ébauche</span>
                </div>

                <p className={styles.miniLabel}>
                  Constats cliniques
                </p>

                <div className={styles.miniLine} />

                <div
                  className={`${styles.miniLine} ${styles.short}`}
                />

                <p className={styles.miniLabel}>
                  Directives infirmières
                </p>

                <div className={styles.miniLine} />
                <div className={styles.miniLine} />

                <div
                  className={`${styles.miniLine} ${styles.short}`}
                />
              </div>
            </div>

            <div className={styles.cardMeta}>
              <span className={styles.cardLabel}>
                Structurer
              </span>
            </div>

            <h3 className={styles.cardTitle}>
              Générateur de PTI
            </h3>

            <p className={styles.cardDescription}>
              Organise tes constats et directives avec clarté.
            </p>

            <span className={styles.cardAction}>
              Générer un PTI
            </span>
          </Link>

          {/* CORRECTEUR DE PTI */}

          <Link
            className={styles.card}
            href="/corriger"
          >
            <div
              className={`${styles.tile} ${styles.tile2}`}
              aria-hidden="true"
            >
              <div
                className={`${styles.art} ${styles.overlayCard}`}
              >
                <span className={styles.feedbackTitle}>
                  Ta rétroaction
                </span>

                <div className={styles.feedbackItem}>
                  <span className={styles.feedbackMark}>
                    ✓
                  </span>
                  Constats
                </div>

                <div
                  className={`${styles.miniLine} ${styles.short}`}
                />

                <div className={styles.feedbackItem}>
                  <span className={styles.feedbackMark}>
                    ✓
                  </span>
                  Directives
                </div>

                <div className={styles.miniLine} />

                <div className={styles.feedbackItem}>
                  <span className={styles.feedbackMark}>
                    +
                  </span>
                  Pistes de réflexion
                </div>

                <span className={styles.feedbackCaption}>
                  Apprends de tes réponses.
                </span>
              </div>
            </div>

            <div className={styles.cardMeta}>
              <span className={styles.cardLabel}>
                Comprendre
              </span>

              <span className={styles.premiumMark}>
                Premium
              </span>
            </div>

            <h3 className={styles.cardTitle}>
              Correcteur de PTI
            </h3>

            <p className={styles.cardDescription}>
              Identifie tes points forts et tes pistes
              d’amélioration.
            </p>

            <span className={styles.cardAction}>
              Corriger mon PTI
            </span>
          </Link>

          {/* QUIZ CLINIQUES */}

          <Link
            className={styles.card}
            href="/quiz"
          >
            <div
              className={`${styles.tile} ${styles.tile3}`}
              aria-hidden="true"
            >
              <div
                className={`${styles.art} ${styles.quizArt}`}
              >
                <small>Quiz clinique</small>

                <strong>
                  Quel serait ton constat prioritaire?
                </strong>

                <span className={styles.option}>
                  A. Proposition A
                </span>

                <span
                  className={`${styles.option} ${styles.optionSelected}`}
                >
                  B. Proposition B
                </span>

                <span className={styles.option}>
                  C. Proposition C
                </span>
              </div>
            </div>

            <div className={styles.cardMeta}>
              <span className={styles.cardLabel}>
                Réviser
              </span>
            </div>

            <h3 className={styles.cardTitle}>
              Quiz cliniques
            </h3>

            <p className={styles.cardDescription}>
              Mets tes connaissances à l’épreuve avec
              des situations cliniques.
            </p>

            <span className={styles.cardAction}>
              Commencer un quiz
            </span>
          </Link>

          {/* CALCULS DE MÉDICAMENTS */}

          <Link
            className={styles.card}
            href="/calculs"
          >
            <div
              className={`${styles.tile} ${styles.tile4}`}
              aria-hidden="true"
            >
              <div
                className={`${styles.art} ${styles.calcArt}`}
              >
                <small>Calculs de médicaments</small>

                <div className={styles.calcValue}>
                  mL
                </div>

                <div className={styles.keys}>
                  {[
                    "7",
                    "8",
                    "9",
                    "4",
                    "5",
                    "6",
                    "1",
                    "2",
                    "3",
                    "0",
                    ".",
                    "=",
                  ].map((key) => (
                    <span
                      key={key}
                      className={
                        key === "="
                          ? `${styles.key} ${styles.keyAccent}`
                          : styles.key
                      }
                    >
                      {key}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.cardMeta}>
              <span className={styles.cardLabel}>
                Pratiquer
              </span>

              <span className={styles.premiumMark}>
                Premium
              </span>
            </div>

            <h3 className={styles.cardTitle}>
              Calculs de médicaments
            </h3>

            <p className={styles.cardDescription}>
              Exercices, examens et simulations
              pour t’entraîner.
            </p>

            <span className={styles.cardAction}>
              Explorer les calculs
            </span>
          </Link>

        </div>
      </section>

      {/* SIMULATIONS CLINIQUES */}

      <section
        className={styles.feature}
        aria-labelledby="simulations"
      >
        <div className={styles.featureCopy}>

          <p className={styles.sectionKicker}>
            Pratique en toute confiance
          </p>

          <h2
            id="simulations"
            className={styles.featureTitle}
          >
            De la théorie
            <br />
            <span className={styles.serif}>
              au geste.
            </span>
          </h2>

          <p>
            Entraîne-toi à la lecture de seringues,
            aux débits IV et aux calculs de médicaments
            avec les simulateurs éducatifs de Repère PTI.
          </p>

          <Link
            href="/calculs"
            className={styles.primary}
          >
            Découvrir les simulations
          </Link>

        </div>

        <div
          className={styles.featureVisual}
          aria-hidden="true"
        >
          <div className={styles.device}>

            <div className={styles.deviceHeader}>
              <span>Repère PTI</span>
              <span>Simulations</span>
            </div>

            <p className={styles.deviceTitle}>
              Choisis ton exercice.
            </p>

            <div className={styles.deviceRow}>
              <span className={styles.deviceDot}>
                1
              </span>
              Lecture d’une étiquette
            </div>

            <div className={styles.deviceRow}>
              <span className={styles.deviceDot}>
                2
              </span>
              Lecture d’une seringue
            </div>

            <div className={styles.deviceRow}>
              <span className={styles.deviceDot}>
                3
              </span>
              Débits intraveineux
            </div>

            <p className={styles.deviceNote}>
              Illustration des outils d’entraînement
            </p>

          </div>
        </div>
      </section>

      {/* MISSION DE REPÈRE PTI */}

      <section
        className={styles.mission}
        aria-labelledby="mission"
      >
        <p className={styles.sectionKicker}>
          Notre raison d’être
        </p>

        <h2
          id="mission"
          className={styles.missionTitle}
        >
          Derrière chaque future infirmière,
          <br />

          <span className={styles.serif}>
            il y a une étudiante qui apprend.
          </span>
        </h2>

        <p>
          Créé par une infirmière clinicienne et ancienne
          enseignante en soins infirmiers, Repère PTI est né
          d’une envie simple : rendre l’apprentissage clinique
          plus accessible et t’aider à développer ton propre
          jugement.
        </p>

        <Link
          className={styles.secondary}
          href="/premium"
        >
          Découvrir Repère PTI Premium
        </Link>
      </section>

      {/* APPLICATION ET CONFIDENTIALITÉ */}

      <section
        className={styles.quick}
        aria-label="Informations utiles"
      >
        <div className={styles.quickGrid}>

          <div className={styles.quickItem}>
            <h3>
              Repère PTI, partout avec toi.
            </h3>

            <p>
              Retrouve tes outils sur ton téléphone,
              en cours ou à la maison.
            </p>

            <Link
              href="/installer"
              className={styles.textLink}
            >
              Installer l’application
            </Link>
          </div>

          <div className={styles.quickItem}>
            <h3>
              Un espace éducatif.
            </h3>

            <p>
              Repère PTI ne remplace ni le jugement clinique
              ni l’encadrement de ton milieu de stage.
              N’inscris jamais de renseignements permettant
              d’identifier un patient.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}

      <footer className={styles.footer}>

        <div>
          <span className={styles.footerBrand}>
            Repère PTI
          </span>

          <p>
            © 2026 Repère PTI — Outil éducatif destiné
            au développement du raisonnement clinique.
          </p>
        </div>

        <div className={styles.footerLinks}>
          <Link href="/politique-confidentialite">
            Confidentialité
          </Link>

          <Link href="/conditions-utilisation">
            Conditions d’utilisation
          </Link>

          <Link href="/contact">
            Contact
          </Link>

          <Link href="/installer">
            Installer l’app
          </Link>
        </div>

      </footer>

    </main>
  );
}