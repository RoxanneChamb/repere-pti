"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle,
  XCircle,
  RotateCcw,
  ClipboardList,
} from "lucide-react";

type Question = {
  id: string;
  question: string;
  choix: string[];
  bonneReponse: number;
  justification: string;
};

type CasClinique = {
  id: string;
  domaine: string;
  titre: string;
  situation: string;
  questions: Question[];
};

const casCliniques: CasClinique[] = [
  {
    id: "chirurgie",
    domaine: "Chirurgie et pharmacologie",
    titre: "Surveillance postopératoire",
    situation:
      "Monsieur L., 68 ans, est hospitalisé à la suite d’une chirurgie abdominale. Il a reçu un analgésique opioïde. Tu le trouves difficile à éveiller. Sa fréquence respiratoire est de 7/min et sa saturation est de 88 %.",
    questions: [
      {
        id: "q1",
        question: "Quelle intervention est prioritaire?",
        choix: [
          "Évaluer l’intensité de sa douleur.",
          "Obtenir de l’aide immédiatement et soutenir ses fonctions respiratoires.",
          "Le laisser dormir et revenir dans 30 minutes.",
          "Documenter les signes vitaux au dossier.",
        ],
        bonneReponse: 1,
        justification:
          "Le ralentissement respiratoire et l’altération de la vigilance après un opioïde peuvent indiquer une dépression respiratoire. La prise en charge urgente de la respiration est prioritaire. Appliquer également le protocole d’urgence, incluant la naloxone si indiquée.",
      },
      {
        id: "q2",
        question:
          "Quelle surveillance aurait notamment permis de reconnaître cette complication précocement?",
        choix: [
          "La fréquence des mictions.",
          "L’apparence du pansement chirurgical.",
          "Le niveau de sédation et la fréquence respiratoire.",
          "La présence de bruits intestinaux.",
        ],
        bonneReponse: 2,
        justification:
          "Le niveau de sédation et les paramètres respiratoires sont particulièrement importants après l’administration d’un opioïde. Une sédation croissante peut précéder une détérioration respiratoire.",
      },
    ],
  },
  {
    id: "cardiovasculaire",
    domaine: "Cardiovasculaire",
    titre: "Une douleur thoracique soudaine",
    situation:
      "Madame B., 61 ans, est hospitalisée pour une condition médicale stable. Elle te signale soudainement une oppression thoracique irradiant vers la mâchoire, accompagnée de nausées et de diaphorèse. Ces symptômes sont nouveaux.",
    questions: [
      {
        id: "q3",
        question:
          "Quelle conduite est la plus appropriée?",
        choix: [
          "Laisser la patiente se reposer et réévaluer dans une heure.",
          "Attribuer les symptômes à l’anxiété.",
          "L’encourager à marcher pour voir si la douleur augmente.",
          "Interrompre son activité, effectuer une évaluation rapide et activer la prise en charge urgente selon le protocole.",
        ],
        bonneReponse: 3,
        justification:
          "Une oppression thoracique nouvelle avec irradiation, nausées et diaphorèse peut représenter un syndrome coronarien aigu. Une évaluation rapide et une prise en charge urgente sont nécessaires.",
      },
      {
        id: "q4",
        question:
          "Quelle information est particulièrement pertinente à transmettre à l’équipe?",
        choix: [
          "L’heure de début des symptômes, leurs caractéristiques et les signes vitaux.",
          "Uniquement les antécédents familiaux.",
          "La quantité consommée au dernier repas.",
          "Seulement le degré d’autonomie habituel.",
        ],
        bonneReponse: 0,
        justification:
          "L’heure de début, les caractéristiques de la douleur, les symptômes associés et les paramètres vitaux orientent l’évaluation et les décisions urgentes.",
      },
    ],
  },
  {
    id: "diabete",
    domaine: "Endocrinien",
    titre: "Une glycémie qui chute",
    situation:
      "Monsieur R., diabétique de type 2, reçoit son insuline prandiale selon l’ordonnance. Il mange peu en raison de nausées. Plus tard, il devient tremblant et diaphorétique. Sa glycémie est de 3,2 mmol/L. Il est conscient et capable d’avaler.",
    questions: [
      {
        id: "q5",
        question: "Quelle intervention est prioritaire?",
        choix: [
          "Administrer une dose supplémentaire d’insuline.",
          "Lui demander de faire de l’exercice.",
          "Traiter l’hypoglycémie conformément au protocole.",
          "Attendre le prochain repas.",
        ],
        bonneReponse: 2,
        justification:
          "La glycémie et les manifestations sont compatibles avec une hypoglycémie. Un traitement rapide est nécessaire. La réponse glycémique et clinique doit ensuite être réévaluée.",
      },
      {
        id: "q6",
        question:
          "Quel facteur a le plus probablement contribué à cette hypoglycémie?",
        choix: [
          "La faible quantité d’aliments consommée après l’insuline prandiale.",
          "L’augmentation des apports glucidiques.",
          "L’absence de traitement antidiabétique.",
          "La mesure de la glycémie capillaire.",
        ],
        bonneReponse: 0,
        justification:
          "L’insuline prandiale couvre les apports du repas. Lorsque les apports sont insuffisants par rapport à son action, une hypoglycémie peut survenir.",
      },
    ],
  },
  {
    id: "neurologie",
    domaine: "Neurologique",
    titre: "Un changement neurologique",
    situation:
      "Madame T., 74 ans, présente une asymétrie faciale gauche et une difficulté soudaine à parler. Son conjoint indique qu’elle était dans son état habituel quelques minutes auparavant.",
    questions: [
      {
        id: "q7",
        question:
          "Quelle est la conduite prioritaire?",
        choix: [
          "Lui offrir un verre d’eau.",
          "Attendre de voir si les symptômes disparaissent.",
          "L’aider à marcher pour évaluer son équilibre.",
          "Obtenir une évaluation urgente et activer la trajectoire AVC.",
        ],
        bonneReponse: 3,
        justification:
          "Des déficits neurologiques soudains sont évocateurs d’un AVC. La prise en charge urgente, incluant l’évaluation initiale et la glycémie sans retard inutile, est essentielle.",
      },
      {
        id: "q8",
        question:
          "Pourquoi faut-il éviter de lui offrir immédiatement des liquides?",
        choix: [
          "Parce que tous les AVC entraînent une restriction hydrique.",
          "Parce qu’une dysphagie pourrait entraîner une aspiration.",
          "Parce que les liquides augmentent toujours la tension artérielle.",
          "Parce que la patiente doit obligatoirement être à jeun pendant plusieurs jours.",
        ],
        bonneReponse: 1,
        justification:
          "Une dysphagie peut être présente après un AVC. Les aliments, les liquides et les médicaments oraux doivent attendre un dépistage approprié de la déglutition et les évaluations supplémentaires requises.",
      },
    ],
  },
  {
    id: "perinatalite",
    domaine: "Périnatalité",
    titre: "Une complication du post-partum",
    situation:
      "Madame F. vient d’accoucher par voie vaginale. Lors de ton évaluation, elle présente des pertes sanguines abondantes, un fond utérin mou, des étourdissements et une fréquence cardiaque de 118/min.",
    questions: [
      {
        id: "q9",
        question:
          "Quelle complication dois-tu particulièrement suspecter?",
        choix: [
          "Une hémorragie post-partum possiblement associée à une atonie utérine.",
          "Un retour normal des menstruations.",
          "Une montée laiteuse.",
          "Une involution utérine normale sans complication.",
        ],
        bonneReponse: 0,
        justification:
          "L’association d’un saignement abondant, d’un utérus mal contracté et de signes hémodynamiques évoque une hémorragie post-partum. L’atonie utérine est une cause possible.",
      },
      {
        id: "q10",
        question:
          "Quelle intervention est la plus appropriée?",
        choix: [
          "Accompagner la patiente seule jusqu’à la salle de bain.",
          "Attendre la prochaine surveillance planifiée.",
          "Activer la prise en charge de l’hémorragie et effectuer les interventions prévues, dont le massage utérin si indiqué.",
          "Demander à la patiente d’allaiter avant toute autre intervention.",
        ],
        bonneReponse: 2,
        justification:
          "L’hémorragie du post-partum est une urgence. Il faut obtenir de l’aide, évaluer les fonctions vitales, surveiller les pertes et appliquer rapidement le protocole de prise en charge.",
      },
    ],
  },
  {
    id: "pediatrie",
    domaine: "Pédiatrie",
    titre: "Un enfant malade",
    situation:
      "Un enfant de 18 mois présente des vomissements et de la diarrhée depuis la veille. Sa mère rapporte qu’il boit très peu, n’a presque pas mouillé ses couches et est beaucoup plus somnolent qu’à l’habitude.",
    questions: [
      {
        id: "q11",
        question:
          "Quel élément est particulièrement préoccupant?",
        choix: [
          "La présence de diarrhée seule.",
          "Le changement de vigilance associé à la diminution des urines.",
          "Le jeune âge de sa mère.",
          "Le fait qu’il préfère rester dans les bras.",
        ],
        bonneReponse: 1,
        justification:
          "La somnolence inhabituelle et la diminution importante des urines font craindre une déshydratation significative ou une détérioration clinique. Une évaluation rapide est nécessaire.",
      },
      {
        id: "q12",
        question:
          "Quelle évaluation est pertinente pour déterminer la gravité de sa condition?",
        choix: [
          "Uniquement le nombre de selles.",
          "Seulement sa température.",
          "Son historique de vaccination uniquement.",
          "Son état de conscience, ses signes vitaux, sa perfusion, ses apports et ses pertes hydriques.",
        ],
        bonneReponse: 3,
        justification:
          "L’évaluation de la déshydratation repose sur plusieurs données complémentaires. Une seule mesure ne suffit pas à déterminer la gravité de la condition.",
      },
    ],
  },
  {
    id: "geriatrie",
    domaine: "Gériatrie et infection",
    titre: "Une confusion inhabituelle",
    situation:
      "Monsieur G., 84 ans, est habituellement orienté et autonome. Il est hospitalisé pour une infection. Pendant ton quart, il devient soudainement confus. Sa TA est de 86/48 mmHg, sa FC de 116/min et sa FR de 26/min.",
    questions: [
      {
        id: "q13",
        question:
          "Comment dois-tu interpréter cette situation?",
        choix: [
          "Il pourrait présenter une détérioration systémique grave nécessitant une intervention urgente.",
          "La confusion est normale à son âge.",
          "Il s’agit nécessairement d’une nouvelle démence.",
          "Il faut seulement améliorer son sommeil.",
        ],
        bonneReponse: 0,
        justification:
          "Une confusion aiguë associée à une hypotension et une tachycardie chez un patient infecté peut indiquer une hypoperfusion et un sepsis. Il faut effectuer une prise en charge urgente.",
      },
      {
        id: "q14",
        question:
          "Quelle donnée aide à distinguer un délirium d’une démence chronique?",
        choix: [
          "La couleur de ses yeux.",
          "Le fait qu’il est hospitalisé.",
          "L’apparition aiguë et fluctuante des changements cognitifs.",
          "Son âge uniquement.",
        ],
        bonneReponse: 2,
        justification:
          "Le délirium se caractérise notamment par un changement aigu et souvent fluctuant de l’attention et de l’état cognitif. Il nécessite la recherche d’une cause sous-jacente.",
      },
    ],
  },
  {
    id: "sante-mentale",
    domaine: "Santé mentale",
    titre: "Une souffrance psychologique",
    situation:
      "Une patiente hospitalisée pour un épisode dépressif te dit qu’elle ne voit plus de raison de continuer à vivre et qu’elle pense au suicide. Elle semble très découragée et isolée.",
    questions: [
      {
        id: "q15",
        question:
          "Quelle approche est la plus appropriée?",
        choix: [
          "Changer de sujet pour lui remonter le moral.",
          "L’écouter sans jugement et évaluer directement le risque suicidaire.",
          "Lui dire que d’autres personnes vivent des situations plus difficiles.",
          "Éviter de parler du suicide.",
        ],
        bonneReponse: 1,
        justification:
          "Une communication empathique et une évaluation directe du risque suicidaire permettent de reconnaître la détresse et de déterminer les mesures de sécurité nécessaires.",
      },
      {
        id: "q16",
        question:
          "Si l’évaluation indique un danger immédiat, quelle est la priorité?",
        choix: [
          "Laisser la patiente seule pour qu’elle se calme.",
          "Reporter l’évaluation au prochain quart de travail.",
          "Lui demander uniquement de promettre de ne pas se faire de mal.",
          "Assurer sa sécurité, rester auprès d’elle et mobiliser rapidement l’équipe selon le protocole.",
        ],
        bonneReponse: 3,
        justification:
          "En présence d’un danger immédiat, la sécurité, la surveillance appropriée et l’intervention coordonnée de l’équipe sont prioritaires.",
      },
    ],
  },
  {
    id: "deontologie",
    domaine: "Déontologie et documentation",
    titre: "Le refus d’un traitement",
    situation:
      "Madame P., adulte apte à consentir, refuse un médicament prescrit. Elle comprend la nature du traitement, mais explique craindre certains effets indésirables. Il ne s’agit pas d’une situation d’urgence.",
    questions: [
      {
        id: "q17",
        question:
          "Quelle intervention respecte le mieux ses droits?",
        choix: [
          "Explorer ses préoccupations, fournir l’information pertinente et respecter son refus éclairé.",
          "Administrer le médicament sans lui dire.",
          "Insister jusqu’à ce qu’elle accepte.",
          "Demander à un proche de décider à sa place.",
        ],
        bonneReponse: 0,
        justification:
          "Une personne apte doit pouvoir consentir ou refuser un soin librement et de façon éclairée. L’infirmière doit notamment informer, respecter la décision et assurer le suivi approprié.",
      },
      {
        id: "q18",
        question:
          "Quels éléments sont pertinents à consigner au dossier?",
        choix: [
          "Uniquement que la patiente est non coopérative.",
          "Aucune information puisqu’elle n’a pas reçu le traitement.",
          "Le refus, les préoccupations exprimées, l’information donnée et les démarches de suivi.",
          "Seulement le nom du médicament.",
        ],
        bonneReponse: 2,
        justification:
          "Une documentation objective doit soutenir la continuité des soins et rendre compte de l’évaluation, des décisions, des interventions et des communications pertinentes.",
      },
    ],
  },
  {
    id: "calculs",
    domaine: "Calculs et sécurité médicamenteuse",
    titre: "Administration d’un médicament",
    situation:
      "Une ordonnance fictive prévoit l’administration de 650 mg d’acétaminophène par voie orale à un patient adulte. Le médicament disponible contient 325 mg par comprimé.",
    questions: [
      {
        id: "q19",
        question:
          "Combien de comprimés correspondent à la dose prescrite?",
        choix: [
          "0,5 comprimé.",
          "2 comprimés.",
          "3 comprimés.",
          "4 comprimés.",
        ],
        bonneReponse: 1,
        justification:
          "Calcul : 650 mg ÷ 325 mg par comprimé = 2 comprimés. Ce calcul ne remplace pas la validation de la pertinence de la prescription.",
      },
      {
        id: "q20",
        question:
          "Quelle vérification est particulièrement pertinente avant l’administration?",
        choix: [
          "Uniquement la couleur des comprimés.",
          "Seulement l’heure du prochain repas.",
          "Uniquement le poids de la boîte du médicament.",
          "L’identité, les allergies, l’ordonnance, les administrations antérieures et les paramètres cliniques pertinents.",
        ],
        bonneReponse: 3,
        justification:
          "La sécurité médicamenteuse ne repose pas uniquement sur le calcul de la dose. L’évaluation du patient, la vérification de la prescription et la surveillance demeurent essentielles.",
      },
    ],
  },
];

