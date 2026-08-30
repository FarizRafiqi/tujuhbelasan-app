/* eslint-disable prettier/prettier */
/// <reference path="../manifest.d.ts" />

import type { ExtractBody, ExtractErrorResponse, ExtractQuery, ExtractQueryForGet, ExtractResponse } from '@tuyau/core/types'
import type { InferInput, SimpleError } from '@vinejs/vine/types'

export type ParamValue = string | number | bigint | boolean

export interface Registry {
  'landing': {
    methods: ["GET","HEAD"]
    pattern: '/'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'home': {
    methods: ["GET","HEAD"]
    pattern: '/dashboard'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
  'competitions.index': {
    methods: ["GET","HEAD"]
    pattern: '/competitions'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['index']>>>
    }
  }
  'competitions.show': {
    methods: ["GET","HEAD"]
    pattern: '/competitions/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['show']>>>
    }
  }
  'competitions.store_participant': {
    methods: ["POST"]
    pattern: '/competitions/:id/register'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['storeParticipant']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['storeParticipant']>>>
    }
  }
  'bracket.index': {
    methods: ["GET","HEAD"]
    pattern: '/bracket'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['index']>>>
    }
  }
  'bracket.show': {
    methods: ["GET","HEAD"]
    pattern: '/bracket/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['show']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['show']>>>
    }
  }
  'new_account.create': {
    methods: ["GET","HEAD"]
    pattern: '/signup'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/register_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/register_controller').default['create']>>>
    }
  }
  'new_account.store': {
    methods: ["POST"]
    pattern: '/signup'
    types: {
      body: ExtractBody<InferInput<(typeof import('#validators/user').signupValidator)>>
      paramsTuple: []
      params: {}
      query: ExtractQuery<InferInput<(typeof import('#validators/user').signupValidator)>>
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/register_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/register_controller').default['store']>>> | { status: 422; response: { errors: SimpleError[] } }
    }
  }
  'session.create': {
    methods: ["GET","HEAD"]
    pattern: '/login'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['create']>>>
    }
  }
  'session.store': {
    methods: ["POST"]
    pattern: '/login'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['store']>>>
    }
  }
  'session.destroy': {
    methods: ["POST"]
    pattern: '/logout'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/session_controller').default['destroy']>>>
    }
  }
  'competitions.store': {
    methods: ["POST"]
    pattern: '/competitions'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['store']>>>
    }
  }
  'competitions.destroy': {
    methods: ["DELETE"]
    pattern: '/competitions/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/competitions_controller').default['destroy']>>>
    }
  }
  'bracket.generate': {
    methods: ["POST"]
    pattern: '/bracket/:id/generate'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['generate']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['generate']>>>
    }
  }
  'bracket.reset': {
    methods: ["POST"]
    pattern: '/bracket/:id/reset'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['reset']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['reset']>>>
    }
  }
  'bracket.update_match': {
    methods: ["POST"]
    pattern: '/bracket/matches/:matchId'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { matchId: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['updateMatch']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/brackets_controller').default['updateMatch']>>>
    }
  }
  'committee.index': {
    methods: ["GET","HEAD"]
    pattern: '/committee'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['index']>>>
    }
  }
  'committee.store_member': {
    methods: ["POST"]
    pattern: '/committee/members'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['storeMember']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['storeMember']>>>
    }
  }
  'committee.store_task': {
    methods: ["POST"]
    pattern: '/committee/tasks'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['storeTask']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['storeTask']>>>
    }
  }
  'committee.update_task': {
    methods: ["POST"]
    pattern: '/committee/tasks/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['updateTask']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/committees_controller').default['updateTask']>>>
    }
  }
  'budget.index': {
    methods: ["GET","HEAD"]
    pattern: '/budget'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['index']>>>
    }
  }
  'budget.store': {
    methods: ["POST"]
    pattern: '/budget'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['store']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['store']>>>
    }
  }
  'budget.destroy': {
    methods: ["DELETE"]
    pattern: '/budget/:id'
    types: {
      body: {}
      paramsTuple: [ParamValue]
      params: { id: ParamValue }
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['destroy']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/budgets_controller').default['destroy']>>>
    }
  }
  'proposal.index': {
    methods: ["GET","HEAD"]
    pattern: '/proposal'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['index']>>>
    }
  }
  'proposal.update': {
    methods: ["POST"]
    pattern: '/proposal'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['update']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['update']>>>
    }
  }
  'proposal.export_docx': {
    methods: ["GET","HEAD"]
    pattern: '/proposal/export/docx'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['exportDocx']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/proposals_controller').default['exportDocx']>>>
    }
  }
  'ai.index': {
    methods: ["GET","HEAD"]
    pattern: '/ai'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['index']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['index']>>>
    }
  }
  'ai.recommend_games': {
    methods: ["POST"]
    pattern: '/ai/recommend-games'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['recommendGames']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['recommendGames']>>>
    }
  }
  'ai.recommend_decor': {
    methods: ["POST"]
    pattern: '/ai/recommend-decor'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['recommendDecor']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['recommendDecor']>>>
    }
  }
  'ai.store_inspiration': {
    methods: ["POST"]
    pattern: '/ai/inspiration'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: ExtractResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['storeInspiration']>>>
      errorResponse: ExtractErrorResponse<Awaited<ReturnType<import('#controllers/ais_controller').default['storeInspiration']>>>
    }
  }
  'settings.index': {
    methods: ["GET","HEAD"]
    pattern: '/settings'
    types: {
      body: {}
      paramsTuple: []
      params: {}
      query: {}
      response: unknown
      errorResponse: unknown
    }
  }
}
