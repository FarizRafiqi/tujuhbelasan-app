import { hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { CommitteeMemberSchema } from '#database/schema'
import Task from '#models/task'

export default class CommitteeMember extends CommitteeMemberSchema {
  @hasMany(() => Task, {
    foreignKey: 'assignedTo',
  })
  declare tasks: HasMany<typeof Task>
}
