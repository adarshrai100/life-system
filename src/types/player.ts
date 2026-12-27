
export type HunterRank =
  | 'E'
  | 'D'
  | 'C'
  | 'B'
  | 'A'
  | 'S'
  | 'SS'
  | 'SSS'

export interface PlayerIdentity {
  realName: string
  hunterName: string
  title: string
  avatarUrl?: string
}

export interface PlayerProgression {
  level: number
  currentXp: number
  xpToNextLevel: number
  totalXp: number
  rank: HunterRank
}

export interface PlayerProfile {
  identity: PlayerIdentity
  progression: PlayerProgression
}