const toutesQuestions = casCliniques.flatMap(
  (cas) => cas.questions
);

const totalQuestions = toutesQuestions.length;

export default function QuizOIIQ() {
  const [casActuel, setCasActuel] = useState(0);

  const [reponses, setReponses] = useState<
    Record<string, number>
  >({});

  const [termine, setTermine] = useState(false);

  const cas = casCliniques[casActuel];

  const nombreReponses = toutesQuestions.filter(
    (question) => reponses[question.id] !== undefined
  ).length;

  const progression = Math.round(
    (nombreReponses / totalQuestions) * 100
  );

  const score = toutesQuestions.filter(
    (question) =>
      reponses[question.id] === question.bonneReponse
  ).length;

  const pourcentage = Math.round(
    (score / totalQuestions) * 100
  );

  const casComplete = cas.questions.every(
    (question) => reponses[question.id] !== undefined
  );

  const dernierCas =
    casActuel === casCliniques.length - 1;

  function selectionner(
    questionId: string,
    choixIndex: number
  ) {
    if (termine) return;

    setReponses((anciennesReponses) => ({
      ...anciennesReponses,
      [questionId]: choixIndex,
    }));
  }

  function avancer() {
    if (!casComplete) return;

    if (dernierCas) {
      if (nombreReponses === totalQuestions) {
        setTermine(true);
      }
      return;
    }

    setCasActuel((ancienCas) => ancienCas + 1);
  }

  function reculer() {
    if (casActuel > 0) {
      setCasActuel((ancienCas) => ancienCas - 1);
    }
  }

  function recommencer() {
    setCasActuel(0);
    setReponses({});
    setTermine(false);
  }

  return (
    <div className="overflow-hidden rounded-[30px] border border-[#ded4e1] bg-white text-[#33213e]">

      {/* EN-TÊTE */}

      <div className="bg-[#493056] p-6 text-white md:p-10">
        <Brain className="h-10 w-10 text-[#e4d9ed]" />

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#e4d9ed]">
          Simulation éducative Repère PTI
        </p>

        <h2
          style={{
            fontFamily:
              "var(--font-repere-serif, Georgia), serif",
          }}
          className="mt-4 text-4xl md:text-5xl"
        >
          {termine
            ? "Ta simulation est terminée."
            : "Teste ton raisonnement clinique."}
        </h2>

        <p className="mt-4 max-w-3xl leading-7 text-[#e4d9ed]">
          {termine
            ? "Analyse tes résultats et prends le temps de comprendre chacune de tes erreurs."
            : "Réponds aux questions des dix situations cliniques. Les réponses et les justifications seront affichées à la fin de la simulation."}
        </p>

        {!termine && (
          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>
                Situation {casActuel + 1} sur{" "}
                {casCliniques.length}
              </span>

              <span>
                {nombreReponses}/{totalQuestions} réponses
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Progression du mini-examen"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progression}
              className="mt-3 h-2 overflow-hidden rounded-full bg-white/20"
            >
              <div
                className="h-full rounded-full bg-[#e4d9ed] transition-all"
                style={{ width: `${progression}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* EXAMEN EN COURS */}

      {!termine && (
        <div className="p-5 md:p-10">

          <div className="rounded-[22px] bg-[#f3edf7] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
              {cas.domaine}
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              {cas.titre}
            </h3>

            <p className="mt-4 leading-8 text-[#64566d]">
              {cas.situation}
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {cas.questions.map((question) => (
              <fieldset
                key={question.id}
                className="min-w-0"
              >
                <legend className="text-lg font-bold leading-7">
                  {question.question}
                </legend>

                <div className="mt-4 space-y-3">
                  {question.choix.map((choix, index) => {
                    const selectionne =
                      reponses[question.id] === index;

                    return (
                      <label
                        key={index}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition ${
                          selectionne
                            ? "border-[#765383] bg-[#e4d9ed]"
                            : "border-[#ded4e1] bg-white hover:bg-[#f6f1f8]"
                        }`}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={index}
                          checked={selectionne}
                          onChange={() =>
                            selectionner(
                              question.id,
                              index
                            )
                          }
                          className="mt-1 h-4 w-4 shrink-0 accent-[#493056]"
                        />

                        <span className="text-sm leading-7">
                          {choix}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#ded4e1] pt-6 sm:flex-row">
            <button
              type="button"
              onClick={reculer}
              disabled={casActuel === 0}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#493056] px-6 py-4 text-sm font-bold transition hover:bg-[#e4d9ed] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Situation précédente
            </button>

            <button
              type="button"
              onClick={avancer}
              disabled={
                !casComplete ||
                (dernierCas &&
                  nombreReponses !== totalQuestions)
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#493056] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#33213e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {dernierCas
                ? "Corriger mon examen"
                : "Situation suivante"}

              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {!casComplete && (
            <p className="mt-4 text-center text-xs text-[#64566d]">
              Réponds à toutes les questions de cette situation
              avant de poursuivre.
            </p>
          )}
        </div>
      )}

      {/* RÉSULTATS */}

      {termine && (
        <div className="p-5 md:p-10">

          <div
            aria-live="polite"
            className="rounded-[24px] bg-[#e4d9ed] p-8 text-center"
          >
            <p className="text-sm font-bold uppercase tracking-wider">
              Ton résultat
            </p>

            <p
              style={{
                fontFamily:
                  "var(--font-repere-serif, Georgia), serif",
              }}
              className="mt-4 text-7xl"
            >
              {pourcentage} %
            </p>

            <p className="mt-4 text-xl font-bold">
              {score} bonnes réponses sur {totalQuestions}
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#64566d]">
              Ce résultat sert à identifier tes acquis et tes
              besoins de révision. Il ne représente pas une note
              officielle de l’OIIQ et ne prédit pas ta réussite.
            </p>
          </div>

          {/* RÉSULTATS PAR DOMAINE */}

          <h3 className="mt-10 flex items-center gap-3 text-2xl font-bold">
            <ClipboardList className="h-6 w-6 text-[#765383]" />
            Résultats par domaine
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {casCliniques.map((item) => {
              const resultat = item.questions.filter(
                (question) =>
                  reponses[question.id] ===
                  question.bonneReponse
              ).length;

              const taux = Math.round(
                (resultat / item.questions.length) * 100
              );

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#ded4e1] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold">
                      {item.domaine}
                    </p>

                    <p className="text-lg font-bold text-[#765383]">
                      {resultat}/{item.questions.length}
                    </p>
                  </div>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#e4d9ed]">
                    <div
                      className={`h-full rounded-full ${
                        taux === 100
                          ? "bg-emerald-600"
                          : taux >= 50
                          ? "bg-amber-500"
                          : "bg-rose-600"
                      }`}
                      style={{ width: `${taux}%` }}
                    />
                  </div>

                  <p className="mt-3 text-sm text-[#64566d]">
                    {taux === 100
                      ? "Bon résultat sur ces questions."
                      : "Notions à consolider."}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CORRECTIONS */}

          <h3 className="mt-10 text-2xl font-bold">
            Correction détaillée
          </h3>

          <div className="mt-6 space-y-6">
            {casCliniques.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[24px] border border-[#ded4e1]"
              >
                <div className="bg-[#f3edf7] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                    {item.domaine}
                  </p>

                  <h4 className="mt-2 text-xl font-bold">
                    {item.titre}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#64566d]">
                    {item.situation}
                  </p>
                </div>

                <div className="space-y-6 p-5">
                  {item.questions.map((question) => {
                    const correct =
                      reponses[question.id] ===
                      question.bonneReponse;

                    const reponseChoisie =
                      reponses[question.id];

                    return (
                      <div
                        key={question.id}
                        className="rounded-2xl border border-[#ded4e1] p-5"
                      >
                        <div className="flex items-start gap-3">
                          {correct ? (
                            <CheckCircle className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                          ) : (
                            <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
                          )}

                          <h5 className="font-bold leading-7">
                            {question.question}
                          </h5>
                        </div>

                        <p
                          className={`mt-4 rounded-xl p-4 text-sm leading-6 ${
                            correct
                              ? "bg-emerald-50 text-emerald-900"
                              : "bg-rose-50 text-rose-900"
                          }`}
                        >
                          <span className="font-bold">
                            Ta réponse :{" "}
                          </span>

                          {reponseChoisie !== undefined
                            ? question.choix[reponseChoisie]
                            : "Aucune réponse"}
                        </p>

                        {!correct && (
                          <p className="mt-3 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
                            <span className="font-bold">
                              Bonne réponse :{" "}
                            </span>

                            {
                              question.choix[
                                question.bonneReponse
                              ]
                            }
                          </p>
                        )}

                        <div className="mt-4">
                          <p className="text-xs font-bold uppercase tracking-wider text-[#765383]">
                            Justification clinique
                          </p>

                          <p className="mt-2 text-sm leading-7 text-[#64566d]">
                            {question.justification}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] bg-[#f3edf7] p-6 text-center">
            <h3 className="text-2xl font-bold">
              Prête à recommencer?
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#64566d]">
              Revois les notions qui t’ont posé problème,
              puis refais la simulation pour consolider
              tes apprentissages.
            </p>

            <button
              type="button"
              onClick={recommencer}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#493056] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#33213e]"
            >
              <RotateCcw className="h-4 w-4" />
              Recommencer le mini-examen
            </button>
          </div>
        </div>
      )}
    </div>
  );
}