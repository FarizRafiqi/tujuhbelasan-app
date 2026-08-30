/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  landing: typeof routes['landing']
  home: typeof routes['home']
  competitions: {
    index: typeof routes['competitions.index']
    show: typeof routes['competitions.show']
    storeParticipant: typeof routes['competitions.store_participant']
    store: typeof routes['competitions.store']
    destroy: typeof routes['competitions.destroy']
  }
  bracket: {
    index: typeof routes['bracket.index']
    show: typeof routes['bracket.show']
    generate: typeof routes['bracket.generate']
    reset: typeof routes['bracket.reset']
    updateMatch: typeof routes['bracket.update_match']
  }
  newAccount: {
    create: typeof routes['new_account.create']
    store: typeof routes['new_account.store']
  }
  session: {
    create: typeof routes['session.create']
    store: typeof routes['session.store']
    destroy: typeof routes['session.destroy']
  }
  committee: {
    index: typeof routes['committee.index']
    storeMember: typeof routes['committee.store_member']
    storeTask: typeof routes['committee.store_task']
    updateTask: typeof routes['committee.update_task']
  }
  budget: {
    index: typeof routes['budget.index']
    store: typeof routes['budget.store']
    destroy: typeof routes['budget.destroy']
  }
  proposal: {
    index: typeof routes['proposal.index']
    update: typeof routes['proposal.update']
    exportDocx: typeof routes['proposal.export_docx']
  }
  ai: {
    index: typeof routes['ai.index']
    recommendGames: typeof routes['ai.recommend_games']
    recommendDecor: typeof routes['ai.recommend_decor']
    storeInspiration: typeof routes['ai.store_inspiration']
  }
  settings: {
    index: typeof routes['settings.index']
  }
}
