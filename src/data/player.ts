
import type { PlayerProfile } from '../types/player'

export const initialPlayerProfile: PlayerProfile & { id: string } = {
  id: 'default-player',

  identity: {
    realName: '',
    hunterName: 'The Awakened',
    title: 'New Awakening',
  },

  progression: {
    level: 1,
    currentXp: 0,
    xpToNextLevel: 100,
    totalXp: 0,
    rank: 'E',
  },
}
