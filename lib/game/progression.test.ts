import test from "node:test"
import assert from "node:assert/strict"
import { HEROES } from "./data/heroes"
import { ITEMS } from "./data/items"
import { DIG_RATES, HERO_GACHA_RATES, rarityRank } from "./data/rarity"
import { computeHeroStats, xpToNextLevel } from "./engine/combat"
import {
  applyBannerGateToRates,
  getHeroMaxLevel,
  getUnlockedSummonMaxRarity,
  RARITY_TRAIN_GOLD_MULT,
  resolveEquipmentSuppression,
  resolveHeroProgressionSeal,
} from "./progression"
import type { OwnedHero } from "./types"

function makeHero(templateId: string, overrides: Partial<OwnedHero> = {}): OwnedHero {
  return {
    uid: `test_${templateId}`,
    templateId,
    level: 1,
    xp: 0,
    heroSkillPoints: 0,
    skillLevels: [1, 1, 1],
    equipment: {},
    equipmentInvUid: {},
    ...overrides,
  }
}

const rareTpl = HEROES.find((h) => h.rarity === "rare")!
const epicTpl = HEROES.find((h) => h.rarity === "epic")!
const legendaryTpl = HEROES.find((h) => h.rarity === "legendary")!
const mythicTpl = HEROES.find((h) => h.rarity === "mythic")!
const celestialTpl = HEROES.find((h) => h.rarity === "celestial")!

test("Lv.1 Celestial and Mythic heroes are sealed to Rare at Stage 0", () => {
  const earlyCtx = { clearedStage: 0, accountLevel: 1 }
  const cel = makeHero(celestialTpl.id, { level: 1 })
  const myth = makeHero(mythicTpl.id, { level: 1 })
  const rare = makeHero(rareTpl.id, { level: 1 })

  const celSeal = resolveHeroProgressionSeal(cel, "celestial", earlyCtx)
  const mythSeal = resolveHeroProgressionSeal(myth, "mythic", earlyCtx)
  const rareSeal = resolveHeroProgressionSeal(rare, "rare", earlyCtx)

  assert.equal(celSeal.isSealed, true)
  assert.equal(celSeal.effectiveRarity, "rare")
  assert.equal(mythSeal.isSealed, true)
  assert.equal(mythSeal.effectiveRarity, "rare")
  assert.equal(rareSeal.isSealed, false)
  assert.equal(rareSeal.effectiveRarity, "rare")

  const rareStats = computeHeroStats(rare, rareTpl, undefined, earlyCtx)
  const celSealedStats = computeHeroStats(cel, celestialTpl, undefined, earlyCtx)
  const celUnsealedStats = computeHeroStats(cel, celestialTpl)

  // Sealed Lv.1 Celestial must be dramatically weaker than unsealed (~100k+ HP) and near Rare range
  assert.ok(celSealedStats.hp < celUnsealedStats.hp * 0.2, `Expected sealed HP (${celSealedStats.hp}) < 20% of unsealed (${celUnsealedStats.hp})`)
  assert.ok(celSealedStats.hp <= rareStats.hp * 2.2, `Expected sealed Celestial HP (${celSealedStats.hp}) near Rare (${rareStats.hp})`)
  assert.ok(celSealedStats.spd <= 140, `Expected sealed SPD (${celSealedStats.spd}) restrained`)
})

test("Hero progression seal unlocks step-by-step across campaign milestones", () => {
  const cel = makeHero(celestialTpl.id, { level: 1, skillLevels: [1, 1, 1] })

  // Epic milestone: stage 8, acc 5, hero 8, skillSum 3
  assert.equal(
    resolveHeroProgressionSeal({ ...cel, level: 8 }, "celestial", { clearedStage: 8, accountLevel: 5 }).effectiveRarity,
    "epic",
  )

  // Legendary milestone: stage 20, acc 12, hero 20, skillSum 6
  assert.equal(
    resolveHeroProgressionSeal({ ...cel, level: 20, skillLevels: [2, 2, 2] }, "celestial", { clearedStage: 20, accountLevel: 12 }).effectiveRarity,
    "legendary",
  )

  // Mythic milestone: stage 40, acc 22, hero 35, skillSum 9
  assert.equal(
    resolveHeroProgressionSeal({ ...cel, level: 35, skillLevels: [3, 3, 3] }, "celestial", { clearedStage: 40, accountLevel: 22 }).effectiveRarity,
    "mythic",
  )

  // Missing skill investment blocks full Celestial unseal even at stage 65
  const underSkilled = resolveHeroProgressionSeal(
    { ...cel, level: 55, skillLevels: [3, 3, 3] },
    "celestial",
    { clearedStage: 65, accountLevel: 35 },
  )
  assert.equal(underSkilled.effectiveRarity, "mythic")
  assert.equal(underSkilled.isSealed, true)

  // Full Celestial unseal when all 4 pillars meet milestone
  const fullUnsealed = resolveHeroProgressionSeal(
    { ...cel, level: 55, skillLevels: [4, 4, 4] },
    "celestial",
    { clearedStage: 65, accountLevel: 35 },
  )
  assert.equal(fullUnsealed.effectiveRarity, "celestial")
  assert.equal(fullUnsealed.isSealed, false)
})

