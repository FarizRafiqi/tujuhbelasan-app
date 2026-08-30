/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'landing': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [{"old":"/","type":0,"val":"/","end":""}],
    types: placeholder as Registry['landing']['types'],
  },
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/dashboard',
    tokens: [{"old":"/dashboard","type":0,"val":"dashboard","end":""}],
    types: placeholder as Registry['home']['types'],
  },
  'competitions.index': {
    methods: ["GET","HEAD"],
    pattern: '/competitions',
    tokens: [{"old":"/competitions","type":0,"val":"competitions","end":""}],
    types: placeholder as Registry['competitions.index']['types'],
  },
  'competitions.show': {
    methods: ["GET","HEAD"],
    pattern: '/competitions/:id',
    tokens: [{"old":"/competitions/:id","type":0,"val":"competitions","end":""},{"old":"/competitions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['competitions.show']['types'],
  },
  'competitions.store_participant': {
    methods: ["POST"],
    pattern: '/competitions/:id/register',
    tokens: [{"old":"/competitions/:id/register","type":0,"val":"competitions","end":""},{"old":"/competitions/:id/register","type":1,"val":"id","end":""},{"old":"/competitions/:id/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['competitions.store_participant']['types'],
  },
  'bracket.index': {
    methods: ["GET","HEAD"],
    pattern: '/bracket',
    tokens: [{"old":"/bracket","type":0,"val":"bracket","end":""}],
    types: placeholder as Registry['bracket.index']['types'],
  },
  'bracket.show': {
    methods: ["GET","HEAD"],
    pattern: '/bracket/:id',
    tokens: [{"old":"/bracket/:id","type":0,"val":"bracket","end":""},{"old":"/bracket/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['bracket.show']['types'],
  },
  'new_account.create': {
    methods: ["GET","HEAD"],
    pattern: '/signup',
    tokens: [{"old":"/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['new_account.create']['types'],
  },
  'new_account.store': {
    methods: ["POST"],
    pattern: '/signup',
    tokens: [{"old":"/signup","type":0,"val":"signup","end":""}],
    types: placeholder as Registry['new_account.store']['types'],
  },
  'session.create': {
    methods: ["GET","HEAD"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['session.create']['types'],
  },
  'session.store': {
    methods: ["POST"],
    pattern: '/login',
    tokens: [{"old":"/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['session.store']['types'],
  },
  'session.destroy': {
    methods: ["POST"],
    pattern: '/logout',
    tokens: [{"old":"/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['session.destroy']['types'],
  },
  'competitions.store': {
    methods: ["POST"],
    pattern: '/competitions',
    tokens: [{"old":"/competitions","type":0,"val":"competitions","end":""}],
    types: placeholder as Registry['competitions.store']['types'],
  },
  'competitions.destroy': {
    methods: ["DELETE"],
    pattern: '/competitions/:id',
    tokens: [{"old":"/competitions/:id","type":0,"val":"competitions","end":""},{"old":"/competitions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['competitions.destroy']['types'],
  },
  'bracket.generate': {
    methods: ["POST"],
    pattern: '/bracket/:id/generate',
    tokens: [{"old":"/bracket/:id/generate","type":0,"val":"bracket","end":""},{"old":"/bracket/:id/generate","type":1,"val":"id","end":""},{"old":"/bracket/:id/generate","type":0,"val":"generate","end":""}],
    types: placeholder as Registry['bracket.generate']['types'],
  },
  'bracket.reset': {
    methods: ["POST"],
    pattern: '/bracket/:id/reset',
    tokens: [{"old":"/bracket/:id/reset","type":0,"val":"bracket","end":""},{"old":"/bracket/:id/reset","type":1,"val":"id","end":""},{"old":"/bracket/:id/reset","type":0,"val":"reset","end":""}],
    types: placeholder as Registry['bracket.reset']['types'],
  },
  'bracket.update_match': {
    methods: ["POST"],
    pattern: '/bracket/matches/:matchId',
    tokens: [{"old":"/bracket/matches/:matchId","type":0,"val":"bracket","end":""},{"old":"/bracket/matches/:matchId","type":0,"val":"matches","end":""},{"old":"/bracket/matches/:matchId","type":1,"val":"matchId","end":""}],
    types: placeholder as Registry['bracket.update_match']['types'],
  },
  'committee.index': {
    methods: ["GET","HEAD"],
    pattern: '/committee',
    tokens: [{"old":"/committee","type":0,"val":"committee","end":""}],
    types: placeholder as Registry['committee.index']['types'],
  },
  'committee.store_member': {
    methods: ["POST"],
    pattern: '/committee/members',
    tokens: [{"old":"/committee/members","type":0,"val":"committee","end":""},{"old":"/committee/members","type":0,"val":"members","end":""}],
    types: placeholder as Registry['committee.store_member']['types'],
  },
  'committee.store_task': {
    methods: ["POST"],
    pattern: '/committee/tasks',
    tokens: [{"old":"/committee/tasks","type":0,"val":"committee","end":""},{"old":"/committee/tasks","type":0,"val":"tasks","end":""}],
    types: placeholder as Registry['committee.store_task']['types'],
  },
  'committee.update_task': {
    methods: ["POST"],
    pattern: '/committee/tasks/:id',
    tokens: [{"old":"/committee/tasks/:id","type":0,"val":"committee","end":""},{"old":"/committee/tasks/:id","type":0,"val":"tasks","end":""},{"old":"/committee/tasks/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['committee.update_task']['types'],
  },
  'budget.index': {
    methods: ["GET","HEAD"],
    pattern: '/budget',
    tokens: [{"old":"/budget","type":0,"val":"budget","end":""}],
    types: placeholder as Registry['budget.index']['types'],
  },
  'budget.store': {
    methods: ["POST"],
    pattern: '/budget',
    tokens: [{"old":"/budget","type":0,"val":"budget","end":""}],
    types: placeholder as Registry['budget.store']['types'],
  },
  'budget.destroy': {
    methods: ["DELETE"],
    pattern: '/budget/:id',
    tokens: [{"old":"/budget/:id","type":0,"val":"budget","end":""},{"old":"/budget/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['budget.destroy']['types'],
  },
  'proposal.index': {
    methods: ["GET","HEAD"],
    pattern: '/proposal',
    tokens: [{"old":"/proposal","type":0,"val":"proposal","end":""}],
    types: placeholder as Registry['proposal.index']['types'],
  },
  'proposal.update': {
    methods: ["POST"],
    pattern: '/proposal',
    tokens: [{"old":"/proposal","type":0,"val":"proposal","end":""}],
    types: placeholder as Registry['proposal.update']['types'],
  },
  'proposal.export_docx': {
    methods: ["GET","HEAD"],
    pattern: '/proposal/export/docx',
    tokens: [{"old":"/proposal/export/docx","type":0,"val":"proposal","end":""},{"old":"/proposal/export/docx","type":0,"val":"export","end":""},{"old":"/proposal/export/docx","type":0,"val":"docx","end":""}],
    types: placeholder as Registry['proposal.export_docx']['types'],
  },
  'ai.index': {
    methods: ["GET","HEAD"],
    pattern: '/ai',
    tokens: [{"old":"/ai","type":0,"val":"ai","end":""}],
    types: placeholder as Registry['ai.index']['types'],
  },
  'ai.recommend_games': {
    methods: ["POST"],
    pattern: '/ai/recommend-games',
    tokens: [{"old":"/ai/recommend-games","type":0,"val":"ai","end":""},{"old":"/ai/recommend-games","type":0,"val":"recommend-games","end":""}],
    types: placeholder as Registry['ai.recommend_games']['types'],
  },
  'ai.recommend_decor': {
    methods: ["POST"],
    pattern: '/ai/recommend-decor',
    tokens: [{"old":"/ai/recommend-decor","type":0,"val":"ai","end":""},{"old":"/ai/recommend-decor","type":0,"val":"recommend-decor","end":""}],
    types: placeholder as Registry['ai.recommend_decor']['types'],
  },
  'ai.store_inspiration': {
    methods: ["POST"],
    pattern: '/ai/inspiration',
    tokens: [{"old":"/ai/inspiration","type":0,"val":"ai","end":""},{"old":"/ai/inspiration","type":0,"val":"inspiration","end":""}],
    types: placeholder as Registry['ai.store_inspiration']['types'],
  },
  'settings.index': {
    methods: ["GET","HEAD"],
    pattern: '/settings',
    tokens: [{"old":"/settings","type":0,"val":"settings","end":""}],
    types: placeholder as Registry['settings.index']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
