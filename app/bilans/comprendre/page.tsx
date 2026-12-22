"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Search,
  BookOpen,
  Bookmark,
  ChevronDown,
  FlaskConical,
  Brain,
  Pill,
  Stethoscope,
  ShieldCheck,
  ExternalLink,
  Lightbulb,
} from "lucide-react";

const MED = "https://medlineplus.gov/lab-tests/";

const HAMILTON =
  "https://www.hamiltonhealthsciences.ca/wp-content/uploads/2020/06/HRLMP-Research-Reference-Intervals-chart-ADULT-May-2020.pdf";

const SCCC =
  "https://cscc-sccc.ca/wp-content/uploads/Best-practice-guidelines-on-reference-interval-harmonization-in-Canada.pdf";

const DIABETE =
  "https://www.diabetes.ca/what-is-diabetes/diagnosing-diabetes";

const categories = [
  "Toutes",
  "Hématologie",
  "Électrolytes",
  "Fonction rénale",
  "Fonction hépatique",
  "Coagulation",
  "Endocrinologie",
  "Inflammation",
  "Cardiologie",
  "Perfusion",
];

type Analyse = {
  id: string;
  nom: string;
  abreviation: string;
  categorie: string;
  reference: string;
  referenceSource?: "Hamilton" | "SCCC";
  role: string;
  indication: string;
  bas: string;
  haut: string;
  medicaments: string;
  surveillance: string;
  association: string;
  piege: string;
  source: string;
};

