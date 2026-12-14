import type { ItemTemplate, Rarity, ShopKind } from "@/lib/game/types"
import { SHOP_RARITY_WEIGHTS } from "@/lib/game/data/rarity"

// ============================================================
// Weapons (atk / mag focused)
// ============================================================
const WEAPONS: ItemTemplate[] = [
  // Common
  { id: "w_shortsword", name: "Đoản Kiếm Sắt", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 20, crit: 7, spd: 3, critDmg: 15 }, description: "Đoản kiếm rèn từ thép thô.", basePrice: 220 },
  { id: "w_woodbow", name: "Cung Gỗ Du", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 11, spd: 7, crit: 3 }, description: "Cung làm từ gỗ du, nhẹ và êm.", basePrice: 220 },
  { id: "w_appstaff", name: "Trượng Học Việc", kind: "equip", slot: "weapon", rarity: "common", stats: { mag: 19, res: 8, crit: 4 }, description: "Trượng dành cho học trò pháp sư.", basePrice: 240 },
  { id: "w_irondagger", name: "Đoản Chủy Thép", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 11, crit: 8, spd: 6 }, description: "Đoản kiếm nhẹ và sắc bén — vũ khí ưa thích của thích khách.", basePrice: 230 },
  { id: "w_woodclub", name: "Chùy Gỗ Sồi", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 26, hp: 100 }, description: "Chùy gỗ sồi nguyên khối — nặng tay.", basePrice: 220 },
  { id: "w_bonewand", name: "Pháp Trượng Bạch Cốt", kind: "equip", slot: "weapon", rarity: "common", stats: { mag: 16, crit: 5 }, description: "Pháp trượng chạm khắc từ xương ma thú cổ.", basePrice: 230 },

  // Rare
  { id: "w_steelblade", name: "Lưỡi Thép Gấp", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 42, crit: 10, spd: 8, critDmg: 15 }, description: "Lưỡi thép cuộn xếp 32 lớp.", basePrice: 800 },
  { id: "w_arcanewand", name: "Tinh Tú Pháp Trượng", kind: "equip", slot: "weapon", rarity: "rare", stats: { mag: 46, crit: 8, critDmg: 12 }, description: "Đầu trượng khảm tinh thể thiên thạch lấp lánh.", basePrice: 800 },
  { id: "w_huntbow", name: "Cung Săn Bạch Liên", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 36, spd: 14, crit: 8 }, description: "Cung của thợ săn cao cấp.", basePrice: 820, passive: { kind: "onHit", status: "bleed", chance: 0.25, value: 0.045, turns: 3, name: "Vết Cắt", description: "25% gây Chảy Máu (4.5% HP/lượt, 3 lượt) khi đánh thường" } },
  { id: "w_flameblade", name: "Lưỡi Hỏa Diệm", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 32, mag: 14 }, description: "Lưỡi kiếm cháy âm ỉ.", basePrice: 820, passive: { kind: "onHit", status: "burn", chance: 0.25, value: 0.045, turns: 2, name: "Bỏng Lửa", description: "25% gây Bỏng (4.5% HP/lượt, 2 lượt) khi đánh thường" } },
  { id: "w_venomtooth", name: "Nanh Độc Đầm Lầy", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 30, crit: 8 }, description: "Răng tẩm độc của Quái Đầm Lầy.", basePrice: 840, passive: { kind: "onHit", status: "poison", chance: 0.25, value: 0.035, turns: 3, name: "Độc Hắc", description: "25% gây Độc (3.5% HP/lượt, 3 lượt) khi đánh thường" } },
  { id: "w_thundermace", name: "Lôi Chùy Phá Quân", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 36, hp: 130 }, description: "Chùy nạm sét, đôi khi giật điện.", basePrice: 850, passive: { kind: "onHit", status: "stun", chance: 0.1, value: 1, turns: 1, name: "Choáng Sét", description: "10% gây Choáng 1 lượt khi đánh thường" } },

  // Epic — statMult thay thế phần lớn flat stat
  { id: "w_dragonfang", name: "Răng Long Tộc", kind: "equip", slot: "weapon", rarity: "epic", stats: { crit: 16, critDmg: 25, lifesteal: 8, spd: 6 }, statMult: { atk: 0.36 }, description: "Răng nanh của Long Tộc cổ — sức mạnh tỉ lệ với khí của người cầm.", basePrice: 2400 },
  { id: "w_voidstaff", name: "Trượng Hư Vô", kind: "equip", slot: "weapon", rarity: "epic", stats: { res: 18, crit: 12, critDmg: 18 }, statMult: { mag: 0.34 }, description: "Đầu trượng nuốt cả ánh sáng — khuếch đại pháp lực tiềm ẩn.", basePrice: 2400 },
  { id: "w_executioner", name: "Đại Đao Đoạt Mệnh", kind: "equip", slot: "weapon", rarity: "epic", stats: { crit: 12, critDmg: 28, spd: 6 }, statMult: { atk: 0.33 }, description: "Đại đao lưỡi rộng — chém theo sức mạnh thực sự của người mang.", basePrice: 2500, passive: { kind: "execute", threshold: 0.32, bonus: 0.65, description: "+65% sát thương lên kẻ địch dưới 32% HP" } },
  { id: "w_frostlance", name: "Giáo Băng Cực", kind: "equip", slot: "weapon", rarity: "epic", stats: { spd: 6 }, statMult: { atk: 0.20, mag: 0.10 }, description: "Đầu giáo phát ra hơi lạnh.", basePrice: 2480, passive: { kind: "onHit", status: "spdDown" as const, chance: 0.25, value: 20, turns: 2, name: "Băng Hàn", description: "25% giảm 20% SPD đối thủ trong 2 lượt" } },
  { id: "w_runehammer", name: "Búa Khắc Văn", kind: "equip", slot: "weapon", rarity: "epic", stats: { def: 24, hp: 280, crit: 12, spd: 6, lifesteal: 6 }, statMult: { atk: 0.35 }, description: "Búa hiệp sĩ phong ấn.", basePrice: 2450, passive: { kind: "onHit", status: "defDown", chance: 0.4, value: 25, turns: 2, name: "Vỡ Giáp", description: "40% phá giáp 25% mục tiêu" } },

  // Legendary — statMult cao hơn, thêm statAmplify
  { id: "w_sunblade", name: "Lưỡi Mặt Trời", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 18, critDmg: 28, lifesteal: 8 }, statMult: { atk: 0.44, mag: 0.12 }, description: "Một mảnh sao đã rơi xuống — toả sáng theo sức mạnh người cầm.", basePrice: 6800, passive: { kind: "onHit", status: "burn", chance: 0.35, value: 0.06, turns: 3, name: "Hỏa Hồn", description: "35% Bỏng 6% HP/lượt × 3" } },
  { id: "w_moonglaive", name: "Liềm Nguyệt Quang", kind: "equip", slot: "weapon", rarity: "legendary", stats: { spd: 16, crit: 18, critDmg: 28 }, statMult: { atk: 0.42 }, description: "Liềm bằng ánh trăng — tốc độ khuếch đại theo bản năng chiến đấu.", basePrice: 6800, passive: { kind: "onHit", status: "bleed", chance: 0.45, value: 0.055, turns: 3, name: "Trăng Cứa", description: "45% Chảy Máu 5.5% HP/lượt × 3" } },
  { id: "w_stormcaller", name: "Trượng Hô Bão", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 16, critDmg: 28, spd: 6 }, statMult: { mag: 0.42, atk: 0.10 }, description: "Trượng triệu hồi bão tố.", basePrice: 6800, passive: { kind: "onHit", status: "stun", chance: 0.14, value: 1, turns: 1, name: "Sét Hô", description: "14% Choáng 1 lượt" } },
  { id: "w_sunderaxe", name: "Chiến Phủ Phá Giáp", kind: "equip", slot: "weapon", rarity: "legendary", stats: { def: 32, crit: 18, critDmg: 34, lifesteal: 8, spd: 8 }, statMult: { atk: 0.54 }, description: "Mỗi đòn đánh phá vỡ lớp giáp đối thủ.", basePrice: 7200, passive: { kind: "armorBreak", pct: 0.18, chance: 0.65, description: "65% phá 18% DEF đối thủ khi đánh thường (3 lượt)" } },
  { id: "w_nullblade", name: "Đoạn Giáp Ma Kiếm", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 22, critDmg: 32, spd: 12 }, statMult: { atk: 0.50, mag: 0.20 }, description: "Lưỡi kiếm làm tan chảy giáp bất kỳ.", basePrice: 7500, passive: { kind: "armorBreak", pct: 0.22, chance: 0.65, description: "65% phá 22% DEF/RES đối thủ" } },
  { id: "w_vitalblade", name: "Huyết Mạch Chiến Kiếm", kind: "equip", slot: "weapon", rarity: "legendary", stats: { hp: 380, crit: 16, critDmg: 30, spd: 8 }, statMult: { atk: 0.36 }, description: "Kiếm kết nối sinh lực với sức mạnh — máu nhiều thì đánh mạnh.", basePrice: 7000, passive: { kind: "statAmplify", baseStat: "hp", targetStat: "atk", pct: 0.008, description: "+0.8% HP gốc cộng vào ATK (hero máu nhiều đánh mạnh hơn)" } },

  // Mythic — statMult mạnh
  { id: "w_godreaver", name: "Lưỡi Diệt Thần", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 25, critDmg: 50, lifesteal: 15 }, statMult: { atk: 0.58 }, description: "Đã uống máu của ba vị thần — lớn mạnh theo khí chủ nhân.", basePrice: 18000, passive: { kind: "execute", threshold: 0.35, bonus: 0.8, description: "+80% sát thương dưới 35% HP" } },
  { id: "w_chaosrend", name: "Móng Hỗn Mang", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 26, critDmg: 40, spd: 8 }, statMult: { atk: 0.50, mag: 0.24 }, description: "Móng vuốt từ Hỗn Mang Cổ Đại.", basePrice: 18000, passive: { kind: "onHit", status: "poison", chance: 0.32, value: 0.038, turns: 3, name: "Độc Hỗn Mang", description: "32% Độc 3.8% HP/lượt × 3" } },
  { id: "w_crescentblade", name: "Bán Nguyệt Thánh Đao", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 26, critDmg: 48, spd: 12, lifesteal: 10 }, statMult: { atk: 0.60, mag: 0.24 }, description: "Lưỡi kiếm lớn mạnh theo sức mạnh bẩm sinh của người cầm.", basePrice: 25000, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.05, maxStacks: 12, description: "+5% ATK gốc mỗi lượt (tối đa 12 lần)" } },
  { id: "w_abyssal", name: "Kiếm Vực Thẳm Vô Tận", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 30, critDmg: 54, lifesteal: 16, spd: 12 }, statMult: { atk: 0.64 }, description: "Vũ khí thần thoại cực kì hiếm.", basePrice: 28000, passive: { kind: "armorBreak", pct: 0.28, chance: 0.75, description: "75% phá 28% DEF đối thủ" } },
  { id: "w_paradoxstaff", name: "Trượng Nghịch Đảo Thực Tại", kind: "equip", slot: "weapon", rarity: "mythic", stats: { res: 90, crit: 28, critDmg: 52, spd: 16 }, statMult: { mag: 0.78 }, description: "Trượng phá vỡ quy luật — phòng thủ của ta là vũ khí của ta.", basePrice: 20000, passive: { kind: "statAmplify", baseStat: "res", targetStat: "mag", pct: 0.50, description: "+50% RES gốc cộng vào MAG (xây full-RES để tối đa hoá)" } },

  // Celestial — statMult rất cao
  { id: "w_starforge", name: "Tinh Thần Chú Kiếm", kind: "equip", slot: "weapon", rarity: "celestial", stats: { crit: 38, critDmg: 76, spd: 22, lifesteal: 17 }, statMult: { atk: 0.88, mag: 0.35 }, description: "Vũ khí được rèn ở trung tâm vũ trụ.", basePrice: 60000, passive: { kind: "execute", threshold: 0.35, bonus: 0.72, description: "+72% sát thương dưới 35% HP" } },

  // ── VŨ KHÍ MỚI — Cơ Chế Đặc Biệt ───────────────────────────

  // Epic — statMult
  { id: "w_warbounty", name: "Đao Săn Thưởng", kind: "equip", slot: "weapon", rarity: "epic", stats: { crit: 10, spd: 6 }, statMult: { atk: 0.22 }, description: "Mỗi kẻ địch bị hạ thêm sức mạnh.", basePrice: 2600, passive: { kind: "bounty", goldPerKill: 25, statBonus: "atk", bonusPerKill: 0.06, maxKills: 5, description: "+25 vàng và +6% ATK gốc mỗi khi hạ địch (tối đa 5 lần)" } },
  { id: "w_soulcapacitor", name: "Tụ Hồn Pháp Khí", kind: "equip", slot: "weapon", rarity: "epic", stats: { res: 22, crit: 10, hp: 160 }, statMult: { mag: 0.29 }, description: "Vũ khí kỳ lạ — hấp thụ sát thương nhận vào thành năng lượng.", basePrice: 2550, passive: { kind: "manaShield", dmgToEnergy: 0.2, maxPct: 0.45, description: "20% sát thương nhận về chuyển thành năng lượng (tối đa 45% HP/trận)" } },

  // Legendary — statMult
  { id: "w_voidmirror", name: "Gương Hư Không", kind: "equip", slot: "weapon", rarity: "legendary", stats: { res: 30, crit: 14, eva: 10 }, statMult: { mag: 0.40 }, description: "Gương phản chiếu cả phép và vật lý.", basePrice: 7000, passive: { kind: "mirrorShield", reflectMag: 0.16, reflectPhys: 0.08, description: "Phản 16% sát thương phép và 8% vật lý" } },
  { id: "w_headhunter", name: "Đại Đao Đoạt Thủ", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 20, critDmg: 40, lifesteal: 10, spd: 12 }, statMult: { atk: 0.52 }, description: "Đại đao của thợ săn tiền thưởng khét tiếng.", basePrice: 7500, passive: { kind: "bounty", goldPerKill: 60, statBonus: "crit", bonusPerKill: 4, maxKills: 7, description: "+60 vàng và +4% Crit vĩnh viễn mỗi khi hạ địch (tối đa 7 lần)" } },

  // Mythic — statMult
  { id: "w_voidabsorber", name: "Kiếm Hút Hư Không", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 32, critDmg: 54, lifesteal: 16, spd: 12 }, statMult: { atk: 0.64, mag: 0.25 }, description: "Vũ khí huyền năng hút năng lượng từ mọi đòn tấn công nhận vào.", basePrice: 20000, passive: { kind: "manaShield", dmgToEnergy: 0.25, maxPct: 0.8, description: "25% sát thương nhận về → năng lượng (tối đa 80% HP mỗi trận)" } },
  { id: "w_reflectionstaff", name: "Kính Ảnh Thánh Trượng", kind: "equip", slot: "weapon", rarity: "mythic", stats: { res: 65, crit: 26, critDmg: 48, spd: 12 }, statMult: { mag: 0.64 }, description: "Trượng của Đại Pháp Sư Gương — phản chiếu cả vũ trụ.", basePrice: 22000, passive: { kind: "mirrorShield", reflectMag: 0.28, reflectPhys: 0.16, description: "Phản 28% phép và 16% vật lý" } },

  // Celestial — statMult
  { id: "w_godslayer", name: "Kiếm Tru Thần Thiên Cổ", kind: "equip", slot: "weapon", rarity: "celestial", stats: { crit: 42, critDmg: 85, lifesteal: 20, spd: 24 }, statMult: { atk: 0.96, mag: 0.35 }, description: "Được rèn riêng để giết thần.", basePrice: 65000, passive: { kind: "bounty", goldPerKill: 150, statBonus: "atk", bonusPerKill: 0.08, description: "+150 vàng và +8% ATK gốc mỗi khi hạ địch" } },

  // Transcendent — statMult cao (vượt Celestial 0.80–0.94)
  { id: "w_souldrain", name: "Lưỡi Hút Hồn Vô Tận", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 40, critDmg: 68, lifesteal: 18, spd: 18 }, statMult: { atk: 0.96, mag: 0.35 }, description: "Lưỡi kiếm hút cạn linh hồn.", basePrice: 108000, passive: { kind: "soulDrain", energySteal: 8, statSteal: "atk", stealPct: 0.03, description: "Mỗi đòn đánh: cướp 8 năng lượng + 3% ATK từ kẻ địch" } },
  { id: "w_chainlightning", name: "Thần Sét Liên Hoàn", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 48, critDmg: 82, spd: 32, lifesteal: 16 }, statMult: { atk: 1.22, mag: 0.55 }, description: "Sét liên hoàn — mỗi đòn đánh truyền điện sang 2 kẻ khác.", basePrice: 115000, passive: { kind: "chainLightning", targets: 2, dmgPct: 0.50, stunChance: 0.24, description: "Đòn đánh truyền 50% sát thương sang 2 kẻ địch khác. 24% stun" } },
  { id: "w_echoblade", name: "Hồi Âm Không Gian Kiếm", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 44, critDmg: 76, spd: 26, lifesteal: 18 }, statMult: { atk: 1.13 }, description: "Đòn chém vang vọng trong không gian.", basePrice: 120000, passive: { kind: "echoStrike", echoPct: 0.55, echoDelay: 1, description: "Sau mỗi đòn đánh thường, cuối lượt sau kẻ địch nhận thêm 55% sát thương" } },

  // Divine — statMult rất cao (vượt Transcendent)
  { id: "w_judgment", name: "Kiếm Phán Xét Vĩnh Hằng", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 52, critDmg: 94, lifesteal: 20, spd: 20 }, statMult: { atk: 1.40, mag: 0.45 }, description: "Kiếm tích tụ năng lượng từng lượt.", basePrice: 210000, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.035, maxStacks: 20, description: "+3.5% ATK gốc mỗi lượt (tối đa 20 lượt = +70% ATK)" } },
  { id: "w_realityfracture", name: "Đao Bẻ Gãy Thực Tại", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 54, critDmg: 98, spd: 30, lifesteal: 22 }, statMult: { atk: 1.48 }, description: "Lưỡi dao rạch toạc không gian.", basePrice: 225000, passive: { kind: "armorBreak", pct: 1.0, chance: 0.25, description: "25% đòn đánh hoàn toàn xuyên thủng mọi DEF/RES (True Damage)" } },
  { id: "w_twinsoul", name: "Song Linh Sát Thần", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 56, critDmg: 106, lifesteal: 24, spd: 22 }, statMult: { atk: 1.46, mag: 0.50 }, description: "Hai linh hồn trong một lưỡi kiếm.", basePrice: 240000, passive: { kind: "echoStrike", echoPct: 0.6, echoDelay: 0, description: "Mỗi lần CRIT: ngay lập tức tạo đòn bóng ma 60% sát thương" } },

  // Primordial — statMult cực cao (vượt Divine)
  { id: "w_worldender", name: "Lưỡi Khai Tận Thế", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 62, critDmg: 124, lifesteal: 26, spd: 32 }, statMult: { atk: 2.04, mag: 0.80 }, description: "Vũ khí nguyên thủy nhất — mỗi 5 lượt xóa sổ một kẻ địch.", basePrice: 520000, passive: { kind: "execute", threshold: 0.42, bonus: 1.35, description: "Kẻ địch dưới 42% HP nhận +135% sát thương. Mỗi 5 lượt: giáng đòn kết liễu lên kẻ địch HP thấp nhất" } },
  { id: "w_omega", name: "Omega Chung Kết Kiếm", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 68, critDmg: 138, lifesteal: 32, spd: 38 }, statMult: { atk: 2.20, mag: 1.00 }, description: "Vũ khí cuối cùng được rèn trước khi vũ trụ khép lại.", basePrice: 580000, passive: { kind: "chainLightning", targets: 3, dmgPct: 0.90, stunChance: 0.40, description: "Mọi đòn đánh lan sang 3 kẻ địch (90% sát thương). 40% stun." } },

  // ── NEW UNIQUE WEAPONS — statMult + cơ chế độc đáo ──────────────────
  // Transcendent
  { id: "w_frenzyblade", name: "Cuồng Đao Bất Diệt", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { spd: 44, crit: 38, critDmg: 58, lifesteal: 14 }, statMult: { atk: 0.94 }, description: "Càng đánh càng nhanh — liên kích vô hạn.", basePrice: 118000, passive: { kind: "frenzySword", spdPerHit: 9, description: "+9 SPD mỗi lần đánh thường (tối đa 360 SPD)." } },
  { id: "w_deathrune", name: "Đao Khắc Tử Thần Ấn", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 48, critDmg: 82, lifesteal: 22, spd: 18 }, statMult: { atk: 1.18 }, description: "Mỗi đòn chém lên kẻ sắp chết đều tích nạp năng lượng vô hạn.", basePrice: 112000, passive: { kind: "deathMark", threshold: 0.42, dmgAmp: 0.95, description: "Kẻ địch dưới 42% HP nhận +95% sát thương, người đánh hồi đầy năng lượng." } },
  { id: "w_bloodoath", name: "Đao Giao Ước Máu", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 40, critDmg: 70, lifesteal: 14, spd: 14 }, statMult: { atk: 1.08, mag: 0.30 }, description: "Đổi máu lấy sức mạnh.", basePrice: 115000, passive: { kind: "bloodPact", hpCostPct: 0.04, dmgBonus: 0.34, description: "-4% HP mỗi lượt. Đổi lấy +34% sát thương cộng dồn (tối đa 3 stacks = +102%)." } },
  { id: "w_stormbolt", name: "Đao Sét Liên Hoàn Thiên Khải", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 48, critDmg: 84, spd: 34, lifesteal: 16 }, statMult: { atk: 1.24, mag: 0.50 }, description: "Mỗi đòn đánh bắn thêm tia sét sang kẻ địch ngẫu nhiên.", basePrice: 110000, passive: { kind: "stormStrike", chainChance: 0.78, dmgDecay: 0.65, description: "78% đòn đánh thường bắn thêm sét sang kẻ địch ngẫu nhiên khác (65% sát thương)." } },
  { id: "w_cursedge", name: "Kiếm Nguyền Cổ Đại", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 46, critDmg: 86, lifesteal: 14, spd: 16 }, statMult: { atk: 1.18 }, description: "Gây sát thương khổng lồ nhưng cũng tự thương chính mình.", basePrice: 116000, passive: { kind: "cursedBlade", selfDmgPct: 0.08, dmgMult: 1.65, description: "×1.65 tổng sát thương. Mỗi đòn tự nhận 8% lượng đó (tối đa 25% HP tối đa)." } },
  { id: "w_souldrain_t", name: "Lưỡi Hút Linh Hồn", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 40, critDmg: 68, lifesteal: 18, spd: 18 }, statMult: { atk: 0.96, mag: 0.35 }, description: "Mỗi nhát chém cướp sức mạnh kẻ địch vĩnh viễn.", basePrice: 108000, passive: { kind: "soulDrain", energySteal: 8, stealPct: 0.03, description: "Mỗi đòn đánh cướp 3% ATK từ kẻ địch + 8 NL (tích lũy đến hết trận)." } },
  // Divine
  { id: "w_divinefrenz", name: "Vô Tận Thần Cuồng Đao", kind: "equip", slot: "weapon", rarity: "divine", stats: { spd: 52, crit: 48, critDmg: 88, lifesteal: 16 }, statMult: { atk: 1.32 }, description: "Phiên bản thần thánh — liên kích vô hạn với tốc độ phi thường.", basePrice: 215000, passive: { kind: "frenzySword", spdPerHit: 10, description: "+10 SPD mỗi lần đánh thường (tối đa 360 SPD)." } },
  { id: "w_timewarpblade", name: "Kiếm Bẻ Cong Thời Gian", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 56, critDmg: 105, spd: 34, lifesteal: 18 }, statMult: { atk: 1.66, mag: 0.50 }, description: "Mỗi kỹ năng sử dụng kéo thời gian đồng đội về phía trước.", basePrice: 228000, passive: { kind: "timeWarp", cdFlatReduction: 2, description: "Sau mỗi kỹ năng (kể cả ult), giảm 2 lượt CD tất cả kỹ năng của đồng đội." } },
  { id: "w_echoblade_divine", name: "Thiên Âm Cộng Hưởng Kiếm", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 54, critDmg: 104, lifesteal: 24, spd: 20 }, statMult: { atk: 1.48 }, description: "Mỗi đòn chém vang vọng ngay lập tức — không thể né tránh.", basePrice: 222000, passive: { kind: "echoStrike", echoPct: 0.75, echoDelay: 0, description: "50% cơ hội lặp lại đòn đánh thường với 75% sát thương (true damage)." } },
  { id: "w_deathrune_divine", name: "Thánh Ấn Đoạt Mệnh Đao", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 54, critDmg: 102, lifesteal: 24, spd: 22 }, statMult: { atk: 1.56 }, description: "Tử Thần Ấn cấp thần thánh — kẻ dưới ngưỡng máu bị nghiền nát.", basePrice: 232000, passive: { kind: "deathMark", threshold: 0.42, dmgAmp: 0.95, description: "Kẻ địch dưới 42% HP nhận +95% sát thương, người đánh hồi đầy năng lượng." } },
  { id: "w_bloodpact_divine", name: "Đao Giao Ước Thần Huyết", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 52, critDmg: 100, lifesteal: 14, spd: 20 }, statMult: { atk: 1.36, mag: 0.45 }, description: "Giao ước bằng sinh mệnh thần thánh — sức mạnh vô biên.", basePrice: 235000, passive: { kind: "bloodPact", hpCostPct: 0.05, dmgBonus: 0.36, description: "-5% HP mỗi lượt. Đổi lấy +36% sát thương cộng dồn (tối đa 3 stacks = +108%)." } },
  // Primordial
  { id: "w_primalfrenzy", name: "Hỗn Mang Nguyên Cuồng Đao", kind: "equip", slot: "weapon", rarity: "primordial", stats: { spd: 68, crit: 62, critDmg: 120, lifesteal: 22 }, statMult: { atk: 1.84 }, description: "Đánh không ngừng cho đến khi kẻ địch tan biến.", basePrice: 560000, passive: { kind: "frenzySword", spdPerHit: 14, description: "+14 SPD mỗi lần đánh thường." } },
  { id: "w_primordialoath", name: "Đao Giao Ước Nguyên Huyết", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 64, critDmg: 128, lifesteal: 16, spd: 26 }, statMult: { atk: 2.02, mag: 0.85 }, description: "Sức mạnh vô biên đổi bằng cái chết chậm.", basePrice: 575000, passive: { kind: "bloodPact", hpCostPct: 0.06, dmgBonus: 0.48, description: "-6% HP mỗi lượt. Đổi lấy +48% sát thương cộng dồn (tối đa 3 stacks = +144%)." } },
  { id: "w_primalstorm", name: "Nguyên Thủy Lôi Đình Đao", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 70, critDmg: 140, spd: 50, lifesteal: 26 }, statMult: { atk: 2.26, mag: 0.95 }, description: "Sét nguyên thủy bắn thẳng vào tim mọi kẻ địch.", basePrice: 565000, passive: { kind: "stormStrike", chainChance: 1.0, dmgDecay: 0.95, description: "Mọi đòn đánh thường luôn bắn thêm sét sang kẻ địch ngẫu nhiên (95% sát thương)." } },

  // ══════════════════════════════════════════════════════════════════════
  // VŨ KHÍ MỚI — CƠ CHẾ ĐỘC ĐÁO + statMult theo role
  // ══════════════════════════════════════════════════════════════════════

  // ── COMMON ────────────────────────────────────────────────────────────
  { id: "w_bruteaxe", name: "Rìu Thiết Phá Xương", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 21, hp: 70 }, description: "Rìu thô sơ rèn từ sắt nặng — đủ sức làm chấn động khớp xương địch.", basePrice: 210, passive: { kind: "onHit", status: "spdDown", chance: 0.25, value: 14, turns: 2, name: "Bầm Tím", description: "25% giảm 14 SPD địch 2 lượt khi đánh thường" } },
  { id: "w_channelwand", name: "Pháp Trượng Tụ Khí", kind: "equip", slot: "weapon", rarity: "common", stats: { mag: 14, res: 9 }, description: "Thân trượng rỗng bên trong — hấp thụ nguyên khí trời đất từng lượt một.", basePrice: 225, passive: { kind: "manaRegen", amount: 8, description: "+8 năng lượng mỗi lượt" } },
  { id: "w_mirrordagger", name: "Dao Gương Ảo Ảnh", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 10, crit: 9, spd: 7 }, description: "Lưỡi dao mài từ mảnh gương ma thuật — phản chiếu điểm yếu kẻ địch.", basePrice: 235, passive: { kind: "onHit", status: "defDown", chance: 0.25, value: 12, turns: 1, name: "Vết Gương", description: "25% giảm 12 DEF địch 1 lượt — tiếp đó đòn crit dễ hơn" } },
  { id: "w_guardsworn", name: "Kiếm Thề Hộ Vệ", kind: "equip", slot: "weapon", rarity: "common", stats: { atk: 6, def: 4, hp: 30 }, description: "Kiếm của lính canh trung thành — từng nhát chém đổi lấy sức sống.", basePrice: 220, passive: { kind: "regen", pct: 0.01, description: "Hồi 1% HP mỗi lượt" } },

  // ── RARE ──────────────────────────────────────────────────────────────
  { id: "w_vitalbreaker", name: "Huyết Chiến Trọng Chùy", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 36, hp: 140 }, description: "Trọng chùy hút sinh khí từ kẻ ngã xuống — chiến binh tự phục hồi qua giao tranh.", basePrice: 815, passive: { kind: "bounty", goldPerKill: 0, statBonus: "hp", bonusPerKill: 100, description: "Mỗi kill: hồi 100 HP ngay lập tức" } },
  { id: "w_resonancebow", name: "Nỏ Cộng Hưởng Cơ Học", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 33, spd: 12, crit: 8 }, description: "Nỏ cơ học tích lũy rung động — càng đánh lâu càng tăng sát thương.", basePrice: 830, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 10, maxStacks: 3, description: "+10 ATK mỗi lượt (tối đa 3 chồng)" } },
  { id: "w_shardstaff", name: "Trượng Phân Mảnh Tinh Thể", kind: "equip", slot: "weapon", rarity: "rare", stats: { mag: 46, crit: 8 }, description: "Đầu trượng gắn tinh thể vỡ — phép thuật phân mảnh sang kẻ địch lân cận.", basePrice: 825, passive: { kind: "chainLightning", targets: 1, dmgPct: 0.4, stunChance: 0.0, description: "30% kỹ năng phép lan thêm 40% sát thương sang 1 địch ngẫu nhiên" } },
  { id: "w_silentedge", name: "Kiếm Bóng Tối Im Lặng", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 30, crit: 9, eva: 8 }, description: "Lưỡi kiếm bọc vải tối — không tiếng động, không dấu vết, chỉ có kết quả.", basePrice: 840, passive: { kind: "deathMark", threshold: 0.99, dmgAmp: 0.35, description: "Khi địch đang mang ≥1 debuff: +35% sát thương cho mọi đòn đánh" } },
  { id: "w_shieldchant", name: "Trượng Khiên Linh Hộ", kind: "equip", slot: "weapon", rarity: "rare", stats: { mag: 26, res: 16, hp: 110 }, description: "Trượng cầu nguyện — mỗi đòn đánh gửi lời hộ trì đến đồng đội đang nguy.", basePrice: 820, passive: { kind: "battleStart", effect: "shield", value: 0.08, turns: 99, description: "Vào trận: tạo khiên 8% HP cho bản thân. 25% khi đánh: tạo thêm khiên 3% HP cho đồng đội HP thấp nhất" } },
  { id: "w_counterfist", name: "Chùy Lò Xo Phản Chấn", kind: "equip", slot: "weapon", rarity: "rare", stats: { atk: 34, def: 18, hp: 110 }, description: "Chùy có cơ cấu lò xo bên trong — đòn tấn công địch kích hoạt cú phản chấn tức thì.", basePrice: 835, passive: { kind: "counterstrike", pct: 0.35, chance: 0.2, description: "20% khi bị tấn công vật lý: phản công tức thì với 35% sát thương nhận về" } },

  // ── EPIC ──────────────────────────────────────────────────────────────
  { id: "w_veteranblade", name: "Đại Kiếm Ký Ức Chiến Trường", kind: "equip", slot: "weapon", rarity: "epic", stats: { def: 18, hp: 280, crit: 12, spd: 6, lifesteal: 6 }, statMult: { atk: 0.33 }, description: "Lưỡi kiếm của cựu chiến binh — ghi nhớ từng trận đánh, từng vết thương.", basePrice: 2460, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.05, maxStacks: 6, description: "+5% ATK gốc mỗi lượt tồn tại (tối đa 6 lần = +30% ATK)" } },
  { id: "w_twinblade", name: "Song Dao Sinh Tử", kind: "equip", slot: "weapon", rarity: "epic", stats: { crit: 12, spd: 6 }, statMult: { atk: 0.20 }, description: "Hai dao từ một thỏi thép — crit một lần, trúng hai lần.", basePrice: 2500, passive: { kind: "echoStrike", echoPct: 0.26, echoDelay: 0, description: "Mỗi lần CRIT: ngay lập tức tung thêm đòn thứ 2 với 26% sát thương" } },
  { id: "w_heatblast", name: "Trượng Viêm Nhật Bộc Phát", kind: "equip", slot: "weapon", rarity: "epic", stats: { crit: 8, res: 12 }, statMult: { mag: 0.27 }, description: "Lõi trượng chứa nhiệt mặt trời — nhiệt độ và phép thuật cộng hưởng.", basePrice: 2510, passive: { kind: "onHit", status: "burn", chance: 0.35, value: 0.05, turns: 2, name: "Nhiệt Cộng Hưởng", description: "35% Bỏng 5%/lượt×2. Khi địch đang Bỏng: phép gây +20% sát thương vào đó" } },
  { id: "w_warlance", name: "Giáo Thần Vệ Trận", kind: "equip", slot: "weapon", rarity: "epic", stats: { def: 18, hp: 240, crit: 10, spd: 6, lifesteal: 4 }, statMult: { atk: 0.25 }, description: "Giáo của vệ thần chiến trận — mỗi đòn đánh che chắn cho đồng đội phía sau.", basePrice: 2470, passive: { kind: "lifeLink", pct: 0.08, description: "Mỗi đòn đánh thường: tạo khiên 8% HP tối đa cho đồng đội HP% thấp nhất (tối đa 1 lần/vòng)" } },
  { id: "w_silentbow", name: "Nỏ Im Lặng Huyết Thệ", kind: "equip", slot: "weapon", rarity: "epic", stats: { spd: 6, crit: 6 }, statMult: { atk: 0.17 }, description: "Mũi tên phủ bùa im lặng — khóa họng kẻ địch trước khi họ kịp hét.", basePrice: 2490, passive: { kind: "onHit", status: "silence", chance: 0.10, value: 1, turns: 1, name: "Im Lặng Huyết", description: "10% gây Silence 1 lượt (địch không thể dùng kỹ năng, chỉ đánh thường)" } },

  // ── LEGENDARY unique ───────────────────────────────────────────────────
  { id: "w_absorbhammer", name: "Chiến Búa Hấp Lực", kind: "equip", slot: "weapon", rarity: "legendary", stats: { def: 30, hp: 420, crit: 12 }, statMult: { atk: 0.47 }, description: "Chiến búa tôi luyện qua hàng nghìn trận chiến — mỗi đòn địch giáng xuống lại tiếp thêm uy lực.", basePrice: 7100, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.04, maxStacks: 8, description: "Mỗi lần bị tấn công: +4% ATK gốc vĩnh viễn (tối đa 8 lần = +32% ATK)" } },
  { id: "w_critstorm", name: "Lôi Kích Tuyệt Mệnh Kiếm", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 24, critDmg: 38, spd: 16 }, statMult: { atk: 0.45 }, description: "Mỗi cú chí mạng tích điện — đủ 3 lần, phóng sét hủy diệt.", basePrice: 7300, passive: { kind: "bounty", goldPerKill: 0, statBonus: "crit", bonusPerKill: 4, description: "Mỗi CRIT liên tiếp: +4 Crit% tạm thời (reset khi không crit). Sau 3 CRIT liên tiếp: giáng 140% ATK sét chuẩn" } },
  { id: "w_yinyang", name: "Trượng Âm Dương Thiên Địa", kind: "equip", slot: "weapon", rarity: "legendary", stats: { crit: 14, critDmg: 26, res: 18, spd: 6 }, statMult: { mag: 0.36 }, description: "Trượng chứa hai nguồn lực đối nghịch — luân phiên Lửa và Băng.", basePrice: 7200, passive: { kind: "onHit", status: "burn", chance: 0.40, value: 0.04, turns: 2, name: "Âm Dương Hoán Đổi", description: "Luân phiên mỗi lượt: [Lửa] 40% Bỏng 4%×2 lượt / [Băng] 16% đóng băng địch 1 lượt" } },
  { id: "w_markerbow", name: "Huyết Ấn Thần Cung", kind: "equip", slot: "weapon", rarity: "legendary", stats: { spd: 14, crit: 16, critDmg: 24 }, statMult: { atk: 0.35 }, description: "Mỗi mũi tên đầu tiên khắc dấu huyết — mũi thứ hai xé toang vết thương.", basePrice: 7400, passive: { kind: "onHit", status: "bleed", chance: 0.32, value: 0.045, turns: 3, name: "Dấu Huyết", description: "32% gây Chảy Máu 4.5%/lượt×3. Đòn vào địch đang Chảy Máu: gây thêm 4% HP tối đa địch" } },
  { id: "w_allywand", name: "Thánh Trượng Đồng Minh", kind: "equip", slot: "weapon", rarity: "legendary", stats: { res: 42, hp: 380, crit: 14, spd: 8 }, statMult: { mag: 0.48 }, description: "Pháp trượng kết nối ý chí cả đội — mỗi kỹ năng đồng đội được thiên khí gia hộ.", basePrice: 7000, passive: { kind: "manaRegen", amount: 20, description: "+20 NL/lượt. Khi BẤT KỲ đồng đội dùng kỹ năng: 30% người đó nhận +25% ATK trong 2 lượt" } },

  // ── MYTHIC unique ───────────────────────────────────────────────────────
  { id: "w_dominionblade", name: "Đại Kiếm Vong Quốc Bá Vương", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 20, critDmg: 40, hp: 350 }, statMult: { atk: 0.48 }, description: "Kiếm của bá vương đã diệt cả vương triều — sức mạnh không cần lý do.", basePrice: 19500, passive: { kind: "autoUlt", energyPerTurn: 17, description: "+17 NL/lượt. Khi đầy NL: tự tung ult" } },
  { id: "w_deathpoint", name: "Dao Tử Huyệt Huyền Khí", kind: "equip", slot: "weapon", rarity: "mythic", stats: { crit: 28, critDmg: 50, spd: 18, lifesteal: 10 }, statMult: { atk: 0.56 }, description: "Điểm chết được khắc trên lưỡi dao — đâm trúng, mọi hồi phục đều vô nghĩa.", basePrice: 19000, passive: { kind: "onHit", status: "poison", chance: 0.14, value: 0.025, turns: 2, name: "Tử Huyệt", description: "14% gây Tử Huyệt 2 lượt: chặn hồi HP (regen, lifesteal, shield vô hiệu) + 2.5% HP/lượt" } },
  { id: "w_piercingbow", name: "Xuyên Phá Thần Cung", kind: "equip", slot: "weapon", rarity: "mythic", stats: { spd: 26, crit: 30, critDmg: 50, lifesteal: 12 }, statMult: { atk: 0.60 }, description: "Mũi tên không biết dừng — xuyên từ đầu đến cuối hàng ngũ địch.", basePrice: 20500, passive: { kind: "chainLightning", targets: 3, dmgPct: 0.7, stunChance: 0.18, description: "Mọi đòn đánh thường xuyên qua địch kế: giảm dần theo 70%, 18% gây Chảy Máu" } },
  { id: "w_soulswap", name: "Trượng Hoán Mệnh Sinh Tử", kind: "equip", slot: "weapon", rarity: "mythic", stats: { res: 70, hp: 900, lifesteal: 16, crit: 24, spd: 12 }, statMult: { mag: 0.78 }, description: "Trượng ký giao ước sinh tử — khi đồng đội ngã xuống, người cầm trượng đứng dậy thay.", basePrice: 19500, passive: { kind: "lifeLink", pct: 0.5, description: "Khi đồng đội chết lần đầu trong trận: truyền sinh lực cứu sống họ (1 lần/trận)" } },

  // ── CELESTIAL unique ────────────────────────────────────────────────────
  { id: "w_earthpulse", name: "Rìu Địa Mạch Thiên Cổ", kind: "equip", slot: "weapon", rarity: "celestial", stats: { def: 45, hp: 800, crit: 42, critDmg: 82, spd: 24, lifesteal: 16 }, statMult: { atk: 0.88 }, description: "Rìu gắn kết với long mạch đất — mỗi nhát chém, cả mặt đất run lên.", basePrice: 62000, passive: { kind: "chainLightning", targets: 3, dmgPct: 0.42, stunChance: 0.18, description: "Mọi đòn đánh thường: lan rung chấn 42% sát thương sang 3 địch. 18% mỗi kẻ bị choáng 1 lượt" } },
  { id: "w_galaxystaff", name: "Trượng Thiên Hà Vô Tận", kind: "equip", slot: "weapon", rarity: "celestial", stats: { crit: 38, critDmg: 74, res: 40, spd: 22 }, statMult: { mag: 0.84 }, description: "Trượng chứa cả thiên hà — mỗi lượt lại sáng rực thêm một ngôi sao.", basePrice: 63000, passive: { kind: "scalingPerTurn", stat: "mag", amountPerTurn: 0.04, maxStacks: 12, description: "+4% MAG gốc/lượt (tối đa 12 lượt = +48% MAG)" } },

  // ── TRANSCENDENT unique — statMult cao ──────────────────────────────────
  { id: "w_painconverter", name: "Kiếm Nghịch Thương Huyết Lực", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { def: 55, hp: 900, crit: 36, critDmg: 64, spd: 14 }, statMult: { atk: 1.05 }, description: "Kiếm của vị thần chịu đựng — mỗi vết thương biến thành đòn phản công mạnh hơn.", basePrice: 110000, passive: { kind: "manaShield", dmgToEnergy: 0.25, maxPct: 0.8, description: "25% sát thương nhận về → tăng ATK và hồi năng lượng (tối đa 80% HP/trận)" } },
  { id: "w_phantomclone", name: "Kiếm Nhân Bản Hư Ảo", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { crit: 46, critDmg: 72, spd: 24, eva: 18 }, statMult: { atk: 1.04 }, description: "Kẻ tấn công hay bóng ma? Cả hai đều thật — và cả hai đều giết.", basePrice: 117000, passive: { kind: "echoStrike", echoPct: 0.8, echoDelay: 0, description: "30% khi đánh: bóng ma xuất hiện tung thêm 80% sát thương" } },
  { id: "w_timereverse", name: "Trượng Nghịch Thời Hỗn Mang", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { res: 85, crit: 38, critDmg: 72, spd: 25 }, statMult: { mag: 1.10 }, description: "Trượng đảo ngược dòng thời gian — địch dùng kỹ năng là địch mất thêm thời gian.", basePrice: 118000, passive: { kind: "timeWarp", cdFlatReduction: 1, description: "Khi địch dùng kỹ năng: 25% tăng +1 CD (+2 CD với ult). Đồng đội giảm 1 CD mỗi khi ta dùng kỹ năng" } },
  { id: "w_delaybow", name: "Định Mệnh Tử Cung", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { spd: 30, crit: 44, critDmg: 74 }, statMult: { atk: 1.06 }, description: "Mũi tên đánh dấu tương lai — 1 lượt sau, số mệnh kẻ địch được chốt.", basePrice: 113000, passive: { kind: "echoStrike", echoPct: 1.15, echoDelay: 1, description: "Mỗi đòn đánh thường: cuối lượt sau địch nhận thêm 115% sát thương đó" } },
  { id: "w_guardretribute", name: "Chiến Búa Vệ Thần Phẫn Nộ", kind: "equip", slot: "weapon", rarity: "transcendent", stats: { def: 85, hp: 1400, crit: 44, critDmg: 76, lifesteal: 16, spd: 16 }, statMult: { atk: 1.22 }, description: "Búa của vị thần bảo hộ — sẵn sàng trừng phạt kẻ tấn công đội hình.", basePrice: 115000, passive: { kind: "counterstrike", pct: 0.70, chance: 0.5, description: "Khi đồng đội nhận ≥20% HP sát thương 1 đòn (50%, 60% ATK) hoặc bản thân bị đánh (30%, 70% ATK): phản kích" } },

  // ── DIVINE unique — statMult rất cao ────────────────────────────────────
  { id: "w_symbioblade", name: "Kiếm Đồng Tâm Hiệp Lực", kind: "equip", slot: "weapon", rarity: "divine", stats: { def: 65, hp: 1100, crit: 52, critDmg: 98, lifesteal: 20, spd: 22 }, statMult: { atk: 1.50 }, description: "Kiếm cộng sinh với linh hồn đội — càng nhiều đồng đội, càng vô địch.", basePrice: 220000, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.06, maxStacks: 3, description: "+6% ATK gốc cho mỗi đồng đội còn sống (tối đa 3 = +18% ATK). Khi đồng đội chết, mất 1 tầng nhưng phản kích 120% ATK lên kẻ giết" } },
  { id: "w_spelleater", name: "Trượng Hút Thần Pháp Lực", kind: "equip", slot: "weapon", rarity: "divine", stats: { res: 95, crit: 48, critDmg: 92, spd: 23, lifesteal: 10 }, statMult: { mag: 1.46 }, description: "Trượng ăn phép thuật — càng bị phép đánh, ta càng mạnh hơn kẻ vừa tấn công.", basePrice: 225000, passive: { kind: "soulDrain", energySteal: 35, stealPct: 0.06, description: "Khi bị phép đánh: hút 35 NL từ kẻ đó + +6% MAG gốc vĩnh viễn (tối đa 6 lần)." } },
  { id: "w_lastbreath", name: "Kiếm Hơi Thở Cuối Cùng", kind: "equip", slot: "weapon", rarity: "divine", stats: { crit: 56, critDmg: 106, spd: 36, lifesteal: 26 }, statMult: { atk: 1.56 }, description: "Lưỡi kiếm sáng nhất khi người cầm sắp tắt — giữa ranh giới sống chết, sức mạnh vô biên.", basePrice: 230000, passive: { kind: "bloodPact", hpCostPct: 0.04, dmgBonus: 1.60, description: "Khi HP < 32%: ×2.6 tổng sát thương. Mỗi lượt tự tiêu hao 4% HP (không thể chết từ hiệu ứng này)." } },
  { id: "w_ultrachain", name: "Quyền Trượng Thiên Phán", kind: "equip", slot: "weapon", rarity: "divine", stats: { res: 105, hp: 1000, crit: 48, critDmg: 94, spd: 25 }, statMult: { mag: 1.48 }, description: "Quyền trượng cộng hưởng mọi tuyệt kỹ — khi một người phát huy sức mạnh tối thượng, cả đội cùng bùng nổ.", basePrice: 228000, passive: { kind: "timeWarp", cdFlatReduction: 2, description: "Khi BẤT KỲ đồng đội tung ult: 40% đồng đội khác giảm 2 CD ult. Khi ta dùng kỹ năng: giảm 2 CD đồng đội" } },

  // ── PRIMORDIAL unique ───────────────────────────────────────────────────
  { id: "w_heartseeker", name: "Huyết Tâm Tuyệt Tình Kiếm", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 64, critDmg: 132, hp: 1600, lifesteal: 30, spd: 32 }, statMult: { atk: 2.12 }, description: "Kiếm không cần lực — nó biết tim địch ở đâu và đâm thẳng vào đó.", basePrice: 555000, passive: { kind: "execute", threshold: 0.43, bonus: 1.40, description: "Địch dưới 43% HP: +140% sát thương. Bỏ qua né tránh." } },
  { id: "w_loopstaff", name: "Trượng Vòng Lặp Vĩnh Hằng", kind: "equip", slot: "weapon", rarity: "primordial", stats: { res: 160, crit: 62, critDmg: 124, spd: 35 }, statMult: { mag: 2.15 }, description: "Trượng nắm giữ bộ nhớ phép thuật — kỹ năng một lần là mãi mãi.", basePrice: 570000, passive: { kind: "autoUlt", energyPerTurn: 35, description: "Sau mỗi kỹ năng: gây thêm 55% sát thương lặp lại sau 2 lượt. +35 NL/lượt và tự động tung ult." } },
  { id: "w_shadowself", name: "Hắc Ảnh Thế Thân Nhận", kind: "equip", slot: "weapon", rarity: "primordial", stats: { crit: 56, critDmg: 114, spd: 32, eva: 20, lifesteal: 20 }, statMult: { atk: 1.68 }, description: "Khi chết, bóng ma đứng dậy — kẻ địch phải giết ta hai lần.", basePrice: 568000, passive: { kind: "battleStart", effect: "shield", value: 0.25, turns: 99, description: "Vào trận: khiên 25% HP. Khi về 0 HP lần đầu: hồi sinh với 35% HP, đầy NL và +30% ATK." } },
]

