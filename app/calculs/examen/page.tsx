
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ClipboardCheck,
  Calculator,
  Clock,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Trophy,
  Target,
  RefreshCw,
  ShieldCheck,
  Brain,
  CircleAlert,
  BookOpen,
  Crown,
  Stethoscope,
} from "lucide-react";

// =====================================================
// TYPES
// =====================================================

type Niveau = 1 | 2 | 3 | 4;
type ChoixNiveau = Niveau | "mixte" | "clinique";

type Question = {
  categorie: string;
  niveau: Niveau;
  enonce: string;
  reponse: number;
  unite: string;
  decimales: number;
  formule: string;
  correction: string[];
};

type Modele = {
  nom: string;
  niveau: Niveau;
  clinique: boolean;
  generer: () => Omit<Question, "categorie" | "niveau">;
};

// =====================================================
// OUTILS MATHÉMATIQUES
// =====================================================

const choisir = <T,>(liste: T[]): T =>
  liste[Math.floor(Math.random() * liste.length)];

const entier = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const format = (n: number) =>
  n.toLocaleString("fr-CA", {
    maximumFractionDigits: 8,
  });

const arrondir = (n: number, decimales: number) => {
  const facteur = 10 ** decimales;
  return Math.round(
    (n + Number.EPSILON * Math.max(1, Math.abs(n))) * facteur
  ) / facteur;
};

function lireNombre(texte: string) {
  const valeur = texte.trim().replace(",", ".");

  if (!/^\d+(\.\d+)?$/.test(valeur)) return NaN;

  return Number(valeur);
}

function estCorrecte(question: Question, texte: string) {
  const valeur = lireNombre(texte);

  return (
    Number.isFinite(valeur) &&
    Math.abs(valeur - question.reponse) < 1e-8
  );
}

function melanger<T>(liste: T[]): T[] {
  const copie = [...liste];

  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }

  return copie;
}

function creer(
  enonce: string,
  resultat: number,
  unite: string,
  decimales: number,
  formule: string,
  correction: string[]
): Omit<Question, "categorie" | "niveau"> {
  return {
    enonce,
    reponse: arrondir(resultat, decimales),
    unite,
    decimales,
    formule,
    correction,
  };
}

function modele(
  nom: string,
  niveau: Niveau,
  generer: Modele["generer"],
  clinique = false
): Modele {
  return {
    nom,
    niveau,
    generer,
    clinique,
  };
}

// =====================================================
// NIVEAU 1 — DÉBUTANT
// =====================================================

const niveau1: Modele[] = [

  modele("Conversions g et mg", 1, () => {
    const g = choisir([0.25, 0.5, 0.75, 1.5, 2, 2.5]);

    return creer(
      `Une ordonnance indique ${format(g)} g. Convertis cette quantité en milligrammes.`,
      g * 1000,
      "mg",
      0,
      "mg = g × 1 000",
      [
        "1 g = 1 000 mg.",
        `${format(g)} × 1 000 = ${format(g * 1000)} mg.`,
      ]
    );
  }),

  modele("Conversions mg et mcg", 1, () => {
    const mcg = choisir([125, 250, 500, 750, 1500, 2500]);

    return creer(
      `Convertis ${mcg} mcg en milligrammes.`,
      mcg / 1000,
      "mg",
      3,
      "mg = mcg ÷ 1 000",
      [
        "1 mg = 1 000 mcg.",
        `${mcg} ÷ 1 000.`,
      ]
    );
  }),

  modele("Conversions L et mL", 1, () => {
    const litres = choisir([0.25, 0.5, 0.75, 1.25, 1.5, 2.5]);

    return creer(
      `Un bilan liquidien indique ${format(litres)} L. Convertis cette quantité en millilitres.`,
      litres * 1000,
      "mL",
      0,
      "mL = L × 1 000",
      [
        "1 L = 1 000 mL.",
        `${format(litres)} × 1 000.`,
      ]
    );
  }),

  modele("Conversions lb et kg", 1, () => {
    const poids = choisir([44, 66, 110, 132, 154, 176, 198]);

    return creer(
      `Une personne pèse ${poids} lb. Quel est son poids en kilogrammes ? Utilise 1 kg = 2,2 lb.`,
      poids / 2.2,
      "kg",
      1,
      "kg = lb ÷ 2,2",
      [
        `Poids : ${poids} lb.`,
        `${poids} ÷ 2,2.`,
      ]
    );
  }),

  modele("Nombre de comprimés", 1, () => {
    const disponible = choisir([100, 125, 250, 500]);
    const nombre = choisir([1, 2, 3, 4]);
    const dose = disponible * nombre;

    return creer(
      `Une ordonnance simulée indique ${dose} mg PO. Les comprimés disponibles contiennent ${disponible} mg chacun. Combien de comprimés correspondent à la dose prescrite ?`,
      nombre,
      "comprimés",
      0,
      "Nombre = dose prescrite ÷ dose disponible",
      [
        `Dose prescrite : ${dose} mg.`,
        `Dose disponible : ${disponible} mg/comprimé.`,
        `${dose} ÷ ${disponible}.`,
      ]
    );
  }),

  modele("Demi-comprimés", 1, () => {
    const disponible = choisir([10, 20, 50, 100]);
    const nombre = choisir([0.5, 1.5, 2.5]);
    const dose = disponible * nombre;

    return creer(
      `Une ordonnance indique ${format(dose)} mg d'un médicament fictif. Les comprimés contiennent ${disponible} mg et peuvent être divisés en deux parties égales. Combien de comprimés sont nécessaires ?`,
      nombre,
      "comprimés",
      1,
      "Nombre = dose ÷ quantité par comprimé",
      [
        `${format(dose)} ÷ ${disponible}.`,
        "Un demi-comprimé correspond à 0,5 comprimé.",
      ]
    );
  }),

  modele("Médicaments liquides", 1, () => {
    const quantite = choisir([125, 250, 500]);
    const volume = choisir([5, 10]);
    const dose = quantite * choisir([0.5, 1.5, 2]);

    return creer(
      `Une ordonnance simulée indique ${format(dose)} mg PO. L'étiquette indique ${quantite} mg/${volume} mL. Quel volume correspond à la dose prescrite ?`,
      dose / quantite * volume,
      "mL",
      2,
      "Volume = dose prescrite ÷ dose disponible × volume disponible",
      [
        `Étiquette : ${quantite} mg dans ${volume} mL.`,
        `(${format(dose)} ÷ ${quantite}) × ${volume}.`,
      ]
    );
  }),

];

// =====================================================
// NIVEAU 2 — INTERMÉDIAIRE
// =====================================================

const niveau2: Modele[] = [

  modele("Concentration en mg/mL", 2, () => {
    const volume = choisir([5, 10, 20]);
    const concentration = choisir([10, 25, 50, 100]);
    const quantite = volume * concentration;

    return creer(
      `Une fiole contient ${quantite} mg dans ${volume} mL. Calcule sa concentration.`,
      concentration,
      "mg/mL",
      2,
      "Concentration = quantité ÷ volume",
      [
        `Quantité totale : ${quantite} mg.`,
        `${quantite} ÷ ${volume}.`,
      ]
    );
  }),

  modele("Médicaments injectables", 2, () => {
    const concentration = choisir([20, 40, 50, 100]);
    const volume = choisir([0.4, 0.6, 0.8, 1.2, 1.5, 2]);
    const dose = concentration * volume;

    return creer(
      `Une ordonnance simulée indique ${format(dose)} mg d'un médicament injectable. La fiole de 2 mL contient ${concentration} mg/mL. Quel volume dois-tu prélever ?`,
      volume,
      "mL",
      2,
      "Volume = dose prescrite ÷ concentration",
      [
        `Dose prescrite : ${format(dose)} mg.`,
        `Concentration : ${concentration} mg/mL.`,
        `${format(dose)} ÷ ${concentration}.`,
      ]
    );
  }),

  modele("Unités internationales", 2, () => {
    const concentration = choisir([100, 500, 1000, 5000]);
    const volume = choisir([0.2, 0.4, 0.5, 0.8, 1]);
    const dose = concentration * volume;

    return creer(
      `Une ordonnance fictive indique ${format(dose)} unités. Une fiole contient ${concentration} unités/mL. Quel volume correspond à la dose ?`,
      volume,
      "mL",
      2,
      "Volume = unités prescrites ÷ unités/mL",
      [
        `Dose : ${format(dose)} unités.`,
        `${format(dose)} ÷ ${concentration}.`,
      ]
    );
  }),

  modele("Reconstitution", 2, () => {
    const quantite = choisir([500, 1000, 2000]);
    const volume = choisir([5, 10, 20]);
    const dose = quantite * choisir([0.25, 0.5, 0.75]);
    const concentration = quantite / volume;

    return creer(
      `Une fiole contient ${quantite} mg de poudre. Après reconstitution, son volume final est de ${volume} mL. Quel volume contient ${format(dose)} mg ?`,
      dose / concentration,
      "mL",
      2,
      "Volume = dose ÷ concentration reconstituée",
      [
        `Concentration : ${quantite} ÷ ${volume} = ${format(concentration)} mg/mL.`,
        `${format(dose)} ÷ ${format(concentration)}.`,
      ]
    );
  }),

  modele("Dilution", 2, () => {
    const c1 = choisir([50, 100, 200]);
    const c2 = c1 / choisir([2, 5, 10]);
    const v2 = choisir([10, 20, 50]);

    return creer(
      `Une solution mère fictive contient ${c1} mg/mL. Il faut préparer ${v2} mL d'une solution à ${format(c2)} mg/mL. Quel volume de solution mère faut-il utiliser ?`,
      c2 * v2 / c1,
      "mL",
      2,
      "C1 × V1 = C2 × V2",
      [
        "V1 = (C2 × V2) ÷ C1.",
        `(${format(c2)} × ${v2}) ÷ ${c1}.`,
      ]
    );
  }),

  modele("Concentrations en pourcentage", 2, () => {
    const pourcentage = choisir([0.5, 1, 2, 5, 10]);

    return creer(
      `Une solution fictive possède une concentration de ${format(pourcentage)} % masse/volume. Quelle est sa concentration en mg/mL ?`,
      pourcentage * 10,
      "mg/mL",
      1,
      "mg/mL = pourcentage × 10",
      [
        `${format(pourcentage)} g dans 100 mL.`,
        `${format(pourcentage * 1000)} mg dans 100 mL.`,
        `${format(pourcentage * 1000)} ÷ 100.`,
      ]
    );
  }),

  modele("Posologie selon le poids", 2, () => {
    const poids = entier(10, 40);
    const dose = choisir([2, 5, 10, 15]);

    return creer(
      `Une personne fictive pèse ${poids} kg. La posologie fournie est de ${dose} mg/kg/dose. Calcule la quantité par dose.`,
      poids * dose,
      "mg/dose",
      0,
      "Dose = poids × posologie",
      [
        `Poids : ${poids} kg.`,
        `${poids} × ${dose}.`,
      ]
    );
  }),

  modele("Fractionnement des doses", 2, () => {
    const doses = choisir([2, 3, 4]);
    const dose = choisir([125, 250, 375, 500]);
    const total = dose * doses;

    return creer(
      `Une ordonnance indique ${total} mg/jour répartis en ${doses} doses égales. Quelle quantité correspond à chaque dose ?`,
      dose,
      "mg/dose",
      0,
      "Dose quotidienne ÷ nombre de prises",
      [
        `Dose quotidienne : ${total} mg.`,
        `${total} ÷ ${doses}.`,
      ]
    );
  }),

];

