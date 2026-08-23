import { create } from 'zustand'

/**
 * Global application state.
 * Manages scene progression, loading, music, and interactive state.
 */
const useStore = create((set) => ({
  // --- Loading ---
  isLoading: true,
  loadingProgress: 0,
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
  finishLoading: () => set({ isLoading: false }),

  // --- Cinematic Opening ---
  cinematicComplete: false,
  setCinematicComplete: () => set({ cinematicComplete: true, isLoading: false }),

  // --- Current Scene (1–7) ---
  currentScene: 0,
  setCurrentScene: (scene) => set({ currentScene: scene }),

  // --- Active Brother ---
  activeBrother: null,
  setActiveBrother: (id) => set({ activeBrother: id }),
  clearActiveBrother: () => set({ activeBrother: null }),

  // --- Music ---
  isMusicPlaying: false,
  musicVolume: 0.25,
  setMusicVolume: (volume) => set({ musicVolume: volume }),
  playMusic: () => set({ isMusicPlaying: true }),
  toggleMusic: () => set((s) => ({ isMusicPlaying: !s.isMusicPlaying })),

  // --- Envelope ---
  openedEnvelopes: new Set(),
  openEnvelope: (brotherId) =>
    set((s) => {
      const newSet = new Set(s.openedEnvelopes)
      newSet.add(brotherId)
      return { openedEnvelopes: newSet }
    }),

  // --- Wishes Wall ---
  wishes: [],
  addWish: (wish) => set((s) => ({ wishes: [...s.wishes, wish] })),

  // --- Easter Eggs ---
  easterEggPopup: null,
  showEasterEgg: (data) => set({ easterEggPopup: data }),
  hideEasterEgg: () => set({ easterEggPopup: null }),

  // --- Rakhi Ceremony ---
  rakhiTied: false,
  tieRakhi: () => set({ rakhiTied: true }),
  
  ceremonyStage: 0, // 0: intro, 1: diya, 2: kumkum, 3: sweet, 4: rakhi_reveal, 5: rakhi_grabbed
  setCeremonyStage: (stage) => set({ ceremonyStage: stage }),
  
  rakhiDragPosition: { x: 0, y: 0 },
  setRakhiDragPosition: (pos) => set({ rakhiDragPosition: pos }),

  // --- Treasure ---
  treasureOpened: false,
  openTreasure: () => set({ treasureOpened: true }),

  // --- Sound Enabled ---
  soundEnabled: true,
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  // --- Gift Box ---
  giftBoxOpened: false,
  openGiftBox: () => set({ giftBoxOpened: true }),

  // --- Photo Viewer ---
  isViewerOpen: false,
  setViewerOpen: (isOpen) => set({ isViewerOpen: isOpen }),

  // --- Reset Entire Experience ---
  resetExperience: () => set({
    currentScene: 1,
    activeBrother: null,
    openedEnvelopes: new Set(),
    rakhiTied: false,
    ceremonyStage: 0,
    rakhiDragPosition: { x: 0, y: 0 },
    treasureOpened: false,
    giftBoxOpened: false,
    easterEggPopup: null,
    // Note: wishes are kept or cleared? Let's clear wishes if resetting experience, or keep them?
    // User requested: "reset brother/photo/note/ceremony progress". Let's reset everything but music.
    wishes: [],
  }),
}))

export default useStore
