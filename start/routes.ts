import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

// 1. Public Routes (Akses Warga & Panitia)
import Competition from '#models/competition'
import Participant from '#models/participant'
import Budget from '#models/budget'
import TimelineEvent from '#models/timeline_event'

router.get('/', async ({ inertia, auth, response }) => {
  const isLoggedIn = await auth.use('web').check()
  if (isLoggedIn) {
    return response.redirect().toRoute('home')
  }

  const competitionsCount = await Competition.query().count('* as total')
  const participantsCount = await Participant.query().where('isApproved', true).count('* as total')

  return inertia.render('landing', {
    competitionsCount: Number(competitionsCount[0]?.$extras.total || 0),
    participantsCount: Number(participantsCount[0]?.$extras.total || 0),
  })
}).as('landing')

router.get('/dashboard', async ({ inertia }) => {
  const competitionsCount = await Competition.query().count('* as total')
  const participantsCount = await Participant.query().where('isApproved', true).count('* as total')
  const timeline = await TimelineEvent.query().orderBy('date', 'asc')
  const budgets = await Budget.query()

  let totalPlannedIncome = 0
  let totalRealizedIncome = 0
  let totalPlannedExpense = 0
  let totalRealizedExpense = 0

  for (const b of budgets) {
    const total = Number(b.totalPrice)
    const realized = Number(b.realizedPrice || 0)

    if (b.type === 'income') {
      totalPlannedIncome += total
      totalRealizedIncome += b.status === 'realized' ? realized : 0
    } else {
      totalPlannedExpense += total
      totalRealizedExpense += b.status === 'realized' ? realized : 0
    }
  }

  return inertia.render('home', {
    competitionsCount: Number(competitionsCount[0]?.$extras.total || 0),
    participantsCount: Number(participantsCount[0]?.$extras.total || 0),
    timeline,
    budgetStats: {
      plannedIncome: totalPlannedIncome,
      realizedIncome: totalRealizedIncome,
      plannedExpense: totalPlannedExpense,
      realizedExpense: totalRealizedExpense,
      balance: totalRealizedIncome - totalRealizedExpense,
    }
  })
}).as('home').use(middleware.auth())

// Modul Lomba & Pendaftaran (Publik)
router.get('competitions', [controllers.Competitions, 'index']).as('competitions.index')
router.get('competitions/:id', [controllers.Competitions, 'show']).as('competitions.show')
router.post('competitions/:id/register', [controllers.Competitions, 'storeParticipant']).as('competitions.store_participant')

// Bagan Tanding (Publik - Bisa nonton bracket)
router.get('bracket', [controllers.Brackets, 'index']).as('bracket.index')
router.get('bracket/:id', [controllers.Brackets, 'show']).as('bracket.show')

// 2. Auth Routes (Signup & Login)
router
  .group(() => {
    router.get('signup', [controllers.Register, 'create']).as('new_account.create')
    router.post('signup', [controllers.Register, 'store']).as('new_account.store')

    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store']).as('session.store')
  })
  .use(middleware.guest())

// 3. Protected Routes (Panitia/Admin Only)
router
  .group(() => {
    // Logout
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')

    // Modul Lomba (Admin Actions)
    router.post('competitions', [controllers.Competitions, 'store']).as('competitions.store')
    router.delete('competitions/:id', [controllers.Competitions, 'destroy']).as('competitions.destroy')

    // Modul Bracket (Admin Actions)
    router.post('bracket/:id/generate', [controllers.Brackets, 'generate']).as('bracket.generate')
    router.post('bracket/:id/reset', [controllers.Brackets, 'reset']).as('bracket.reset')
    router.post('bracket/matches/:matchId', [controllers.Brackets, 'updateMatch']).as('bracket.update_match')

    // Modul Panitia & Tugas (Kanban)
    router.get('committee', [controllers.Committees, 'index']).as('committee.index')
    router.post('committee/members', [controllers.Committees, 'storeMember']).as('committee.store_member')
    router.post('committee/tasks', [controllers.Committees, 'storeTask']).as('committee.store_task')
    router.post('committee/tasks/:id', [controllers.Committees, 'updateTask']).as('committee.update_task')

    // Modul RAB Keuangan
    router.get('budget', [controllers.Budgets, 'index']).as('budget.index')
    router.post('budget', [controllers.Budgets, 'store']).as('budget.store')
    router.delete('budget/:id', [controllers.Budgets, 'destroy']).as('budget.destroy')

    // Modul Proposal Generator
    router.get('proposal', [controllers.Proposals, 'index']).as('proposal.index')
    router.post('proposal', [controllers.Proposals, 'update']).as('proposal.update')
    router.get('proposal/export/docx', [controllers.Proposals, 'exportDocx']).as('proposal.export_docx')

    // Modul AI & Papan Inspirasi
    router.get('ai', [controllers.Ais, 'index']).as('ai.index')
    router.post('ai/recommend-games', [controllers.Ais, 'recommendGames']).as('ai.recommend_games')
    router.post('ai/recommend-decor', [controllers.Ais, 'recommendDecor']).as('ai.recommend_decor')
    router.post('ai/inspiration', [controllers.Ais, 'storeInspiration']).as('ai.store_inspiration')

    // Modul Pengaturan
    router.get('settings', async ({ inertia }) => {
      return inertia.render('settings/index', {})
    }).as('settings.index')
  })
  .use(middleware.auth())
