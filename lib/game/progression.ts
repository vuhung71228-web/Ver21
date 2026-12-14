import { RARITY_ORDER, rarityRank } from "@/lib/game/data/rarity"
import type { OwnedHero, Rarity } from "@/lib/game/types"

export interface HeroProgressionContext {
  clearedStage: number
  accountLevel: number
}

export interface UnsealRequirement {
  clearedStage: number
  accountLevel: number
  heroLevel: number
  skillSum: number
}

export const RARITY_UNLOCK_MILESTONES: Record<Rarity, UnsealRequirement> = {
  common:       { clearedStage: 0,   accountLevel: 1,  heroLevel: 1,  skillSum: 3 },
  rare:         { clearedStage: 0,   accountLevel: 1,  heroLevel: 1,  skillSum: 3 },
  epic:         { clearedStage: 8,   accountLevel: 5,  heroLevel: 8,  skillSum: 3 },
  legendary:    { clearedStage: 20,  accountLevel: 12, heroLevel: 20, skillSum: 6 },
  mythic:       { clearedStage: 40,  accountLevel: 22, heroLevel: 35, skillSum: 9 },
  celestial:    { clearedStage: 65,  accountLevel: 35, heroLevel: 50, skillSum: 12 },
  transcendent: { clearedStage: 85,  accountLevel: 45, heroLevel: 65, skillSum: 13 },
  divine:       { clearedStage: 100, accountLevel: 55, heroLevel: 80, skillSum: 14 },
  primordial:   { clearedStage: 120, accountLevel: 65, heroLevel: 90, skillSum: 15 },
}

/**
 * Reference power baseline per rarity in heroes.ts.
 * Used to normalize high-rarity baseStats when sealed down to a lower effective tier,
 * so a Lv.1 Celestial sealed to Rare matches Rare base stats instead of 21,500 HP.
 */
export const TIER_STAT_SCALE_REF: Record<Rarity, number> = {
  common:       1.00,
  rare:         1.15,
  epic:         1.35,
  legendary:    1.70,
  mythic:       2.60,
  celestial:    4.00,
  transcendent: 5.20,
  divine:       6.80,
  primordial:   8.80,
}

/** Gold multiplier when training higher-rarity heroes */
export const RARITY_TRAIN_GOLD_MULT: Record<Rarity, number> = {
  common:       1.0,
  rare:         1.2,
  epic:         1.5,
  legendary:    2.0,
  mythic:       2.8,
  celestial:    4.0,
  transcendent: 5.0,
  divine:       6.0,
  primordial:   7.5,
}

/** XP requirement multiplier per rarity */
export const RARITY_XP_REQ_MULT: Record<Rarity, number> = {
  common:       1.00,
  rare:         1.15,
  epic:         1.35,
  legendary:    1.65,
  mythic:       2.10,
  celestial:    2.60,
  transcendent: 3.10,
  divine:       3.60,
  primordial:   4.20,
}

/**
 * Maximum hero level allowed by current grind progress.
 * Prevents farming Stage 1 endlessly to overlevel a hero to Lv.80+.
 */
export function getHeroMaxLevel(accountLevel: number, clearedStage: number): number {
  return Math.min(200, Math.max(10, 8 + clearedStage * 2 + Math.floor(accountLevel * 1.5)))
}

export function getHeroSkillSum(hero: OwnedHero): number {
  return (hero.skillLevels ?? [1, 1, 1]).reduce((a, b) => a + b, 0)
}

export interface HeroSealStatus {
  isSealed: boolean
  nativeRarity: Rarity
  effectiveRarity: Rarity
  sealTiers: number
  baseSuppression: number
  nextTier: Rarity | null
  nextReq: UnsealRequirement | null
  current: {
    clearedStage: number
    accountLevel: number
    heroLevel: number
    skillSum: number
  }
}

