import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'participants'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('competition_id')
        .unsigned()
        .references('id')
        .inTable('competitions')
        .onDelete('CASCADE')
        .notNullable()
      table.string('name').notNullable()
      table.string('phone').notNullable()
      table.string('address').nullable()
      table.boolean('is_approved').notNullable().defaultTo(true)

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}