// ============================================================
// Armors (hp / def / res focused)
// ============================================================
const ARMORS: ItemTemplate[] = [
  // Common
  { id: "a_clothrobe", name: "Áo Choàng Vải", kind: "equip", slot: "armor", rarity: "common", stats: { hp: 110, def: 12, res: 10 }, description: "Áo choàng vải dày.", basePrice: 220 },
  { id: "a_leather", name: "Giáp Da Sói", kind: "equip", slot: "armor", rarity: "common", stats: { hp: 125, def: 18 }, description: "Da sói được phơi khô.", basePrice: 220 },
  { id: "a_studded", name: "Giáp Đinh Sắt", kind: "equip", slot: "armor", rarity: "common", stats: { hp: 110, def: 14, eva: 5 }, description: "Da gắn đinh sắt — chống đâm.", basePrice: 230 },
  { id: "a_apprenticerobe", name: "Áo Học Sĩ", kind: "equip", slot: "armor", rarity: "common", stats: { hp: 105, res: 18, mag: 8 }, description: "Áo của pháp sư tập sự.", basePrice: 230 },
  { id: "a_huntervest", name: "Áo Giáp Thợ Săn", kind: "equip", slot: "armor", rarity: "common", stats: { hp: 100, def: 10, spd: 8 }, description: "Áo giáp da nhẹ giúp thợ săn di chuyển linh hoạt.", basePrice: 230 },

  // Rare
  { id: "a_chain", name: "Giáp Xích Sắt", kind: "equip", slot: "armor", rarity: "rare", stats: { hp: 330, def: 40, res: 22 }, description: "Lưới xích thép.", basePrice: 800 },
  { id: "a_silkrobe", name: "Áo Tơ Pháp Sư", kind: "equip", slot: "armor", rarity: "rare", stats: { hp: 290, res: 44, def: 18, mag: 20 }, description: "Áo dệt từ tơ pháp linh.", basePrice: 800 },
  { id: "a_brigandine", name: "Giáp Lữ Khách", kind: "equip", slot: "armor", rarity: "rare", stats: { hp: 255, def: 32, spd: 6 }, description: "Giáp da bọc thép, linh hoạt.", basePrice: 820, passive: { kind: "regen", pct: 0.012, description: "Hồi 1.2% HP mỗi lượt" } },
  { id: "a_thornmail", name: "Giáp Gai", kind: "equip", slot: "armor", rarity: "rare", stats: { hp: 260, def: 33 }, description: "Giáp lưng có gai.", basePrice: 820, passive: { kind: "thorns", pct: 0.12, description: "Phản 12% sát thương vật lý nhận về kẻ tấn công" } },

  // Epic — statMult
  { id: "a_plate", name: "Giáp Tấm Hiệp Sĩ", kind: "equip", slot: "armor", rarity: "epic", stats: {}, statMult: { hp: 0.58, def: 0.58, res: 0.40 }, description: "Bộ giáp đã chặn nghìn nhát chém — bảo vệ tỉ lệ với sức bền bẩm sinh của người mặc.", basePrice: 2400 },
  { id: "a_arcanevest", name: "Áo Phù Văn Cổ", kind: "equip", slot: "armor", rarity: "epic", stats: { crit: 8 }, statMult: { hp: 0.20, res: 0.26, mag: 0.14 }, description: "Áo khắc bùa bảo hộ.", basePrice: 2400, passive: { kind: "battleStart", effect: "shield", value: 0.10, turns: 99, description: "Vào trận tạo khiên 10% HP tối đa" } },
  { id: "a_phoenixmail", name: "Giáp Lửa Phượng", kind: "equip", slot: "armor", rarity: "epic", stats: { lifesteal: 4 }, statMult: { hp: 0.16, def: 0.16, res: 0.12 }, description: "Giáp dệt lông phượng hoàng.", basePrice: 2450, passive: { kind: "regen", pct: 0.010, description: "Hồi 1.0% HP mỗi lượt" } },
  { id: "a_obsidianplate", name: "Giáp Hắc Diệu", kind: "equip", slot: "armor", rarity: "epic", stats: { def: 20 }, statMult: { hp: 0.36, def: 0.42, res: 0.24 }, description: "Giáp đá đen — phản đòn.", basePrice: 2450, passive: { kind: "thorns", pct: 0.28, description: "Phản 28% sát thương vật lý" } },

  // Legendary — statMult + statAmplify
  { id: "a_dragonscale", name: "Giáp Vảy Rồng", kind: "equip", slot: "armor", rarity: "legendary", stats: { lifesteal: 4 }, statMult: { hp: 0.34, def: 0.36, res: 0.24 }, description: "Vảy rồng tự hồi — bảo vệ tăng theo sức sống của người mặc.", basePrice: 6800, passive: { kind: "regen", pct: 0.016, description: "Hồi 1.6% HP mỗi lượt" } },
  { id: "a_eternalbastion", name: "Giáp Trường Tồn", kind: "equip", slot: "armor", rarity: "legendary", stats: {}, statMult: { hp: 0.38, def: 0.38, res: 0.30 }, description: "Khiên hộ thân của các vương cổ.", basePrice: 6800, passive: { kind: "battleStart", effect: "shield", value: 0.15, turns: 99, description: "Vào trận tạo khiên 15% HP tối đa" } },
  { id: "a_thornedaegis", name: "Aegis Gai Thép", kind: "equip", slot: "armor", rarity: "legendary", stats: {}, statMult: { hp: 0.42, def: 0.46, res: 0.30 }, description: "Khiên đầy gai sắc.", basePrice: 6800, passive: { kind: "thorns", pct: 0.28, description: "Phản 28% sát thương vật lý" } },
  { id: "a_ironfortress", name: "Giáp Thiết Lũy", kind: "equip", slot: "armor", rarity: "legendary", stats: { def: 40 }, statMult: { hp: 0.58, def: 0.58 }, description: "Giáp nặng như pháo đài — lớp giáp sắt bảo vệ ngay cả nội tạng.", basePrice: 7000, passive: { kind: "statAmplify", baseStat: "def", targetStat: "hp", pct: 7.5, description: "+750% DEF gốc cộng vào HP (càng nhiều giáp càng nhiều máu)" } },

  // Mythic — statMult mạnh
  { id: "a_voidplate", name: "Giáp Hư Không", kind: "equip", slot: "armor", rarity: "mythic", stats: { eva: 14 }, statMult: { hp: 0.56, def: 0.56, res: 0.48 }, description: "Mặc giáp này như đứng giữa hai thực tại.", basePrice: 18000, passive: { kind: "regen", pct: 0.011, description: "Hồi 1.1% HP mỗi lượt" } },
  { id: "a_dawnward", name: "Giáp Bình Minh", kind: "equip", slot: "armor", rarity: "mythic", stats: { lifesteal: 10 }, statMult: { hp: 0.62, def: 0.60, res: 0.56 }, description: "Giáp ánh bình minh.", basePrice: 18000, passive: { kind: "battleStart", effect: "shield", value: 0.32, turns: 99, description: "Vào trận tạo khiên 32% HP tối đa" } },

  // Legendary — counterstrike / lifeLink
  { id: "a_mirrorplate", name: "Giáp Gương Phản Hồn", kind: "equip", slot: "armor", rarity: "legendary", stats: { lifesteal: 8 }, statMult: { hp: 0.44, def: 0.46, res: 0.32 }, description: "Giáp ma thuật — mỗi đòn tấn công đều có thể phản lại.", basePrice: 7200, passive: { kind: "counterstrike", pct: 0.4, chance: 0.45, description: "45% phản đòn 40% sát thương vật lý nhận về" } },
  { id: "a_soulshield", name: "Giáp Linh Hồn Bất Diệt", kind: "equip", slot: "armor", rarity: "legendary", stats: { hp: 500 }, statMult: { hp: 0.52, def: 0.46, res: 0.44 }, description: "Linh hồn của kẻ chết làm giáp.", basePrice: 7500, passive: { kind: "lifeLink", pct: 0.18, description: "Khi thành viên đồng đội chết, hồi 18% HP tối đa" } },
  // Mythic — counterstrike + scalingPerTurn
  { id: "a_vengeful", name: "Thần Giáp Phục Thù", kind: "equip", slot: "armor", rarity: "mythic", stats: { eva: 12 }, statMult: { hp: 0.76, def: 0.74, res: 0.62 }, description: "Thần giáp tàn khốc — mọi đòn đánh vào đều bị trả đũa gấp bội.", basePrice: 20000, passive: { kind: "counterstrike", pct: 0.6, chance: 0.6, description: "60% phản đòn 60% sát thương nhận về — cả ma thuật" } },
  { id: "a_chronoplate", name: "Giáp Thời Gian Vĩnh Hằng", kind: "equip", slot: "armor", rarity: "mythic", stats: { hp: 500 }, statMult: { hp: 0.92, def: 0.90, res: 0.80 }, description: "Mỗi lượt giáp này ngày càng mạnh hơn.", basePrice: 22000, passive: { kind: "scalingPerTurn", stat: "def", amountPerTurn: 0.05, maxStacks: 15, description: "+5% DEF gốc mỗi lượt (tối đa 15 lần = +75% DEF)" } },
  // Celestial
  { id: "a_celestial", name: "Áo Thiên Quang", kind: "equip", slot: "armor", rarity: "celestial", stats: { spd: 18, lifesteal: 10 }, statMult: { hp: 0.72, def: 0.68, res: 0.64 }, description: "Dệt từ ánh sao đầu tiên.", basePrice: 60000, passive: { kind: "regen", pct: 0.016, description: "Hồi 1.6% HP mỗi lượt" } },

  // Epic — Mirror Reflect Armor
  { id: "a_phantom_wrap", name: "Giáp Huyễn Bào", kind: "equip", slot: "armor", rarity: "epic", stats: { eva: 18 }, statMult: { hp: 0.30, def: 0.30, res: 0.40 }, description: "Giáp dệt từ sương ma — kháng pháp biến thành giáp vật lý.", basePrice: 2500, passive: { kind: "statAmplify", baseStat: "res", targetStat: "def", pct: 0.35, description: "+35% RES gốc cộng vào DEF (build full-kháng pháp = bền cả hai loại đòn)" } },

  // Legendary — Mana Shield Armor
  { id: "a_soulweave", name: "Áo Dệt Linh Hồn", kind: "equip", slot: "armor", rarity: "legendary", stats: { eva: 14 }, statMult: { hp: 0.54, res: 0.62, def: 0.44, mag: 0.24 }, description: "Áo của đại pháp sư — hấp thụ mọi sát thương vào năng lượng thần bí.", basePrice: 7200, passive: { kind: "manaShield", dmgToEnergy: 0.25, maxPct: 0.6, description: "25% mỗi sát thương nhận → năng lượng (tối đa 60% HP/trận)" } },

  // Mythic — Full Mirror Armor
  { id: "a_prismatic", name: "Giáp Lăng Kính Vạn Chiều", kind: "equip", slot: "armor", rarity: "mythic", stats: { eva: 20 }, statMult: { hp: 0.76, def: 0.72, res: 0.68 }, description: "Giáp phản chiếu mọi sát thương — cả ma thuật lẫn vũ lực.", basePrice: 21000, passive: { kind: "mirrorShield", reflectMag: 0.4, reflectPhys: 0.3, description: "Phản 40% phép và 30% vật lý. Khi phản sát thương lớn, có 35% làm choáng kẻ tấn công" } },

  // Transcendent — statMult 1.22+ (vượt Celestial 0.72)
  { id: "a_ironwrath", name: "Giáp Thịnh Nộ Sắt Thần", kind: "equip", slot: "armor", rarity: "transcendent", stats: { eva: 16, lifesteal: 10 }, statMult: { hp: 1.24, def: 1.16, res: 1.02 }, description: "Giáp của thần chiến tranh — càng bị đánh càng nguy hiểm hơn.", basePrice: 105000, passive: { kind: "scalingPerTurn", stat: "def", amountPerTurn: 0.035, maxStacks: 15, description: "Mỗi lượt +3.5% DEF gốc (tối đa 15 lần = +52.5% DEF). Gai phản 25% vật lý" } },
  { id: "a_lifeanchor", name: "Giáp Neo Sinh Mệnh", kind: "equip", slot: "armor", rarity: "transcendent", stats: { lifesteal: 14 }, statMult: { hp: 1.22, def: 1.12, res: 1.04 }, description: "Neo chặt linh hồn vào thể xác — một lần trong trận sống sót thay vì bị hạ gục.", basePrice: 112000, passive: { kind: "battleStart", effect: "shield", value: 0.35, turns: 99, description: "Vào trận tạo khiên 35% HP. KHI CHẾT LẦN ĐẦU: sống với 20% HP thay vì bị hạ (1 lần/trận)" } },

  // Divine — statMult rất cao
  { id: "a_fortress", name: "Thần Giáp Bất Diệt", kind: "equip", slot: "armor", rarity: "divine", stats: { spd: -15 }, statMult: { hp: 1.78, def: 1.68, res: 1.54 }, description: "Pháo đài di động — bất bại nhưng chậm chạp.", basePrice: 215000, passive: { kind: "thorns", pct: 0.35, description: "Phản 35% mọi sát thương. Giảm 20% sát thương nhận vào. SPD -15" } },
  { id: "a_soulbond", name: "Giáp Liên Kết Linh Hồn", kind: "equip", slot: "armor", rarity: "divine", stats: { lifesteal: 18 }, statMult: { hp: 1.96, def: 1.85, res: 1.72 }, description: "Giáp kết nối tâm hồn — khi đồng đội sắp chết, người mang giáp đỡ đòn thay.", basePrice: 230000, passive: { kind: "lifeLink", pct: 0.4, description: "Khi đồng đội dưới 25% HP, tự động đỡ 70% sát thương cho họ. Khi đồng đội chết, hồi 40% HP" } },

  // Primordial — statMult cực cao
  { id: "a_nullplate", name: "Giáp Hủy Diệt Nguyên Thủy", kind: "equip", slot: "armor", rarity: "primordial", stats: { eva: 28, lifesteal: 24 }, statMult: { hp: 2.35, def: 2.10, res: 2.00 }, description: "Giáp trước khi khái niệm 'sát thương' tồn tại — mọi debuff bị lật ngược.", basePrice: 530000, passive: { kind: "mirrorShield", reflectMag: 0.55, reflectPhys: 0.45, description: "Phản 55% phép và 45% vật lý. 50% hấp thụ debuff biến thành +8% ATK/MAG (tối đa 10 lần). Regen 4% HP/lượt" } },
]

