"use client"

import { useGameSelector, usePersistableState, useLoadSave } from "@/lib/game/state/store"
import { useCloudSave } from "@/lib/game/services/use-cloud-save"
import { playerXpToNextLevel } from "@/lib/game/engine/combat"
import { Volume2, VolumeX, Music, Music2, SkipForward, Maximize, Minimize, Settings } from "lucide-react"
import { useState, useCallback, useEffect } from "react"
import { useAudioSettings, useMusicPlayer, useSound } from "@/hooks/use-sound"
import { getSharedPortalAudio } from "@/lib/game/audio/portal-audio"
import { useGameSettings } from "@/lib/game/settings"
import { toast } from "sonner"
import { CloudSaveWidget } from "./cloud-save-widget"
import { SettingsModal } from "./settings-modal"
import { FpsBadge } from "./fps-badge"
import type { GameState } from "@/lib/game/types"

/** Bespoke Aetheria Sovereign gold coin icon (2D indie bold-ink art) */
function GoldStarCoinIcon({ className = "size-4 sm:size-5" }: { className?: string }) {
  return (
    <img
      src="/images/currency_gold.png"
      alt="Vàng"
      className={`shrink-0 object-contain drop-shadow-[0_1px_5px_rgba(244,205,108,0.45)] ${className}`}
      draggable={false}
    />
  )
}

/** Bespoke Aetheria Astral Shard gem icon (2D indie bold-ink art) */
function SapphireSparkleGemIcon({ className = "size-4 sm:size-5" }: { className?: string }) {
  return (
    <img
      src="/images/currency_gem.png"
      alt="Đá quý"
      className={`shrink-0 object-contain drop-shadow-[0_1px_6px_rgba(92,178,250,0.52)] ${className}`}
      draggable={false}
    />
  )
}

function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  const toggle = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const el = document.documentElement
        if (el.requestFullscreen) {
          await el.requestFullscreen()
        } else if ((el as any).webkitRequestFullscreen) {
          await (el as any).webkitRequestFullscreen()
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen()
        } else if ((document as any).webkitExitFullscreen) {
          await (document as any).webkitExitFullscreen()
        }
      }
    } catch {
      // Ignore mobile fullscreen restriction
    }
  }, [])

  return { isFullscreen, toggle }
}

export interface HeaderProps {
  activeTabLabel?: string
  activeTabIcon?: React.ElementType
  activeTabColor?: string
  onRequestLogout?: () => void
}

