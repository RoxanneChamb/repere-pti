
"use client";

import { useEffect, useState } from "react";
import {
  Calculator,
  Sparkles,
  GraduationCap,
  Syringe,
  Droplets,
  Brain,
  ArrowRight,
  RefreshCw,
  Lightbulb,
  CheckCircle,
  XCircle,
  ShieldCheck,
  Target,
  Trophy,
  BookOpen,
  Clock,
  Play,
} from "lucide-react";

type Niveau = 1 | 2 | 3 | 4;

type Exercice = {
  question: string;
  reponse: number;
  unite: string;
  decimales: number;
  formule: string;
  indice: string;
  correction: string[];
};

type Categorie = {
  id: string;
  nom: string;
  niveau: Niveau;
  generer: () => Exercice;
};

const choisir = <T,>(valeurs: T[]): T =>
  valeurs[Math.floor(Math.random() * valeurs.length)];

const entier = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const format = (n: number) =>
  n.toLocaleString("fr-CA", {
    maximumFractionDigits: 8,
  });

const arrondir = (n: number, decimales: number) => {
  const facteur = 10 ** decimales;

  return (
    Math.round(
      (n + Number.EPSILON * Math.max(1, Math.abs(n))) * facteur
    ) / facteur
  );
};

const lireNombre = (texte: string) => {
  const nettoye = texte
    .trim()
    .replace(/\s/g, "")
    .replace(",", ".");

  if (!/^\d+(\.\d+)?$/.test(nettoye)) {
    return NaN;
  }

  return Number(nettoye);
};

function creerExercice(
  question: string,
  resultat: number,
  unite: string,
  decimales: number,
  formule: string,
  indice: string,
  correction: string[]
): Exercice {
  return {
    question,
    reponse: arrondir(resultat, decimales),
    unite,
    decimales,
    formule,
    indice,
    correction,
  };
}

// ======================================================
// BANQUE D'EXERCICES
// ======================================================