// ============================================================
// Trinkets (jewelry)
// ============================================================
const TRINKETS: ItemTemplate[] = [
  // Common
  { id: "t_amulet", name: "Bùa May Mắn", kind: "equip", slot: "trinket", rarity: "common", stats: { crit: 4, eva: 3, atk: 2 }, description: "Một chiếc bùa nhỏ.", basePrice: 240 },
  { id: "t_copperring", name: "Nhẫn Đồng", kind: "equip", slot: "trinket", rarity: "common", stats: { atk: 7, hp: 45 }, description: "Nhẫn đồng đơn giản.", basePrice: 220 },
  { id: "t_ironpendant", name: "Mặt Dây Sắt", kind: "equip", slot: "trinket", rarity: "common", stats: { def: 10, res: 10, hp: 70 }, description: "Mặt dây bảo hộ.", basePrice: 230 },
  { id: "t_silverearring", name: "Khuyên Bạc", kind: "equip", slot: "trinket", rarity: "common", stats: { mag: 11, acc: 5 }, description: "Khuyên bạc tinh tế.", basePrice: 240 },
  { id: "t_runicstone", name: "Đá Khắc Rune", kind: "equip", slot: "trinket", rarity: "common", stats: { mag: 9, hp: 40 }, description: "Đá nhỏ khắc văn cổ.", basePrice: 240 },

  // Rare
  { id: "t_focusring", name: "Nhẫn Tập Trung", kind: "equip", slot: "trinket", rarity: "rare", stats: { mag: 28, acc: 10, crit: 6 }, description: "Đá trung tâm phát sáng yếu.", basePrice: 800 },
  { id: "t_bloodband", name: "Vòng Huyết Mạch", kind: "equip", slot: "trinket", rarity: "rare", stats: { atk: 28, lifesteal: 9, hp: 60 }, description: "Vòng tay tẩm huyết.", basePrice: 820 },
  { id: "t_swiftband", name: "Vòng Phong Linh", kind: "equip", slot: "trinket", rarity: "rare", stats: { atk: 22, spd: 18, eva: 10 }, description: "Vòng tay nhẹ tựa lông.", basePrice: 820 },
  { id: "t_warpendant", name: "Mặt Dây Chiến Trận", kind: "equip", slot: "trinket", rarity: "rare", stats: { atk: 22, def: 14, hp: 100 }, description: "Mặt dây của lính veteran.", basePrice: 820, passive: { kind: "battleStart", effect: "atkUp", value: 18, turns: 3, description: "Vào trận +18% ATK trong 3 lượt" } },

  // Epic — statMult
  { id: "t_swiftcloak", name: "Khuyên Phong", kind: "equip", slot: "trinket", rarity: "epic", stats: { eva: 10, crit: 8 }, statMult: { spd: 0.16, atk: 0.10 }, description: "Khuyên tai biến gió thành cánh — tốc độ thực sự xuất phát từ bản năng.", basePrice: 2400 },
  { id: "t_manaprism", name: "Lăng Kính Pháp Lực", kind: "equip", slot: "trinket", rarity: "epic", stats: { res: 26, crit: 12 }, statMult: { mag: 0.35 }, description: "Lăng kính tích trữ pháp lực — khuếch đại khả năng phép thuật tiềm ẩn.", basePrice: 2400, passive: { kind: "manaRegen", amount: 16, description: "+16 năng lượng mỗi lượt" } },
  { id: "t_bloodgem", name: "Huyết Ngọc Bảo Thạch", kind: "equip", slot: "trinket", rarity: "epic", stats: { lifesteal: 14, crit: 10, critDmg: 18, spd: 4 }, statMult: { atk: 0.26 }, description: "Viên hồng ngọc rỉ máu — sức tấn công tăng theo khí tiềm ẩn của người mang.", basePrice: 2450 },
  { id: "t_guardianbrooch", name: "Huy Hiệu Vệ Thần", kind: "equip", slot: "trinket", rarity: "epic", stats: { def: 15, crit: 8 }, statMult: { hp: 0.20, def: 0.14, res: 0.14, atk: 0.20 }, description: "Huy hiệu hộ mệnh của cận vệ hoàng gia.", basePrice: 2450, passive: { kind: "battleStart", effect: "shield", value: 0.18, turns: 99, description: "Vào trận tạo khiên 18% HP" } },

  // Legendary — statMult + statAmplify
  { id: "t_phoenixfeather", name: "Lông Phượng Hoàng", kind: "equip", slot: "trinket", rarity: "legendary", stats: { lifesteal: 10, crit: 12 }, statMult: { hp: 0.24, mag: 0.34 }, description: "Một sợi lông từ phượng hoàng.", basePrice: 6800, passive: { kind: "regen", pct: 0.018, description: "Hồi 1.8% HP mỗi lượt" } },
  { id: "t_dragoneye", name: "Mắt Rồng Cổ", kind: "equip", slot: "trinket", rarity: "legendary", stats: { crit: 26, critDmg: 42, spd: 14 }, statMult: { atk: 0.48, mag: 0.24 }, description: "Mắt long tộc — nhìn thấu yếu điểm.", basePrice: 6800, passive: { kind: "execute", threshold: 0.30, bonus: 0.70, description: "+70% sát thương dưới 30% HP" } },
  { id: "t_stormcrown", name: "Vương Miện Phong Bão", kind: "equip", slot: "trinket", rarity: "legendary", stats: { crit: 18, eva: 14 }, statMult: { spd: 0.32, atk: 0.24 }, description: "Miện làm từ tia chớp tinh khôi — tốc độ là vũ khí.", basePrice: 6800, passive: { kind: "manaRegen", amount: 15, description: "+15 năng lượng mỗi lượt" } },
  { id: "t_windmark", name: "Dấu Phong Thần", kind: "equip", slot: "trinket", rarity: "legendary", stats: { spd: 22, eva: 14 }, statMult: { atk: 0.30 }, description: "Dấu của thần gió — kẻ nhanh nhất thường ra đòn chết người nhất.", basePrice: 7000, passive: { kind: "statAmplify", baseStat: "spd", targetStat: "crit", pct: 0.16, description: "+16% SPD gốc cộng vào Crit% (hero tốc độ cao tự nhiên crit nhiều hơn)" } },

  // Mythic — statMult mạnh + statAmplify MAG→ATK
  { id: "t_voidcrown", name: "Vương Miện Hư Vô", kind: "equip", slot: "trinket", rarity: "mythic", stats: { crit: 22, critDmg: 44, spd: 18 }, statMult: { atk: 0.48, mag: 0.48 }, description: "Đeo lên đầu, bạn nghe tiếng vũ trụ.", basePrice: 18000, passive: { kind: "manaRegen", amount: 30, description: "+30 năng lượng mỗi lượt" } },
  { id: "t_souljewel", name: "Bảo Châu Linh Hồn", kind: "equip", slot: "trinket", rarity: "mythic", stats: { lifesteal: 14, crit: 16 }, statMult: { hp: 0.42, mag: 0.48 }, description: "Châu chứa nhiều linh hồn.", basePrice: 18000, passive: { kind: "regen", pct: 0.022, description: "Hồi 2.2% HP mỗi lượt" } },
  { id: "t_dualcore", name: "Lõi Song Nguyên Tố", kind: "equip", slot: "trinket", rarity: "mythic", stats: { crit: 24, critDmg: 44, spd: 14 }, statMult: { atk: 0.46, mag: 0.46 }, description: "Lõi kết hợp hai nguồn năng lượng — pháp lực và sức mạnh không còn phân biệt.", basePrice: 20000, passive: { kind: "statAmplify", baseStat: "mag", targetStat: "atk", pct: 0.30, description: "+30% MAG gốc cộng vào ATK (mage hybrid: build MAG để đánh thường mạnh hơn)" } },

  // Celestial — statMult rất cao
  { id: "t_eyeofcosmos", name: "Mắt Vũ Trụ", kind: "equip", slot: "trinket", rarity: "celestial", stats: { crit: 36, critDmg: 72, spd: 24, lifesteal: 15 }, statMult: { atk: 0.74, mag: 0.74 }, description: "Một mảnh nhãn cầu của Đấng Sáng Tạo.", basePrice: 60000, passive: { kind: "manaRegen", amount: 26, description: "+26 năng lượng mỗi lượt" } },

  // Rare — Bounty Ring
  { id: "t_slayer_seal", name: "Ấn Đoạt Mệnh", kind: "equip", slot: "trinket", rarity: "rare", stats: { atk: 24, crit: 8 }, description: "Ấn ma thuật ghi nhận từng cái chết — trao quyền năng cho chủ nhân.", basePrice: 850, passive: { kind: "bounty", goldPerKill: 20, statBonus: "atk", bonusPerKill: 6, maxKills: 5, description: "+20 vàng và +6 ATK vĩnh viễn mỗi khi hạ địch (tối đa 5 lần)" } },

  // Epic — Mana Absorb
  { id: "t_void_prism", name: "Lăng Kính Hư Vô", kind: "equip", slot: "trinket", rarity: "epic", stats: { res: 24, crit: 10, hp: 120 }, statMult: { mag: 0.27 }, description: "Lăng kính nuốt mọi ma thuật — kể cả ma thuật tấn công vào người đeo.", basePrice: 2480, passive: { kind: "manaShield", dmgToEnergy: 0.25, maxPct: 0.5, description: "25% sát thương phép nhận vào → năng lượng (tối đa 50% HP/trận)" } },

  // Legendary — Bounty SPD
  { id: "t_ghost_trophy", name: "Chiến Tích Huyễn Ma", kind: "equip", slot: "trinket", rarity: "legendary", stats: { eva: 16, crit: 16, critDmg: 18 }, statMult: { spd: 0.26, atk: 0.28 }, description: "Bộ sưu tập linh hồn địch thủ — mỗi linh hồn thêm sức nhanh.", basePrice: 7200, passive: { kind: "bounty", goldPerKill: 40, statBonus: "spd", bonusPerKill: 8, maxKills: 6, description: "+40 vàng và +8 SPD vĩnh viễn mỗi khi hạ địch (tối đa 6 lần)" } },

  // Mythic — Mirror Trinket
  { id: "t_mirror_amulet", name: "Bùa Gương Vạn Ảnh", kind: "equip", slot: "trinket", rarity: "mythic", stats: { eva: 18, spd: 16, crit: 16, critDmg: 28 }, statMult: { res: 0.42, atk: 0.30, mag: 0.30 }, description: "Bùa ma thuật phản chiếu mọi loại sát thương — kẻ tấn công tự hại bản thân.", basePrice: 20000, passive: { kind: "mirrorShield", reflectMag: 0.24, reflectPhys: 0.18, description: "Phản 24% phép và 18% vật lý — cộng thêm vào EVA hiện có" } },

  // Celestial — Godkiller Bounty
  { id: "t_pantheon_mark", name: "Thánh Ấn Thần Vực", kind: "equip", slot: "trinket", rarity: "celestial", stats: { crit: 35, critDmg: 72, spd: 24, lifesteal: 14 }, statMult: { atk: 0.72, mag: 0.72 }, description: "Mang thánh ấn này, mọi kẻ thù ngã xuống đều để lại di sản pháp lực.", basePrice: 65000, passive: { kind: "bounty", goldPerKill: 120, statBonus: "mag", bonusPerKill: 0.08, description: "+120 vàng và +8% MAG gốc mỗi khi hạ địch" } },

  // Transcendent — statMult cao (vượt Celestial 0.68–0.78)
  { id: "t_reversal_mirror", name: "Gương Đảo Vận", kind: "equip", slot: "trinket", rarity: "transcendent", stats: { crit: 34, critDmg: 62, eva: 24 }, statMult: { hp: 0.55, mag: 1.02 }, description: "Gương huyền bí đảo ngược vận mệnh — crit nhận vào trở thành máu hồi.", basePrice: 102000, passive: { kind: "mirrorShield", reflectMag: 0.25, reflectPhys: 0.25, description: "Khi nhận CRIT (1 lần/vòng): giảm 50% sát thương đó và hồi 25% lượng chặn. Phản 25% mọi sát thương khác" } },
  { id: "t_temporal_gem", name: "Đá Thời Không Thất Lạc", kind: "equip", slot: "trinket", rarity: "transcendent", stats: { crit: 42, critDmg: 78, spd: 38 }, statMult: { atk: 1.15, mag: 1.15 }, description: "Viên đá kiểm soát thời gian — mỗi kẻ địch ngã xuống rút ngắn thời gian chờ.", basePrice: 110000, passive: { kind: "bounty", goldPerKill: 80, statBonus: "crit", bonusPerKill: 5, maxKills: 10, description: "Mỗi kill: -1 CD tất cả kỹ năng + +80 vàng + +5% Crit vĩnh viễn (tối đa 10 kill)" } },

  // Divine — statMult rất cao
  { id: "t_aether_core", name: "Lõi Thái Hư Thần Thánh", kind: "equip", slot: "trinket", rarity: "divine", stats: { crit: 44, critDmg: 80, lifesteal: 20, spd: 16 }, statMult: { atk: 1.32, mag: 1.32 }, description: "Lõi năng lượng thuần túy — đòn đánh nào cũng tích nạp năng lượng thần thánh.", basePrice: 205000, passive: { kind: "manaShield", dmgToEnergy: 0.3, maxPct: 2.0, description: "Sát thương GÂY RA nạp thêm năng lượng. Khi ≥72% năng lượng: +26% sát thương" } },
  { id: "t_supremacy_crown", name: "Vương Miện Chí Tôn", kind: "equip", slot: "trinket", rarity: "divine", stats: { crit: 46, critDmg: 84, lifesteal: 8, spd: 28 }, statMult: { atk: 1.38, mag: 1.38 }, description: "Vương miện của đấng ngồi trên tất cả — mỗi chiến thắng của đồng đội tăng sức mạnh của ta.", basePrice: 220000, passive: { kind: "scalingPerTurn", stat: "atk", amountPerTurn: 0.025, maxStacks: 12, description: "Mỗi lượt +2.5% ATK và +2.5% MAG gốc (tối đa 12 lượt). Khi ĐỒNG ĐỘI kill: +3% ATK/MAG tức thì" } },

  // Primordial — statMult cực cao
  { id: "t_void_eye", name: "Mắt Hư Vô Nguyên Thủy", kind: "equip", slot: "trinket", rarity: "primordial", stats: { crit: 66, critDmg: 136, spd: 44, lifesteal: 28 }, statMult: { atk: 1.92, mag: 1.92 }, description: "Con mắt nhìn thấy mọi điểm yếu trong vũ trụ — không thể né tránh, không thể chặn.", basePrice: 510000, passive: { kind: "execute", threshold: 0.45, bonus: 1.25, description: "Kẻ địch dưới 45% HP nhận +125% sát thương. Bỏ qua Eva. 30% gây +50% sát thương" } },

  // autoUlt trinkets — statMult cân bằng với tier
  { id: "t_autoult_t", name: "Vòng Thiên Khải", kind: "equip", slot: "trinket", rarity: "transcendent", stats: { crit: 32, critDmg: 56, spd: 24, hp: 700 }, statMult: { atk: 0.86, mag: 0.86 }, description: "Năng lượng tự tích lũy — tuyệt kỹ tự động phóng khi đạt ngưỡng, kể cả ngoài lượt.", basePrice: 108000, passive: { kind: "autoUlt", energyPerTurn: 18, description: "+18 năng lượng mỗi lượt. Khi đầy năng lượng, tự động tung ult." } },
  { id: "t_autoult_d", name: "Vương Miện Thiên Khải", kind: "equip", slot: "trinket", rarity: "divine", stats: { crit: 42, critDmg: 78, spd: 28, hp: 1100 }, statMult: { atk: 1.32, mag: 1.32 }, description: "Vương miện thần thánh tự kích hoạt sức mạnh tối thượng liên tục.", basePrice: 215000, passive: { kind: "autoUlt", energyPerTurn: 26, description: "+26 năng lượng mỗi lượt. Khi đầy năng lượng, tự động tung ult." } },
  { id: "t_autoult_p", name: "Lõi Hỗn Nguyên Khải", kind: "equip", slot: "trinket", rarity: "primordial", stats: { crit: 64, critDmg: 132, spd: 46, hp: 2500, lifesteal: 26 }, statMult: { atk: 2.08, mag: 2.08 }, description: "Lõi nguyên thủy liên tục giải phóng sức mạnh tối thượng — không thể kiểm soát.", basePrice: 520000, passive: { kind: "autoUlt", energyPerTurn: 50, description: "+50 năng lượng mỗi lượt. Ult tự kích hoạt liên tục." } },

  // phoenixCore trinkets — statMult cân bằng với tier
  { id: "t_phoenix_t", name: "Lõi Phượng Hoàng Bất Tử", kind: "equip", slot: "trinket", rarity: "transcendent", stats: { crit: 30, critDmg: 56, lifesteal: 18 }, statMult: { hp: 0.96, atk: 0.92, mag: 0.92, def: 0.50, res: 0.50 }, description: "Khi cái chết đến, ngọn lửa phượng hoàng hồi sinh tướng lĩnh.", basePrice: 115000, passive: { kind: "phoenixCore", revivePct: 0.4, description: "Khi HP về 0 lần đầu: hồi sống với 40% HP tối đa và đầy năng lượng. Chỉ 1 lần/trận." } },
  { id: "t_phoenix_d", name: "Ngọn Lửa Phượng Hoàng Thần Thánh", kind: "equip", slot: "trinket", rarity: "divine", stats: { crit: 38, critDmg: 74, lifesteal: 22 }, statMult: { hp: 1.40, atk: 1.08, mag: 1.08, def: 0.65, res: 0.65 }, description: "Ngọn lửa thần thánh hồi sinh với sức mạnh gần như toàn vẹn.", basePrice: 220000, passive: { kind: "phoenixCore", revivePct: 0.6, description: "Khi HP về 0 lần đầu: hồi sống với 60% HP tối đa và đầy năng lượng. Chỉ 1 lần/trận." } },
  { id: "t_phoenix_p", name: "Phượng Hoàng Nguyên Thủy Bất Diệt", kind: "equip", slot: "trinket", rarity: "primordial", stats: { crit: 56, critDmg: 118, lifesteal: 30, spd: 30 }, statMult: { hp: 2.00, atk: 1.62, mag: 1.62, def: 0.90, res: 0.90 }, description: "Phượng hoàng nguyên thủy — hồi sinh hoàn toàn và tiếp tục tàn phá.", basePrice: 530000, passive: { kind: "phoenixCore", revivePct: 0.72, description: "Khi HP về 0 lần đầu: hồi sống với 72% HP tối đa và đầy năng lượng. Chỉ 1 lần/trận." } },
]

