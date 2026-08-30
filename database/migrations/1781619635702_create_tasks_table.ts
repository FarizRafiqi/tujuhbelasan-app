import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tasks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('title').notNullable()
      table.text('description').nullable()
      table.string('status').notNullable().defaultTo('todo') // todo, in_progress, done
      table
        .integer('assigned_to')
        .unsigned()
        .references('id')
        .inTable('committee_members')
        .onDelete('SET NULL')
        .nullable()
      table.date('start_date').nullable()
      table.date('due_date').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}