const categories: Categorie[] = [
  {
    id: "grammes",
    nom: "Conversions g et mg",
    niveau: 1,
    generer: () => {
      const dose = choisir([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5]);

      return creerExercice(
        `Convertis ${format(dose)} g en milligrammes.`,
        dose * 1000,
        "mg",
        0,
        "mg = g × 1 000",
        "Un gramme contient 1 000 milligrammes.",
        [
          "1 g = 1 000 mg",
          `${format(dose)} × 1 000`,
        ]
      );
    },
  },

  {
    id: "microgrammes",
    nom: "Conversions mg et mcg",
    niveau: 1,
    generer: () => {
      const dose = choisir([125, 250, 500, 750, 1500, 2000]);

      return creerExercice(
        `Convertis ${dose} mcg en milligrammes.`,
        dose / 1000,
        "mg",
        3,
        "mg = mcg ÷ 1 000",
        "Un milligramme contient 1 000 microgrammes.",
        [
          "1 000 mcg = 1 mg",
          `${dose} ÷ 1 000`,
        ]
      );
    },
  },

  {
    id: "litres",
    nom: "Conversions L et mL",
    niveau: 1,
    generer: () => {
      const volume = choisir([250, 500, 750, 1000, 1250, 1500]);

      return creerExercice(
        `Convertis ${volume} mL en litres.`,
        volume / 1000,
        "L",
        3,
        "L = mL ÷ 1 000",
        "Un litre contient 1 000 millilitres.",
        [
          "1 L = 1 000 mL",
          `${volume} ÷ 1 000`,
        ]
      );
    },
  },

  {
    id: "poids",
    nom: "Conversions lb et kg",
    niveau: 1,
    generer: () => {
      const poids = choisir([22, 44, 66, 110, 132, 154, 176, 198]);

      return creerExercice(
        `Une personne fictive pèse ${poids} lb. Convertis son poids en kilogrammes en utilisant 1 kg = 2,2 lb.`,
        poids / 2.2,
        "kg",
        1,
        "kg = lb ÷ 2,2",
        "Divise le poids en livres par 2,2.",
        [
          "Facteur de conversion : 2,2",
          `${poids} ÷ 2,2`,
        ]
      );
    },
  },

  {
    id: "comprimes",
    nom: "Nombre de comprimés",
    niveau: 1,
    generer: () => {
      const disponible = choisir([100, 125, 250, 500]);
      const nombre = choisir([1, 2, 3, 4]);
      const dose = disponible * nombre;

      return creerExercice(
        `Une ordonnance fictive indique ${dose} mg. Les comprimés disponibles contiennent ${disponible} mg chacun. Combien de comprimés correspondent à cette dose ?`,
        nombre,
        "comprimé(s)",
        0,
        "Comprimés = dose prescrite ÷ dose disponible",
        "Divise la dose prescrite par la dose d'un comprimé.",
        [
          `Dose prescrite : ${dose} mg`,
          `Dose disponible : ${disponible} mg/comprimé`,
          `${dose} ÷ ${disponible}`,
        ]
      );
    },
  },

  {
    id: "demi-comprimes",
    nom: "Demi-comprimés",
    niveau: 1,
    generer: () => {
      const disponible = choisir([10, 20, 50, 100]);
      const nombre = choisir([0.5, 1.5, 2.5]);
      const dose = disponible * nombre;

      return creerExercice(
        `Une dose fictive de ${dose} mg est prescrite. Les comprimés sont sécables en deux parties égales et contiennent ${disponible} mg chacun. Combien de comprimés correspondent à cette dose ?`,
        nombre,
        "comprimé(s)",
        1,
        "Dose prescrite ÷ dose par comprimé",
        "Un demi-comprimé correspond à 0,5 comprimé.",
        [
          `Dose prescrite : ${dose} mg`,
          `Dose disponible : ${disponible} mg`,
          `${dose} ÷ ${disponible}`,
        ]
      );
    },
  },

  {
    id: "liquides",
    nom: "Médicaments liquides",
    niveau: 1,
    generer: () => {
      const disponible = choisir([125, 250, 500]);
      const volume = choisir([5, 10]);
      const multiplicateur = choisir([0.5, 1, 1.5, 2]);
      const dose = disponible * multiplicateur;

      return creerExercice(
        `Une dose fictive de ${format(dose)} mg est prescrite. La solution contient ${disponible} mg par ${volume} mL. Quel volume correspond à cette dose ?`,
        (dose / disponible) * volume,
        "mL",
        2,
        "Volume = dose prescrite ÷ dose disponible × volume disponible",
        "Utilise la règle de trois.",
        [
          `Dose prescrite : ${format(dose)} mg`,
          `Concentration : ${disponible} mg/${volume} mL`,
          `(${format(dose)} ÷ ${disponible}) × ${volume}`,
        ]
      );
    },
  },

  {
    id: "concentration",
    nom: "Concentration en mg/mL",
    niveau: 2,
    generer: () => {
      const volume = choisir([2, 5, 10, 20]);
      const concentration = choisir([10, 25, 50, 100]);
      const quantite = volume * concentration;

      return creerExercice(
        `Une fiole fictive contient ${quantite} mg de médicament dans ${volume} mL de solution. Quelle est sa concentration ?`,
        concentration,
        "mg/mL",
        2,
        "Concentration = quantité ÷ volume",
        "Cherche combien de milligrammes sont présents dans 1 mL.",
        [
          `Quantité totale : ${quantite} mg`,
          `Volume total : ${volume} mL`,
          `${quantite} ÷ ${volume}`,
        ]
      );
    },
  },

  {
    id: "injectables",
    nom: "Médicaments injectables",
    niveau: 2,
    generer: () => {
      const concentration = choisir([20, 25, 40, 50, 100]);
      const volume = choisir([0.5, 0.8, 1.2, 1.5, 2]);
      const dose = concentration * volume;

      return creerExercice(
        `Dans une simulation de préparation injectable, la dose est de ${format(dose)} mg. La solution contient ${concentration} mg/mL. Calcule le volume correspondant.`,
        volume,
        "mL",
        2,
        "Volume = dose ÷ concentration",
        "Les deux doses doivent être exprimées dans la même unité.",
        [
          `Dose : ${format(dose)} mg`,
          `Concentration : ${concentration} mg/mL`,
          `${format(dose)} ÷ ${concentration}`,
        ]
      );
    },
  },

  {
    id: "unites",
    nom: "Unités internationales",
    niveau: 2,
    generer: () => {
      const concentration = choisir([100, 500, 1000, 5000]);
      const volume = choisir([0.2, 0.4, 0.5, 0.8, 1]);
      const dose = concentration * volume;

      return creerExercice(
        `Une solution fictive contient ${concentration} unités/mL. Le scénario demande de préparer ${format(dose)} unités. Quel volume correspond à cette quantité ?`,
        volume,
        "mL",
        2,
        "Volume = unités demandées ÷ unités/mL",
        "Utilise directement les unités fournies.",
        [
          `Quantité demandée : ${format(dose)} unités`,
          `Concentration : ${concentration} unités/mL`,
          `${format(dose)} ÷ ${concentration}`,
        ]
      );
    },
  },

  {
    id: "reconstitution",
    nom: "Reconstitution de médicaments",
    niveau: 2,
    generer: () => {
      const quantite = choisir([500, 1000, 2000]);
      const volumeFinal = choisir([5, 10, 20]);
      const fraction = choisir([0.25, 0.5, 0.75]);
      const dose = quantite * fraction;

      return creerExercice(
        `Une fiole fictive contient ${quantite} mg de poudre. Après reconstitution selon les instructions du scénario, le volume final est de ${volumeFinal} mL. Quel volume contient ${format(dose)} mg ?`,
        (dose / quantite) * volumeFinal,
        "mL",
        2,
        "Volume = dose ÷ concentration reconstituée",
        "Calcule la concentration à partir du volume final.",
        [
          `Concentration : ${quantite} ÷ ${volumeFinal} = ${format(quantite / volumeFinal)} mg/mL`,
          `Dose demandée : ${format(dose)} mg`,
          `${format(dose)} ÷ ${format(quantite / volumeFinal)}`,
        ]
      );
    },
  },

  {
    id: "dilution",
    nom: "Dilution de médicaments",
    niveau: 2,
    generer: () => {
      const c1 = choisir([50, 100, 200]);
      const c2 = c1 / choisir([2, 5, 10]);
      const v2 = choisir([10, 20, 50]);

      return creerExercice(
        `Dans une simulation de dilution, une solution mère contient ${c1} mg/mL. Tu dois préparer ${v2} mL d'une solution à ${format(c2)} mg/mL. Quel volume de solution mère faut-il utiliser ?`,
        (c2 * v2) / c1,
        "mL",
        2,
        "C1 × V1 = C2 × V2",
        "Isole V1 : V1 = (C2 × V2) ÷ C1.",
        [
          `C1 = ${c1} mg/mL`,
          `C2 = ${format(c2)} mg/mL`,
          `V2 = ${v2} mL`,
          `(${format(c2)} × ${v2}) ÷ ${c1}`,
        ]
      );
    },
  },

  {
    id: "pourcentage",
    nom: "Concentrations en pourcentage",
    niveau: 2,
    generer: () => {
      const pourcentage = choisir([0.5, 1, 2, 5, 10]);

      return creerExercice(
        `Une solution fictive possède une concentration de ${format(pourcentage)} % masse/volume. Quelle est sa concentration en mg/mL ?`,
        pourcentage * 10,
        "mg/mL",
        1,
        "Concentration en mg/mL = pourcentage × 10",
        "Une solution à 1 % m/V contient 1 g par 100 mL.",
        [
          `${format(pourcentage)} g dans 100 mL`,
          `${format(pourcentage * 1000)} mg dans 100 mL`,
          `${format(pourcentage * 1000)} ÷ 100`,
        ]
      );
    },
  },

  {
    id: "dose-poids",
    nom: "Posologie selon le poids",
    niveau: 2,
    generer: () => {
      const poids = entier(10, 35);
      const doseKg = choisir([2, 5, 10, 15]);

      return creerExercice(
        `Dans un exercice, une personne pèse ${poids} kg. La dose fictive demandée est de ${doseKg} mg/kg/dose. Calcule la quantité par dose.`,
        poids * doseKg,
        "mg/dose",
        0,
        "Dose = poids × dose par kg",
        "Multiplie le poids par la posologie fournie.",
        [
          `Poids : ${poids} kg`,
          `Posologie : ${doseKg} mg/kg/dose`,
          `${poids} × ${doseKg}`,
        ]
      );
    },
  },

  {
    id: "fractionnement",
    nom: "Fractionnement des doses",
    niveau: 2,
    generer: () => {
      const frequence = choisir([2, 3, 4]);
      const dose = choisir([125, 250, 375, 500]);
      const total = dose * frequence;

      return creerExercice(
        `Une ordonnance fictive indique ${total} mg par jour, répartis en ${frequence} doses égales. Quelle quantité correspond à chaque dose ?`,
        dose,
        "mg/dose",
        0,
        "Dose individuelle = dose quotidienne ÷ nombre de doses",
        "Distingue la quantité quotidienne de la quantité par prise.",
        [
          `Dose quotidienne : ${total} mg`,
          `Nombre de doses : ${frequence}`,
          `${total} ÷ ${frequence}`,
        ]
      );
    },
  },

  {
    id: "debit",
    nom: "Débit de perfusion en mL/h",
    niveau: 3,
    generer: () => {
      const volume = choisir([250, 500, 750, 1000]);
      const heures = choisir([2, 4, 6, 8, 10, 12]);

      return creerExercice(
        `Dans une simulation, un soluté de ${volume} mL doit être perfusé en ${heures} heures. Quel est le débit théorique de la pompe ?`,
        volume / heures,
        "mL/h",
        1,
        "Débit = volume ÷ durée en heures",
        "Le temps doit être exprimé en heures.",
        [
          `Volume : ${volume} mL`,
          `Durée : ${heures} h`,
          `${volume} ÷ ${heures}`,
        ]
      );
    },
  },

  {
    id: "macrogouttes",
    nom: "Macrogouttes par minute",
    niveau: 3,
    generer: () => {
      const volume = choisir([250, 500, 750, 1000]);
      const heures = choisir([2, 4, 6, 8, 12]);
      const facteur = choisir([10, 15, 20]);

      return creerExercice(
        `Un soluté fictif de ${volume} mL est prévu sur ${heures} heures. La tubulure possède un facteur de chute de ${facteur} gouttes/mL. Quel est le débit en gouttes par minute ?`,
        (volume * facteur) / (heures * 60),
        "gouttes/min",
        0,
        "Gouttes/min = (volume × facteur de chute) ÷ durée en minutes",
        "Convertis d'abord les heures en minutes.",
        [
          `Durée : ${heures} × 60 = ${heures * 60} minutes`,
          `Facteur de chute : ${facteur} gouttes/mL`,
          `(${volume} × ${facteur}) ÷ ${heures * 60}`,
          "Une goutte ne peut pas être fractionnée.",
        ]
      );
    },
  },

  {
    id: "microgouttes",
    nom: "Microgouttes par minute",
    niveau: 3,
    generer: () => {
      const debit = choisir([20, 25, 30, 40, 50, 60, 75]);
      const facteur = 60;

      return creerExercice(
        `Une perfusion fictive possède un débit de ${debit} mL/h. La tubulure de microgouttes fournit ${facteur} gouttes/mL. Quel est le débit en gouttes/minute ?`,
        (debit * facteur) / 60,
        "gouttes/min",
        0,
        "Gouttes/min = débit en mL/h × facteur ÷ 60",
        "Avec une tubulure à 60 gouttes/mL, les valeurs numériques sont identiques.",
        [
          `Débit : ${debit} mL/h`,
          "Facteur : 60 gouttes/mL",
          `(${debit} × 60) ÷ 60`,
        ]
      );
    },
  },

  {
    id: "duree",
    nom: "Durée d'une perfusion",
    niveau: 3,
    generer: () => {
      const debit = choisir([50, 75, 100, 125, 150]);
      const duree = choisir([2, 3, 4, 5, 6, 8]);
      const volume = debit * duree;

      return creerExercice(
        `Un soluté fictif de ${volume} mL est perfusé à ${debit} mL/h. Combien de minutes seront nécessaires pour perfuser tout le volume ?`,
        (volume / debit) * 60,
        "minutes",
        0,
        "Durée en minutes = volume ÷ débit × 60",
        "Calcule les heures avant de convertir en minutes.",
        [
          `${volume} ÷ ${debit} = ${duree} heures`,
          `${duree} × 60`,
        ]
      );
    },
  },

  {
    id: "volume-restant",
    nom: "Volume restant à perfuser",
    niveau: 3,
    generer: () => {
      const volume = choisir([500, 750, 1000]);
      const debit = choisir([50, 75, 100, 125]);
      const heures = choisir([1, 2, 3]);

      return creerExercice(
        `Un soluté fictif contient initialement ${volume} mL. Il est perfusé à ${debit} mL/h depuis ${heures} heure(s), sans interruption. Quel volume reste-t-il ?`,
        volume - debit * heures,
        "mL",
        0,
        "Volume restant = volume initial − (débit × durée)",
        "Calcule d'abord le volume déjà perfusé.",
        [
          `Volume perfusé : ${debit} × ${heures} = ${debit * heures} mL`,
          `${volume} − ${debit * heures}`,
        ]
      );
    },
  },

  {
    id: "intermittente",
    nom: "Perfusion intermittente",
    niveau: 3,
    generer: () => {
      const volume = choisir([50, 100, 150, 250]);
      const minutes = choisir([15, 30, 45, 60, 90]);

      return creerExercice(
        `Une préparation IV fictive possède un volume final de ${volume} mL. Le scénario prévoit son administration en ${minutes} minutes. Quel débit théorique correspond à cette durée ?`,
        (volume * 60) / minutes,
        "mL/h",
        1,
        "Débit = volume × 60 ÷ durée en minutes",
        "La pompe exprime le débit en mL/h.",
        [
          `Volume : ${volume} mL`,
          `Durée : ${minutes} minutes`,
          `(${volume} × 60) ÷ ${minutes}`,
        ]
      );
    },
  },

  {
    id: "verification-dose",
    nom: "Vérification d'une dose maximale",
    niveau: 3,
    generer: () => {
      const poids = entier(10, 30);
      const minimum = choisir([5, 10, 15]);
      const maximum = minimum * 2;
      const doseMax = poids * maximum;
      const prescrite = choisir([
        poids * minimum,
        doseMax,
        doseMax + 50,
      ]);

      const interpretation =
        prescrite > doseMax
          ? "La dose du scénario dépasse la limite maximale fournie et nécessite une clarification."
          : "La dose du scénario se situe dans l'intervalle fourni. Cela ne suffit pas à confirmer sa sécurité clinique.";

      return creerExercice(
        `Dans un cas fictif, le poids est de ${poids} kg. L'intervalle pédagogique fourni est de ${minimum} à ${maximum} mg/kg/dose. Une dose de ${prescrite} mg est inscrite. Calcule d'abord la dose maximale selon cet intervalle.`,
        doseMax,
        "mg/dose",
        0,
        "Dose maximale = poids × limite supérieure",
        "Utilise la valeur supérieure de l'intervalle.",
        [
          `Dose minimale : ${poids} × ${minimum} = ${poids * minimum} mg`,
          `Dose maximale : ${poids} × ${maximum} = ${doseMax} mg`,
          `Dose inscrite : ${prescrite} mg`,
          interpretation,
        ]
      );
    },
  },

  {
    id: "pediatrie",
    nom: "Calculs pédiatriques à plusieurs étapes",
    niveau: 4,
    generer: () => {
      const poids = entier(8, 30);
      const doseKgJour = choisir([15, 20, 30, 40]);
      const prises = choisir([2, 3, 4]);
      const concentration = choisir([25, 50, 100]);

      const doseJour = poids * doseKgJour;
      const dosePrise = doseJour / prises;

      return creerExercice(
        `Dans un scénario pédiatrique fictif, un enfant pèse ${poids} kg. La posologie de l'exercice est de ${doseKgJour} mg/kg/jour répartis en ${prises} doses égales. La solution contient ${concentration} mg/mL. Calcule le volume par dose.`,
        dosePrise / concentration,
        "mL/dose",
        2,
        "Volume = poids × mg/kg/jour ÷ nombre de doses ÷ concentration",
        "Calcule la dose quotidienne, puis la dose par prise.",
        [
          `Dose quotidienne : ${poids} × ${doseKgJour} = ${doseJour} mg`,
          `Dose par prise : ${doseJour} ÷ ${prises} mg`,
          `Volume : (${doseJour} ÷ ${prises}) ÷ ${concentration}`,
        ]
      );
    },
  },

  {
    id: "mcg-kg-min",
    nom: "Perfusions en mcg/kg/min",
    niveau: 4,
    generer: () => {
      const poids = choisir([50, 60, 70, 75, 80, 90]);
      const dose = choisir([0.05, 0.1, 0.2, 0.5]);
      const concentration = choisir([16, 32, 40, 80]);

      const mcgMinute = poids * dose;
      const mcgHeure = mcgMinute * 60;

      return creerExercice(
        `Dans un exercice mathématique de perfusion complexe, le poids fictif est de ${poids} kg et le débit de dose demandé est de ${format(dose)} mcg/kg/min. La concentration fournie est de ${concentration} mcg/mL. Calcule le débit volumique.`,
        mcgHeure / concentration,
        "mL/h",
        2,
        "mL/h = dose × poids × 60 ÷ concentration",
        "Passe des mcg/kg/min aux mcg/h, puis aux mL/h.",
        [
          `${format(dose)} × ${poids} = ${format(mcgMinute)} mcg/min`,
          `${format(mcgMinute)} × 60 = ${format(mcgHeure)} mcg/h`,
          `${format(mcgHeure)} ÷ ${concentration}`,
        ]
      );
    },
  },

  {
    id: "unites-heure",
    nom: "Perfusions en unités/h",
    niveau: 4,
    generer: () => {
      const volume = choisir([100, 250, 500]);
      const concentration = choisir([50, 100, 200]);
      const total = volume * concentration;
      const dose = choisir([500, 750, 1000, 1250]);

      return creerExercice(
        `Une solution fictive contient ${total} unités dans un volume final de ${volume} mL. Le scénario indique un débit de dose de ${dose} unités/h. Quel débit volumique correspond à cette quantité ?`,
        dose / concentration,
        "mL/h",
        2,
        "Débit = unités/h ÷ concentration en unités/mL",
        "Calcule la concentration du sac avant le débit.",
        [
          `${total} ÷ ${volume} = ${concentration} unités/mL`,
          `Débit de dose : ${dose} unités/h`,
          `${dose} ÷ ${concentration}`,
        ]
      );
    },
  },

  {
    id: "reconstitution-dilution",
    nom: "Reconstitution et dilution",
    niveau: 4,
    generer: () => {
      const quantite = choisir([500, 1000, 2000]);
      const volume = choisir([5, 10, 20]);
      const fraction = choisir([0.25, 0.5, 0.75]);

      const dose = quantite * fraction;
      const preleve = dose / (quantite / volume);
      const volumeFinal = choisir([50, 100]);

      return creerExercice(
        `Une fiole fictive contient ${quantite} mg. Après reconstitution, le volume final de la fiole est de ${volume} mL. Une quantité de ${format(dose)} mg est prélevée et doit être diluée jusqu'à un volume final de ${volumeFinal} mL. Quel volume de diluant doit être ajouté dans cet exercice ?`,
        volumeFinal - preleve,
        "mL",
        2,
        "Volume de diluant = volume final − volume prélevé",
        "Calcule le volume de médicament avant de calculer le diluant.",
        [
          `Concentration : ${quantite} ÷ ${volume} = ${format(quantite / volume)} mg/mL`,
          `Volume prélevé : ${format(dose)} ÷ ${format(quantite / volume)} = ${format(preleve)} mL`,
          `${volumeFinal} − ${format(preleve)}`,
        ]
      );
    },
  },

  {
    id: "surface-corporelle",
    nom: "Surface corporelle",
    niveau: 4,
    generer: () => {
      const poids = choisir([45, 50, 60, 70, 80]);
      const taille = choisir([150, 155, 160, 170, 180]);

      const surface = Math.sqrt((taille * poids) / 3600);

      return creerExercice(
        `Une personne fictive mesure ${taille} cm et pèse ${poids} kg. Calcule sa surface corporelle selon la formule de Mosteller.`,
        surface,
        "m²",
        2,
        "SC = √[(taille en cm × poids en kg) ÷ 3600]",
        "Multiplie la taille par le poids, divise par 3600, puis calcule la racine carrée.",
        [
          `${taille} × ${poids} = ${taille * poids}`,
          `${taille * poids} ÷ 3600`,
          `Racine carrée du résultat`,
        ]
      );
    },
  },

  {
    id: "debit-complexe",
    nom: "Débit avec conversions multiples",
    niveau: 4,
    generer: () => {
      const poidsKg = choisir([50, 60, 70, 80]);
      const poidsLb = poidsKg * 2.2;
      const dose = choisir([0.1, 0.2, 0.5, 1]);
      const quantiteMg = choisir([4, 8, 16]);
      const volume = choisir([100, 250]);

      const concentration = (quantiteMg * 1000) / volume;
      const resultat = (dose * poidsKg * 60) / concentration;

      return creerExercice(
        `Dans un exercice de perfusion, le poids fictif est de ${format(poidsLb)} lb. Le scénario demande ${format(dose)} mcg/kg/min. La solution contient ${quantiteMg} mg dans ${volume} mL. Utilise 1 kg = 2,2 lb et calcule le débit en mL/h.`,
        resultat,
        "mL/h",
        2,
        "Débit = dose × poids en kg × 60 ÷ concentration en mcg/mL",
        "Il faut convertir les livres en kg et les mg en mcg.",
        [
          `Poids : ${format(poidsLb)} ÷ 2,2 = ${poidsKg} kg`,
          `${quantiteMg} mg = ${quantiteMg * 1000} mcg`,
          `Concentration : ${quantiteMg * 1000} ÷ ${volume} = ${format(concentration)} mcg/mL`,
          `(${format(dose)} × ${poidsKg} × 60) ÷ ${format(concentration)}`,
        ]
      );
    },
  },
];

