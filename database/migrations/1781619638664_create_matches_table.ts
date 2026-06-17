import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'matches'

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
      table.integer('match_no').notNullable()
      table.integer('round_no').notNullable()
      table.string('stage').notNullable() // Penyisihan, Semifinal, Final, etc.
      table.string('status').notNullable().defaultTo('scheduled') // scheduled, in_progress, completed
      table
        .integer('player_red_id')
        .unsigned()
        .references('id')
        .inTable('participants')
        .onDelete('SET NULL')
        .nullable()
      table
        .integer('player_blue_id')
        .unsigned()
        .references('id')
        .inTable('participants')
        .onDelete('SET NULL')
        .nullable()
      table.integer('player_red_score').nullable()
      table.integer('player_blue_score').nullable()
      table
        .integer('winner_id')
        .unsigned()
        .references('id')
        .inTable('participants')
        .onDelete('SET NULL')
        .nullable()
      table
        .integer('next_match_id')
        .unsigned()
        .references('id')
        .inTable('matches')
        .onDelete('SET NULL')
        .nullable()
      table.string('next_match_side').nullable() // RED, BLUE
      table
        .integer('loser_next_match_id')
        .unsigned()
        .references('id')
        .inTable('matches')
        .onDelete('SET NULL')
        .nullable()
      table.string('loser_next_match_side').nullable() // RED, BLUE
      table.string('group_name').nullable() // For round robin / group stage

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}