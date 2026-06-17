import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { CompetitionSchema } from '#database/schema'
import Participant from '#models/participant'
import Match from '#models/match'

export default class Competition extends CompetitionSchema {
  @hasMany(() => Participant, {
    foreignKey: 'competitionId',
  })
  declare participants: HasMany<typeof Participant>

  @hasMany(() => Match, {
    foreignKey: 'competitionId',
  })
  declare matches: HasMany<typeof Match>
}
