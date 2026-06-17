import type { HttpContext } from '@adonisjs/core/http'
import Budget from '#models/budget'

export default class BudgetsController {
  async index({ inertia }: HttpContext) {
    const budgets = await Budget.query().orderBy('createdAt', 'desc')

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

    const balance = totalRealizedIncome - totalRealizedExpense

    const summary = {
      totalPlannedIncome,
      totalRealizedIncome,
      totalPlannedExpense,
      totalRealizedExpense,
      balance,
    }

    return inertia.render('budget/index', {
      budgets,
      summary,
    })
  }

  async store({ request, response, session }: HttpContext) {
    const data = request.only(['type', 'category', 'itemName', 'qty', 'unit', 'price', 'realizedPrice', 'status'])

    if (!data.type || !data.category || !data.itemName || !data.qty || !data.price) {
      session.flash('error', 'Semua data budget wajib diisi!')
      return response.redirect().back()
    }

    const qty = Number(data.qty)
    const price = Number(data.price)
    const totalPrice = qty * price
    const realizedPrice = data.realizedPrice ? Number(data.realizedPrice) : (data.status === 'realized' ? totalPrice : 0)

    await Budget.create({
      type: data.type,
      category: data.category,
      itemName: data.itemName,
      qty,
      unit: data.unit || 'pcs',
      price,
      totalPrice,
      realizedPrice,
      status: data.status || 'planned',
    })

    session.flash('success', 'Rincian anggaran berhasil ditambahkan!')
    return response.redirect().back()
  }

  async destroy({ params, response, session }: HttpContext) {
    const budget = await Budget.findOrFail(params.id)
    await budget.delete()

    session.flash('success', 'Rincian anggaran berhasil dihapus!')
    return response.redirect().back()
  }
}