test("Omitting progression context leaves enemies and uncontextualized lookups unsealed", () => {
  const cel = makeHero(celestialTpl.id, { level: 25 })
  const seal = resolveHeroProgressionSeal(cel, "celestial")
  assert.equal(seal.isSealed, false)
  assert.equal(seal.effectiveRarity, "celestial")
})

test("Level caps, rarity XP requirements, and training gold costs scale with progression", () => {
  assert.equal(getHeroMaxLevel(1, 0), 10)
  assert.ok(getHeroMaxLevel(12, 20) >= 60)

  assert.ok(xpToNextLevel(10, "celestial") > xpToNextLevel(10, "common") * 2)
  assert.ok(RARITY_TRAIN_GOLD_MULT.celestial >= 4)
  assert.ok(RARITY_TRAIN_GOLD_MULT.legendary > RARITY_TRAIN_GOLD_MULT.epic)
})

test("Astral Gate blocks Mythic/Celestial before stages 10 and 25 while preserving rate sum", () => {
  assert.equal(getUnlockedSummonMaxRarity(0), "legendary")
  assert.equal(getUnlockedSummonMaxRarity(9), "legendary")
  assert.equal(getUnlockedSummonMaxRarity(10), "mythic")
  assert.equal(getUnlockedSummonMaxRarity(24), "mythic")
  assert.equal(getUnlockedSummonMaxRarity(25), "primordial")

  const stage0Rates = applyBannerGateToRates(HERO_GACHA_RATES, getUnlockedSummonMaxRarity(0))
  assert.equal(stage0Rates.mythic, 0)
  assert.equal(stage0Rates.celestial, 0)
  assert.ok(stage0Rates.epic > HERO_GACHA_RATES.epic)
  const sumHero = Object.values(stage0Rates).reduce((a, b) => a + b, 0)
  assert.ok(Math.abs(sumHero - Object.values(HERO_GACHA_RATES).reduce((a, b) => a + b, 0)) < 1e-9)

  const stage0Dig = applyBannerGateToRates(DIG_RATES, getUnlockedSummonMaxRarity(0))
  assert.equal(stage0Dig.mythic, 0)
  assert.equal(stage0Dig.celestial, 0)
  assert.equal(stage0Dig.primordial, 0)
  const sumDig = Object.values(stage0Dig).reduce((a, b) => a + b, 0)
  assert.ok(Math.abs(sumDig - Object.values(DIG_RATES).reduce((a, b) => a + b, 0)) < 1e-9)
})

test("Over-tier equipment stats are suppressed when hero effective rarity is lower", () => {
  const celWeapon = ITEMS.find((i) => i.kind === "equip" && i.slot === "weapon" && rarityRank(i.rarity) >= rarityRank("mythic"))
  assert.ok(celWeapon, "Expected a mythic+ weapon in ITEMS")
  assert.ok(resolveEquipmentSuppression(celWeapon!.rarity, "rare") < 0.5)
  assert.equal(resolveEquipmentSuppression("rare", "rare"), 1)

  const ctxEarly = { clearedStage: 0, accountLevel: 1 }
  const ctxLate = { clearedStage: 70, accountLevel: 40 }
  const celBare = makeHero(celestialTpl.id, { level: 50, skillLevels: [4, 4, 4] })
  const celArmed = makeHero(celestialTpl.id, { level: 50, skillLevels: [4, 4, 4], equipment: { weapon: celWeapon!.id } })

  const bareEarly = computeHeroStats(celBare, celestialTpl, undefined, ctxEarly)
  const armedEarly = computeHeroStats(celArmed, celestialTpl, undefined, ctxEarly)
  const bareLate = computeHeroStats(celBare, celestialTpl, undefined, ctxLate)
  const armedLate = computeHeroStats(celArmed, celestialTpl, undefined, ctxLate)

  const gainEarly = (armedEarly.atk - bareEarly.atk) + (armedEarly.mag - bareEarly.mag) + (armedEarly.hp - bareEarly.hp)
  const gainLate = (armedLate.atk - bareLate.atk) + (armedLate.mag - bareLate.mag) + (armedLate.hp - bareLate.hp)
  assert.ok(gainEarly < gainLate, `Expected early over-tier weapon gain (${gainEarly}) < late unsealed gain (${gainLate})`)
})
