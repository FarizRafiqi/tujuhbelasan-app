import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'landing': { paramsTuple?: []; params?: {} }
    'home': { paramsTuple?: []; params?: {} }
    'competitions.index': { paramsTuple?: []; params?: {} }
    'competitions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'competitions.store_participant': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.index': { paramsTuple?: []; params?: {} }
    'bracket.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'competitions.store': { paramsTuple?: []; params?: {} }
    'competitions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.generate': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.reset': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.update_match': { paramsTuple: [ParamValue]; params: {'matchId': ParamValue} }
    'committee.index': { paramsTuple?: []; params?: {} }
    'committee.store_member': { paramsTuple?: []; params?: {} }
    'committee.store_task': { paramsTuple?: []; params?: {} }
    'committee.update_task': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'budget.index': { paramsTuple?: []; params?: {} }
    'budget.store': { paramsTuple?: []; params?: {} }
    'budget.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'proposal.index': { paramsTuple?: []; params?: {} }
    'proposal.update': { paramsTuple?: []; params?: {} }
    'proposal.export_docx': { paramsTuple?: []; params?: {} }
    'ai.index': { paramsTuple?: []; params?: {} }
    'ai.recommend_games': { paramsTuple?: []; params?: {} }
    'ai.recommend_decor': { paramsTuple?: []; params?: {} }
    'ai.store_inspiration': { paramsTuple?: []; params?: {} }
    'settings.index': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'landing': { paramsTuple?: []; params?: {} }
    'home': { paramsTuple?: []; params?: {} }
    'competitions.index': { paramsTuple?: []; params?: {} }
    'competitions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.index': { paramsTuple?: []; params?: {} }
    'bracket.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'committee.index': { paramsTuple?: []; params?: {} }
    'budget.index': { paramsTuple?: []; params?: {} }
    'proposal.index': { paramsTuple?: []; params?: {} }
    'proposal.export_docx': { paramsTuple?: []; params?: {} }
    'ai.index': { paramsTuple?: []; params?: {} }
    'settings.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'landing': { paramsTuple?: []; params?: {} }
    'home': { paramsTuple?: []; params?: {} }
    'competitions.index': { paramsTuple?: []; params?: {} }
    'competitions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.index': { paramsTuple?: []; params?: {} }
    'bracket.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'committee.index': { paramsTuple?: []; params?: {} }
    'budget.index': { paramsTuple?: []; params?: {} }
    'proposal.index': { paramsTuple?: []; params?: {} }
    'proposal.export_docx': { paramsTuple?: []; params?: {} }
    'ai.index': { paramsTuple?: []; params?: {} }
    'settings.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'competitions.store_participant': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'competitions.store': { paramsTuple?: []; params?: {} }
    'bracket.generate': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.reset': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'bracket.update_match': { paramsTuple: [ParamValue]; params: {'matchId': ParamValue} }
    'committee.store_member': { paramsTuple?: []; params?: {} }
    'committee.store_task': { paramsTuple?: []; params?: {} }
    'committee.update_task': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'budget.store': { paramsTuple?: []; params?: {} }
    'proposal.update': { paramsTuple?: []; params?: {} }
    'ai.recommend_games': { paramsTuple?: []; params?: {} }
    'ai.recommend_decor': { paramsTuple?: []; params?: {} }
    'ai.store_inspiration': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'competitions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'budget.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}