// =====================================================
// NIVEAU 3 — AVANCÉ
// =====================================================

const niveau3: Modele[] = [

  modele("Débit en mL/h", 3, () => {
    const volume = choisir([250, 500, 750, 1000]);
    const heures = choisir([2, 4, 6, 8, 12]);

    return creer(
      `Un soluté de ${volume} mL doit être perfusé en ${heures} heures. Calcule le débit théorique de la pompe.`,
      volume / heures,
      "mL/h",
      1,
      "Débit = volume ÷ durée",
      [
        `Volume : ${volume} mL.`,
        `Durée : ${heures} h.`,
        `${volume} ÷ ${heures}.`,
      ]
    );
  }),

  modele("Macrogouttes par minute", 3, () => {
    const volume = choisir([250, 500, 750, 1000]);
    const heures = choisir([2, 4, 6, 8, 12]);
    const facteur = choisir([10, 15, 20]);

    return creer(
      `Un soluté de ${volume} mL doit être perfusé en ${heures} heures. La tubulure possède un facteur de chute de ${facteur} gouttes/mL. Calcule le débit.`,
      volume * facteur / (heures * 60),
      "gouttes/min",
      0,
      "Gouttes/min = volume × facteur ÷ durée en minutes",
      [
        `${heures} × 60 = ${heures * 60} minutes.`,
        `(${volume} × ${facteur}) ÷ ${heures * 60}.`,
        "Arrondis à la goutte entière.",
      ]
    );
  }),

  modele("Microgouttes par minute", 3, () => {
    const debit = choisir([20, 25, 30, 40, 50, 60, 75]);

    return creer(
      `Une perfusion fonctionne à ${debit} mL/h. Le facteur de chute est de 60 gouttes/mL. Quel est le débit en gouttes/minute ?`,
      debit,
      "gouttes/min",
      0,
      "Gouttes/min = débit × facteur ÷ 60",
      [
        `(${debit} × 60) ÷ 60.`,
        "Avec une tubulure de 60 gouttes/mL, les valeurs numériques sont identiques.",
      ]
    );
  }),

  modele("Durée de perfusion", 3, () => {
    const debit = choisir([50, 75, 100, 125]);
    const heures = choisir([2, 3, 4, 6, 8]);
    const volume = debit * heures;

    return creer(
      `Un soluté de ${volume} mL est perfusé à ${debit} mL/h. Combien de minutes seront nécessaires pour perfuser tout le volume ?`,
      heures * 60,
      "minutes",
      0,
      "Durée = volume ÷ débit × 60",
      [
        `${volume} ÷ ${debit} = ${heures} heures.`,
        `${heures} × 60.`,
      ]
    );
  }),

  modele("Volume restant", 3, () => {
    const volume = choisir([500, 750, 1000]);
    const debit = choisir([50, 75, 100, 125]);
    const heures = choisir([1, 2, 3]);

    return creer(
      `Un sac contient initialement ${volume} mL. La perfusion fonctionne à ${debit} mL/h depuis ${heures} heure(s), sans interruption. Quel volume reste-t-il ?`,
      volume - debit * heures,
      "mL",
      0,
      "Volume restant = volume initial − volume perfusé",
      [
        `${debit} × ${heures} = ${debit * heures} mL perfusés.`,
        `${volume} − ${debit * heures}.`,
      ]
    );
  }),

  modele("Perfusion intermittente", 3, () => {
    const volume = choisir([50, 100, 150, 250]);
    const minutes = choisir([15, 30, 45, 60, 90]);

    return creer(
      `Une préparation IV possède un volume final de ${volume} mL. Elle doit être perfusée en ${minutes} minutes. Calcule le débit de la pompe.`,
      volume * 60 / minutes,
      "mL/h",
      1,
      "Débit = volume × 60 ÷ durée en minutes",
      [
        `Volume : ${volume} mL.`,
        `(${volume} × 60) ÷ ${minutes}.`,
      ]
    );
  }),

  modele("Dose maximale", 3, () => {
    const poids = entier(10, 30);
    const maximum = choisir([10, 20, 30]);

    return creer(
      `Une personne fictive pèse ${poids} kg. La limite pédagogique fournie est de ${maximum} mg/kg/dose. Calcule la dose maximale selon cette limite.`,
      poids * maximum,
      "mg/dose",
      0,
      "Dose maximale = poids × limite supérieure",
      [
        `Poids : ${poids} kg.`,
        `${poids} × ${maximum}.`,
        "Ce calcul ne confirme pas à lui seul la sécurité clinique.",
      ]
    );
  }),

  modele("Comptage des gouttes", 3, () => {
    const gouttes = entier(8, 22);
    const secondes = choisir([15, 30]);

    return creer(
      `Tu comptes ${gouttes} gouttes pendant ${secondes} secondes. Quel est le débit extrapolé par minute ?`,
      gouttes * 60 / secondes,
      "gouttes/min",
      0,
      "Débit = gouttes comptées × 60 ÷ secondes",
      [
        `${gouttes} gouttes en ${secondes} secondes.`,
        `(${gouttes} × 60) ÷ ${secondes}.`,
      ]
    );
  }),

  // ---------------------------------------------------
  // NOUVEAU — ANTIBIOTHÉRAPIE PÉDIATRIQUE
  // ---------------------------------------------------

  modele("Antibiothérapie pédiatrique", 3, () => {
    const poids = choisir([12.4, 16.8, 18.5, 21.6, 24.2]);
    const posologie = choisir([40, 45, 50]);
    const prises = choisir([2, 3]);
    const doseJour = poids * posologie;
    const dose = doseJour / prises;
    const concentration = 250 / 5;

    return creer(
      `Un enfant de ${format(poids)} kg est évalué pour une infection.

Ordonnance simulée : amoxicilline ${posologie} mg/kg/jour, répartis en ${prises} prises égales.

Disponible : suspension d'amoxicilline 250 mg/5 mL.

Quel volume correspond à une seule prise selon cette ordonnance ?`,
      dose / concentration,
      "mL/dose",
      2,
      "Volume = poids × posologie quotidienne ÷ nombre de prises ÷ concentration",
      [
        `Dose quotidienne : ${format(poids)} × ${posologie} = ${format(doseJour)} mg/jour.`,
        `Dose par prise : ${format(doseJour)} ÷ ${prises} = ${format(dose)} mg.`,
        "Concentration : 250 ÷ 5 = 50 mg/mL.",
        `${format(dose)} ÷ 50.`,
        "La posologie est fournie pour le calcul, et non à choisir selon cette situation clinique.",
      ]
    );
  }, true),

  // ---------------------------------------------------
  // NOUVEAU — CUMUL DES DOSES
  // ---------------------------------------------------

  modele("Cumul des doses sur 24 heures", 3, () => {
    const volumes = choisir([
      [5, 7.5, 5],
      [7.5, 7.5, 5],
      [10, 7.5, 10],
      [5, 5, 5],
    ]);

    const totalVolume = volumes.reduce((a, b) => a + b, 0);
    const concentration = 160 / 5;

    return creer(
      `Selon le dossier d'administration simulé, un enfant a reçu trois doses d'acétaminophène dans les dernières 24 heures :

08 h 00 : ${format(volumes[0])} mL
14 h 00 : ${format(volumes[1])} mL
20 h 00 : ${format(volumes[2])} mL

Le produit administré contient 160 mg/5 mL.

Quelle quantité totale d'acétaminophène a été administrée ?`,
      totalVolume * concentration,
      "mg",
      0,
      "Quantité totale = somme des volumes × concentration",
      [
        "Concentration : 160 ÷ 5 = 32 mg/mL.",
        `Volume total : ${volumes.map(format).join(" + ")} = ${format(totalVolume)} mL.`,
        `${format(totalVolume)} × 32.`,
        "Le cumul calculé doit être distingué d'une évaluation de la dose sécuritaire.",
      ]
    );
  }, true),

  // ---------------------------------------------------
  // NOUVEAU — RECONSTITUTION CLINIQUE
  // ---------------------------------------------------

  modele("Reconstitution d'un antibiotique", 3, () => {
    const doseG = choisir([0.45, 0.6, 0.75, 0.85, 0.95]);
    const doseMg = doseG * 1000;
    const concentration = 100;

    return creer(
      `Tu dois vérifier la préparation d'une dose de ceftriaxone.

Ordonnance simulée : ${format(doseG)} g IV.

La pharmacie fournit une fiole reconstituée contenant 1 g dans un volume final de 10 mL, soit 100 mg/mL.

Quel volume de solution reconstituée correspond à la dose prescrite, avant toute dilution supplémentaire ?`,
      doseMg / concentration,
      "mL",
      2,
      "Volume = dose convertie en mg ÷ concentration",
      [
        `${format(doseG)} g × 1 000 = ${format(doseMg)} mg.`,
        "Concentration : 1 000 ÷ 10 = 100 mg/mL.",
        `${format(doseMg)} ÷ 100.`,
        "La préparation et les modalités d'administration doivent être vérifiées séparément.",
      ]
    );
  }, true),

  // ---------------------------------------------------
  // NOUVEAU — PERFUSION INTERROMPUE
  // ---------------------------------------------------

  modele("Perfusion interrompue", 3, () => {
    const volume = choisir([500, 750, 1000]);
    const debit = choisir([75, 100, 125]);
    const minutesActives = choisir([90, 120, 150]);
    const minutesArret = choisir([20, 30, 45]);
    const perfuse = debit * minutesActives / 60;
    const restant = volume - perfuse;

    return creer(
      `Une perfusion de ${volume} mL a fonctionné à ${debit} mL/h pendant ${minutesActives} minutes.

Elle a ensuite été interrompue pendant ${minutesArret} minutes pour une procédure. Aucun liquide n'a été administré durant cette interruption.

À la reprise, quel volume reste-t-il dans le sac ?`,
      restant,
      "mL",
      1,
      "Volume restant = volume initial − débit × durée réellement perfusée",
      [
        `Durée active : ${minutesActives} ÷ 60 = ${format(minutesActives / 60)} h.`,
        `Volume perfusé : ${debit} × ${format(minutesActives / 60)} = ${format(perfuse)} mL.`,
        `Les ${minutesArret} minutes d'interruption ne sont pas incluses.`,
        `${volume} − ${format(perfuse)}.`,
      ]
    );
  }, true),

  // ---------------------------------------------------
  // NOUVEAU — QUANTITÉ DE MÉDICAMENT PERFUSÉE
  // ---------------------------------------------------

  modele("Quantité de médicament perfusée", 3, () => {
    const quantite = choisir([500, 750, 1000]);
    const volume = choisir([100, 250]);
    const debit = choisir([40, 50, 60]);
    const minutes = choisir([30, 45, 60]);
    const concentration = quantite / volume;
    const volumeRecu = debit * minutes / 60;

    return creer(
      `Un médicament IV fictif est préparé à raison de ${quantite} mg dans un volume final de ${volume} mL.

La pompe fonctionne à ${debit} mL/h depuis ${minutes} minutes.

Quelle quantité de médicament a été reçue depuis le début de la perfusion ?`,
      volumeRecu * concentration,
      "mg",
      2,
      "Quantité reçue = débit × durée en heures × concentration",
      [
        `Concentration : ${quantite} ÷ ${volume} = ${format(concentration)} mg/mL.`,
        `Volume reçu : ${debit} × ${minutes} ÷ 60 = ${format(volumeRecu)} mL.`,
        `${format(volumeRecu)} × ${format(concentration)}.`,
      ]
    );
  }, true),

];