// ============================================================
// Potions
// ============================================================
const POTIONS: ItemTemplate[] = [
  { id: "p_minor", name: "Bình Hồi Phục Nhỏ", kind: "potion", rarity: "common", potion: { healPct: 0.3 }, description: "Hồi 30% HP cho 1 đồng minh.", basePrice: 80 },
  { id: "p_minor_mana", name: "Bình Năng Lượng Nhỏ", kind: "potion", rarity: "common", potion: { energy: 30 }, description: "Hồi 30 năng lượng cho 1 đồng minh.", basePrice: 90 },
  { id: "p_medium", name: "Bình Hồi Phục Vừa", kind: "potion", rarity: "rare", potion: { healPct: 0.55 }, description: "Hồi 55% HP cho 1 đồng minh.", basePrice: 200 },
  { id: "p_medium_mana", name: "Bình Năng Lượng Vừa", kind: "potion", rarity: "rare", potion: { energy: 60 }, description: "Hồi 60 năng lượng.", basePrice: 220 },
  { id: "p_rage", name: "Linh Đan Phẫn Nộ", kind: "potion", rarity: "rare", potion: { buff: { kind: "atkUp", value: 50, turns: 3, name: "Phẫn Nộ" } }, description: "+50% ATK trong 3 lượt.", basePrice: 250 },
  { id: "p_haste", name: "Linh Đan Thần Tốc", kind: "potion", rarity: "rare", potion: { buff: { kind: "spdUp", value: 50, turns: 3, name: "Tốc Độ" } }, description: "+50% SPD trong 3 lượt.", basePrice: 250 },
  { id: "p_iron", name: "Linh Đan Sắt Đá", kind: "potion", rarity: "rare", potion: { buff: { kind: "defUp", value: 60, turns: 3, name: "Sắt Đá" } }, description: "+60% DEF trong 3 lượt.", basePrice: 250 },
  { id: "p_major", name: "Bình Hồi Phục Lớn", kind: "potion", rarity: "epic", potion: { healPct: 0.85 }, description: "Hồi 85% HP cho 1 đồng minh.", basePrice: 500 },
  { id: "p_major_mana", name: "Bình Năng Lượng Lớn", kind: "potion", rarity: "epic", potion: { energy: 100 }, description: "Hồi đầy năng lượng.", basePrice: 600 },
  { id: "p_regen", name: "Tiên Đan Hồi Sinh", kind: "potion", rarity: "epic", potion: { buff: { kind: "regen", value: 0.1, turns: 3, name: "Hồi Sinh" } }, description: "Hồi 10% HP mỗi lượt × 3 lượt.", basePrice: 480 },
  { id: "p_shield", name: "Linh Đan Hộ Thuẫn", kind: "potion", rarity: "epic", potion: { buff: { kind: "shield", value: 0.25, turns: 99, name: "Khiên Đan" } }, description: "Tạo khiên 25% HP tối đa.", basePrice: 520 },
  { id: "p_elixir", name: "Tiên Đan Bất Tử", kind: "potion", rarity: "legendary", potion: { healPct: 1.0, energy: 100, cleanse: true }, description: "Hồi đầy HP & Năng lượng, thanh tẩy debuff.", basePrice: 1500 },
  { id: "p_godblood", name: "Huyết Thần", kind: "potion", rarity: "mythic", potion: { healPct: 1.0, energy: 100, cleanse: true, buff: { kind: "atkUp", value: 100, turns: 3, name: "Huyết Cuồng" } }, description: "Hồi đầy + +100% ATK 3 lượt.", basePrice: 5000 },
  // ── THUỐC MAY MẮN ──────────────────────────────────────────────
  { id: "p_luck_small",  name: "Thuốc May Mắn Nhỏ",  kind: "potion", rarity: "rare",      potion: {}, description: "Tăng 25% may mắn trong 100 lần roll (tướng + phúc/kèo). Dịch chuyển xác suất từ common/rare lên bậc cao hơn.",  basePrice: 500 },
  { id: "p_luck_medium", name: "Thuốc May Mắn Vừa",  kind: "potion", rarity: "epic",      potion: {}, description: "Tăng 50% may mắn trong 100 lần roll (tướng + phúc/kèo). Dịch chuyển xác suất từ common/rare lên bậc cao hơn.",  basePrice: 1500 },
  { id: "p_luck_large",  name: "Thuốc May Mắn Lớn",  kind: "potion", rarity: "legendary", potion: {}, description: "Tăng 75% may mắn trong 100 lần roll (tướng + phúc/kèo). Dịch chuyển xác suất từ common/rare lên bậc cao hơn.",  basePrice: 4000 },
]

