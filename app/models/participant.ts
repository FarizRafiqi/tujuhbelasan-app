import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { ParticipantSchema } from '#database/schema'
import Competition from '#models/competition'
import TeamMember from '#models/team_member'

export default class Participant extends ParticipantSchema {
  @belongsTo(() => Competition, {
    foreignKey: 'competitionId',
  })
  declare competition: BelongsTo<typeof Competition>

  @hasMany(() => TeamMember, {
    foreignKey: 'participantId',
  })
  declare teamMembers: HasMany<typeof TeamMember>
}