const analyses: Analyse[] = [
  {
    id: "hb",
    nom: "Hémoglobine",
    abreviation: "Hb",
    categorie: "Hématologie",
    reference: "F : 115–165 / H : 130–180 g/L",
    referenceSource: "Hamilton",
    role: "Transporte l’oxygène dans les globules rouges.",
    indication: "Anémie, saignement, chirurgie, fatigue ou dyspnée.",
    bas: "Anémie, hémorragie, carence en fer, insuffisance rénale ou hémodilution.",
    haut: "Hémoconcentration liée à la déshydratation, polyglobulie ou hypoxie chronique.",
    medicaments: "Fer, vitamine B12, agents stimulant l’érythropoïèse. Les anticoagulants peuvent favoriser un saignement.",
    surveillance: "Fatigue, pâleur, dyspnée, tachycardie, signes de saignement et évolution de l’Hb.",
    association: "Hématocrite, VGM, ferritine et réticulocytes.",
    piege: "Une saturation normale n’exclut pas une anémie importante. La SpO₂ ne mesure pas la quantité d’hémoglobine disponible.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "hct",
    nom: "Hématocrite",
    abreviation: "Hct",
    categorie: "Hématologie",
    reference: "F : 37–47 % / H : 40–54 %",
    referenceSource: "Hamilton",
    role: "Représente la proportion du volume sanguin occupée par les globules rouges.",
    indication: "Évaluation de l’anémie et de l’état d’hydratation.",
    bas: "Anémie, perte sanguine ou hémodilution.",
    haut: "Déshydratation ou augmentation de la masse des globules rouges.",
    medicaments: "Les solutés IV et les diurétiques peuvent modifier la concentration sanguine.",
    surveillance: "Signes vitaux, bilan liquidien, pertes sanguines et état général.",
    association: "Hémoglobine et globules rouges.",
    piege: "Une variation de l’hématocrite peut refléter un changement du volume plasmatique.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "vgm",
    nom: "Volume globulaire moyen",
    abreviation: "VGM / MCV",
    categorie: "Hématologie",
    reference: "82–99 fL",
    referenceSource: "Hamilton",
    role: "Indique la taille moyenne des globules rouges.",
    indication: "Aider à caractériser une anémie.",
    bas: "Microcytose, notamment lors d’une carence en fer ou d’une thalassémie.",
    haut: "Macrocytose, notamment lors d’une carence en B12 ou folates, ou de certaines maladies hépatiques.",
    medicaments: "Certains médicaments, dont l’hydroxyurée, peuvent augmenter le VGM.",
    surveillance: "Fatigue, habitudes alimentaires, signes neurologiques et résultats du bilan d’anémie.",
    association: "Hb, ferritine, vitamine B12 et folates.",
    piege: "Un VGM normal n’exclut pas une anémie ni une carence.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "leucocytes",
    nom: "Leucocytes",
    abreviation: "GB / WBC",
    categorie: "Hématologie",
    reference: "4,0–11,0 × 10⁹/L",
    referenceSource: "Hamilton",
    role: "Cellules participant à la défense immunitaire.",
    indication: "Infection, inflammation ou surveillance hématologique.",
    bas: "Infection virale, atteinte médullaire ou effet médicamenteux.",
    haut: "Infection, inflammation, stress physiologique ou effet des corticostéroïdes.",
    medicaments: "Corticostéroïdes, chimiothérapie et immunosuppresseurs.",
    surveillance: "Température, signes d’infection, état général et formule leucocytaire.",
    association: "Neutrophiles, CRP et cultures selon le contexte.",
    piege: "Des leucocytes élevés ne prouvent pas une infection bactérienne.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "neutrophiles",
    nom: "Neutrophiles",
    abreviation: "Neutro / ANC",
    categorie: "Hématologie",
    reference: "Selon le laboratoire",
    role: "Globules blancs particulièrement impliqués dans la défense contre les bactéries et certains champignons.",
    indication: "Infection ou surveillance des traitements affectant la moelle osseuse.",
    bas: "Neutropénie, chimiothérapie, certaines infections ou atteinte médullaire.",
    haut: "Infection, inflammation, stress ou corticostéroïdes.",
    medicaments: "Chimiothérapie, immunosuppresseurs et certains autres médicaments.",
    surveillance: "Fièvre, signes infectieux et application du protocole de neutropénie si indiqué.",
    association: "Leucocytes et décompte absolu des neutrophiles.",
    piege: "Une fièvre chez une personne neutropénique nécessite une évaluation urgente.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "plaquettes",
    nom: "Plaquettes",
    abreviation: "PLT",
    categorie: "Hématologie",
    reference: "150–400 × 10⁹/L",
    referenceSource: "Hamilton",
    role: "Participent à la formation du clou plaquettaire et à l’hémostase.",
    indication: "Saignement, chirurgie, infection ou traitement anticoagulant.",
    bas: "Thrombopénie liée à une diminution de production, une destruction ou une consommation accrue.",
    haut: "Inflammation, carence en fer ou certaines maladies hématologiques.",
    medicaments: "Héparine, chimiothérapie et antiagrégants plaquettaires.",
    surveillance: "Pétéchies, ecchymoses, saignements et évolution du décompte.",
    association: "Hb, INR, TCA et contexte médicamenteux.",
    piege: "Une personne sous aspirine peut avoir un décompte normal, mais une fonction plaquettaire modifiée.",
    source: MED + "complete-blood-count-cbc/",
  },
  {
    id: "sodium",
    nom: "Sodium",
    abreviation: "Na⁺",
    categorie: "Électrolytes",
    reference: "135–145 mmol/L",
    referenceSource: "Hamilton",
    role: "Participe à l’équilibre hydrique et au fonctionnement neurologique.",
    indication: "Déshydratation, confusion, pertes digestives ou insuffisance cardiaque.",
    bas: "Excès relatif d’eau, pertes de sodium, SIADH ou effet médicamenteux.",
    haut: "Déficit relatif en eau ou, plus rarement, surcharge en sodium.",
    medicaments: "Diurétiques thiazidiques, certains antidépresseurs et solutés IV.",
    surveillance: "État neurologique, bilan liquidien, signes vitaux et évolution du sodium.",
    association: "Glycémie, créatinine et osmolalité.",
    piege: "Une hyponatrémie ne signifie pas automatiquement que le patient manque de sel.",
    source: MED + "electrolyte-panel/",
  },
  {
    id: "potassium",
    nom: "Potassium",
    abreviation: "K⁺",
    categorie: "Électrolytes",
    reference: "3,5–5,2 mmol/L",
    referenceSource: "Hamilton",
    role: "Essentiel à l’activité électrique cardiaque et musculaire.",
    indication: "Insuffisance rénale, traitement diurétique ou trouble du rythme.",
    bas: "Pertes digestives, diurétiques ou déplacement du potassium vers les cellules.",
    haut: "Insuffisance rénale, certains médicaments, acidose ou libération cellulaire.",
    medicaments: "Furosémide, spironolactone, IECA, ARA et suppléments de potassium.",
    surveillance: "Rythme cardiaque, faiblesse musculaire, fonction rénale et résultats de contrôle prescrits.",
    association: "Magnésium, créatinine, DFGe et ECG.",
    piege: "Un prélèvement hémolysé peut entraîner une fausse hyperkaliémie. Un résultat préoccupant doit tout de même être pris en charge rapidement.",
    source: MED + "electrolyte-panel/",
  },
  {
    id: "magnesium",
    nom: "Magnésium",
    abreviation: "Mg²⁺",
    categorie: "Électrolytes",
    reference: "0,73–1,00 mmol/L",
    referenceSource: "SCCC",
    role: "Intervient dans la contraction musculaire, la conduction nerveuse et cardiaque.",
    indication: "Troubles du rythme, pertes digestives ou anomalies du potassium.",
    bas: "Diarrhée, malnutrition, pertes rénales ou certains médicaments.",
    haut: "Insuffisance rénale ou accumulation de produits contenant du magnésium.",
    medicaments: "Diurétiques, inhibiteurs de la pompe à protons et suppléments de magnésium.",
    surveillance: "Rythme cardiaque, faiblesse, réflexes et fonction rénale selon le contexte.",
    association: "Potassium, calcium et créatinine.",
    piege: "Une hypomagnésémie peut contribuer à une hypokaliémie persistante.",
    source: MED + "electrolyte-panel/",
  },
  {
    id: "calcium",
    nom: "Calcium total",
    abreviation: "Ca²⁺",
    categorie: "Électrolytes",
    reference: "2,15–2,55 mmol/L",
    referenceSource: "SCCC",
    role: "Participe à la contraction musculaire, à la transmission nerveuse et à la santé osseuse.",
    indication: "Troubles musculaires, maladie rénale ou parathyroïdienne.",
    bas: "Carence en vitamine D, hypoparathyroïdie ou hypoalbuminémie pour le calcium total.",
    haut: "Hyperparathyroïdie, certains cancers ou excès de suppléments.",
    medicaments: "Calcium, vitamine D et diurétiques thiazidiques.",
    surveillance: "Paresthésies, crampes, faiblesse, état neurologique et rythme cardiaque.",
    association: "Albumine, calcium ionisé, magnésium et phosphate.",
    piege: "Le calcium total dépend notamment de l’albumine. Il ne reflète pas toujours le calcium ionisé.",
    source: MED + "comprehensive-metabolic-panel-cmp/",
  },
  {
    id: "chlorure",
    nom: "Chlorure",
    abreviation: "Cl⁻",
    categorie: "Électrolytes",
    reference: "97–107 mmol/L",
    referenceSource: "SCCC",
    role: "Participe à l’équilibre hydrique et acido-basique.",
    indication: "Pertes digestives, perfusions IV ou déséquilibre acido-basique.",
    bas: "Vomissements, pertes digestives hautes ou certains diurétiques.",
    haut: "Certaines acidoses métaboliques ou administration importante de chlorure.",
    medicaments: "Solutés IV contenant du chlorure et diurétiques.",
    surveillance: "Hydratation, pertes digestives, respiration et bilan électrolytique.",
    association: "Sodium, bicarbonates et gaz sanguins.",
    piege: "Le chlorure doit être interprété avec les autres électrolytes et l’équilibre acido-basique.",
    source: MED + "electrolyte-panel/",
  },
  {
    id: "creatinine",
    nom: "Créatinine",
    abreviation: "Créat",
    categorie: "Fonction rénale",
    reference: "F : 47–87 / H : 62–112 µmol/L",
    referenceSource: "SCCC",
    role: "Déchet issu du métabolisme musculaire, principalement éliminé par les reins.",
    indication: "Évaluation rénale, déshydratation ou surveillance médicamenteuse.",
    bas: "Faible masse musculaire, notamment.",
    haut: "Diminution de la filtration rénale, hypoperfusion rénale ou certaines interférences.",
    medicaments: "AINS, certains antibiotiques, IECA et ARA selon le contexte clinique.",
    surveillance: "Diurèse, bilan liquidien, tension artérielle et évolution par rapport à la valeur habituelle.",
    association: "DFGe, potassium et urée.",
    piege: "La tendance de la créatinine peut être plus informative qu’une valeur isolée.",
    source: MED + "creatinine-test/",
  },
  {
    id: "dfge",
    nom: "Débit de filtration glomérulaire estimé",
    abreviation: "DFGe / eGFR",
    categorie: "Fonction rénale",
    reference: "Interprétation selon âge et contexte",
    role: "Estime la capacité de filtration des reins.",
    indication: "Dépistage et suivi d’une atteinte rénale.",
    bas: "Diminution de la filtration glomérulaire.",
    haut: "Peut correspondre à une filtration élevée ou refléter les limites de l’estimation.",
    medicaments: "Plusieurs médicaments nécessitent une adaptation selon la fonction rénale.",
    surveillance: "Diurèse, créatinine, électrolytes et vérification des traitements prescrits.",
    association: "Créatinine et rapport albumine/créatinine urinaire.",
    piege: "Le DFGe est moins fiable lorsque la créatinine change rapidement, notamment en insuffisance rénale aiguë.",
    source: MED + "glomerular-filtration-rate-gfr-test/",
  },
  {
    id: "alt",
    nom: "Alanine aminotransférase",
    abreviation: "ALT / ALAT",
    categorie: "Fonction hépatique",
    reference: "F : < 29 / H : < 47 U/L",
    referenceSource: "SCCC",
    role: "Enzyme principalement retrouvée dans les cellules du foie.",
    indication: "Recherche d’une atteinte hépatocellulaire.",
    bas: "Généralement peu significatif isolément.",
    haut: "Hépatite, stéatose hépatique ou atteinte médicamenteuse, entre autres.",
    medicaments: "Acétaminophène, certains antibiotiques et autres médicaments pouvant affecter le foie.",
    surveillance: "Douleur abdominale, ictère, état général et médicaments reçus.",
    association: "AST, bilirubine, phosphatase alcaline et INR.",
    piege: "Une ALT élevée indique une atteinte cellulaire possible, mais ne mesure pas directement la capacité fonctionnelle du foie.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "ast",
    nom: "Aspartate aminotransférase",
    abreviation: "AST / ASAT",
    categorie: "Fonction hépatique",
    reference: "Selon le laboratoire",
    role: "Enzyme présente notamment dans le foie et les muscles.",
    indication: "Évaluation d’une atteinte hépatique ou musculaire.",
    bas: "Généralement peu significatif isolément.",
    haut: "Atteinte hépatique, musculaire ou autres lésions cellulaires.",
    medicaments: "Certains médicaments hépatotoxiques ou associés à une atteinte musculaire.",
    surveillance: "Ictère, douleur abdominale, douleurs musculaires et évolution du bilan.",
    association: "ALT, bilirubine et CK selon le contexte.",
    piege: "Une AST élevée n’est pas spécifique au foie.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "bilirubine",
    nom: "Bilirubine",
    abreviation: "Bili",
    categorie: "Fonction hépatique",
    reference: "Selon le laboratoire",
    role: "Produit de dégradation de l’hémoglobine transformé et éliminé par le foie.",
    indication: "Ictère, suspicion d’hémolyse ou obstruction biliaire.",
    bas: "Habituellement sans signification clinique isolée.",
    haut: "Hémolyse, atteinte hépatique ou obstacle à l’écoulement de la bile.",
    medicaments: "Certains médicaments peuvent perturber le métabolisme ou l’excrétion de la bilirubine.",
    surveillance: "Coloration de la peau et des sclères, urines, selles, douleur et température.",
    association: "Bilirubine directe, ALT, AST et phosphatase alcaline.",
    piege: "La distinction entre bilirubine conjuguée et non conjuguée aide à orienter l’interprétation.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "albumine",
    nom: "Albumine",
    abreviation: "Alb",
    categorie: "Fonction hépatique",
    reference: "40–50 g/L (méthode BCG)",
    referenceSource: "SCCC",
    role: "Protéine plasmatique produite par le foie, importante pour la pression oncotique et le transport de substances.",
    indication: "Évaluation d’œdèmes, maladie hépatique, rénale ou inflammation.",
    bas: "Inflammation, pertes protéiques, hémodilution ou diminution de synthèse hépatique.",
    haut: "Hémoconcentration, notamment lors de déshydratation.",
    medicaments: "La liaison de certains médicaments aux protéines peut être modifiée si l’albumine est basse.",
    surveillance: "Œdèmes, ascite, apports nutritionnels et bilan liquidien.",
    association: "Calcium total, fonction hépatique et protéinurie.",
    piege: "Une albumine basse ne prouve pas à elle seule une malnutrition.",
    source: MED + "liver-function-tests/",
  },
  {
    id: "inr",
    nom: "Rapport international normalisé",
    abreviation: "INR / RIN",
    categorie: "Coagulation",
    reference: "Cible selon le contexte et l’ordonnance",
    role: "Standardise le temps de prothrombine.",
    indication: "Surveillance de la warfarine ou évaluation de certaines anomalies de coagulation.",
    bas: "Chez une personne sous warfarine, un INR inférieur à la cible peut indiquer une anticoagulation insuffisante.",
    haut: "Effet de la warfarine, déficit en vitamine K ou atteinte hépatique.",
    medicaments: "Warfarine et médicaments pouvant interagir avec celle-ci.",
    surveillance: "Saignements, ecchymoses, selles noires et signes neurologiques nouveaux.",
    association: "Hb, plaquettes et fonction hépatique.",
    piege: "L’INR ne sert pas à ajuster systématiquement tous les anticoagulants.",
    source: MED + "prothrombin-time-test-and-inr-ptinr/",
  },
  {
    id: "tca",
    nom: "Temps de céphaline activée",
    abreviation: "TCA / aPTT",
    categorie: "Coagulation",
    reference: "Selon la méthode et le protocole",
    role: "Évalue certaines voies de la coagulation.",
    indication: "Recherche d’anomalies de coagulation ou surveillance de l’héparine non fractionnée selon le protocole.",
    bas: "Interprétation selon le contexte et la qualité du prélèvement.",
    haut: "Effet de l’héparine, déficit en facteurs de coagulation ou présence de certains inhibiteurs.",
    medicaments: "Héparine non fractionnée.",
    surveillance: "Saignements et résultats de contrôle selon le protocole utilisé.",
    association: "Plaquettes, INR et anti-Xa selon le traitement.",
    piege: "Un prélèvement contaminé par de l’héparine peut fausser le résultat.",
    source: MED + "partial-thromboplastin-time-ptt-test/",
  },
  {
    id: "glucose",
    nom: "Glycémie",
    abreviation: "Glucose",
    categorie: "Endocrinologie",
    reference: "Variable selon le jeûne et le contexte",
    role: "Mesure la concentration de glucose dans le sang à un moment donné.",
    indication: "Diabète, symptômes d’hypoglycémie ou surveillance hospitalière.",
    bas: "Insuline, certains antidiabétiques, apport alimentaire insuffisant ou autres causes.",
    haut: "Diabète, infection, stress physiologique ou corticostéroïdes.",
    medicaments: "Insuline, sulfonylurées, corticostéroïdes et autres antidiabétiques.",
    surveillance: "État neurologique, diaphorèse, alimentation, hydratation et réponse aux interventions prescrites.",
    association: "HbA1c, électrolytes et cétones si indiquées.",
    piege: "Une glycémie capillaire renseigne sur un moment précis, pas sur l’équilibre glycémique des derniers mois.",
    source: DIABETE,
  },
  {
    id: "hba1c",
    nom: "Hémoglobine glyquée",
    abreviation: "HbA1c / A1C",
    categorie: "Endocrinologie",
    reference: "Seuil diagnostique adulte : ≥ 6,5 %",
    role: "Reflète la glycémie moyenne des deux à trois derniers mois.",
    indication: "Dépistage et suivi du diabète.",
    bas: "Peut refléter des glycémies moyennes basses ou certaines situations modifiant les globules rouges.",
    haut: "Hyperglycémie prolongée ou certaines interférences.",
    medicaments: "Traitements du diabète.",
    surveillance: "Tendances glycémiques, hypoglycémies, compréhension du traitement et suivi.",
    association: "Glycémies et bilan hématologique.",
    piege: "Le seuil diagnostique n’est pas la cible thérapeutique. Une confirmation peut être nécessaire et certaines anémies faussent le résultat.",
    source: "https://www.diabetes.ca/living-with-diabetes/blood-sugar-management/understanding-a1c",
  },
  {
    id: "tsh",
    nom: "Thyréostimuline",
    abreviation: "TSH",
    categorie: "Endocrinologie",
    reference: "0,60–4,48 mIU/L",
    referenceSource: "SCCC",
    role: "Hormone hypophysaire qui stimule la thyroïde.",
    indication: "Fatigue, variations de poids, palpitations ou suivi thyroïdien.",
    bas: "Hyperthyroïdie primaire possible ou autres perturbations de l’axe thyroïdien.",
    haut: "Hypothyroïdie primaire possible.",
    medicaments: "Lévothyroxine, amiodarone et lithium.",
    surveillance: "Fréquence cardiaque, énergie, transit intestinal, tolérance à la chaleur ou au froid.",
    association: "T4 libre et parfois T3.",
    piege: "La TSH doit être interprétée avec la T4 libre et le contexte clinique.",
    source: MED + "tsh-thyroid-stimulating-hormone-test/",
  },
  {
    id: "crp",
    nom: "Protéine C-réactive",
    abreviation: "CRP",
    categorie: "Inflammation",
    reference: "Selon le laboratoire",
    role: "Marqueur biologique de l’inflammation.",
    indication: "Infection, inflammation ou suivi de l’évolution d’une maladie.",
    bas: "Une valeur basse peut correspondre à l’absence de réponse inflammatoire importante au moment du prélèvement.",
    haut: "Infection, inflammation, traumatisme ou période postopératoire.",
    medicaments: "Les traitements anti-inflammatoires peuvent modifier la réponse inflammatoire.",
    surveillance: "Température, signes vitaux, foyer infectieux possible et évolution clinique.",
    association: "Leucocytes, neutrophiles et cultures si indiquées.",
    piege: "Une CRP élevée ne permet pas d’identifier à elle seule la cause de l’inflammation.",
    source: MED + "c-reactive-protein-crp-test/",
  },
  {
    id: "ferritine",
    nom: "Ferritine",
    abreviation: "Ferritine",
    categorie: "Hématologie",
    reference: "Selon le laboratoire et le contexte",
    role: "Reflète les réserves de fer de l’organisme.",
    indication: "Recherche d’une carence en fer ou caractérisation d’une anémie.",
    bas: "Réserves de fer diminuées.",
    haut: "Inflammation, surcharge en fer ou atteinte hépatique, notamment.",
    medicaments: "Suppléments de fer et traitements visant une surcharge en fer.",
    surveillance: "Fatigue, pertes sanguines possibles, alimentation et tolérance au traitement.",
    association: "Hb, VGM, saturation de la transferrine et CRP.",
    piege: "L’inflammation peut augmenter la ferritine même en présence d’une carence en fer.",
    source: MED + "ferritin-blood-test/",
  },
  {
    id: "troponine",
    nom: "Troponine cardiaque",
    abreviation: "hs-cTnI / hs-cTnT",
    categorie: "Cardiologie",
    reference: "Seuil propre à la méthode utilisée",
    role: "Protéine libérée dans le sang lors d’une lésion du muscle cardiaque.",
    indication: "Douleur thoracique ou suspicion d’atteinte myocardique.",
    bas: "Une valeur sous le seuil dépend notamment du délai depuis le début des symptômes.",
    haut: "Lésion myocardique, notamment lors d’un infarctus, mais aussi dans d’autres situations.",
    medicaments: "Interpréter avec les traitements reçus et le contexte cardiovasculaire.",
    surveillance: "Douleur thoracique, signes vitaux, dyspnée, ECG et résultats sériés prescrits.",
    association: "ECG, symptômes, fonction rénale et évolution de la troponine.",
    piege: "Une troponine élevée ne signifie pas automatiquement un infarctus.",
    source: MED + "troponin-test/",
  },
  {
    id: "bnp",
    nom: "Peptides natriurétiques",
    abreviation: "BNP / NT-proBNP",
    categorie: "Cardiologie",
    reference: "Seuils selon le test et le contexte",
    role: "Marqueurs liés notamment à l’étirement des parois cardiaques.",
    indication: "Évaluation d’une dyspnée avec suspicion d’insuffisance cardiaque.",
    bas: "Peut diminuer la probabilité d’insuffisance cardiaque dans certains contextes.",
    haut: "Insuffisance cardiaque ou autres situations de stress cardiaque.",
    medicaments: "Les traitements de l’insuffisance cardiaque peuvent influencer les concentrations.",
    surveillance: "Dyspnée, orthopnée, œdèmes, poids, auscultation et bilan liquidien.",
    association: "Créatinine, ECG, examen clinique et échocardiographie.",
    piege: "L’âge, la fonction rénale et l’obésité peuvent influencer l’interprétation.",
    source: MED + "natriuretic-peptide-tests-bnp-nt-probnp/",
  },
  {
    id: "lactate",
    nom: "Lactate",
    abreviation: "Lactate",
    categorie: "Perfusion",
    reference: "Selon le prélèvement et le laboratoire",
    role: "Produit du métabolisme énergétique dont la concentration dépend de sa production et de son élimination.",
    indication: "Suspicion de choc, sepsis ou trouble métabolique.",
    bas: "Généralement peu significatif isolément.",
    haut: "Hypoperfusion, convulsions, stimulation adrénergique ou diminution de clairance, entre autres.",
    medicaments: "Certains bêta-agonistes et, dans des contextes particuliers, la metformine.",
    surveillance: "État de conscience, tension artérielle, perfusion périphérique, diurèse et évolution clinique.",
    association: "Gaz sanguins, signes vitaux et fonction rénale.",
    piege: "Un lactate élevé n’est pas spécifique au sepsis et un lactate normal ne l’exclut pas.",
    source: MED + "lactate-test/",
  },
];

