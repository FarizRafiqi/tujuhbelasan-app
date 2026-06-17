import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { TaskSchema } from '#database/schema'
import CommitteeMember from '#models/committee_member'

export default class Task extends TaskSchema {
  @belongsTo(() => CommitteeMember, {
    foreignKey: 'assignedTo',
  })
  declare assignee: BelongsTo<typeof CommitteeMember>
}