export function resolveHeroProgressionSeal(
  hero: OwnedHero,
  nativeRarity: Rarity,
  ctx?: HeroProgressionContext,
): HeroSealStatus {
  const skillSum = getHeroSkillSum(hero)
  const nativeIdx = rarityRank(nativeRarity)

  if (!ctx) {
    return {
      isSealed: false,
      nativeRarity,
      effectiveRarity: nativeRarity,
      sealTiers: 0,
      baseSuppression: 1,
      nextTier: null,
      nextReq: null,
      current: {
        clearedStage: 999,
        accountLevel: 999,
        heroLevel: hero.level,
        skillSum,
      },
    }
  }

  // Common and Rare are always unsealed
  if (nativeIdx <= rarityRank("rare")) {
    return {
      isSealed: false,
      nativeRarity,
      effectiveRarity: nativeRarity,
      sealTiers: 0,
      baseSuppression: 1,
      nextTier: null,
      nextReq: null,
      current: {
        clearedStage: ctx.clearedStage,
        accountLevel: ctx.accountLevel,
        heroLevel: hero.level,
        skillSum,
      },
    }
  }

  let effectiveIdx = rarityRank("rare")
  for (let i = rarityRank("epic"); i <= nativeIdx; i++) {
    const tier = RARITY_ORDER[i]
    const req = RARITY_UNLOCK_MILESTONES[tier]
    const ok =
      ctx.clearedStage >= req.clearedStage &&
      ctx.accountLevel >= req.accountLevel &&
      hero.level >= req.heroLevel &&
      skillSum >= req.skillSum
    if (ok) {
      effectiveIdx = i
    } else {
      break
    }
  }

  const effectiveRarity = RARITY_ORDER[effectiveIdx]
  const sealTiers = Math.max(0, nativeIdx - effectiveIdx)
  const isSealed = sealTiers > 0
  const baseSuppression = isSealed
    ? Math.min(1, TIER_STAT_SCALE_REF[effectiveRarity] / TIER_STAT_SCALE_REF[nativeRarity])
    : 1

  const nextTier = isSealed ? RARITY_ORDER[effectiveIdx + 1] : null
  const nextReq = nextTier ? RARITY_UNLOCK_MILESTONES[nextTier] : null

  return {
    isSealed,
    nativeRarity,
    effectiveRarity,
    sealTiers,
    baseSuppression,
    nextTier,
    nextReq,
    current: {
      clearedStage: ctx.clearedStage,
      accountLevel: ctx.accountLevel,
      heroLevel: hero.level,
      skillSum,
    },
  }
}

/**
 * Equipment resonance suppression when equipping an item whose rarity
 * exceeds the hero's currently unsealed effective rarity.
 */
export function resolveEquipmentSuppression(
  itemRarity: Rarity,
  effectiveHeroRarity: Rarity,
): number {
  const itemIdx = rarityRank(itemRarity)
  const heroIdx = rarityRank(effectiveHeroRarity)
  if (itemIdx <= heroIdx) return 1
  return Math.min(1, TIER_STAT_SCALE_REF[effectiveHeroRarity] / TIER_STAT_SCALE_REF[itemRarity])
}

/**
 * Progressive Summon & Dig Gate:
 * - Stage < 10: Mythic & Celestial+ are sealed in the Astral Gate (max Legendary; Legendary itself is still power-sealed until Stage 20)
 * - Stage 10..24: Mythic unlocked in pool, Celestial+ still locked
 * - Stage 25+: All rarities unlocked in pool (still governed by Rarity Power Seal until Stage 40/65+)
 */
export const SUMMON_GATE_STAGE = {
  mythic: 10,
  celestial: 25,
} as const

export function getUnlockedSummonMaxRarity(clearedStage: number): Rarity {
  if (clearedStage >= SUMMON_GATE_STAGE.celestial) return "primordial"
  if (clearedStage >= SUMMON_GATE_STAGE.mythic) return "mythic"
  return "legendary"
}

export function applyBannerGateToRates<T extends string>(
  rates: Record<T, number>,
  maxRarity: Rarity,
): Record<T, number> {
  const maxIdx = rarityRank(maxRarity)
  const out = { ...rates } as Record<string, number>
  let overflow = 0

  for (const key of Object.keys(out)) {
    const idx = RARITY_ORDER.indexOf(key as Rarity)
    if (idx !== -1 && idx > maxIdx && out[key] > 0) {
      overflow += out[key]
      out[key] = 0
    }
  }

  if (overflow > 0) {
    // Redirect locked high-tier probability into Epic (or Rare if Epic missing) so total stays identical
    if ("epic" in out) {
      out["epic"] += overflow
    } else if ("rare" in out) {
      out["rare"] += overflow
    }
  }

  return out as Record<T, number>
}