const couleurs: Record<string, string> = {
  Hématologie: "bg-[#f1dfe2] text-[#854557]",
  Électrolytes: "bg-[#e4d9ed] text-[#493056]",
  "Fonction rénale": "bg-[#e0e8ee] text-[#496675]",
  "Fonction hépatique": "bg-[#eee6d8] text-[#78664b]",
  Coagulation: "bg-[#f1dfe2] text-[#854557]",
  Endocrinologie: "bg-[#dfe9e2] text-[#4c6855]",
  Inflammation: "bg-[#eee6d8] text-[#78664b]",
  Cardiologie: "bg-[#f1dfe2] text-[#854557]",
  Perfusion: "bg-[#e0e8ee] text-[#496675]",
};

const situations = [
  {
    titre: "Patient sous furosémide",
    contexte:
      "Un patient hospitalisé pour insuffisance cardiaque reçoit du furosémide. Il présente une faiblesse musculaire et son potassium a diminué.",
    question:
      "Quels éléments du dossier dois-tu mettre en relation ?",
    reponse:
      "Le traitement diurétique, l’évolution du potassium et du magnésium, le bilan liquidien, la fonction rénale et le rythme cardiaque. L’évaluation et la communication du résultat doivent suivre le contexte clinique et le protocole du milieu.",
  },
  {
    titre: "Dyspnée malgré une saturation normale",
    contexte:
      "Une patiente en postopératoire présente une pâleur, une fatigue et une dyspnée. Sa SpO₂ est à 98 %, mais son hémoglobine a diminué.",
    question:
      "Pourquoi sa saturation normale ne suffit-elle pas à te rassurer ?",
    reponse:
      "La saturation représente la proportion d’hémoglobine saturée en oxygène, et non la quantité totale d’hémoglobine disponible. Il faut évaluer les symptômes, les signes vitaux, les pertes sanguines et l’évolution de l’Hb.",
  },
  {
    titre: "Glycémie élevée en hospitalisation",
    contexte:
      "Un patient diabétique hospitalisé pour une infection reçoit également des corticostéroïdes. Ses glycémies augmentent.",
    question:
      "Quels facteurs peuvent contribuer à cette augmentation ?",
    reponse:
      "L’infection, le stress physiologique et les corticostéroïdes peuvent contribuer à l’hyperglycémie. Il faut aussi vérifier les apports alimentaires, les traitements prescrits et les tendances glycémiques.",
  },
];

