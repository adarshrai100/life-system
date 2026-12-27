import type { ActivityRecord } from '../features/dashboard/types/activity'

export const initialActivities: ActivityRecord[] = [
  {
    id: 'activity-001',
    type: 'quest-completed',
    title: 'Japanese study session completed',
    description: 'Completed a focused language revision session.',
    domainId: 'learning',
    xpEarned: 35,
    createdAt: '2026-12-27T19:30:00',
  },
  {
    id: 'activity-002',
    type: 'milestone-completed',
    title: 'Portfolio milestone achieved',
    description: 'Completed a development milestone for a game project.',
    domainId: 'creativity',
    xpEarned: 110,
    createdAt: '2026-12-27T16:15:00',
  },
  {
    id: 'activity-003',
    type: 'attribute-progress',
    title: 'Intelligence improved',
    description: 'Learning activities contributed to Intelligence progression.',
    domainId: 'learning',
    xpEarned: 20,
    createdAt: '2026-12-27T12:00:00',
  },
  {
    id: 'activity-004',
    type: 'quest-completed',
    title: 'Workout completed',
    description: 'Completed a planned fitness session.',
    domainId: 'fitness',
    xpEarned: 65,
    createdAt: '2026-12-26T18:00:00',
  },
]