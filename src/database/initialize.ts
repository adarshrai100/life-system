
import { db } from './db'

import { initialPlayerProfile } from '../data/player'
import { domains } from '../data/domains'
import { attributes } from '../data/attributes'

export async function initializeDatabase(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.playerProfiles,
      db.domains,
      db.domainProgress,
      db.attributes,
      db.attributeProgress,
    ],
    async () => {
      if (await db.playerProfiles.count() === 0) {
        await db.playerProfiles.add(initialPlayerProfile)
      }

      if (await db.domains.count() === 0) {
        await db.domains.bulkAdd(domains)
      }

      if (await db.domainProgress.count() === 0) {
        await db.domainProgress.bulkAdd(
          domains.map((domain) => ({
            domainId: domain.id,
            totalXp: 0,
            level: 1,
            completedMilestones: 0,
            activeGoals: 0,
          })),
        )
      }

      if (await db.attributes.count() === 0) {
        await db.attributes.bulkAdd(attributes)
      }

      if (await db.attributeProgress.count() === 0) {
        await db.attributeProgress.bulkAdd(
          attributes.map((attribute) => ({
            attributeId: attribute.id,
            level: 1,
            currentXp: 0,
            xpToNextLevel: 100,
            totalXp: 0,
          })),
        )
      }
    },
  )
}
