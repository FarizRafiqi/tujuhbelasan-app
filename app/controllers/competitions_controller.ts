import type { HttpContext } from '@adonisjs/core/http'
import Competition from '#models/competition'
import Participant from '#models/participant'
import TeamMember from '#models/team_member'

export default class CompetitionsController {
  async index({ inertia }: HttpContext) {
    const competitions = await Competition.query().orderBy('name', 'asc')
    return inertia.render('competitions/index', { competitions })
  }

  async show({ params, inertia }: HttpContext) {
    const competition = await Competition.query()
      .where('id', params.id)
      .preload('participants', (q) => {
        q.preload('teamMembers')
      })
      .firstOrFail()

    return inertia.render('competitions/show', { competition })
  }

  async storeParticipant({ params, request, response, session }: HttpContext) {
    const competition = await Competition.findOrFail(params.id)
    const data = request.only(['name', 'phone', 'address', 'members'])

    // Validate request data
    if (!data.name || !data.phone) {
      session.flash('error', 'Nama dan Nomor HP/WhatsApp wajib diisi!')
      return response.redirect().back()
    }

    // Check capacity if set
    if (competition.maxParticipants) {
      const currentCount = await Participant.query()
        .where('competitionId', competition.id)
        .where('isApproved', true)
        .count('* as total')
      const total = Number(currentCount[0].$extras.total || 0)
      if (total >= competition.maxParticipants) {
        session.flash('error', 'Pendaftaran untuk lomba ini sudah penuh!')
        return response.redirect().back()
      }
    }

    // Create participant
    const participant = await Participant.create({
      competitionId: competition.id,
      name: data.name,
      phone: data.phone,
      address: data.address,
      isApproved: true,
    })

    // If team competition, save team members
    if (competition.type === 'team' && Array.isArray(data.members)) {
      const membersToCreate = data.members
        .filter((name: string) => name && name.trim().length > 0)
        .map((name: string) => ({
          participantId: participant.id,
          name: name.trim(),
        }))

      if (membersToCreate.length > 0) {
        await TeamMember.createMany(membersToCreate)
      }
    }

    session.flash('success', 'Pendaftaran berhasil! Selamat berjuang!')
    return response.redirect().back()
  }

  async store({ request, response, session }: HttpContext) {
    const data = request.only(['name', 'description', 'maxParticipants', 'categoryAge', 'type', 'rules', 'system'])

    if (!data.name || !data.categoryAge) {
      session.flash('error', 'Nama Lomba dan Kategori Usia wajib diisi!')
      return response.redirect().back()
    }

    await Competition.create({
      name: data.name,
      description: data.description,
      maxParticipants: data.maxParticipants ? Number(data.maxParticipants) : null,
      categoryAge: data.categoryAge,
      type: data.type || 'individual',
      rules: data.rules,
      system: data.system || 'single_elimination',
    })

    session.flash('success', 'Lomba baru berhasil ditambahkan!')
    return response.redirect().back()
  }

  async destroy({ params, response, session }: HttpContext) {
    const competition = await Competition.findOrFail(params.id)
    await competition.delete()

    session.flash('success', 'Lomba berhasil dihapus!')
    return response.redirect().toRoute('competitions.index')
  }
}