export function Header({ activeTabLabel = "Chiến Đấu", activeTabIcon: TabIcon, activeTabColor, onRequestLogout }: HeaderProps) {
  const gold = useGameSelector(s => s.gold)
  const gems = useGameSelector(s => s.gems)
  const level = useGameSelector(s => s.level)
  const xp = useGameSelector(s => s.xp)
  const stage = useGameSelector(s => s.currentStage)
  const state = usePersistableState()
  const loadSave = useLoadSave()

  const { username, status, errorMsg, logout, manualSave } = useCloudSave(
    state,
    (data: GameState) => loadSave(data),
  )

  // Initialize & sync graphics classes on mount
  useGameSettings()
  const [settingsOpen, setSettingsOpen] = useState(false)

  const {
    sfxMuted,
    musicMuted,
    sfxVolume,
    musicVolume,
    toggleSfxMuted,
    toggleMusicMuted,
  } = useAudioSettings()

  const { startMusic, getCurrentMode, nextTrack, getTrackInfo } = useMusicPlayer()
  const { playSound } = useSound()

  const handleToggleMute = useCallback(() => {
    const mutedNext = toggleSfxMuted()
    if (!mutedNext) playSound("ui_click")
  }, [toggleSfxMuted, playSound])

  const handleToggleMusic = useCallback(() => {
    playSound("ui_click")
    const next = toggleMusicMuted()
    if (!next && !getCurrentMode()) startMusic("lobby")
    if (!next) {
      const info = getTrackInfo()
      if (info.title) toast.success(`Đang phát: ${info.title}`)
    }
  }, [toggleMusicMuted, startMusic, getCurrentMode, getTrackInfo, playSound])

  const handleNextTrack = useCallback(() => {
    playSound("ui_click")
    if (musicMuted) toggleMusicMuted()
    if (!getCurrentMode()) startMusic("lobby")
    const info = nextTrack()
    if (info.title) {
      toast.success(`Nhạc nền: ${info.title}`)
    }
  }, [musicMuted, toggleMusicMuted, getCurrentMode, nextTrack, startMusic, playSound])

  const handleLogoutAndReturn = useCallback(async () => {
    getSharedPortalAudio().primeOnGesture()
    if (username) {
      await manualSave()
    }
    await logout()
    onRequestLogout?.()
  }, [username, manualSave, logout, onRequestLogout])

  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen()

  const xpNeed = playerXpToNextLevel(level)
  const xpPct = Math.min(100, (xp / xpNeed) * 100)

  const fmtCompact = (n: number) => {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M"
    if (n >= 10_000)    return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "k"
    return n.toLocaleString()
  }

  return (
    <header className="aetheria-header sticky top-0 z-30 w-full shrink-0">
      <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-3 lg:px-4 py-1 flex items-center justify-between gap-2 min-w-0">

        {/* ── Left: Active Section Title + Level/XP Gauge ── */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1 overflow-hidden">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 overflow-hidden">
            {TabIcon && (
              <div className="size-6 sm:size-7 rounded-full bg-[#243346]/62 border border-[#f1e5c6]/28 flex items-center justify-center shrink-0">
                <TabIcon className={`size-3.5 ${activeTabColor ?? "text-[#f7ebd0]"}`} />
              </div>
            )}
            <h1 className="font-fantasy text-[13px] sm:text-base lg:text-[1.06rem] font-bold tracking-[0.01em] text-[#faf4e4] whitespace-nowrap truncate min-w-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
              {activeTabLabel}
            </h1>
            <span className="hidden xl:inline-flex items-center text-[11px] font-mono font-medium text-[#ead9ae] tabular-nums whitespace-nowrap shrink-0">
              · Ải {stage}
            </span>
          </div>

          <div className="hidden sm:block [@media(max-height:520px)]:hidden w-px h-4 bg-[#f1e5c6]/22 shrink-0" />

          <div
            className="hidden sm:flex [@media(max-height:520px)]:hidden items-center gap-2 min-w-0 overflow-hidden"
            title={`Cấp ${level} · ${xp.toLocaleString()}/${xpNeed.toLocaleString()} XP`}
          >
            <div className="flex items-baseline gap-1 shrink-0">
              <span className="text-[10px] font-medium uppercase tracking-wider text-[#c5ced8]">Lv</span>
              <span className="level-badge text-xs sm:text-[13px] font-bold tabular-nums">{level}</span>
            </div>
            <div className="xp-bar-track w-14 md:w-20 lg:w-28 shrink-0 hidden md:block">
              <div className="xp-bar-fill" style={{ width: `${xpPct}%` }} />
            </div>
            <span className="text-[10px] text-[#c7d0da] font-mono tabular-nums shrink-0 hidden xl:inline whitespace-nowrap">
              {fmtCompact(xp)}/{fmtCompact(xpNeed)}
            </span>
          </div>
        </div>

        {/* ── Right: Borderless Inline Currencies (Sample 2) + Actions ── */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 px-1 sm:px-1.5 shrink-0">
            <div
              className="flex items-center gap-1.5 whitespace-nowrap select-none"
              title={gold.toLocaleString() + " Vàng"}
            >
              <GoldStarCoinIcon className="size-[17px] sm:size-5" />
              <span
                key={gold}
                className="font-mono text-xs sm:text-[13px] font-semibold tabular-nums text-[#fbf5e6] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]"
              >
                {fmtCompact(gold)}
              </span>
            </div>

            <div className="w-px h-3.5 sm:h-4 bg-[#f1e5c6]/24 shrink-0" />

            <div
              className="flex items-center gap-1.5 whitespace-nowrap select-none"
              title={gems.toLocaleString() + " Đá quý"}
            >
              <SapphireSparkleGemIcon className="size-[17px] sm:size-5" />
              <span
                key={gems}
                className="font-mono text-xs sm:text-[13px] font-semibold tabular-nums text-[#eef7ff] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]"
              >
                {fmtCompact(gems)}
              </span>
            </div>
          </div>

          <FpsBadge compact className="hidden min-[460px]:inline-flex" />

          <div className="w-px h-4 bg-[#f1e5c6]/22 mx-0.5 shrink-0 hidden sm:block" />

          <button onClick={handleToggleMute} title={sfxMuted || sfxVolume <= 0 ? "Bật âm thanh (Đòn đánh & Nút bấm)" : "Tắt nhanh âm thanh"} className="header-icon-btn !size-7">
            {sfxMuted || sfxVolume <= 0 ? <VolumeX className="size-3.5 text-[#e88174]" /> : <Volume2 className="size-3.5" />}
          </button>

          <button onClick={handleToggleMusic} title={musicMuted || musicVolume <= 0 ? "Bật nhạc nền" : "Tắt nhạc nền"} className="header-icon-btn !size-7">
            {musicMuted || musicVolume <= 0 ? <Music2 className="size-3.5 opacity-45" /> : <Music className="size-3.5 text-[#f2e2b8]" />}
          </button>

          <button onClick={handleNextTrack} title="Đổi bản nhạc nền khác" aria-label="Đổi bản nhạc nền khác" className="header-icon-btn !size-7 hidden sm:flex">
            <SkipForward className="size-3.5 text-[#f2e2b8]" />
          </button>

          <button
            onClick={() => { playSound("ui_click"); setSettingsOpen(true) }}
            title="Cài đặt Đồ họa & Âm thanh"
            aria-label="Mở cài đặt đồ họa và âm thanh"
            className="header-icon-btn !size-7"
          >
            <Settings className="size-3.5 text-[#f2e2b8]" />
          </button>

          <button onClick={() => { playSound("ui_click"); toggleFullscreen() }} title={isFullscreen ? "Thu nhỏ" : "Toàn màn hình"} className="header-icon-btn !size-7 hidden sm:flex">
            {isFullscreen ? <Minimize className="size-3.5" /> : <Maximize className="size-3.5" />}
          </button>

          <div className="w-px h-4 bg-[#f1e5c6]/22 mx-0.5 shrink-0 hidden md:block" />

          <CloudSaveWidget
            username={username}
            status={status}
            errorMsg={errorMsg}
            onLogoutConfirm={handleLogoutAndReturn}
            onManualSave={manualSave}
          />
        </div>
      </div>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  )
}
