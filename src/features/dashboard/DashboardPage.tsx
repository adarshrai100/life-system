import HunterStatusCard from './components/HunterStatusCard'
import SummaryCards from './components/SummaryCards'
import DomainOverview from './components/DomainOverview'
import AttributeOverview from './components/AttributeOverview'
import DailyObjectives from './components/DailyObjectives'
import UpcomingMilestones from './components/UpcomingMilestones'
import RecentActivity from './components/RecentActivity'

import { initialDashboardData } from '../../data/dashboard'
import { initialQuests } from '../../data/quests'
import { initialMilestones } from '../../data/milestones'
import { initialActivities } from '../../data/activities'

function DashboardPage() {
  const { player, summary, domains, attributes } = initialDashboardData

  return (
    <div className="space-y-10">
      <div>
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-primary">
          Personal Development Interface
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome to Life System
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted sm:text-base">
          Your journey of progression starts here. Build your character,
          complete quests, and develop every aspect of your life.
        </p>
      </div>

      <HunterStatusCard player={player} />

      <SummaryCards summary={summary} />

      <DailyObjectives quests={initialQuests} />

      <UpcomingMilestones milestones={initialMilestones} />

      <DomainOverview domains={domains} />

      <AttributeOverview attributes={attributes} />

      <RecentActivity activities={initialActivities} />
    </div>
  )
}

export default DashboardPage