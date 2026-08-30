import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'competitions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('name').notNullable()
      table.text('description').nullable()
      table.integer('max_participants').nullable()
      table.integer('category_id').unsigned().references('id').inTable('categories').notNullable()
      table.string('type').notNullable().defaultTo('individual') // individual, team
      table.text('rules').nullable()
      table.string('system').notNullable().defaultTo('single_elimination') // single_elimination, round_robin

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}