// ======================================================
// NIVEAUX
// ======================================================

const niveaux = [
  {
    id: 1 as Niveau,
    nom: "Débutant",
    description: "Conversions et calculs de base",
    icon: GraduationCap,
    couleur: "bg-emerald-50 text-emerald-700",
  },
  {
    id: 2 as Niveau,
    nom: "Intermédiaire",
    description: "Doses, préparations et concentrations",
    icon: Syringe,
    couleur: "bg-amber-50 text-amber-700",
  },
  {
    id: 3 as Niveau,
    nom: "Avancé",
    description: "Perfusions et calculs de débit",
    icon: Droplets,
    couleur: "bg-violet-50 text-violet-700",
  },
  {
    id: 4 as Niveau,
    nom: "Expert",
    description: "Calculs cliniques à plusieurs étapes",
    icon: Brain,
    couleur: "bg-pink-50 text-pink-700",
  },
];

// ======================================================
// SIMULATEUR DE GOUTTES
// ======================================================

function SimulateurGouttes() {
  const [debit, setDebit] = useState(40);
  const [temps, setTemps] = useState(0);

  const [statut, setStatut] = useState<
    "pret" | "actif" | "termine" | "interrompu"
  >("pret");

  const [gouttesCompte, setGouttesCompte] = useState(0);
  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);

  const actif = statut === "actif";
  const termine = statut === "termine";

  useEffect(() => {
    if (!actif) return;

    const debut = performance.now();

    const interval = window.setInterval(() => {
      const ecoule = (performance.now() - debut) / 1000;

      setTemps(Math.min(15, ecoule));

      if (ecoule >= 15) {
        setStatut("termine");
      }
    }, 25);

    const visibilite = () => {
      if (document.hidden) {
        setStatut("interrompu");
      }
    };

    document.addEventListener("visibilitychange", visibilite);

    return () => {
      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        visibilite
      );
    };
  }, [actif, debit]);

  const commencer = () => {
    setDebit(choisir([32, 40, 48, 60, 72]));
    setTemps(0);
    setGouttesCompte(0);
    setReponse("");
    setCorrige(false);
    setStatut("actif");
  };

  const reinitialiser = () => {
    setStatut("pret");
    setTemps(0);
    setGouttesCompte(0);
    setReponse("");
    setCorrige(false);
  };

  const periode = 60 / debit;
  const phase = (temps % periode) / periode;

  const goutteVisible =
    actif && phase >= 0.1 && phase < 0.7;

  const positionGoutte =
    100 + ((phase - 0.1) / 0.6) * 115;

  const bonneReponse = lireNombre(reponse) === debit;

  return (
    <section className="rounded-[36px] border border-white/80 bg-white/85 p-5 shadow-xl shadow-violet-100 md:p-8">

      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100">
          <Droplets className="h-7 w-7 text-violet-800" />
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-violet-700">
            Laboratoire virtuel
          </p>

          <h2 className="mt-1 text-2xl font-black text-slate-950">
            Compter les gouttes
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Observe la chambre compte-gouttes pendant 15 secondes,
            puis calcule le débit par minute.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">

        <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-b from-violet-50 via-white to-pink-50 p-4">

          <svg
            viewBox="0 0 300 300"
            className="mx-auto h-[300px] w-full"
            role="img"
            aria-label="Simulation animée d'une chambre compte-gouttes"
          >
            <defs>
              <linearGradient id="tube">
                <stop offset="0%" stopColor="#ddd6fe" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#c4b5fd" />
              </linearGradient>
            </defs>

            <path
              d="M150 0 V44"
              stroke="#a78bfa"
              strokeWidth="9"
              fill="none"
            />

            <rect
              x="108"
              y="40"
              width="84"
              height="26"
              rx="7"
              fill="#c4b5fd"
            />

            <rect
              x="105"
              y="65"
              width="90"
              height="180"
              rx="24"
              fill="url(#tube)"
              stroke="#a78bfa"
              strokeWidth="2"
            />

            <path
              d="M150 67 V93"
              stroke="#a78bfa"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <path
              d="M111 220 Q150 215 189 220 V224 Q189 239 174 239 H126 Q111 239 111 224 Z"
              fill="#a78bfa"
              opacity="0.65"
            />

            {goutteVisible && (
              <path
                d="M0 -9 Q-9 2 -6 7 Q0 14 6 7 Q9 2 0 -9"
                fill="#7c3aed"
                transform={`translate(150 ${positionGoutte})`}
              />
            )}

            <path
              d="M150 245 V300"
              stroke="#a78bfa"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M196 126 H224"
              stroke="#94a3b8"
              strokeDasharray="4 4"
            />

            <text
              x="229"
              y="122"
              fontSize="10"
              fill="#64748b"
            >
              Chambre
            </text>

            <text
              x="229"
              y="136"
              fontSize="10"
              fill="#64748b"
            >
              compte-
            </text>

            <text
              x="229"
              y="150"
              fontSize="10"
              fill="#64748b"
            >
              gouttes
            </text>
          </svg>

          <p className="text-center text-xs font-bold uppercase tracking-widest text-violet-500">
            Simulation pédagogique
          </p>

        </div>

        <div>

          <div className="grid grid-cols-2 gap-3">

            <div className="rounded-3xl bg-violet-50 p-5">

              <Clock className="h-5 w-5 text-violet-700" />

              <p className="mt-3 text-xs font-bold text-slate-500">
                Temps restant
              </p>

              <p className="mt-1 text-3xl font-black text-violet-800">
                {Math.max(0, Math.ceil(15 - temps))} s
              </p>

            </div>

            <div className="rounded-3xl bg-pink-50 p-5">

              <Droplets className="h-5 w-5 text-pink-700" />

              <p className="mt-3 text-xs font-bold text-slate-500">
                Gouttes comptées
              </p>

              <p className="mt-1 text-3xl font-black text-pink-700">
                {gouttesCompte}
              </p>

            </div>

          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-violet-100">

            <div
              className="h-full rounded-full bg-violet-700"
              style={{ width: `${(temps / 15) * 100}%` }}
            />

          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">

            <button
              type="button"
              disabled={actif}
              onClick={commencer}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-800 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-violet-900 disabled:opacity-40"
            >
              <Play className="h-4 w-4" />
              Commencer
            </button>

            <button
              type="button"
              disabled={!actif}
              onClick={() => setGouttesCompte((n) => n + 1)}
              className="rounded-2xl bg-pink-100 px-4 py-3 text-sm font-extrabold text-pink-800 transition hover:bg-pink-200 disabled:opacity-40"
            >
              + 1 goutte
            </button>

          </div>

          <button
            type="button"
            onClick={reinitialiser}
            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-violet-700"
          >
            <RefreshCw className="h-4 w-4" />
            Recommencer
          </button>

          {actif && (
            <p className="mt-4 rounded-2xl bg-violet-50 p-3 text-sm font-semibold text-violet-800">
              Clique sur + 1 goutte chaque fois qu'une goutte tombe.
            </p>
          )}

          {statut === "interrompu" && (
            <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-800">
              La simulation a été interrompue lorsque tu as quitté
              la page. Recommence pour obtenir un comptage valide.
            </p>
          )}

          {termine && (
            <div className="mt-5 rounded-3xl border border-violet-100 bg-violet-50 p-5">

              <p className="font-black text-slate-900">
                Quel est le débit par minute ?
              </p>

              <div className="mt-3 flex items-center gap-2">

                <input
                  value={reponse}
                  onChange={(e) => setReponse(e.target.value)}
                  disabled={corrige}
                  inputMode="decimal"
                  placeholder="Ta réponse"
                  aria-label="Débit en gouttes par minute"
                  className="min-w-0 flex-1 rounded-xl border border-violet-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-violet-300"
                />

                <span className="text-sm font-bold text-violet-800">
                  gouttes/min
                </span>

              </div>

              {!corrige && (
                <button
                  type="button"
                  disabled={!Number.isFinite(lireNombre(reponse))}
                  onClick={() => setCorrige(true)}
                  className="mt-3 w-full rounded-xl bg-violet-800 px-4 py-3 font-bold text-white disabled:opacity-40"
                >
                  Vérifier ma réponse
                </button>
              )}

              {corrige && (
                <div
                  className={`mt-4 rounded-2xl p-4 ${
                    bonneReponse
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-50 text-red-800"
                  }`}
                >

                  <p className="font-black">
                    {bonneReponse
                      ? "Excellent travail !"
                      : "Vérifions ensemble ton calcul."}
                  </p>

                  <p className="mt-2 text-sm leading-6">
                    La simulation contenait {debit / 4} gouttes
                    pendant 15 secondes.
                  </p>

                  <p className="mt-2 font-bold">
                    {debit / 4} × 4 = {debit} gouttes/min
                  </p>

                  <p className="mt-2 text-xs">
                    Tu as compté {gouttesCompte} goutte(s).
                  </p>

                  <p className="mt-2 text-xs leading-5">
                    Dans la pratique clinique, respecte la méthode
                    de comptage et les procédures de ton milieu.
                  </p>

                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </section>
  );
}

// ======================================================
// PAGE PRINCIPALE
// ======================================================

export default function CalculsPage() {
  const [niveau, setNiveau] = useState<Niveau>(1);
  const [categorie, setCategorie] = useState("mixte");

  const [mode, setMode] = useState<"exercices" | "gouttes">(
    "exercices"
  );

  const [exercice, setExercice] = useState<Exercice | null>(
    null
  );

  const [categorieActive, setCategorieActive] = useState("");

  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);
  const [indice, setIndice] = useState(false);

  const [total, setTotal] = useState(0);
  const [bonnesReponses, setBonnesReponses] = useState(0);

  const [stats, setStats] = useState<
    Record<string, { total: number; bonnes: number }>
  >({});

  const categoriesDisponibles = categories.filter(
    (item) => item.niveau === niveau
  );

  const precision =
    total > 0
      ? Math.round((bonnesReponses / total) * 100)
      : 0;

  const reponseNumerique = lireNombre(reponse);

  const bonneReponse =
    exercice !== null &&
    Number.isFinite(reponseNumerique) &&
    Math.abs(reponseNumerique - exercice.reponse) < 0.00000001;

  // NOUVEL EXERCICE

  const nouvelExercice = (
    niveauChoisi: Niveau,
    categorieChoisie: string
  ) => {
    const disponibles = categories.filter(
      (item) =>
        item.niveau === niveauChoisi &&
        (
          categorieChoisie === "mixte" ||
          item.id === categorieChoisie
        )
    );

    if (disponibles.length === 0) return;

    const selection = choisir(disponibles);

    setExercice(selection.generer());
    setCategorieActive(selection.id);
    setReponse("");
    setCorrige(false);
    setIndice(false);
  };

  useEffect(() => {
    const selection = choisir(
      categories.filter((item) => item.niveau === 1)
    );

    setExercice(selection.generer());
    setCategorieActive(selection.id);
  }, []);

  const changerNiveau = (nouveauNiveau: Niveau) => {
    setNiveau(nouveauNiveau);
    setCategorie("mixte");

    nouvelExercice(nouveauNiveau, "mixte");
  };

  const changerCategorie = (nouvelleCategorie: string) => {
    setCategorie(nouvelleCategorie);

    nouvelExercice(niveau, nouvelleCategorie);
  };

  const validerReponse = () => {
    if (
      !exercice ||
      corrige ||
      !Number.isFinite(reponseNumerique)
    ) {
      return;
    }

    setCorrige(true);
    setTotal((n) => n + 1);

    if (bonneReponse) {
      setBonnesReponses((n) => n + 1);
    }

    setStats((anciennesStats) => {
      const ancienne = anciennesStats[categorieActive] || {
        total: 0,
        bonnes: 0,
      };

      return {
        ...anciennesStats,
        [categorieActive]: {
          total: ancienne.total + 1,
          bonnes: ancienne.bonnes + (bonneReponse ? 1 : 0),
        },
      };
    });
  };

  const nomCategorie =
    categories.find(
      (item) => item.id === categorieActive
    )?.nom || "Calcul de médicaments";

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8fd] text-slate-900">

      <section className="relative mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">

        <div className="pointer-events-none absolute -right-40 top-0 h-[380px] w-[380px] rounded-full bg-violet-200/50 blur-3xl" />

        <div className="pointer-events-none absolute -left-40 bottom-20 h-[340px] w-[340px] rounded-full bg-pink-100/70 blur-3xl" />

        <div className="relative z-10">

          <a
            href="/"
            className="text-sm font-bold text-violet-700 transition hover:text-violet-950"
          >
            ← Retour à l'accueil
          </a>

          {/* EN-TÊTE */}

          <section className="mt-6 rounded-[36px] border border-white/80 bg-white/75 p-6 shadow-sm backdrop-blur md:p-10">

            <div className="inline-flex items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700">

              <Calculator className="h-4 w-4" />

              Laboratoire de calculs

            </div>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl md:text-6xl">

              Repère{" "}

              <span className="bg-gradient-to-r from-violet-700 via-purple-500 to-pink-400 bg-clip-text text-transparent">

                Calculs

              </span>

            </h1>

            <div className="mt-4 h-px w-48 bg-gradient-to-r from-violet-300 via-pink-200 to-transparent" />

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">

              Développe ta confiance en calculs de médicaments,
              du premier comprimé aux perfusions complexes.
              Entraîne-toi à ton rythme avec des exercices
              renouvelables et des corrections détaillées.

            </p>

            <div className="mt-6 flex flex-wrap gap-2">

              {[
                "4 niveaux",
                `${categories.length} catégories`,
                "Exercices illimités",
                "Corrections détaillées",
              ].map((texte) => (

                <span
                  key={texte}
                  className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-xs font-bold text-violet-800"
                >
                  <CheckCircle className="h-4 w-4" />
                  {texte}
                </span>

              ))}

            </div>

          </section>


<div className="mt-6 rounded-[32px] border border-violet-100 bg-gradient-to-br from-violet-100 via-white to-pink-50 p-6 shadow-sm md:p-8">

  <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

    <div>

      <p className="text-xs font-extrabold uppercase tracking-widest text-violet-700">
        Mode examen
      </p>

      <h2 className="mt-2 text-2xl font-black text-slate-950">
        Prête à tester tes connaissances ?
      </h2>

      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
        Mets-toi au défi avec un examen pratique de 10,
        20 ou 30 questions et découvre les notions
        que tu dois retravailler.
      </p>

    </div>

    <a
      href="/calculs/examen"
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-violet-800 px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-900"
    >
      Commencer un examen →
    </a>

  </div>

</div>

          {/* NAVIGATION */}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">

            <button
              type="button"
              onClick={() => setMode("exercices")}
              className={`flex items-center justify-center gap-3 rounded-3xl p-5 font-extrabold transition ${
                mode === "exercices"
                  ? "bg-violet-800 text-white shadow-lg shadow-violet-200"
                  : "border border-violet-100 bg-white text-violet-800 hover:bg-violet-50"
              }`}
            >

              <Calculator className="h-5 w-5" />

              Exercices de calcul

            </button>

          
            <a
  href="/calculs/simulateur"
  className="flex items-center justify-center gap-3 rounded-3xl border border-violet-100 bg-white p-5 font-extrabold text-violet-800 transition hover:bg-violet-50"
>
  <Syringe className="h-5 w-5" />

  Laboratoire virtuel

  <ArrowRight className="h-4 w-4" />
</a>

            

          </div>

          {mode === "gouttes" ? (

            <div className="mt-6">
              <SimulateurGouttes />
            </div>

          ) : (

            <>

              {/* NIVEAUX */}

              <section className="mt-8">

                <h2 className="text-2xl font-black text-slate-950">
                  Choisis ton niveau
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Commence par les bases ou relève un nouveau défi.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">

                  {niveaux.map((item) => {
                    const Icone = item.icon;

                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() =>
                          changerNiveau(item.id)
                        }
                        className={`rounded-[28px] border p-4 text-left transition md:p-6 ${
                          niveau === item.id
                            ? "border-violet-400 bg-white shadow-lg shadow-violet-100 ring-2 ring-violet-200"
                            : "border-white bg-white/75 hover:border-violet-200"
                        }`}
                      >

                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.couleur}`}
                        >

                          <Icone className="h-6 w-6" />

                        </div>

                        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-slate-400">

                          Niveau {item.id}

                        </p>

                        <p className="mt-1 text-lg font-black text-slate-950">

                          {item.nom}

                        </p>

                        <p className="mt-2 text-xs leading-5 text-slate-500">

                          {item.description}

                        </p>

                      </button>
                    );
                  })}

                </div>

              </section>

              {/* EXERCICE ET STATISTIQUES */}

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">

                <section className="rounded-[36px] border border-white/80 bg-white/85 p-5 shadow-xl shadow-violet-100 md:p-8">

                  <div className="flex items-center gap-3">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100">

                      <BookOpen className="h-6 w-6 text-violet-800" />

                    </div>

                    <div>

                      <h2 className="text-2xl font-black text-slate-950">

                        À toi de jouer !

                      </h2>

                      <p className="mt-1 text-sm text-slate-500">

                        Exerce ton raisonnement mathématique.

                      </p>

                    </div>

                  </div>

                  {/* CHOIX DE CATÉGORIE */}

                  <label
                    htmlFor="categorie"
                    className="mt-6 block text-xs font-extrabold uppercase tracking-widest text-violet-700"
                  >

                    Catégorie d'exercices

                  </label>

                  <select
                    id="categorie"
                    value={categorie}
                    onChange={(e) =>
                      changerCategorie(e.target.value)
                    }
                    className="mt-2 w-full rounded-2xl border border-violet-100 bg-white p-4 text-sm font-semibold text-slate-700 outline-none focus:ring-4 focus:ring-violet-100"
                  >

                    <option value="mixte">
                      Toutes les catégories de ce niveau
                    </option>

                    {categoriesDisponibles.map((item) => (

                      <option key={item.id} value={item.id}>
                        {item.nom}
                      </option>

                    ))}

                  </select>

                  {/* QUESTION */}

                  {exercice && (

                    <div className="mt-6 rounded-[30px] bg-gradient-to-br from-violet-50 via-white to-pink-50 p-5 md:p-7">

                      <div className="flex flex-wrap items-center justify-between gap-2">

                        <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-extrabold text-violet-800">

                          {nomCategorie}

                        </span>

                        <span className="text-xs font-semibold text-slate-400">

                          Exercice {total + (corrige ? 0 : 1)}

                        </span>

                      </div>

                      <p className="mt-6 text-lg font-bold leading-8 text-slate-900 md:text-xl">

                        {exercice.question}

                      </p>

                      <p className="mt-4 text-xs font-medium leading-5 text-slate-500">

                        {exercice.decimales === 0
                          ? "Arrondis ta réponse à l'entier le plus proche."
                          : exercice.decimales === 1
                            ? "Arrondis ta réponse à une décimale."
                            : `Arrondis ta réponse à ${exercice.decimales} décimales.`}

                        {" "}Ne fais l'arrondissement qu'à la fin du calcul.

                      </p>

                      {/* RÉPONSE */}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          validerReponse();
                        }}
                        className="mt-6"
                      >

                        <label
                          htmlFor="reponse"
                          className="text-sm font-extrabold text-slate-700"
                        >

                          Ta réponse

                        </label>

                        <div className="mt-2 flex flex-wrap items-center gap-3">

                          <input
                            id="reponse"
                            value={reponse}
                            onChange={(e) =>
                              setReponse(e.target.value)
                            }
                            disabled={corrige}
                            inputMode="decimal"
                            autoComplete="off"
                            placeholder="Ex. 2,5"
                            className="min-w-0 flex-1 rounded-2xl border border-violet-200 bg-white px-5 py-4 text-xl font-black text-violet-900 outline-none focus:ring-4 focus:ring-violet-100 disabled:bg-slate-50"
                          />

                          <span className="rounded-xl bg-white px-3 py-3 text-sm font-bold text-violet-800">

                            {exercice.unite}

                          </span>

                        </div>

                        {!corrige && (

                          <button
                            type="submit"
                            disabled={
                              !Number.isFinite(reponseNumerique)
                            }
                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-800 px-6 py-4 font-extrabold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-900 disabled:cursor-not-allowed disabled:opacity-40"
                          >

                            Valider ma réponse

                            <ArrowRight className="h-5 w-5" />

                          </button>

                        )}

                      </form>

                      {/* INDICE */}

                      {!corrige && (

                        <>

                          <button
                            type="button"
                            onClick={() => setIndice(!indice)}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-violet-700 transition hover:text-violet-950"
                          >

                            <Lightbulb className="h-4 w-4" />

                            {indice
                              ? "Masquer l'indice"
                              : "J'ai besoin d'un indice"}

                          </button>

                          {indice && (

                            <div className="mt-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">

                              <p className="text-sm font-bold text-amber-800">

                                Petit coup de pouce

                              </p>

                              <p className="mt-2 text-sm leading-6 text-amber-900">

                                {exercice.indice}

                              </p>

                            </div>

                          )}

                        </>

                      )}

                      {/* CORRECTION */}

                      {corrige && (

                        <div
                          aria-live="polite"
                          className="mt-6"
                        >

                          <div
                            className={`rounded-3xl p-5 ${
                              bonneReponse
                                ? "bg-emerald-50 text-emerald-800"
                                : "bg-red-50 text-red-800"
                            }`}
                          >

                            <div className="flex items-center gap-2">

                              {bonneReponse ? (

                                <CheckCircle className="h-6 w-6" />

                              ) : (

                                <XCircle className="h-6 w-6" />

                              )}

                              <p className="text-lg font-black">

                                {bonneReponse
                                  ? "Excellente réponse !"
                                  : "Pas tout à fait !"}

                              </p>

                            </div>

                            <p className="mt-2 text-sm">

                              {bonneReponse
                                ? "Tu maîtrises bien ce calcul."
                                : "Prends le temps de comprendre la démarche."}

                            </p>

                            <p className="mt-4 text-xs font-bold uppercase tracking-widest">

                              Réponse attendue

                            </p>

                            <p className="mt-2 text-3xl font-black">

                              {format(exercice.reponse)}{" "}
                              {exercice.unite}

                            </p>

                          </div>

                          <div className="mt-5 rounded-3xl border border-violet-100 bg-white p-5">

                            <p className="flex items-center gap-2 font-black text-violet-800">

                              <Calculator className="h-5 w-5" />

                              Formule à retenir

                            </p>

                            <p className="mt-3 rounded-xl bg-violet-50 p-4 text-sm font-bold leading-6 text-violet-900">

                              {exercice.formule}

                            </p>

                            <h3 className="mt-5 font-black text-slate-900">

                              Démarche de résolution

                            </h3>

                            <div className="mt-4 space-y-3">

                              {exercice.correction.map(
                                (etape, index) => (

                                  <div
                                    key={index}
                                    className="flex items-start gap-3"
                                  >

                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-800">

                                      {index + 1}

                                    </span>

                                    <p className="pt-1 text-sm leading-6 text-slate-600">

                                      {etape}

                                    </p>

                                  </div>

                                )
                              )}

                            </div>

                            <div className="mt-5 rounded-2xl bg-violet-50 p-4">

                              <p className="text-sm font-bold text-violet-800">

                                Résultat final :{" "}
                                {format(exercice.reponse)}{" "}
                                {exercice.unite}

                              </p>

                            </div>

                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              nouvelExercice(niveau, categorie)
                            }
                            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-800 px-6 py-4 font-extrabold text-white transition hover:bg-violet-900"
                          >

                            Exercice suivant

                            <ArrowRight className="h-5 w-5" />

                          </button>

                        </div>

                      )}

                    </div>

                  )}

                  {/* PASSER LA QUESTION */}

                  {!corrige && exercice && (

                    <button
                      type="button"
                      onClick={() =>
                        nouvelExercice(niveau, categorie)
                      }
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-violet-800"
                    >

                      <RefreshCw className="h-4 w-4" />

                      Changer de question

                    </button>

                  )}

                </section>

                {/* COLONNE STATISTIQUES */}

                <aside className="space-y-5">

                  <section className="rounded-[32px] border border-white/80 bg-white/85 p-5 shadow-sm md:p-6">

                    <p className="flex items-center gap-2 text-lg font-black text-slate-950">

                      <Trophy className="h-6 w-6 text-violet-800" />

                      Ma progression

                    </p>

                    <p className="mt-2 text-xs text-slate-500">

                      Statistiques de ta session actuelle.

                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      <div className="rounded-2xl bg-violet-50 p-4">

                        <Calculator className="h-5 w-5 text-violet-700" />

                        <p className="mt-3 text-xs font-bold text-slate-500">

                          Exercices

                        </p>

                        <p className="mt-1 text-3xl font-black text-violet-800">

                          {total}

                        </p>

                      </div>

                      <div className="rounded-2xl bg-emerald-50 p-4">

                        <CheckCircle className="h-5 w-5 text-emerald-700" />

                        <p className="mt-3 text-xs font-bold text-slate-500">

                          Réussis

                        </p>

                        <p className="mt-1 text-3xl font-black text-emerald-700">

                          {bonnesReponses}

                        </p>

                      </div>

                      <div className="rounded-2xl bg-pink-50 p-4">

                        <XCircle className="h-5 w-5 text-pink-700" />

                        <p className="mt-3 text-xs font-bold text-slate-500">

                          À revoir

                        </p>

                        <p className="mt-1 text-3xl font-black text-pink-700">

                          {total - bonnesReponses}

                        </p>

                      </div>

                      <div className="rounded-2xl bg-amber-50 p-4">

                        <Target className="h-5 w-5 text-amber-700" />

                        <p className="mt-3 text-xs font-bold text-slate-500">

                          Précision

                        </p>

                        <p className="mt-1 text-3xl font-black text-amber-700">

                          {total > 0 ? `${precision}%` : "—"}

                        </p>

                      </div>

                    </div>

                    <div className="mt-5 h-3 overflow-hidden rounded-full bg-violet-100">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-700 to-purple-400 transition-all duration-500"
                        style={{
                          width: `${precision}%`,
                        }}
                      />

                    </div>

                    <p className="mt-3 text-xs leading-6 text-slate-500">

                      Continue de pratiquer pour améliorer
                      ta précision et ta confiance.

                    </p>

                  </section>

                  {/* COMPÉTENCES PAR CATÉGORIE */}

                  <section className="rounded-[32px] border border-white/80 bg-white/85 p-5 shadow-sm md:p-6">

                    <h3 className="text-lg font-black text-slate-950">

                      Mes compétences

                    </h3>

                    <div className="mt-5 space-y-5">

                      {categoriesDisponibles.map((item) => {
                        const stat = stats[item.id];

                        const taux =
                          stat && stat.total > 0
                            ? Math.round(
                                (stat.bonnes / stat.total) * 100
                              )
                            : 0;

                        return (

                          <div key={item.id}>

                            <div className="flex items-start justify-between gap-2">

                              <p className="text-xs font-bold text-slate-600">

                                {item.nom}

                              </p>

                              <span className="shrink-0 text-xs font-black text-violet-700">

                                {stat ? `${taux}%` : "—"}

                              </span>

                            </div>

                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-violet-100">

                              <div
                                className={`h-full rounded-full transition-all ${
                                  taux >= 80
                                    ? "bg-emerald-500"
                                    : taux >= 50
                                      ? "bg-violet-600"
                                      : "bg-amber-400"
                                }`}
                                style={{ width: `${taux}%` }}
                              />

                            </div>

                            {stat && (

                              <p className="mt-1 text-[10px] text-slate-400">

                                {stat.bonnes}/{stat.total} réussis

                              </p>

                            )}

                          </div>

                        );
                      })}

                    </div>

                  </section>

                  {/* ASTUCE */}

                  <section className="rounded-[32px] bg-gradient-to-br from-violet-100 via-white to-pink-50 p-6">

                    <p className="flex items-center gap-2 font-black text-violet-800">

                      <Sparkles className="h-5 w-5" />

                      Astuce Repère PTI

                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600">

                      Avant de commencer un calcul, identifie
                      toujours la dose demandée, la concentration
                      disponible et l'unité recherchée.

                      Vérifie ensuite si ton résultat est logique.

                    </p>

                  </section>

                </aside>

              </div>

            </>

          )}

          {/* AVERTISSEMENT ÉDUCATIF */}

          <section className="mt-8 rounded-[28px] border border-violet-100 bg-violet-50 p-5 md:p-6">

            <div className="flex items-start gap-3">

              <ShieldCheck className="h-6 w-6 shrink-0 text-violet-800" />

              <div>

                <p className="font-black text-violet-800">

                  Outil éducatif

                </p>

                <p className="mt-2 text-sm leading-6 text-slate-600">

                  Toutes les situations, concentrations et
                  ordonnances présentées sont fictives et destinées
                  à l'entraînement mathématique.

                  Cet outil ne doit pas être utilisé pour déterminer
                  une dose ou un débit à administrer à un véritable
                  patient. Il ne remplace pas les monographies,
                  les protocoles, les doubles vérifications requises,
                  les normes professionnelles ou le jugement clinique.

                  Les règles d'arrondissement proposées sont propres
                  aux exercices et peuvent différer de celles de ton milieu.

                </p>

                <p className="mt-4 text-xs leading-6 text-slate-500">

                  Références pédagogiques :{" "}

                  <a
                    href="https://www.ncbi.nlm.nih.gov/books/NBK596732/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-violet-800 underline"
                  >
                    Open RN — Nursing Skills, Math Calculations
                  </a>

                  {" · "}

                  <a
                    href="https://openstax.org/books/clinical-nursing-skills/pages/11-2-dosing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-violet-800 underline"
                  >
                    OpenStax — Clinical Nursing Skills
                  </a>

                  {" · "}

                  <a
                    href="https://recursos.opas.org.br/en/tools/body-surface-area"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-violet-800 underline"
                  >
                    OPS — Surface corporelle
                  </a>

                </p>

              </div>

            </div>

          </section>

        </div>

      </section>

    </main>
  );
}
