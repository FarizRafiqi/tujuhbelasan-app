import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'budgets'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('type').notNullable() // income, expense
      table.string('category').notNullable() // Kesekretariatan, Perlengkapan, Konsumsi, Hadiah, Donasi Warga, Sponsor, dll
      table.string('item_name').notNullable()
      table.integer('qty').notNullable()
      table.string('unit').notNullable() // pcs, box, hari, orang
      table.bigInteger('price').notNullable() // unit price
      table.bigInteger('total_price').notNullable()
      table.bigInteger('realized_price').nullable()
      table.string('status').notNullable().defaultTo('planned') // planned, realized

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}