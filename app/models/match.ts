import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { MatchSchema } from '#database/schema'
import Competition from '#models/competition'
import Participant from '#models/participant'

export default class Match extends MatchSchema {
  @belongsTo(() => Competition, {
    foreignKey: 'competitionId',
  })
  declare competition: BelongsTo<typeof Competition>

  @belongsTo(() => Participant, {
    foreignKey: 'playerRedId',
  })
  declare playerRed: BelongsTo<typeof Participant>

  @belongsTo(() => Participant, {
    foreignKey: 'playerBlueId',
  })
  declare playerBlue: BelongsTo<typeof Participant>

  @belongsTo(() => Participant, {
    foreignKey: 'winnerId',
  })
  declare winner: BelongsTo<typeof Participant>

  @belongsTo(() => Match, {
    foreignKey: 'nextMatchId',
  })
  declare nextMatch: BelongsTo<typeof Match>

  @belongsTo(() => Match, {
    foreignKey: 'loserNextMatchId',
  })
  declare loserNextMatch: BelongsTo<typeof Match>
}