// ============================================================
// Artifacts (only obtainable via digging)
// ============================================================
const ARTIFACTS: ItemTemplate[] = [
  { id: "art_shard", name: "Mảnh Đá Cổ", kind: "artifact", rarity: "common", description: "Mảnh đá phát sáng yếu.", basePrice: 120 },
  { id: "art_coin", name: "Đồng Tiền Cổ", kind: "artifact", rarity: "rare", description: "Đồng tiền của một đế chế đã sụp đổ.", basePrice: 500 },
  { id: "art_scroll", name: "Cuộn Giấy Cổ Đại", kind: "artifact", rarity: "epic", description: "Bùa chú cổ.", basePrice: 1800 },
  { id: "art_relic", name: "Di Vật Hoàng Tộc", kind: "artifact", rarity: "legendary", description: "Vật trang sức của vị vua đã chết.", basePrice: 5500 },
  { id: "art_godshard", name: "Mảnh Linh Hồn Thần", kind: "artifact", rarity: "mythic", description: "Một mảnh linh hồn còn rung động.", basePrice: 18000 },
  { id: "art_cosmicegg", name: "Trứng Vũ Trụ", kind: "artifact", rarity: "celestial", description: "Bên trong ẩn chứa một vũ trụ sơ khai đang thành hình.", basePrice: 80000 },
  { id: "art_timecrystal", name: "Tinh Thể Thời Gian", kind: "artifact", rarity: "transcendent", description: "Tinh thể đóng băng một khoảnh khắc vĩnh cửu.", basePrice: 200000 },
  { id: "art_soulflame", name: "Ngọn Lửa Linh Hồn Vũ Trụ", kind: "artifact", rarity: "divine", description: "Ngọn lửa không bao giờ tắt từ nguồn gốc vũ trụ.", basePrice: 450000 },
  { id: "art_genesis", name: "Hạt Giống Sáng Thế", kind: "artifact", rarity: "primordial", description: "Hạt giống chứa toàn bộ mọi khả năng tồn tại.", basePrice: 1000000 },
]