// =====================================================
// NIVEAU 4 — EXPERT
// =====================================================

const niveau4: Modele[] = [

  modele("Calculs pédiatriques", 4, () => {
    const poids = entier(8, 30);
    const posologie = choisir([15, 20, 30, 40]);
    const prises = choisir([2, 3, 4]);
    const concentration = choisir([25, 50, 100]);
    const doseJour = poids * posologie;
    const dose = doseJour / prises;

    return creer(
      `Dans un scénario pédiatrique fictif, un enfant pèse ${poids} kg.

Ordonnance : ${posologie} mg/kg/jour, divisés en ${prises} doses égales.

Disponible : ${concentration} mg/mL.

Calcule le volume par dose.`,
      dose / concentration,
      "mL/dose",
      2,
      "Volume = poids × posologie ÷ prises ÷ concentration",
      [
        `Dose quotidienne : ${poids} × ${posologie} = ${doseJour} mg.`,
        `Dose individuelle : ${doseJour} ÷ ${prises} = ${format(dose)} mg.`,
        `${format(dose)} ÷ ${concentration}.`,
      ]
    );
  }),

  modele("Perfusion en mcg/kg/min", 4, () => {
    const poids = choisir([50, 60, 70, 80, 90]);
    const dose = choisir([0.05, 0.1, 0.2, 0.5]);
    const concentration = choisir([16, 32, 40, 80]);

    return creer(
      `Une personne fictive pèse ${poids} kg. Le débit de dose prescrit est de ${format(dose)} mcg/kg/min. La solution contient ${concentration} mcg/mL. Calcule le débit volumique.`,
      dose * poids * 60 / concentration,
      "mL/h",
      2,
      "Débit = dose × poids × 60 ÷ concentration",
      [
        `${format(dose)} × ${poids} = ${format(dose * poids)} mcg/min.`,
        `${format(dose * poids)} × 60 = ${format(dose * poids * 60)} mcg/h.`,
        `${format(dose * poids * 60)} ÷ ${concentration}.`,
      ]
    );
  }),

  modele("Perfusion en unités/h", 4, () => {
    const volume = choisir([100, 250, 500]);
    const concentration = choisir([50, 100, 200]);
    const total = volume * concentration;
    const dose = choisir([500, 750, 1000, 1250]);

    return creer(
      `Une solution fictive contient ${total} unités dans ${volume} mL. Le débit prescrit est de ${dose} unités/h. Calcule le débit en mL/h.`,
      dose / concentration,
      "mL/h",
      2,
      "Débit = unités/h ÷ unités/mL",
      [
        `${total} ÷ ${volume} = ${concentration} unités/mL.`,
        `${dose} ÷ ${concentration}.`,
      ]
    );
  }),

  modele("Reconstitution et dilution", 4, () => {
    const quantite = choisir([500, 1000, 2000]);
    const volume = choisir([5, 10, 20]);
    const dose = quantite * choisir([0.25, 0.5, 0.75]);
    const preleve = dose / (quantite / volume);
    const final = choisir([50, 100]);

    return creer(
      `Une fiole contient ${quantite} mg. Après reconstitution, son volume final est de ${volume} mL.

Il faut prélever ${format(dose)} mg, puis compléter jusqu'à un volume final de ${final} mL dans un contenant vide.

En considérant que les volumes sont additifs, quel volume de diluant faut-il ajouter ?`,
      final - preleve,
      "mL",
      2,
      "Diluant = volume final − volume prélevé",
      [
        `Concentration : ${quantite} ÷ ${volume} = ${format(quantite / volume)} mg/mL.`,
        `Volume prélevé : ${format(dose)} ÷ ${format(quantite / volume)} = ${format(preleve)} mL.`,
        `${final} − ${format(preleve)}.`,
      ]
    );
  }),

  modele("Surface corporelle", 4, () => {
    const poids = choisir([45, 50, 60, 70, 80]);
    const taille = choisir([150, 155, 160, 170, 180]);
    const sc = Math.sqrt(taille * poids / 3600);

    return creer(
      `Une personne mesure ${taille} cm et pèse ${poids} kg.

Calcule sa surface corporelle selon la formule de Mosteller : SC = √[(taille en cm × poids en kg) ÷ 3 600].`,
      sc,
      "m²",
      2,
      "SC = √[(taille × poids) ÷ 3 600]",
      [
        `${taille} × ${poids} = ${taille * poids}.`,
        `${taille * poids} ÷ 3 600.`,
        "Calcule la racine carrée.",
      ]
    );
  }),

  modele("Conversions multiples", 4, () => {
    const kg = choisir([50, 60, 70, 80]);
    const lb = kg * 2.2;
    const dose = choisir([0.1, 0.2, 0.5, 1]);
    const mg = choisir([4, 8, 16]);
    const volume = choisir([100, 250]);
    const concentration = mg * 1000 / volume;

    return creer(
      `Une personne pèse ${format(lb)} lb. Le débit de dose prescrit est de ${format(dose)} mcg/kg/min.

La solution contient ${mg} mg dans ${volume} mL.

Utilise 1 kg = 2,2 lb. Calcule le débit en mL/h.`,
      dose * kg * 60 / concentration,
      "mL/h",
      2,
      "Débit = dose × kg × 60 ÷ concentration en mcg/mL",
      [
        `${format(lb)} ÷ 2,2 = ${kg} kg.`,
        `${mg} mg = ${mg * 1000} mcg.`,
        `Concentration : ${mg * 1000} ÷ ${volume} = ${format(concentration)} mcg/mL.`,
        `(${format(dose)} × ${kg} × 60) ÷ ${format(concentration)}.`,
      ]
    );
  }),

  // ===================================================
  // NOUVEAU — HÉPARINE IV
  // ===================================================

  modele("Héparine en unités/kg/h", 4, () => {
    const poids = choisir([58.4, 67.5, 74.8, 82.6, 96.2]);
    const posologie = choisir([12, 15, 18]);
    const concentration = 25000 / 250;
    const unitesHeure = poids * posologie;

    return creer(
      `Tu vérifies une programmation de pompe sur une unité de médecine.

Le patient fictif pèse ${format(poids)} kg.

Ordonnance simulée : héparine IV continue à ${posologie} unités/kg/h.

La pharmacie fournit une préparation contenant 25 000 unités dans un volume final de 250 mL.

Quel débit en mL/h correspond à l'ordonnance ?`,
      unitesHeure / concentration,
      "mL/h",
      1,
      "Débit = poids × unités/kg/h ÷ concentration",
      [
        `Dose horaire : ${format(poids)} × ${posologie} = ${format(unitesHeure)} unités/h.`,
        "Concentration : 25 000 ÷ 250 = 100 unités/mL.",
        `${format(unitesHeure)} ÷ 100.`,
        "L'héparine est un médicament à haut risque. La pertinence de l'ordonnance et le protocole doivent être vérifiés séparément.",
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — VASOPRESSEUR
  // ===================================================

  modele("Vasopresseur en soins critiques", 4, () => {
    const poids = choisir([62, 68, 74, 86, 92]);
    const livre = poids * 2.2;
    const dose = choisir([0.04, 0.08, 0.12, 0.16]);
    const mg = choisir([4, 8]);
    const volume = 250;
    const concentration = mg * 1000 / volume;

    return creer(
      `Aux soins intensifs, un patient fictif pèse ${format(livre)} lb.

Ordonnance simulée : vasopresseur X à ${format(dose)} mcg/kg/min.

Préparation disponible : ${mg} mg dans un volume final de ${volume} mL.

Utilise 1 kg = 2,2 lb.

Calcule le débit de la pompe en mL/h.`,
      dose * poids * 60 / concentration,
      "mL/h",
      2,
      "Débit = dose × poids en kg × 60 ÷ concentration en mcg/mL",
      [
        `Conversion du poids : ${format(livre)} ÷ 2,2 = ${poids} kg.`,
        `${mg} mg × 1 000 = ${mg * 1000} mcg.`,
        `Concentration : ${mg * 1000} ÷ ${volume} = ${format(concentration)} mcg/mL.`,
        `Dose par minute : ${format(dose)} × ${poids} = ${format(dose * poids)} mcg/min.`,
        `Dose horaire : ${format(dose * poids)} × 60.`,
        `Débit : (${format(dose * poids)} × 60) ÷ ${format(concentration)}.`,
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — NÉONATALOGIE
  // ===================================================

  modele("Calculs néonataux", 4, () => {
    const grammes = choisir([1280, 1560, 1840, 2350, 2870]);
    const poids = grammes / 1000;
    const doseKg = choisir([4, 5, 7.5, 10]);
    const concentration = choisir([5, 10, 20]);
    const dose = poids * doseKg;

    return creer(
      `En néonatalogie, le poids actuel d'un nouveau-né fictif est de ${grammes} g.

Ordonnance simulée : médicament N, ${format(doseKg)} mg/kg/dose.

La pharmacie fournit une solution de ${concentration} mg/mL.

Quel volume correspond à une dose ?`,
      dose / concentration,
      "mL",
      2,
      "Volume = poids en kg × mg/kg/dose ÷ concentration",
      [
        `${grammes} g ÷ 1 000 = ${format(poids)} kg.`,
        `${format(poids)} × ${format(doseKg)} = ${format(dose)} mg.`,
        `${format(dose)} ÷ ${concentration}.`,
        "L'arrondissement de l'exercice est pédagogique. En néonatalogie, la précision réelle dépend notamment du médicament et du matériel.",
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — DÉPLACEMENT DE VOLUME
  // ===================================================

  modele("Reconstitution avec déplacement de volume", 4, () => {
    const quantite = choisir([1000, 2000]);
    const final = quantite === 1000 ? 10 : 20;
    const deplacement = quantite === 1000 ? 0.4 : 0.8;
    const ajoute = final - deplacement;
    const dose = choisir([420, 650, 780, 850]);
    const concentration = quantite / final;

    return creer(
      `Une fiole de médicament fictif contient ${quantite} mg de poudre.

La fiche de préparation simulée indique :

Diluant à ajouter : ${format(ajoute)} mL.
Déplacement de volume de la poudre : ${format(deplacement)} mL.

L'ordonnance demande ${dose} mg.

Quel volume de solution reconstituée faut-il prélever ?`,
      dose / concentration,
      "mL",
      2,
      "Volume final = diluant + déplacement ; volume prélevé = dose ÷ concentration",
      [
        `Volume final : ${format(ajoute)} + ${format(deplacement)} = ${final} mL.`,
        `Concentration : ${quantite} ÷ ${final} = ${format(concentration)} mg/mL.`,
        `${dose} ÷ ${format(concentration)}.`,
        "Il ne faut pas confondre le volume ajouté avec le volume final après reconstitution.",
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — DILUTION DANS UN SAC
  // ===================================================

  modele("Concentration finale après ajout", 4, () => {
    const quantite = choisir([500, 600, 750, 1000]);
    const concentration = choisir([50, 100]);
    const volumeMedicament = quantite / concentration;
    const volumeSac = choisir([100, 250]);
    const retrait = choisir([0, 5, 10]);
    const volumeFinal = volumeSac - retrait + volumeMedicament;

    return creer(
      `Pour un exercice de dilution, tu disposes d'un sac fictif contenant exactement ${volumeSac} mL de diluant.

Tu retires ${retrait} mL du sac, puis tu ajoutes ${quantite} mg d'un médicament X dont la concentration initiale est de ${concentration} mg/mL.

On suppose les volumes additifs et l'absence de surremplissage.

Quelle sera la concentration finale du mélange ?`,
      quantite / volumeFinal,
      "mg/mL",
      2,
      "Concentration finale = quantité totale ÷ volume final réel",
      [
        `Volume de médicament : ${quantite} ÷ ${concentration} = ${format(volumeMedicament)} mL.`,
        `Volume de diluant restant : ${volumeSac} − ${retrait} = ${volumeSac - retrait} mL.`,
        `Volume final : ${volumeSac - retrait} + ${format(volumeMedicament)} = ${format(volumeFinal)} mL.`,
        `${quantite} ÷ ${format(volumeFinal)}.`,
        "Le volume de médicament ajouté doit être inclus dans le volume final.",
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — POSOLOGIE AVEC PLAFOND
  // ===================================================

  modele("Dose selon le poids avec plafond", 4, () => {
    const poids = choisir([18, 24, 32, 38, 46]);
    const posologie = choisir([15, 20, 25]);
    const plafond = choisir([400, 500, 750]);
    const concentration = choisir([50, 100]);
    const doseTheorique = poids * posologie;
    const doseRetenue = Math.min(doseTheorique, plafond);

    return creer(
      `Un enfant fictif pèse ${poids} kg.

La règle de calcul fournie pour le médicament X est de ${posologie} mg/kg/dose, sans dépasser ${plafond} mg par dose.

La solution contient ${concentration} mg/mL.

En appliquant uniquement cette règle pédagogique, calcule le volume correspondant à la dose retenue.`,
      doseRetenue / concentration,
      "mL",
      2,
      "Dose retenue = minimum entre dose selon le poids et plafond ; volume = dose retenue ÷ concentration",
      [
        `Dose selon le poids : ${poids} × ${posologie} = ${doseTheorique} mg.`,
        `Plafond fourni : ${plafond} mg.`,
        doseTheorique > plafond
          ? `Le calcul dépasse le plafond. La dose retenue dans l'exercice est ${plafond} mg.`
          : `La dose calculée ne dépasse pas le plafond fourni : ${doseTheorique} mg.`,
        `${doseRetenue} ÷ ${concentration}.`,
        "Ces limites sont fictives, et non des références thérapeutiques.",
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — CHANGEMENT DE DÉBIT
  // ===================================================

  modele("Perfusion avec changement de débit", 4, () => {
    const quantite = choisir([500, 750, 1000]);
    const volume = 250;
    const debit1 = choisir([25, 40, 50]);
    const debit2 = choisir([75, 90, 100]);
    const temps1 = choisir([30, 45, 60]);
    const temps2 = choisir([45, 60, 90]);

    const volume1 = debit1 * temps1 / 60;
    const volume2 = debit2 * temps2 / 60;
    const total = volume1 + volume2;
    const concentration = quantite / volume;

    return creer(
      `Un sac de perfusion contient ${quantite} mg d'un médicament fictif dans 250 mL.

Selon le dossier de la pompe :

Premier débit : ${debit1} mL/h pendant ${temps1} minutes.
Deuxième débit : ${debit2} mL/h pendant ${temps2} minutes.

Il n'y a eu aucune interruption.

Quelle quantité totale de médicament a été administrée ?`,
      total * concentration,
      "mg",
      2,
      "Quantité reçue = somme des volumes perfusés × concentration",
      [
        `Premier volume : ${debit1} × ${temps1} ÷ 60 = ${format(volume1)} mL.`,
        `Deuxième volume : ${debit2} × ${temps2} ÷ 60 = ${format(volume2)} mL.`,
        `Volume total : ${format(volume1)} + ${format(volume2)} = ${format(total)} mL.`,
        `Concentration : ${quantite} ÷ 250 = ${format(concentration)} mg/mL.`,
        `${format(total)} × ${format(concentration)}.`,
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — SURFACE CORPORELLE ET DOSE
  // ===================================================

  modele("Dose selon la surface corporelle", 4, () => {
    const poids = choisir([48, 56, 67, 74, 83]);
    const taille = choisir([152, 160, 165, 172, 178]);
    const posologie = choisir([75, 100, 125]);
    const concentration = choisir([20, 25, 50]);
    const sc = Math.sqrt(poids * taille / 3600);
    const dose = sc * posologie;

    return creer(
      `Un patient fictif mesure ${taille} cm et pèse ${poids} kg.

Ordonnance simulée : médicament X à ${posologie} mg/m².

La pharmacie fournit une concentration de ${concentration} mg/mL.

Utilise la formule de Mosteller :
SC = √[(taille en cm × poids en kg) ÷ 3 600].

Calcule le volume correspondant à la dose prescrite. Ne fais aucun arrondissement intermédiaire.`,
      dose / concentration,
      "mL",
      2,
      "Volume = surface corporelle × mg/m² ÷ concentration",
      [
        `SC = √[(${taille} × ${poids}) ÷ 3 600].`,
        `Surface corporelle : environ ${format(sc)} m².`,
        `Dose = surface corporelle × ${posologie}, soit environ ${format(dose)} mg.`,
        "Conserve les valeurs non arrondies dans ta calculatrice.",
        `Volume = dose ÷ ${concentration}.`,
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — CALCUL INVERSÉ D'UNE PERFUSION
  // ===================================================

  modele("Débit de dose réellement reçu", 4, () => {
    const poids = choisir([55, 64, 72, 81, 93]);
    const quantiteMg = choisir([4, 8, 16]);
    const volume = choisir([100, 250]);
    const debit = choisir([4.5, 7.2, 9.6, 12.5, 18.4]);

    const concentration = quantiteMg * 1000 / volume;
    const mcgHeure = debit * concentration;

    return creer(
      `Lors d'une vérification de pompe en soins critiques, tu consultes les données suivantes :

Poids du patient fictif : ${poids} kg.
Préparation de médicament X : ${quantiteMg} mg dans ${volume} mL.
Débit affiché : ${format(debit)} mL/h.

Quel débit de dose le patient reçoit-il en mcg/kg/min ?`,
      mcgHeure / 60 / poids,
      "mcg/kg/min",
      3,
      "Débit de dose = débit en mL/h × concentration en mcg/mL ÷ 60 ÷ poids",
      [
        `${quantiteMg} mg = ${quantiteMg * 1000} mcg.`,
        `Concentration : ${quantiteMg * 1000} ÷ ${volume} = ${format(concentration)} mcg/mL.`,
        `Quantité par heure : ${format(debit)} × ${format(concentration)} = ${format(mcgHeure)} mcg/h.`,
        `Quantité par minute : ${format(mcgHeure)} ÷ 60.`,
        `Divise ensuite par le poids de ${poids} kg.`,
      ]
    );
  }, true),

  // ===================================================
  // NOUVEAU — RECONSTITUTION, DILUTION ET PERFUSION
  // ===================================================

  modele("Préparation IV à plusieurs étapes", 4, () => {
    const quantite = 1000;
    const volumeReconstitue = 10;
    const dose = choisir([450, 625, 750, 850, 950]);
    const volumeDiluant = choisir([50, 100, 150]);
    const minutes = choisir([30, 45, 60, 90]);
    const concentration = quantite / volumeReconstitue;
    const volumePreleve = dose / concentration;
    const volumeFinal = volumeDiluant + volumePreleve;

    return creer(
      `Une ordonnance simulée demande ${dose} mg de médicament X IV.

La fiole contient 1 g de poudre. Après reconstitution, le volume final est de 10 mL.

La fiche de simulation demande d'ajouter le volume prélevé à exactement ${volumeDiluant} mL de diluant, sans retrait préalable.

Le volume total doit être perfusé en ${minutes} minutes.

En considérant les volumes additifs et l'absence de surremplissage, calcule le débit de la pompe.`,
      volumeFinal * 60 / minutes,
      "mL/h",
      1,
      "Débit = (volume de médicament + volume de diluant) × 60 ÷ durée",
      [
        "1 g = 1 000 mg.",
        "Concentration après reconstitution : 1 000 ÷ 10 = 100 mg/mL.",
        `Volume prélevé : ${dose} ÷ ${concentration} = ${format(volumePreleve)} mL.`,
        `Volume final : ${volumeDiluant} + ${format(volumePreleve)} = ${format(volumeFinal)} mL.`,
        `Débit : (${format(volumeFinal)} × 60) ÷ ${minutes}.`,
        "Il faut utiliser le volume total, et non seulement le volume du diluant.",
      ]
    );
  }, true),

];

// =====================================================
// BANQUE COMPLÈTE
// =====================================================

const modeles: Modele[] = [
  ...niveau1,
  ...niveau2,
  ...niveau3,
  ...niveau4,
];

const modelesCliniques = modeles.filter(
  (item) => item.clinique
);

// =====================================================
// GÉNÉRATION DE L'EXAMEN
// =====================================================

function creerExamen(
  nombre: number,
  niveau: ChoixNiveau
): Question[] {
  const selection: Modele[] = [];

  if (niveau === "mixte") {
    const groupes = [niveau1, niveau2, niveau3, niveau4];
    const banques = groupes.map((groupe) => melanger(groupe));
    const positions = [0, 0, 0, 0];

    while (selection.length < nombre) {
      for (const index of melanger([0, 1, 2, 3])) {
        if (selection.length >= nombre) break;

        if (positions[index] >= banques[index].length) {
          banques[index] = melanger(groupes[index]);
          positions[index] = 0;
        }

        selection.push(banques[index][positions[index]]);
        positions[index]++;
      }
    }
  } else {
    const disponibles =
      niveau === "clinique"
        ? modelesCliniques
        : modeles.filter((item) => item.niveau === niveau);

    if (!disponibles.length) return [];

    while (selection.length < nombre) {
      selection.push(...melanger(disponibles));
    }
  }

  const utilisees = new Set<string>();

  return melanger(selection.slice(0, nombre)).map((item) => {
    let question = item.generer();

    // Évite autant que possible les questions identiques.
    for (let essai = 0; essai < 50; essai++) {
      if (!utilisees.has(question.enonce)) break;
      question = item.generer();
    }

    utilisees.add(question.enonce);

    return {
      ...question,
      categorie: item.nom,
      niveau: item.niveau,
    };
  });
}

// =====================================================
// CONFIGURATION DES NIVEAUX
// =====================================================

const niveaux: {
  id: ChoixNiveau;
  nom: string;
  description: string;
}[] = [
  {
    id: 1,
    nom: "Débutant",
    description: "Conversions, comprimés et médicaments liquides.",
  },
  {
    id: 2,
    nom: "Intermédiaire",
    description: "Injectables, concentrations, doses et reconstitution.",
  },
  {
    id: 3,
    nom: "Avancé",
    description: "Perfusions, pédiatrie et situations cliniques.",
  },
  {
    id: 4,
    nom: "Expert",
    description: "Calculs complexes, soins critiques et conversions multiples.",
  },
  {
    id: "mixte",
    nom: "Examen mixte",
    description: "Une combinaison équilibrée des quatre niveaux.",
  },
  {
    id: "clinique",
    nom: "Cas cliniques complexes",
    description: "Situations réalistes exclusivement de niveaux avancé et expert. Pédiatrie, néonatalogie, héparine, dilutions et soins critiques.",
  },
];

const nomsNiveaux: Record<Niveau, string> = {
  1: "Débutant",
  2: "Intermédiaire",
  3: "Avancé",
  4: "Expert",
};

// =====================================================
// STYLES ET COMPOSANTS COMMUNS
// =====================================================

const boutonPrincipal =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-900 disabled:cursor-not-allowed disabled:opacity-40";

const boutonSecondaire =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-violet-100 bg-white px-5 py-3 text-sm font-extrabold text-violet-800 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40";

const carte =
  "rounded-[36px] border border-white/80 bg-white/85 p-5 shadow-sm md:p-8";

const titreSection =
  "text-sm font-extrabold uppercase tracking-widest text-violet-700";

function formatTemps(secondes: number) {
  const minutes = Math.floor(secondes / 60);
  const reste = secondes % 60;

  return `${String(minutes).padStart(2, "0")}:${String(reste).padStart(2, "0")}`;
}

function consigneArrondissement(decimales: number) {
  if (decimales === 0) {
    return "Arrondis à l'entier le plus proche.";
  }

  if (decimales === 1) {
    return "Arrondis à une décimale.";
  }

  return `Arrondis à ${decimales} décimales.`;
}

// =====================================================
// PAGE PRINCIPALE
// =====================================================

export default function ExamenCalculsPage() {

  const [phase, setPhase] = useState<
    "configuration" | "examen" | "resultats"
  >("configuration");

  const [nombre, setNombre] = useState(20);
  const [niveau, setNiveau] = useState<ChoixNiveau>("mixte");
  const [duree, setDuree] = useState(30);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<string[]>([]);

  const [index, setIndex] = useState(0);
  const [finPrevue, setFinPrevue] = useState<number | null>(null);
  const [secondes, setSecondes] = useState(0);

  const [tempsEcoule, setTempsEcoule] = useState(false);
  const [erreursSeulement, setErreursSeulement] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [erreurGeneration, setErreurGeneration] = useState("");

  // QUESTIONS MARQUÉES À REVOIR

  const [aRevoir, setARevoir] = useState<number[]>([]);

  const question = questions[index];

  const nombreRepondu = reponses.filter(
    (r) => Number.isFinite(lireNombre(r))
  ).length;

  const bonnes = questions.reduce(
    (total, q, i) =>
      total + (estCorrecte(q, reponses[i] || "") ? 1 : 0),
    0
  );

  const mauvaises = nombreRepondu - bonnes;
  const nonRepondues = questions.length - nombreRepondu;

  const score = questions.length
    ? Math.round(bonnes / questions.length * 100)
    : 0;

  const progression = questions.length
    ? nombreRepondu / questions.length * 100
    : 0;

  // ===================================================
  // CHRONOMÈTRE
  // ===================================================

  useEffect(() => {
    if (phase !== "examen" || finPrevue === null) return;

    const actualiser = () => {
      const restant = Math.max(
        0,
        Math.ceil((finPrevue - Date.now()) / 1000)
      );

      setSecondes(restant);

      if (restant === 0) {
        setTempsEcoule(true);
        setConfirmation(false);
        setPhase("resultats");
      }
    };

    actualiser();

    const intervalle = window.setInterval(actualiser, 250);

    return () => window.clearInterval(intervalle);
  }, [phase, finPrevue]);

  // ===================================================
  // AVERTISSEMENT AVANT DE QUITTER
  // ===================================================

  useEffect(() => {
    if (phase !== "examen") return;

    const avertir = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", avertir);

    return () =>
      window.removeEventListener("beforeunload", avertir);
  }, [phase]);

  // ===================================================
  // COMMENCER
  // ===================================================

  function commencer() {
    const nouvelExamen = creerExamen(nombre, niveau);

    if (nouvelExamen.length !== nombre) {
      setErreurGeneration(
        "Impossible de générer l'examen. Réessaie."
      );
      return;
    }

    setErreurGeneration("");
    setQuestions(nouvelExamen);
    setReponses(Array(nouvelExamen.length).fill(""));
    setIndex(0);
    setARevoir([]);
    setSecondes(duree * 60);

    setFinPrevue(
      duree > 0
        ? Date.now() + duree * 60000
        : null
    );

    setTempsEcoule(false);
    setErreursSeulement(false);
    setConfirmation(false);
    setPhase("examen");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================================================
  // RÉPONSES ET NAVIGATION
  // ===================================================

  function modifierReponse(texte: string) {
    if (phase !== "examen") return;

    if (finPrevue !== null && Date.now() >= finPrevue) {
      setTempsEcoule(true);
      setConfirmation(false);
      setPhase("resultats");
      return;
    }

    setReponses((anciennes) =>
      anciennes.map((r, i) => i === index ? texte : r)
    );
  }

  function changerQuestion(nouvelIndex: number) {
    if (
      phase === "examen" &&
      nouvelIndex >= 0 &&
      nouvelIndex < questions.length
    ) {
      setIndex(nouvelIndex);
      setConfirmation(false);
    }
  }

  function marquerARevoir() {
    if (phase !== "examen") return;

    setARevoir((anciens) =>
      anciens.includes(index)
        ? anciens.filter((i) => i !== index)
        : [...anciens, index]
    );
  }

  function terminer() {
    setConfirmation(false);

    if (finPrevue !== null && Date.now() >= finPrevue) {
      setTempsEcoule(true);
    }

    setPhase("resultats");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nouvelExamen() {
    setPhase("configuration");
    setQuestions([]);
    setReponses([]);
    setFinPrevue(null);
    setSecondes(0);
    setConfirmation(false);
    setIndex(0);
    setTempsEcoule(false);
    setErreursSeulement(false);
    setARevoir([]);
    setErreurGeneration("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ===================================================
  // STATISTIQUES
  // ===================================================

  const categories = Array.from(
    new Set(questions.map((q) => q.categorie))
  );

  const statistiques = categories.map((categorie) => {
    const elements = questions
      .map((q, i) => ({
        q,
        reponse: reponses[i] || "",
      }))
      .filter((item) => item.q.categorie === categorie);

    const reussis = elements.filter((item) =>
      estCorrecte(item.q, item.reponse)
    ).length;

    return {
      categorie,
      total: elements.length,
      reussis,
      pourcentage: Math.round(
        reussis / elements.length * 100
      ),
    };
  });

  // ===================================================
  // INTERFACE
  // ===================================================

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8fd] text-slate-900">

      <section className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">

        {/* DÉCOR */}

        <div className="pointer-events-none absolute -right-40 top-0 h-[380px] w-[380px] rounded-full bg-violet-200/50 blur-3xl" />

        <div className="pointer-events-none absolute -left-40 bottom-20 h-[340px] w-[340px] rounded-full bg-pink-100/70 blur-3xl" />

        <div className="relative z-10">

          {/* RETOUR */}

          <Link
            href="/calculs"
            onClick={(event) => {
              if (
                phase === "examen" &&
                !window.confirm(
                  "Quitter maintenant ? Ta progression ne sera pas sauvegardée."
                )
              ) {
                event.preventDefault();
              }
            }}
            className="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à Repère Calculs
          </Link>

          {/* EN-TÊTE */}

          <section className="mt-6 rounded-[36px] border border-white/80 bg-white/75 p-6 shadow-sm backdrop-blur md:p-9">

            <div className="flex flex-wrap gap-2">

              <span className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-violet-700">
                <ClipboardCheck className="h-4 w-4" />
                Repère Calculs
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-2 text-xs font-black text-violet-800">
                <Crown className="h-4 w-4 text-amber-500" />
                Premium
              </span>

            </div>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-950 md:text-6xl">
              Mode{" "}
              <span className="bg-gradient-to-r from-violet-700 via-purple-500 to-pink-400 bg-clip-text text-transparent">
                examen
              </span>
            </h1>

            <div className="mt-4 h-px w-48 bg-gradient-to-r from-violet-300 via-pink-200 to-transparent" />

            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
              Mets tes connaissances à l&apos;épreuve avec des calculs
              de médicaments et des situations cliniques inspirées
              des réalités des soins infirmiers.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">

              {[
                `${modeles.length} modèles de questions`,
                "Cas cliniques complexes",
                "Corrections détaillées",
                "Examens illimités",
              ].map((texte) => (
                <span
                  key={texte}
                  className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800"
                >
                  <CheckCircle className="h-4 w-4" />
                  {texte}
                </span>
              ))}

            </div>

          </section>

          {/* =========================================== */}
          {/* CONFIGURATION */}
          {/* =========================================== */}

          {phase === "configuration" && (

            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">

              <section className={`${carte} shadow-xl shadow-violet-100`}>

                <h2 className="flex items-center gap-3 text-2xl font-black">
                  <Target className="h-6 w-6 text-violet-800" />
                  Configure ton examen
                </h2>

                {/* NOMBRE DE QUESTIONS */}

                <h3 className={`mt-8 ${titreSection}`}>
                  Nombre de questions
                </h3>

                <div className="mt-3 grid grid-cols-3 gap-3">

                  {[10, 20, 30].map((quantite) => (
                    <button
                      type="button"
                      key={quantite}
                      onClick={() => setNombre(quantite)}
                      aria-pressed={nombre === quantite}
                      className={`rounded-3xl border p-4 text-center transition ${
                        nombre === quantite
                          ? "border-violet-400 bg-violet-50 ring-2 ring-violet-200"
                          : "border-violet-100 bg-white hover:bg-violet-50"
                      }`}
                    >
                      <p className="text-3xl font-black text-violet-800">
                        {quantite}
                      </p>

                      <p className="mt-1 text-xs font-bold text-slate-500">
                        Questions
                      </p>
                    </button>
                  ))}

                </div>

                {/* CHOIX DU NIVEAU */}

                <h3 className={`mt-8 ${titreSection}`}>
                  Niveau de difficulté
                </h3>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">

                  {niveaux.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setNiveau(item.id)}
                      aria-pressed={niveau === item.id}
                      className={`rounded-3xl border p-5 text-left transition ${
                        item.id === "clinique"
                          ? "sm:col-span-2"
                          : ""
                      } ${
                        niveau === item.id
                          ? "border-violet-400 bg-violet-50 ring-2 ring-violet-200"
                          : "border-violet-100 bg-white hover:bg-violet-50"
                      }`}
                    >

                      <div className="flex items-center justify-between gap-2">

                        <p className="flex items-center gap-2 font-black text-slate-900">

                          {item.id === "clinique" && (
                            <Stethoscope className="h-5 w-5 shrink-0 text-violet-800" />
                          )}

                          {item.nom}

                        </p>

                        {niveau === item.id && (
                          <CheckCircle className="h-5 w-5 shrink-0 text-violet-700" />
                        )}

                      </div>

                      <p className="mt-2 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>

                      {item.id === "clinique" && (
                        <span className="mt-3 inline-flex rounded-full bg-pink-100 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-pink-700">
                          Nouveau
                        </span>
                      )}

                    </button>
                  ))}

                </div>

                {niveau === "clinique" && (
                  <div className="mt-4 rounded-2xl border border-violet-100 bg-violet-50 p-4">

                    <p className="flex items-center gap-2 text-sm font-black text-violet-800">
                      <Brain className="h-5 w-5" />
                      Un défi supplémentaire
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      Ces questions demandent plusieurs étapes de calcul
                      et peuvent contenir des données non pertinentes.
                      Prévois suffisamment de temps pour les résoudre.
                    </p>

                  </div>
                )}

                {/* DURÉE */}

                <h3 className={`mt-8 ${titreSection}`}>
                  Durée de l&apos;examen
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">

                  {[0, 15, 30, 45, 60, 90].map((minutes) => (
                    <button
                      type="button"
                      key={minutes}
                      onClick={() => setDuree(minutes)}
                      aria-pressed={duree === minutes}
                      className={`rounded-2xl border px-4 py-4 text-sm font-extrabold ${
                        duree === minutes
                          ? "border-violet-400 bg-violet-100 text-violet-800"
                          : "border-violet-100 bg-white text-slate-600 hover:bg-violet-50"
                      }`}
                    >
                      {minutes === 0
                        ? "Sans limite"
                        : `${minutes} min`}
                    </button>
                  ))}

                </div>

                {erreurGeneration && (
                  <p className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-bold text-red-700">
                    {erreurGeneration}
                  </p>
                )}

                <button
                  type="button"
                  onClick={commencer}
                  className={`${boutonPrincipal} mt-8 w-full`}
                >
                  Commencer mon examen
                  <ArrowRight className="h-5 w-5" />
                </button>

              </section>

              {/* INFORMATIONS */}

              <aside className="space-y-5">

                <section className={carte}>

                  <h3 className="flex items-center gap-2 text-lg font-black">

                    <BookOpen className="h-5 w-5 text-violet-800" />

                    Avant de commencer

                  </h3>

                  <div className="mt-5 space-y-4">

                    {[
                      "Les valeurs sont générées aléatoirement.",
                      "Aucun indice pendant l'examen.",
                      "Tu peux revenir aux questions précédentes.",
                      "Tu peux marquer une question à revoir.",
                      "Les corrections apparaissent après la remise.",
                      "Les consignes d'arrondissement sont indiquées.",
                      "Chaque question vaut un point.",
                      "Une question non répondue vaut zéro.",
                    ].map((texte) => (
                      <div
                        key={texte}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-violet-700" />

                        <p className="text-sm leading-6 text-slate-600">
                          {texte}
                        </p>
                      </div>
                    ))}

                  </div>

                </section>

                <section className="rounded-[32px] bg-gradient-to-br from-violet-100 via-white to-pink-50 p-6">

                  <GraduationCap className="h-8 w-8 text-violet-800" />

                  <h3 className="mt-4 font-black text-violet-800">
                    Prépare-toi comme en laboratoire.
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Prends une feuille, un crayon et une calculatrice
                    si elle est permise. Vérifie toujours les unités,
                    les conversions et la logique de ton résultat.
                  </p>

                </section>

                <Link
                  href="/calculs/simulateur"
                  className="flex items-center gap-3 rounded-[28px] border border-violet-100 bg-white p-5 transition hover:border-violet-300"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-800">
                    <Stethoscope className="h-6 w-6" />
                  </div>

                  <div className="flex-1">
                    <p className="font-black text-slate-900">
                      Laboratoire virtuel
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Pratique avant ton examen.
                    </p>
                  </div>

                  <ArrowRight className="h-5 w-5 text-violet-700" />

                </Link>

              </aside>

            </div>

          )}

          {/* =========================================== */}
          {/* EXAMEN EN COURS */}
          {/* =========================================== */}

          {phase === "examen" && question && (

            <div className="mt-6">

              {/* PROGRESSION */}

              <section className={carte}>

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div>

                    <p className={titreSection}>
                      Examen en cours
                    </p>

                    <p className="mt-2 text-lg font-black">
                      {nombreRepondu}/{questions.length} répondues
                    </p>

                  </div>

                  {duree > 0 ? (

                    <div
                      className={`flex items-center gap-2 rounded-2xl px-5 py-3 ${
                        secondes <= 60
                          ? "bg-red-50 text-red-700"
                          : "bg-violet-50 text-violet-800"
                      }`}
                    >
                      <Clock className="h-5 w-5" />

                      <span className="text-2xl font-black tabular-nums">
                        {formatTemps(secondes)}
                      </span>
                    </div>

                  ) : (

                    <span className="rounded-2xl bg-violet-50 px-4 py-3 text-sm font-bold text-violet-800">
                      Sans limite de temps
                    </span>

                  )}

                </div>

                <div
                  role="progressbar"
                  aria-label="Questions répondues"
                  aria-valuemin={0}
                  aria-valuemax={questions.length}
                  aria-valuenow={nombreRepondu}
                  className="mt-4 h-3 overflow-hidden rounded-full bg-violet-100"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-700 to-purple-400 transition-all"
                    style={{ width: `${progression}%` }}
                  />
                </div>

              </section>

              <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.4fr_0.6fr]">

                {/* QUESTION ACTIVE */}

                <section className={`${carte} shadow-lg shadow-violet-100`}>

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <p className={titreSection}>
                      Question {index + 1} sur {questions.length}
                    </p>

                    <span
                      className={`rounded-full px-3 py-2 text-xs font-bold ${
                        question.niveau === 4
                          ? "bg-pink-100 text-pink-800"
                          : "bg-violet-100 text-violet-800"
                      }`}
                    >
                      {nomsNiveaux[question.niveau]}
                    </span>

                  </div>

                  <div className="mt-6 rounded-[30px] bg-gradient-to-br from-violet-50 via-white to-pink-50 p-5 sm:p-8">

                    <div className="flex items-center gap-3">

                      <Calculator className="h-7 w-7 text-violet-800" />

                      <span className="text-xs font-black uppercase tracking-widest text-violet-700">
                        {niveau === "clinique"
                          ? "Situation clinique simulée"
                          : "Résolution de problème"}
                      </span>

                    </div>

                    {/* LES SAUTS DE LIGNE SONT CONSERVÉS */}

                    <h2 className="mt-5 whitespace-pre-line text-base font-semibold leading-8 text-slate-900 md:text-lg">
                      {question.enonce}
                    </h2>

                    <div className="mt-5 rounded-2xl border border-violet-100 bg-white/80 p-4">

                      <p className="text-xs font-black uppercase tracking-widest text-violet-700">
                        Consigne
                      </p>

                      <p className="mt-2 text-xs leading-6 text-slate-600">
                        {consigneArrondissement(question.decimales)}
                        {" "}Effectue l&apos;arrondissement seulement
                        à la fin du calcul.
                      </p>

                    </div>

                    <label
                      htmlFor="reponse-examen"
                      className="mt-7 block text-sm font-extrabold text-slate-700"
                    >
                      Ta réponse
                    </label>

                    <div className="mt-2 flex items-center gap-3">

                      <input
                        key={index}
                        id="reponse-examen"
                        value={reponses[index] || ""}
                        onChange={(event) =>
                          modifierReponse(event.target.value)
                        }
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="Ton résultat"
                        className="min-w-0 flex-1 rounded-2xl border border-violet-200 bg-white px-4 py-4 text-xl font-black text-violet-900 outline-none focus:ring-4 focus:ring-violet-100"
                      />

                      <span className="shrink-0 rounded-xl bg-white px-3 py-3 text-xs font-bold text-violet-800">
                        {question.unite}
                      </span>

                    </div>

                    {(reponses[index] || "").trim() !== "" &&
                      !Number.isFinite(
                        lireNombre(reponses[index] || "")
                      ) && (
                        <p className="mt-3 text-xs font-semibold text-amber-700">
                          Entre uniquement un nombre, avec une virgule
                          ou un point décimal, sans espaces.
                        </p>
                      )}

                  </div>

                  {/* MARQUER À REVOIR */}

                  <button
                    type="button"
                    onClick={marquerARevoir}
                    aria-pressed={aRevoir.includes(index)}
                    className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold ${
                      aRevoir.includes(index)
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-50 text-slate-500 hover:bg-amber-50"
                    }`}
                  >
                    <CircleAlert className="h-4 w-4" />

                    {aRevoir.includes(index)
                      ? "Question marquée à revoir"
                      : "Marquer cette question à revoir"}
                  </button>

                  {/* PRÉCÉDENTE / SUIVANTE */}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">

                    <button
                      type="button"
                      onClick={() => changerQuestion(index - 1)}
                      disabled={index === 0}
                      className={boutonSecondaire}
                    >
                      <ArrowLeft className="h-4 w-4" />
                      Précédente
                    </button>

                    {index < questions.length - 1 ? (

                      <button
                        type="button"
                        onClick={() => changerQuestion(index + 1)}
                        className={boutonPrincipal}
                      >
                        Suivante
                        <ArrowRight className="h-4 w-4" />
                      </button>

                    ) : (

                      <button
                        type="button"
                        onClick={() => setConfirmation(true)}
                        className={boutonPrincipal}
                      >
                        Terminer
                        <ClipboardCheck className="h-4 w-4" />
                      </button>

                    )}

                  </div>

                </section>

                {/* NAVIGATION PAR NUMÉRO */}

                <aside className={carte}>

                  <h3 className="text-lg font-black">
                    Mes questions
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Clique sur un numéro pour accéder à la question.
                  </p>

                  <div className="mt-5 grid grid-cols-5 gap-2">

                    {questions.map((_, i) => {
                      const repondu = Number.isFinite(
                        lireNombre(reponses[i] || "")
                      );

                      const marque = aRevoir.includes(i);

                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => changerQuestion(i)}
                          aria-current={index === i ? "step" : undefined}
                          aria-label={`Question ${i + 1}, ${repondu ? "répondue" : "non répondue"}${marque ? ", à revoir" : ""}`}
                          className={`relative flex aspect-square items-center justify-center rounded-xl border text-sm font-black transition ${
                            index === i
                              ? "border-violet-800 bg-violet-800 text-white"
                              : repondu
                                ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                                : "border-violet-100 bg-white text-slate-500 hover:bg-violet-50"
                          }`}
                        >
                          {i + 1}

                          {marque && (
                            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-amber-400" />
                          )}

                        </button>
                      );
                    })}

                  </div>

                  <div className="mt-5 space-y-3 text-xs font-medium text-slate-500">

                    <p className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded bg-violet-800" />
                      Question active
                    </p>

                    <p className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded bg-emerald-100" />
                      Question répondue
                    </p>

                    <p className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded border border-violet-200 bg-white" />
                      Question non répondue
                    </p>

                    <p className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-amber-400" />
                      Question à revoir
                    </p>

                  </div>

                  {aRevoir.length > 0 && (
                    <div className="mt-5 rounded-2xl bg-amber-50 p-4">

                      <p className="text-xs font-bold text-amber-800">
                        {aRevoir.length} question(s) marquée(s) à revoir
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          changerQuestion(
                            [...aRevoir].sort((a, b) => a - b)[0]
                          )
                        }
                        className="mt-2 text-xs font-black text-amber-800 underline"
                      >
                        Accéder à la première
                      </button>

                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setConfirmation(true)}
                    className={`${boutonPrincipal} mt-6 w-full`}
                  >
                    Remettre mon examen
                  </button>

                </aside>

              </div>

              {/* CONFIRMATION DE REMISE */}

              {confirmation && (

                <section className={`${carte} mt-6`}>

                  <h3 className="flex items-center gap-3 text-lg font-black">

                    <CircleAlert className="h-6 w-6 text-violet-800" />

                    Prête à remettre ton examen ?

                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">

                    {nonRepondues > 0
                      ? `Il reste ${nonRepondues} question(s) sans réponse numérique valide. Elles seront comptées comme non répondues.`
                      : "Tu as répondu à toutes les questions."}

                    {" "}Après la remise, tes réponses ne pourront plus être modifiées.

                  </p>

                  {aRevoir.length > 0 && (
                    <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs font-bold text-amber-800">
                      Tu as encore {aRevoir.length} question(s)
                      marquée(s) à revoir.
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-3">

                    <button
                      type="button"
                      onClick={() => setConfirmation(false)}
                      className={boutonSecondaire}
                    >
                      Continuer mon examen
                    </button>

                    <button
                      type="button"
                      onClick={terminer}
                      className={boutonPrincipal}
                    >
                      Confirmer la remise
                    </button>

                  </div>

                </section>

              )}

            </div>

          )}

          {/* =========================================== */}
          {/* RÉSULTATS DE L'EXAMEN */}
          {/* =========================================== */}

          {phase === "resultats" && (

            <div className="mt-6 space-y-6">

              {/* BULLETIN */}

              <section className={`${carte} shadow-xl shadow-violet-100`}>

                <div className="grid items-center gap-6 md:grid-cols-[0.7fr_1.3fr]">

                  {/* CERCLE DE RÉSULTAT */}

                  <div className="flex flex-col items-center text-center">

                    <div className="relative flex h-44 w-44 items-center justify-center">

                      <svg
                        viewBox="0 0 120 120"
                        className="absolute inset-0 h-full w-full -rotate-90"
                        aria-hidden="true"
                      >

                        <circle
                          cx="60" cy="60" r="52"
                          stroke="#ede9fe"
                          strokeWidth="10"
                          fill="none"
                        />

                        <circle
                          cx="60" cy="60" r="52"
                          stroke="#6d28d9"
                          strokeWidth="10"
                          strokeLinecap="round"
                          strokeDasharray={`${score / 100 * 326.7256} 326.7256`}
                          opacity={score === 0 ? 0 : 1}
                          fill="none"
                        />

                      </svg>

                      <div className="relative">

                        <p className="text-5xl font-black text-violet-800">
                          {score}%
                        </p>

                        <p className="mt-1 text-xs font-bold text-slate-500">
                          {bonnes}/{questions.length}
                        </p>

                      </div>

                    </div>

                  </div>

                  <div>

                    <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-xs font-extrabold text-violet-800">
                      <Trophy className="h-4 w-4" />
                      Examen terminé
                    </span>

                    <h2 className="mt-4 text-3xl font-black text-slate-950">

                      {score === 100
                        ? "Excellent travail !"
                        : score >= 80
                          ? "Très beau travail !"
                          : score >= 60
                            ? "Tu progresses !"
                            : "Chaque exercice compte."}

                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Consulte tes corrections pour comprendre tes
                      erreurs et développer une méthode de calcul
                      fiable avant tes prochains laboratoires et stages.
                    </p>

                    {tempsEcoule && (
                      <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">
                        Le temps prévu est écoulé. Ton examen
                        a été remis automatiquement.
                      </p>
                    )}

                    <p className="mt-3 text-xs text-slate-500">
                      Ce résultat est indicatif et ne constitue
                      pas une validation officielle de compétence.
                    </p>

                  </div>

                </div>

                {/* RÉSUMÉ DES RÉSULTATS */}

                <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

                  {[
                    {
                      titre: "Bonnes réponses",
                      valeur: bonnes,
                      icon: CheckCircle,
                      couleur: "bg-emerald-50 text-emerald-700",
                    },
                    {
                      titre: "Erreurs",
                      valeur: mauvaises,
                      icon: XCircle,
                      couleur: "bg-red-50 text-red-700",
                    },
                    {
                      titre: "Non répondues",
                      valeur: nonRepondues,
                      icon: CircleAlert,
                      couleur: "bg-amber-50 text-amber-700",
                    },
                    {
                      titre: "Résultat",
                      valeur: `${score}%`,
                      icon: Target,
                      couleur: "bg-violet-50 text-violet-800",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.titre}
                        className={`rounded-2xl p-4 ${item.couleur}`}
                      >

                        <Icon className="h-5 w-5" />

                        <p className="mt-3 text-xs font-bold text-slate-500">
                          {item.titre}
                        </p>

                        <p className="mt-2 text-3xl font-black">
                          {item.valeur}
                        </p>

                      </div>
                    );
                  })}

                </div>

                <div className="mt-6 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={nouvelExamen}
                    className={boutonPrincipal}
                  >
                    <RefreshCw className="h-4 w-4" />
                    Nouvel examen
                  </button>

                  <Link
                    href="/calculs"
                    className={boutonSecondaire}
                  >
                    <BookOpen className="h-4 w-4" />
                    Retour à la pratique
                  </Link>

                </div>

              </section>

              {/* ======================================= */}
              {/* RÉSULTATS PAR CATÉGORIE */}
              {/* ======================================= */}

              <section className={carte}>

                <h2 className="flex items-center gap-3 text-2xl font-black">
                  <Brain className="h-6 w-6 text-violet-800" />
                  Mes résultats par catégorie
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Identifie les notions que tu dois retravailler.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2">

                  {statistiques.map((stat) => (
                    <div
                      key={stat.categorie}
                      className="rounded-2xl border border-violet-100 bg-white p-4"
                    >

                      <div className="flex items-center justify-between gap-3">

                        <p className="text-sm font-bold text-slate-700">
                          {stat.categorie}
                        </p>

                        <span className="text-sm font-black text-violet-800">
                          {stat.reussis}/{stat.total}
                        </span>

                      </div>

                      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-violet-100">

                        <div
                          className={`h-full rounded-full ${
                            stat.pourcentage === 100
                              ? "bg-emerald-500"
                              : stat.pourcentage >= 60
                                ? "bg-violet-600"
                                : "bg-amber-400"
                          }`}
                          style={{
                            width: `${stat.pourcentage}%`,
                          }}
                        />

                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        {stat.pourcentage === 100
                          ? "Toutes les questions réussies"
                          : "À retravailler"}
                      </p>

                    </div>
                  ))}

                </div>

              </section>

              {/* ======================================= */}
              {/* CORRECTION DÉTAILLÉE */}
              {/* ======================================= */}

              <section className={carte}>

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <h2 className="flex items-center gap-3 text-2xl font-black">
                    <ClipboardCheck className="h-6 w-6 text-violet-800" />
                    Correction détaillée
                  </h2>

                  <label className="flex cursor-pointer items-center gap-2 rounded-2xl bg-violet-50 px-4 py-3 text-sm font-bold text-violet-800">

                    <input
                      type="checkbox"
                      checked={erreursSeulement}
                      onChange={(event) =>
                        setErreursSeulement(event.target.checked)
                      }
                      className="h-4 w-4 accent-violet-800"
                    />

                    Revoir mes erreurs seulement

                  </label>

                </div>

                <div className="mt-6 space-y-4">

                  {questions.map((q, i) => {
                    const reponse = reponses[i] || "";
                    const valide = Number.isFinite(lireNombre(reponse));
                    const correcte = estCorrecte(q, reponse);

                    if (erreursSeulement && correcte) return null;

                    return (

                      <details
                        key={i}
                        className={`group overflow-hidden rounded-[28px] border ${
                          correcte
                            ? "border-emerald-100 bg-emerald-50/40"
                            : "border-red-100 bg-red-50/40"
                        }`}
                      >

                        <summary className="flex cursor-pointer list-none items-center gap-3 p-5">

                          {correcte ? (
                            <CheckCircle className="h-6 w-6 shrink-0 text-emerald-600" />
                          ) : (
                            <XCircle className="h-6 w-6 shrink-0 text-red-600" />
                          )}

                          <div className="min-w-0 flex-1">

                            <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                              Question {i + 1} • {nomsNiveaux[q.niveau]}
                            </p>

                            <p className="mt-1 font-black text-slate-900">
                              {q.categorie}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {correcte
                                ? "Bonne réponse"
                                : valide
                                  ? "Réponse incorrecte"
                                  : "Non répondue"}
                            </p>

                          </div>

                          <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-90" />

                        </summary>

                        <div className="border-t border-white bg-white p-5 sm:p-6">

                          <p className="whitespace-pre-line text-sm font-semibold leading-7 text-slate-700">
                            {q.enonce}
                          </p>

                          {/* COMPARAISON DES RÉPONSES */}

                          <div className="mt-5 grid grid-cols-2 gap-3">

                            <div
                              className={`rounded-2xl p-4 ${
                                correcte
                                  ? "bg-emerald-50"
                                  : "bg-red-50"
                              }`}
                            >

                              <p className="text-xs font-bold text-slate-500">
                                Ta réponse
                              </p>

                              <p
                                className={`mt-2 break-words text-xl font-black ${
                                  correcte
                                    ? "text-emerald-800"
                                    : "text-red-800"
                                }`}
                              >
                                {valide
                                  ? `${reponse} ${q.unite}`
                                  : "—"}
                              </p>

                            </div>

                            <div className="rounded-2xl bg-emerald-50 p-4">

                              <p className="text-xs font-bold text-slate-500">
                                Bonne réponse
                              </p>

                              <p className="mt-2 text-xl font-black text-emerald-800">
                                {format(q.reponse)} {q.unite}
                              </p>

                            </div>

                          </div>

                          {/* FORMULE */}

                          <p className="mt-6 font-black text-slate-900">
                            Formule à retenir
                          </p>

                          <div className="mt-2 rounded-2xl bg-violet-50 p-4 text-sm font-bold leading-6 text-violet-900">
                            {q.formule}
                          </div>

                          {/* DÉMARCHE */}

                          <h3 className="mt-6 font-black text-slate-900">
                            Démarche de résolution
                          </h3>

                          <div className="mt-4 space-y-3">

                            {q.correction.map((etape, numero) => (
                              <div
                                key={numero}
                                className="flex items-start gap-3"
                              >

                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-800">
                                  {numero + 1}
                                </span>

                                <p className="pt-1 text-sm leading-6 text-slate-600">
                                  {etape}
                                </p>

                              </div>
                            ))}

                          </div>

                          <p className="mt-5 rounded-2xl bg-violet-50 p-4 text-sm font-bold text-violet-800">
                            Résultat final : {format(q.reponse)} {q.unite}
                          </p>

                        </div>

                      </details>

                    );
                  })}

                  {erreursSeulement && bonnes === questions.length && (
                    <p className="rounded-2xl bg-emerald-50 p-5 text-center font-bold text-emerald-700">
                      Aucune erreur à revoir. Bravo !
                    </p>
                  )}

                </div>

              </section>

            </div>

          )}

          {/* =========================================== */}
          {/* AVERTISSEMENT ÉDUCATIF */}
          {/* =========================================== */}

          <section className="mt-8 rounded-[28px] border border-violet-100 bg-violet-50 p-5 md:p-6">

            <div className="flex items-start gap-3">

              <ShieldCheck className="h-6 w-6 shrink-0 text-violet-800" />

              <div>

                <p className="font-black text-violet-800">
                  Outil éducatif
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Les situations, ordonnances et protocoles présentés
                  sont fictifs et destinés à l&apos;entraînement
                  mathématique. Cet examen est indépendant et ne
                  constitue pas un examen officiel de l&apos;OIIQ.
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Certains médicaments et concentrations correspondent
                  à des produits réels, mais les paramètres des
                  exercices ne constituent pas des recommandations
                  de prescription ou d&apos;administration.
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Ne jamais utiliser cet outil pour déterminer,
                  préparer ou ajuster un traitement chez un véritable
                  patient. Respecte les monographies, les protocoles,
                  les règles d&apos;arrondissement cliniques,
                  les doubles vérifications requises et les normes
                  professionnelles.
                </p>

              </div>

            </div>

          </section>

        </div>

      </section>

    </main>
  );
}
