import type { Milestone } from '../features/dashboard/components/UpcomingMilestones'

export const initialMilestones: Milestone[] = [
  {
    id: 'milestone-001',
    title: 'Reach Japanese N3 proficiency',
    description: 'Build consistent Japanese language skills.',
    domain: 'learning',
    progress: 2,
    target: 5,
    rewardXp: 180,
  },
  {
    id: 'milestone-002',
    title: 'Complete a portfolio game',
    description: 'Finish and polish a complete game project.',
    domain: 'creativity',
    progress: 1,
    target: 4,
    rewardXp: 180,
  },
  {
    id: 'milestone-003',
    title: 'Improve professional capabilities',
    description: 'Complete key career development objectives.',
    domain: 'career',
    progress: 1,
    target: 3,
    rewardXp: 110,
  },
]