export const ITEMS: ItemTemplate[] = [
  ...WEAPONS,
  ...ARMORS,
  ...TRINKETS,
  ...POTIONS,
  ...ARTIFACTS,
]

export const ITEMS_BY_ID: Record<string, ItemTemplate> = ITEMS.reduce(
  (acc, it) => {
    acc[it.id] = it
    return acc
  },
  {} as Record<string, ItemTemplate>,
)

// ============================================================
// Shop pools (which items can spawn in each shop kind)
// ============================================================
const POOLS: Record<ShopKind, ItemTemplate[]> = {
  weapon: WEAPONS,
  armor: ARMORS,
  trinket: TRINKETS,
  potion: POTIONS,
}

export function shopPool(kind: ShopKind): ItemTemplate[] {
  return POOLS[kind]
}

export function pickRandomShopItems(kind: ShopKind, count: number): { itemId: string; stock: number }[] {
  const pool = POOLS[kind]
  const out: { itemId: string; stock: number }[] = []
  for (let i = 0; i < count; i++) {
    // weighted by rarity
    const totalWeight = pool.reduce((sum, it) => sum + (SHOP_RARITY_WEIGHTS[it.rarity] || 0), 0)
    let r = Math.random() * totalWeight
    let chosen: ItemTemplate = pool[0]
    for (const it of pool) {
      r -= SHOP_RARITY_WEIGHTS[it.rarity] || 0
      if (r <= 0) {
        chosen = it
        break
      }
    }
    // Stock: equipment always x1; luck potions: large=1, medium=3, small=5; others by rarity
    let stock: number
    if (chosen.kind === "equip") {
      stock = 1
    } else if (chosen.id === "p_luck_large") {
      stock = 1
    } else if (chosen.id === "p_luck_medium") {
      stock = 3
    } else if (chosen.id === "p_luck_small") {
      stock = 5
    } else {
      stock = chosen.rarity === "common" ? 5 : chosen.rarity === "rare" ? 4 : chosen.rarity === "epic" ? 3 : chosen.rarity === "legendary" ? 2 : 1
    }
    out.push({ itemId: chosen.id, stock })
  }
  return out
}

