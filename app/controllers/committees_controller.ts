import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'
import CommitteeMember from '#models/committee_member'
import Task from '#models/task'

export default class CommitteesController {
  async index({ inertia }: HttpContext) {
    const members = await CommitteeMember.query().preload('tasks').orderBy('name', 'asc')
    const tasks = await Task.query().preload('assignee').orderBy('createdAt', 'asc')

    // Organize tasks for Kanban Board
    const kanban = {
      todo: tasks.filter((t) => t.status === 'todo'),
      in_progress: tasks.filter((t) => t.status === 'in_progress'),
      done: tasks.filter((t) => t.status === 'done'),
    }

    return inertia.render('committee/index', {
      members,
      kanban,
      tasks,
    })
  }

  async storeMember({ request, response, session }: HttpContext) {
    const data = request.only(['name', 'role', 'phone'])

    if (!data.name || !data.role) {
      session.flash('error', 'Nama dan Jabatan wajib diisi!')
      return response.redirect().back()
    }

    await CommitteeMember.create({
      name: data.name,
      role: data.role,
      phone: data.phone || null,
    })

    session.flash('success', 'Anggota panitia baru berhasil ditambahkan!')
    return response.redirect().back()
  }

  async storeTask({ request, response, session }: HttpContext) {
    const data = request.only(['title', 'description', 'assignedTo', 'status', 'startDate', 'dueDate'])

    if (!data.title) {
      session.flash('error', 'Judul Tugas wajib diisi!')
      return response.redirect().back()
    }

    await Task.create({
      title: data.title,
      description: data.description || null,
      assignedTo: data.assignedTo ? Number(data.assignedTo) : null,
      status: data.status || 'todo',
      startDate: data.startDate ? DateTime.fromISO(data.startDate) : null,
      dueDate: data.dueDate ? DateTime.fromISO(data.dueDate) : null,
    })

    session.flash('success', 'Tugas baru berhasil ditambahkan!')
    return response.redirect().back()
  }

  async updateTask({ params, request, response, session }: HttpContext) {
    const task = await Task.findOrFail(params.id)
    const data = request.only(['status', 'assignedTo', 'title', 'description', 'startDate', 'dueDate'])

    if (data.status) {
      task.status = data.status
    }
    if (data.assignedTo !== undefined) {
      task.assignedTo = data.assignedTo ? Number(data.assignedTo) : null
    }
    if (data.title) {
      task.title = data.title
    }
    if (data.description !== undefined) {
      task.description = data.description
    }
    if (data.startDate !== undefined) {
      task.startDate = data.startDate ? DateTime.fromISO(data.startDate) : null
    }
    if (data.dueDate !== undefined) {
      task.dueDate = data.dueDate ? DateTime.fromISO(data.dueDate) : null
    }

    await task.save()

    session.flash('success', 'Tugas berhasil diperbarui!')
    return response.redirect().back()
  }
}