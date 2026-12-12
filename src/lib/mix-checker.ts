import type { Pesticide, TankMixResult } from "./types";

const ALKALINE_CHEMICALS = new Set(["Copper Oxychloride", "Sulphur"]);

const ORGANOPHOSPHATES = new Set([
  "Monocrotophos",
  "Chlorpyrifos",
  "Profenofos",
  "Triazophos",
  "Quinalphos",
  "Dimethoate",
  "Malathion",
  "Acephate",
  "Methyl Parathion",
  "Dichlorvos",
]);

const OP_OR_PYRETHROID = new Set([
  ...ORGANOPHOSPHATES,
  "Cypermethrin",
  "Lambda-cyhalothrin",
  "Deltamethrin",
]);

const NON_SPRAY_BAIT_OR_GRANULE = new Set(["Zinc Phosphide", "Phorate"]);

/**
 * Deterministic agronomy compatibility check for 2-chemical tank-mixing queries.
 */
export function checkTankMixCompatibility(
  a: Pesticide,
  b: Pesticide
): TankMixResult {
  const chemicals: [string, string] = [a.name, b.name];

  if (a.banned || b.banned) {
    return {
      chemicals,
      status: "danger",
      title: "Do Not Mix — Banned in India",
      reason: "Do not mix or spray — banned in India.",
    };
  }

  if (
    NON_SPRAY_BAIT_OR_GRANULE.has(a.name) ||
    NON_SPRAY_BAIT_OR_GRANULE.has(b.name)
  ) {
    return {
      chemicals,
      status: "danger",
      title: "Never Mix Bait/Granule With Water",
      reason:
        "Never mix with water or liquid sprays — lethal phosphine gas / granule hazard.",
    };
  }

  const hasAlkaline =
    ALKALINE_CHEMICALS.has(a.name) || ALKALINE_CHEMICALS.has(b.name);
  const hasOpOrPyrethroid =
    OP_OR_PYRETHROID.has(a.name) || OP_OR_PYRETHROID.has(b.name);

  if (hasAlkaline && hasOpOrPyrethroid) {
    return {
      chemicals,
      status: "danger",
      title: "Incompatible — Alkaline Hydrolysis",
      reason:
        "Alkaline hydrolysis degrades insecticide & causes crop burn — spray separately.",
    };
  }

  const hasHerbicide =
    a.category === "Herbicide" || b.category === "Herbicide";
  const hasCropProtection =
    a.category === "Insecticide" ||
    a.category === "Fungicide" ||
    b.category === "Insecticide" ||
    b.category === "Fungicide";

  if (hasHerbicide && hasCropProtection) {
    return {
      chemicals,
      status: "danger",
      title: "Do Not Mix Herbicide With Spray",
      reason:
        "Never mix herbicides with crop-protection sprays — severe crop phytotoxicity.",
    };
  }

  if (ORGANOPHOSPHATES.has(a.name) && ORGANOPHOSPHATES.has(b.name)) {
    return {
      chemicals,
      status: "caution",
      title: "Caution — Double Organophosphate",
      reason:
        "Double organophosphate toxicity — avoid tank-mixing; rotate sprays.",
    };
  }

  return {
    chemicals,
    status: "caution",
    title: "Caution — Jar Test Required",
    reason:
      "Do a small jar test first; check both bottle labels before tank-mixing.",
  };
}