// ============================================================
// Innate generation for purple+ gear
// ============================================================
import type { ItemInnate, StatKey } from "@/lib/game/types"

const FLAT_INNATE_WEAPON: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "atk", label: "ATK", min: 5, max: 20 },
  { stat: "crit", label: "Chí Mạng", min: 2, max: 8 },
  { stat: "critDmg", label: "Sát Thương Chí Mạng", min: 5, max: 20 },
  { stat: "lifesteal", label: "Hút Máu", min: 2, max: 8 },
  { stat: "spd", label: "Tốc Độ", min: 3, max: 12 },
  { stat: "mag", label: "Phép Thuật", min: 5, max: 18 },
  { stat: "acc", label: "Chính Xác", min: 3, max: 12 },
]
const FLAT_INNATE_ARMOR: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "hp", label: "HP", min: 50, max: 300 },
  { stat: "def", label: "Phòng Thủ", min: 5, max: 25 },
  { stat: "res", label: "Kháng Ma", min: 5, max: 25 },
  { stat: "eva", label: "Né Tránh", min: 2, max: 8 },
  { stat: "lifesteal", label: "Hút Máu", min: 2, max: 6 },
  { stat: "spd", label: "Tốc Độ", min: 2, max: 8 },
]
const FLAT_INNATE_TRINKET: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "crit", label: "Chí Mạng", min: 3, max: 10 },
  { stat: "critDmg", label: "Sát Thương Chí Mạng", min: 5, max: 25 },
  { stat: "atk", label: "ATK", min: 5, max: 18 },
  { stat: "mag", label: "Phép Thuật", min: 5, max: 18 },
  { stat: "spd", label: "Tốc Độ", min: 3, max: 12 },
  { stat: "lifesteal", label: "Hút Máu", min: 2, max: 10 },
]