function normaliser(texte: string) {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const titreSerif = {
  fontFamily: "var(--font-repere-serif, Georgia), serif",
};

export default function ComprendreBilansPage() {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [favoris, setFavoris] = useState<string[]>([]);
  const [favorisSeulement, setFavorisSeulement] =
    useState(false);

  function modifierFavori(id: string) {
    setFavoris((anciens) =>
      anciens.includes(id)
        ? anciens.filter((favori) => favori !== id)
        : [...anciens, id]
    );
  }

  const resultats = analyses.filter((analyse) => {
    const texte = normaliser(
      [
        analyse.nom,
        analyse.abreviation,
        analyse.categorie,
        analyse.role,
        analyse.indication,
        analyse.bas,
        analyse.haut,
        analyse.medicaments,
        analyse.association,
      ].join(" ")
    );

    const correspondRecherche = texte.includes(
      normaliser(recherche)
    );

    const correspondCategorie =
      categorie === "Toutes" ||
      analyse.categorie === categorie;

    const correspondFavoris =
      !favorisSeulement || favoris.includes(analyse.id);

    return (
      correspondRecherche &&
      correspondCategorie &&
      correspondFavoris
    );
  });

  return (
    <main className="min-h-screen bg-[#fbf9f6] text-[#33213e]">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">

        {/* RETOUR */}

        <Link
          href="/bilans"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à Repère Bilans
        </Link>

        {/* EN-TÊTE */}

        <header className="mt-6 overflow-hidden rounded-2xl bg-[#dfd4ee]">

          <div className="grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-[1fr_0.4fr]">

            <div>

              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                <BookOpen className="h-4 w-4" />
                Repère Bilans · Comprendre
              </p>

              <h1
                className="mt-6 text-5xl font-medium leading-none tracking-tight sm:text-6xl lg:text-7xl"
                style={titreSerif}
              >
                Au-delà des{" "}
                <span className="italic">chiffres.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-[#493056] md:text-lg">
                Comprends ce que les résultats sanguins
                révèlent, fais des liens avec les
                médicaments et développe tes réflexes
                infirmiers.
              </p>

              <a
                href="#bibliotheque"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#33213e] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#60406f]"
              >
                Explorer les analyses
                <ArrowRight className="h-4 w-4" />
              </a>

            </div>

            <div className="hidden justify-center lg:flex">

              <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#b49fbf]">

                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-[#493056] text-[#e4d9ed]">

                  <FlaskConical
                    className="h-16 w-16"
                    strokeWidth={1.2}
                  />

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* RAISONNEMENT CLINIQUE */}

        <section className="mt-8">

          <h2
            className="text-3xl font-medium sm:text-4xl"
            style={titreSerif}
          >
            Développe tes réflexes cliniques.
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">

            {[
              {
                titre: "Comprendre",
                texte: "Quel est le rôle de cette substance dans l’organisme ?",
                icon: Brain,
                couleur: "bg-[#e4d9ed] text-[#493056]",
              },
              {
                titre: "Faire des liens",
                texte: "Quels symptômes, médicaments ou antécédents peuvent expliquer le résultat ?",
                icon: Pill,
                couleur: "bg-[#eee6d8] text-[#78664b]",
              },
              {
                titre: "Évaluer",
                texte: "Quelles surveillances et communications sont pertinentes pour ce patient ?",
                icon: Stethoscope,
                couleur: "bg-[#dfe9e2] text-[#4c6855]",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.titre}
                  className={`rounded-2xl p-6 ${item.couleur}`}
                >
                  <Icon
                    className="h-7 w-7"
                    strokeWidth={1.6}
                  />

                  <h3 className="mt-4 text-lg font-bold">
                    {item.titre}
                  </h3>

                  <p className="mt-2 text-sm leading-7">
                    {item.texte}
                  </p>
                </div>
              );
            })}

          </div>

        </section>

        {/* BIBLIOTHÈQUE */}

        <section
          id="bibliotheque"
          className="mt-12 scroll-mt-28"
        >

          <h2
            className="text-4xl font-medium sm:text-5xl"
            style={titreSerif}
          >
            La bibliothèque des bilans.
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#64566d]">
            {analyses.length} fiches pour comprendre
            les analyses fréquemment rencontrées en stage.
          </p>

          {/* RECHERCHE */}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">

            <div className="flex flex-1 items-center gap-3 rounded-2xl border border-[#ded4e1] bg-white px-4">

              <Search className="h-5 w-5 shrink-0 text-[#765383]" />

              <input
                type="search"
                value={recherche}
                onChange={(event) =>
                  setRecherche(event.target.value)
                }
                placeholder="Rechercher : potassium, Hb, furosémide..."
                aria-label="Rechercher une analyse"
                className="min-w-0 flex-1 bg-transparent py-4 text-sm outline-none placeholder:text-[#94869a]"
              />

            </div>

            <button
              type="button"
              aria-pressed={favorisSeulement}
              onClick={() =>
                setFavorisSeulement(!favorisSeulement)
              }
              className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-4 text-sm font-semibold transition ${
                favorisSeulement
                  ? "border-[#493056] bg-[#493056] text-white"
                  : "border-[#ded4e1] bg-white text-[#493056]"
              }`}
            >
              <Bookmark className="h-4 w-4" />
              Favoris ({favoris.length})
            </button>

          </div>

          {/* FILTRES */}

          <div className="mt-5 flex flex-wrap gap-2">

            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={categorie === item}
                onClick={() => setCategorie(item)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  categorie === item
                    ? "border-[#493056] bg-[#493056] text-white"
                    : "border-[#ded4e1] bg-white text-[#64566d] hover:bg-[#f2ecf5]"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

          {/* RÉFÉRENCES */}

          <div className="mt-5 rounded-xl bg-[#eee6d8] px-4 py-3 text-xs leading-6 text-[#66543d]">

            Les intervalles affichés sont des exemples
            adultes, et non des seuils critiques universels.
            Ceux de la SCCC concernent les adultes de
            19 à 79 ans. F et H correspondent aux catégories
            utilisées dans les sources. Vérifie toujours
            les références du laboratoire, le contexte
            clinique et les ordonnances.

          </div>

          <p
            className="mt-6 text-sm font-semibold text-[#765383]"
            aria-live="polite"
          >
            {resultats.length} analyse(s) trouvée(s)
          </p>

          {/* FICHES */}

          <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">

            {resultats.map((analyse) => {
              const estFavori = favoris.includes(analyse.id);

              return (
                <article
                  key={analyse.id}
                  className="min-w-0 overflow-hidden rounded-2xl border border-[#ded4e1] bg-white"
                >

                  <div className="p-5 sm:p-6">

                    <div className="flex items-start justify-between gap-3">

                      <span
                        className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                          couleurs[analyse.categorie] ||
                          "bg-[#e4d9ed] text-[#493056]"
                        }`}
                      >
                        {analyse.abreviation}
                      </span>

                      <button
                        type="button"
                        aria-label={
                          estFavori
                            ? `Retirer ${analyse.nom} des favoris`
                            : `Ajouter ${analyse.nom} aux favoris`
                        }
                        aria-pressed={estFavori}
                        onClick={() =>
                          modifierFavori(analyse.id)
                        }
                        className={`rounded-full p-2 transition ${
                          estFavori
                            ? "bg-[#e4d9ed] text-[#493056]"
                            : "bg-[#f6f2f7] text-[#765383]"
                        }`}
                      >
                        <Bookmark
                          className={`h-5 w-5 ${
                            estFavori ? "fill-current" : ""
                          }`}
                        />
                      </button>

                    </div>

                    <p className="mt-5 text-xs font-medium text-[#765383]">
                      {analyse.categorie}
                    </p>

                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                      {analyse.nom}
                    </h3>

                    <div className="mt-5 rounded-xl bg-[#f5eff8] p-4">

                      <p className="text-xs font-semibold text-[#765383]">
                        {analyse.referenceSource
                          ? "Intervalle de référence indicatif"
                          : "Repère d’interprétation"}
                      </p>

                      <p className="mt-2 text-lg font-bold text-[#493056]">
                        {analyse.reference}
                      </p>

                      {analyse.referenceSource && (
                        <a
                          href={
                            analyse.referenceSource ===
                            "Hamilton"
                              ? HAMILTON
                              : SCCC
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-xs text-[#765383] underline"
                        >
                          Source : {analyse.referenceSource}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}

                    </div>

                    <p className="mt-4 text-sm leading-7 text-[#64566d]">
                      {analyse.role}
                    </p>

                  </div>

                  {/* CONTENU À DÉPLIER */}

                  <details className="group border-t border-[#eee7ef]">

                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-bold text-[#493056] hover:bg-[#faf7fb] sm:px-6 [&::-webkit-details-marker]:hidden">

                      Comprendre et interpréter

                      <ChevronDown className="h-5 w-5 shrink-0 transition group-open:rotate-180" />

                    </summary>

                    <div className="space-y-4 px-5 pb-6 sm:px-6">

                      {/* INDICATION */}

                      <div className="rounded-xl border border-[#e8dfe9] p-4">

                        <h4 className="font-bold">
                          Pourquoi demander ce bilan ?
                        </h4>

                        <p className="mt-2 text-sm leading-7 text-[#64566d]">
                          {analyse.indication}
                        </p>

                      </div>

                      {/* BAS ET HAUT */}

                      <div className="grid gap-3 sm:grid-cols-2">

                        <div className="rounded-xl bg-[#e0e8ee] p-4 text-[#405a69]">

                          <h4 className="flex items-center gap-2 text-sm font-bold">
                            <ArrowDown className="h-4 w-4" />
                            Valeur diminuée
                          </h4>

                          <p className="mt-3 text-sm leading-6">
                            {analyse.bas}
                          </p>

                        </div>

                        <div className="rounded-xl bg-[#f1dfe2] p-4 text-[#854557]">

                          <h4 className="flex items-center gap-2 text-sm font-bold">
                            <ArrowUp className="h-4 w-4" />
                            Valeur augmentée
                          </h4>

                          <p className="mt-3 text-sm leading-6">
                            {analyse.haut}
                          </p>

                        </div>

                      </div>

                      {/* MÉDICAMENTS */}

                      <div className="rounded-xl bg-[#eee6d8] p-4 text-[#66543d]">

                        <h4 className="flex items-center gap-2 font-bold">
                          <Pill className="h-5 w-5" />
                          Liens pharmacologiques
                        </h4>

                        <p className="mt-3 text-sm leading-7">
                          {analyse.medicaments}
                        </p>

                      </div>

                      {/* SURVEILLANCES */}

                      <div className="rounded-xl bg-[#dfe9e2] p-4 text-[#405c49]">

                        <h4 className="flex items-center gap-2 font-bold">
                          <Stethoscope className="h-5 w-5" />
                          Réflexes infirmiers
                        </h4>

                        <p className="mt-3 text-sm leading-7">
                          {analyse.surveillance}
                        </p>

                      </div>

                      {/* ANALYSES ASSOCIÉES */}

                      <div className="rounded-xl border border-[#ded4e1] p-4">

                        <h4 className="flex items-center gap-2 font-bold">
                          <FlaskConical className="h-5 w-5" />
                          À mettre en relation
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-[#64566d]">
                          {analyse.association}
                        </p>

                      </div>

                      {/* PIÈGE EXAMEN */}

                      <div className="rounded-xl bg-[#e4d9ed] p-4 text-[#493056]">

                        <h4 className="flex items-center gap-2 font-bold">
                          <Lightbulb className="h-5 w-5 shrink-0" />
                          Le piège à éviter en examen
                        </h4>

                        <p className="mt-3 text-sm leading-7">
                          {analyse.piege}
                        </p>

                      </div>

                      <a
                        href={analyse.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#765383] hover:underline"
                      >
                        Consulter la référence
                        <ExternalLink className="h-4 w-4" />
                      </a>

                    </div>

                  </details>

                </article>
              );
            })}

          </div>

          {/* AUCUN RÉSULTAT */}

          {resultats.length === 0 && (
            <div className="mt-5 rounded-2xl border border-[#ded4e1] bg-white p-10 text-center">

              <Search className="mx-auto h-8 w-8 text-[#765383]" />

              <h3 className="mt-4 text-lg font-bold">
                Aucune analyse trouvée
              </h3>

              <p className="mt-2 text-sm text-[#64566d]">
                Essaie un autre terme ou modifie tes filtres.
              </p>

              <button
                type="button"
                onClick={() => {
                  setRecherche("");
                  setCategorie("Toutes");
                  setFavorisSeulement(false);
                }}
                className="mt-5 rounded-full bg-[#493056] px-5 py-3 text-sm font-semibold text-white"
              >
                Effacer les filtres
              </button>

            </div>
          )}

        </section>

        {/* MINI CAS CLINIQUES */}

        <section className="mt-14">

          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#765383]">
            <Brain className="h-4 w-4" />
            Raisonnement clinique
          </p>

          <h2
            className="mt-3 text-4xl font-medium sm:text-5xl"
            style={titreSerif}
          >
            Fais les liens.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64566d]">
            Lis chaque situation fictive et essaie de
            répondre à la question avant de dévoiler
            l’explication.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">

            {situations.map((situation) => (
              <article
                key={situation.titre}
                className="flex flex-col rounded-2xl border border-[#ded4e1] bg-white p-6"
              >

                <h3 className="text-xl font-bold">
                  {situation.titre}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#64566d]">
                  {situation.contexte}
                </p>

                <div className="mt-5 rounded-xl bg-[#f2ecf5] p-4">

                  <p className="text-sm font-bold leading-6">
                    {situation.question}
                  </p>

                </div>

                <details className="group mt-5">

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-[#765383] [&::-webkit-details-marker]:hidden">

                    Dévoiler l’explication

                    <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />

                  </summary>

                  <p className="mt-4 rounded-xl bg-[#dfe9e2] p-4 text-sm leading-7 text-[#405c49]">
                    {situation.reponse}
                  </p>

                </details>

              </article>
            ))}

          </div>

        </section>

        {/* RAPPEL CLINIQUE */}

        <section className="mt-12 rounded-2xl bg-[#33213e] p-7 text-white sm:p-10">

          <ShieldCheck className="h-8 w-8 text-[#dfd4ee]" />

          <h2
            className="mt-5 text-3xl font-medium sm:text-4xl"
            style={titreSerif}
          >
            Évalue ton patient, pas seulement son bilan.
          </h2>

          <p className="mt-4 max-w-3xl text-sm leading-8 text-[#e4d9ed]">

            Un résultat sanguin doit toujours être
            interprété en tenant compte des symptômes,
            des signes vitaux, des antécédents, des
            médicaments et des résultats précédents.

            Toute valeur critique ou détérioration
            clinique nécessite une prise en charge
            selon les procédures du milieu.

          </p>

          <Link
            href="/bilans"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#33213e] transition hover:bg-[#dfd4ee]"
          >
            Retour à Repère Bilans
            <ArrowRight className="h-4 w-4" />
          </Link>

        </section>

        {/* SOURCES */}

        <section className="mt-10">

          <h2
            className="text-2xl font-medium"
            style={titreSerif}
          >
            Références
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">

            {[
              {
                nom: "Société canadienne des clinico-chimistes",
                lien: SCCC,
              },
              {
                nom: "Hamilton Regional Laboratory Medicine Program",
                lien: HAMILTON,
              },
              {
                nom: "MedlinePlus – Analyses de laboratoire",
                lien: MED,
              },
              {
                nom: "Diabète Canada",
                lien: DIABETE,
              },
            ].map((source) => (
              <a
                key={source.nom}
                href={source.lien}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#ded4e1] bg-white p-4 text-sm font-semibold text-[#493056] transition hover:bg-[#f2ecf5]"
              >
                {source.nom}
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>
            ))}

          </div>

        </section>

        <footer className="mt-10 border-t border-[#ded4e1] pt-6 text-center">

          <p className="text-xs leading-6 text-[#765383]">
            © Repère PTI · Repère Bilans
          </p>

          <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-[#64566d]">
            Outil exclusivement pédagogique. Ne remplace
            pas l’évaluation infirmière, les normes
            professionnelles, les ordonnances ni les
            protocoles cliniques.
          </p>

        </footer>

      </div>
    </main>
  );
}