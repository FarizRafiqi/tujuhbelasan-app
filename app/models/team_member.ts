import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { TeamMemberSchema } from '#database/schema'
import Participant from '#models/participant'

export default class TeamMember extends TeamMemberSchema {
  @belongsTo(() => Participant, {
    foreignKey: 'participantId',
  })
  declare participant: BelongsTo<typeof Participant>
}