// % base-stat innate — chỉ có ở epic+, value là tỉ lệ (0.08 = 8% base stat gốc)
const PCT_INNATE_WEAPON: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "atk", label: "% ATK Gốc", min: 0.05, max: 0.18 },
  { stat: "mag", label: "% Phép Gốc", min: 0.05, max: 0.16 },
  { stat: "spd", label: "% SPD Gốc", min: 0.04, max: 0.14 },
  { stat: "hp",  label: "% HP Gốc",  min: 0.04, max: 0.12 },
]
const PCT_INNATE_ARMOR: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "hp",  label: "% HP Gốc",   min: 0.06, max: 0.22 },
  { stat: "def", label: "% Giáp Gốc", min: 0.06, max: 0.20 },
  { stat: "res", label: "% Kháng Ma Gốc", min: 0.06, max: 0.18 },
  { stat: "spd", label: "% SPD Gốc",  min: 0.03, max: 0.10 },
]
const PCT_INNATE_TRINKET: { stat: StatKey; label: string; min: number; max: number }[] = [
  { stat: "atk", label: "% ATK Gốc", min: 0.05, max: 0.16 },
  { stat: "mag", label: "% Phép Gốc", min: 0.05, max: 0.16 },
  { stat: "hp",  label: "% HP Gốc",  min: 0.04, max: 0.14 },
  { stat: "spd", label: "% SPD Gốc", min: 0.04, max: 0.12 },
  { stat: "def", label: "% Giáp Gốc", min: 0.03, max: 0.10 },
]

const INNATE_RARITIES = new Set(["epic", "legendary", "mythic", "celestial", "transcendent", "divine", "primordial"])

const INNATE_RARITY_MULT: Record<string, number> = {
  epic: 1.0,
  legendary: 1.6,
  mythic: 2.5,
  celestial: 4.0,
  transcendent: 6.0,
  divine: 9.0,
  primordial: 13.5,
}

// Xác suất roll isPct theo rarity
const PCT_CHANCE: Record<string, number> = {
  epic: 0.40,
  legendary: 0.55,
  mythic: 0.65,
  celestial: 0.75,
  transcendent: 0.80,
  divine: 0.85,
  primordial: 0.90,
}

export function generateInnate(item: ItemTemplate): ItemInnate | undefined {
  if (!item.slot || !INNATE_RARITIES.has(item.rarity)) return undefined
  const mult = INNATE_RARITY_MULT[item.rarity] ?? 1
  const usePct = Math.random() < (PCT_CHANCE[item.rarity] ?? 0)

  if (usePct) {
    const pctPool = item.slot === "weapon" ? PCT_INNATE_WEAPON
      : item.slot === "armor" ? PCT_INNATE_ARMOR
      : PCT_INNATE_TRINKET
    const pick = pctPool[Math.floor(Math.random() * pctPool.length)]
    const pctMult = Math.min(mult, 3.0)
    const value = Math.round((pick.min + Math.random() * (pick.max - pick.min)) * pctMult * 1000) / 1000
    return { stat: pick.stat, value, label: pick.label, isPct: true }
  } else {
    const flatPool = item.slot === "weapon" ? FLAT_INNATE_WEAPON
      : item.slot === "armor" ? FLAT_INNATE_ARMOR
      : FLAT_INNATE_TRINKET
    const pick = flatPool[Math.floor(Math.random() * flatPool.length)]
    const value = Math.round((pick.min + Math.random() * (pick.max - pick.min)) * mult)
    return { stat: pick.stat, value, label: pick.label, isPct: false }
  }
}

// Stock counts per shop on each restock
export const SHOP_STOCK_COUNT: Record<ShopKind, number> = {
  weapon: 10,
  armor: 10,
  trinket: 10,
  potion: 12,
}

// Restock every X minutes (in ms)
export const SHOP_RESTOCK_INTERVAL_MS = 5 * 60 * 1000 // 5 minutes

// Pick random artifact item of a given rarity
export function randomArtifactByRarity(rarity: Rarity): ItemTemplate | undefined {
  const list = ARTIFACTS.filter((a) => a.rarity === rarity)
  if (!list.length) return undefined
  return list[Math.floor(Math.random() * list.length)]
}

// For backwards compat
export function shopItemsForKind(kind: ShopKind): ItemTemplate[] {
  return POOLS[kind]
}

// ============================================================
// Premium Shop (Huyền Bảo) — unlocks at level 50
// ============================================================
export type PremiumShopTier = 1 | 2 | 3

export function getPremiumTier(level: number, towerRecord: number): PremiumShopTier | null {
  if (level >= 100 && towerRecord >= 60) return 3
  if (level >= 70 && towerRecord >= 40) return 2
  if (level >= 50) return 1
  return null
}

function premiumRarityWeights(tier: PremiumShopTier): Partial<Record<Rarity, number>> {
  if (tier === 1) return { legendary: 60, mythic: 30, transcendent: 10 }
  if (tier === 2) return { mythic: 60, transcendent: 35, divine: 5 }
  return { transcendent: 65, divine: 34, primordial: 1 }
}

export function pickPremiumShopItems(tier: PremiumShopTier, count: number): { itemId: string; stock: number }[] {
  const weights = premiumRarityWeights(tier)
  const eligibleRarities = new Set(Object.keys(weights) as Rarity[])
  const pool = [...WEAPONS, ...ARMORS, ...TRINKETS].filter(it => eligibleRarities.has(it.rarity as Rarity))
  if (!pool.length) return []
  const out: { itemId: string; stock: number }[] = []
  for (let i = 0; i < count; i++) {
    const totalW = Object.values(weights).reduce((s, w) => s + (w ?? 0), 0)
    let rr = Math.random() * totalW
    let picked: Rarity = Object.keys(weights)[0] as Rarity
    for (const [r, w] of Object.entries(weights) as [Rarity, number][]) {
      rr -= w; if (rr <= 0) { picked = r; break }
    }
    const rPool = pool.filter(it => it.rarity === picked)
    if (!rPool.length) continue
    out.push({ itemId: rPool[Math.floor(Math.random() * rPool.length)].id, stock: 1 })
  }
  return out
}

// ============================================================
// Enemy Equipment Generator
// ============================================================
// Probability of an enemy having equipment in each slot, by stage bracket
// Tầng 30+: tất cả 3 slot đều 100% (auto 3 trang bị)
const ENEMY_EQUIP_CHANCE: Record<"weapon" | "armor" | "trinket", (stage: number) => number> = {
  weapon:  (s) => s < 3  ? 0 : s < 10 ? 0.40 : s < 20 ? 0.70 : s < 30 ? 0.90 : 1.0,
  armor:   (s) => s < 5  ? 0 : s < 12 ? 0.30 : s < 22 ? 0.60 : s < 30 ? 0.85 : 1.0,
  trinket: (s) => s < 8  ? 0 : s < 15 ? 0.25 : s < 25 ? 0.55 : s < 30 ? 0.80 : 1.0,
}

// Rarity weights for enemy equipment by stage
// Tầng 70+: primordial chiếm đa số (auto trang bị primordial)
function enemyEquipRarityWeights(stage: number): Record<Rarity, number> {
  if (stage < 10) return  { common: 75, rare: 22, epic: 3,  legendary: 0,   mythic: 0,    celestial: 0,    transcendent: 0,    divine: 0,    primordial: 0 }
  if (stage < 20) return  { common: 45, rare: 35, epic: 16, legendary: 4,   mythic: 0,    celestial: 0,    transcendent: 0,    divine: 0,    primordial: 0 }
  if (stage < 30) return  { common: 20, rare: 32, epic: 30, legendary: 15,  mythic: 3,    celestial: 0,    transcendent: 0,    divine: 0,    primordial: 0 }
  if (stage < 45) return  { common: 0,  rare: 3,  epic: 20, legendary: 32,  mythic: 22,   celestial: 12,   transcendent: 5,    divine: 2,    primordial: 4 }
  if (stage < 50) return  { common: 0,  rare: 1,  epic: 12, legendary: 25,  mythic: 24,   celestial: 18,   transcendent: 9,    divine: 4,    primordial: 7 }
  if (stage < 55) return  { common: 0,  rare: 0,  epic: 6,  legendary: 18,  mythic: 24,   celestial: 22,   transcendent: 13,   divine: 6,    primordial: 11 }
  if (stage < 60) return  { common: 0,  rare: 0,  epic: 2,  legendary: 12,  mythic: 21,   celestial: 23,   transcendent: 17,   divine: 9,    primordial: 16 }
  if (stage < 65) return  { common: 0,  rare: 0,  epic: 0,  legendary: 7,   mythic: 17,   celestial: 22,   transcendent: 20,   divine: 12,   primordial: 22 }
  if (stage < 70) return  { common: 0,  rare: 0,  epic: 0,  legendary: 3,   mythic: 11,   celestial: 17,   transcendent: 20,   divine: 17,   primordial: 32 }
  return                  { common: 0,  rare: 0,  epic: 0,  legendary: 0,   mythic: 0,    celestial: 0,    transcendent: 0,    divine: 0,    primordial: 100 }
}

function pickEnemyEquipRarity(stage: number): Rarity {
  const weights = enemyEquipRarityWeights(stage)
  const total = (Object.values(weights) as number[]).reduce((a, b) => a + b, 0)
  let r = Math.random() * total
  for (const [rarity, w] of Object.entries(weights) as [Rarity, number][]) {
    r -= w
    if (r <= 0) return rarity
  }
  return "common"
}

/**
 * Generate random equipment for an enemy hero.
 * Returns a partial equipment map { weapon?, armor?, trinket? }
 */
export function generateEnemyEquipment(stage: number): Partial<Record<"weapon" | "armor" | "trinket", string>> {
  const equipment: Partial<Record<"weapon" | "armor" | "trinket", string>> = {}
  for (const slot of ["weapon", "armor", "trinket"] as const) {
    if (Math.random() > ENEMY_EQUIP_CHANCE[slot](stage)) continue
    const rarity = pickEnemyEquipRarity(stage)
    const pool = POOLS[slot].filter((it) => it.rarity === rarity)
    // Fall back to next lower rarity if pool empty
    if (pool.length === 0) continue
    const item = pool[Math.floor(Math.random() * pool.length)]
    equipment[slot] = item.id
  }
  return equipment
}

