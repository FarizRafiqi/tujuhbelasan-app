import type { HttpContext } from '@adonisjs/core/http'
import fs from 'node:fs'
import path from 'node:path'
import app from '@adonisjs/core/services/app'
import { Document, Packer, Paragraph, HeadingLevel, Table, TableRow, TableCell, TextRun } from 'docx'
import { DateTime } from 'luxon'

import CommitteeMember from '#models/committee_member'
import Budget from '#models/budget'
import Competition from '#models/competition'
import TimelineEvent from '#models/timeline_event'

export default class ProposalsController {
  private getSettingsPath() {
    return path.join(app.configPath(), 'proposal_settings.json')
  }

  private getSettings() {
    const settingsPath = this.getSettingsPath()
    const defaultSettings = {
      title: 'PROPOSAL KEGIATAN PERAYAAN HUT RI KE-81',
      theme: 'Semangat Kemerdekaan dalam Gotong Royong Warga',
      background: 'Kemerdekaan Indonesia merupakan tonggak sejarah perjuangan bangsa yang patut kita syukuri dan peringati setiap tahunnya. Melalui perayaan HUT RI ke-81 ini, kami selaku panitia bermaksud menyelenggarakan serangkaian kegiatan perlombaan dan malam puncak hiburan rakyat. Kegiatan ini bertujuan untuk mempererat tali silaturahmi, memupuk jiwa patriotisme, serta membangun semangat kebersamaan dan gotong royong antar warga di lingkungan RT/RW.',
      target: 'Meningkatkan rasa persatuan dan kesatuan antar warga, memberikan hiburan positif bagi anak-anak dan orang dewasa, serta menyemarakkan HUT Kemerdekaan RI di lingkungan RW.',
    }

    if (!fs.existsSync(settingsPath)) {
      fs.writeFileSync(settingsPath, JSON.stringify(defaultSettings, null, 2), 'utf-8')
      return defaultSettings
    }

    try {
      const data = fs.readFileSync(settingsPath, 'utf-8')
      return JSON.parse(data)
    } catch {
      return defaultSettings
    }
  }

  async index({ inertia }: HttpContext) {
    const settings = this.getSettings()
    const members = await CommitteeMember.query().orderBy('name', 'asc')
    const budgets = await Budget.query().orderBy('type', 'desc').orderBy('category', 'asc')
    const competitions = await Competition.query().orderBy('name', 'asc')
    const timeline = await TimelineEvent.query().orderBy('date', 'asc')

    // Pemasukan & Pengeluaran summary for Table in edge / preview
    const income = budgets.filter((b) => b.type === 'income')
    const expense = budgets.filter((b) => b.type === 'expense')

    return inertia.render('proposal/index', {
      settings,
      members,
      income,
      expense,
      competitions,
      timeline,
    })
  }

  async update({ request, response, session }: HttpContext) {
    const data = request.only(['title', 'theme', 'background', 'target'])
    const settingsPath = this.getSettingsPath()

    fs.writeFileSync(settingsPath, JSON.stringify(data, null, 2), 'utf-8')

    session.flash('success', 'Pengaturan proposal berhasil disimpan!')
    return response.redirect().back()
  }

  async exportDocx({ response }: HttpContext) {
    const settings = this.getSettings()
    const members = await CommitteeMember.query().orderBy('name', 'asc')
    const budgets = await Budget.query().orderBy('type', 'desc').orderBy('category', 'asc')
    const competitions = await Competition.query().orderBy('name', 'asc')
    const timeline = await TimelineEvent.query().orderBy('date', 'asc')
    // Helper for table cell formatting
    const createCell = (text: string, bold = false) => {
      return new TableCell({
        children: [
          new Paragraph({
            children: [new TextRun({ text, bold })],
          }),
        ],
      })
    }

    // 1. Committee Table
    const committeeRows = [
      new TableRow({
        children: [
          createCell('Nama', true),
          createCell('Jabatan', true),
          createCell('No HP/WhatsApp', true),
        ],
      }),
      ...members.map((m) => {
        return new TableRow({
          children: [
            createCell(m.name),
            createCell(m.role),
            createCell(m.phone || '-'),
          ],
        })
      }),
    ]

    // 2. Budget Table
    const budgetRows = [
      new TableRow({
        children: [
          createCell('Jenis', true),
          createCell('Kategori', true),
          createCell('Nama Item', true),
          createCell('Qty', true),
          createCell('Harga Satuan', true),
          createCell('Total', true),
        ],
      }),
      ...budgets.map((b) => {
        return new TableRow({
          children: [
            createCell(b.type === 'income' ? 'Pemasukan' : 'Pengeluaran'),
            createCell(b.category),
            createCell(b.itemName),
            createCell(`${b.qty} ${b.unit}`),
            createCell(`Rp ${Number(b.price).toLocaleString('id-ID')}`),
            createCell(`Rp ${Number(b.totalPrice).toLocaleString('id-ID')}`),
          ],
        })
      }),
    ]

    // 3. Competitions Table
    const competitionRows = [
      new TableRow({
        children: [
          createCell('Nama Lomba', true),
          createCell('Kategori Usia', true),
          createCell('Tipe', true),
          createCell('Aturan Lomba', true),
        ],
      }),
      ...competitions.map((c) => {
        return new TableRow({
          children: [
            createCell(c.name),
            createCell(c.categoryAge),
            createCell(c.type === 'team' ? 'Kelompok/Tim' : 'Individu'),
            createCell(c.rules || '-'),
          ],
        })
      }),
    ]

    // 4. Timeline/Rundown Table
    const timelineRows = [
      new TableRow({
        children: [
          createCell('Nama Kegiatan', true),
          createCell('Tanggal', true),
          createCell('Waktu', true),
          createCell('Lokasi', true),
          createCell('Keterangan', true),
        ],
      }),
      ...timeline.map((t) => {
        const dateStr = t.date ? DateTime.fromJSDate(new Date(t.date.toString())).toFormat('dd-MM-yyyy') : '-'
        return new TableRow({
          children: [
            createCell(t.eventName),
            createCell(dateStr),
            createCell(t.time),
            createCell(t.location),
            createCell(t.description || '-'),
          ],
        })
      }),
    ]

    const doc = new Document({
      sections: [
        {
          children: [
            // Cover/Title
            new Paragraph({
              text: settings.title,
              heading: HeadingLevel.TITLE,
            }),
            new Paragraph({
              text: `Tema: "${settings.theme}"`,
              heading: HeadingLevel.HEADING_2,
            }),
            new Paragraph({ text: '\n\n' }),

            // Latar Belakang
            new Paragraph({
              text: 'I. Latar Belakang',
              heading: HeadingLevel.HEADING_1,
            }),
            new Paragraph({
              text: settings.background,
            }),
            new Paragraph({ text: '\n' }),

            // Tujuan
            new Paragraph({
              text: 'II. Tujuan Kegiatan',
              heading: HeadingLevel.HEADING_1,
            }),
            new Paragraph({
              text: settings.target,
            }),
            new Paragraph({ text: '\n' }),

            // Agenda / Rundown
            new Paragraph({
              text: 'III. Rundown & Agenda Kegiatan',
              heading: HeadingLevel.HEADING_1,
            }),
            new Table({
              rows: timelineRows,
            }),
            new Paragraph({ text: '\n' }),

            // Lomba
            new Paragraph({
              text: 'IV. Daftar Perlombaan',
              heading: HeadingLevel.HEADING_1,
            }),
            new Table({
              rows: competitionRows,
            }),
            new Paragraph({ text: '\n' }),

            // Susunan Panitia
            new Paragraph({
              text: 'V. Susunan Panitia',
              heading: HeadingLevel.HEADING_1,
            }),
            new Table({
              rows: committeeRows,
            }),
            new Paragraph({ text: '\n' }),

            // Anggaran
            new Paragraph({
              text: 'VI. Rencana Anggaran Biaya (RAB)',
              heading: HeadingLevel.HEADING_1,
            }),
            new Table({
              rows: budgetRows,
            }),
            new Paragraph({ text: '\n' }),

            // Penutup
            new Paragraph({
              text: 'VII. Penutup',
              heading: HeadingLevel.HEADING_1,
            }),
            new Paragraph({
              text: 'Demikian proposal perayaan Hari Ulang Tahun RI ke-81 ini kami susun. Kami mengharapkan dukungan moral, material, partisipasi, dan iuran sukarela dari seluruh warga demi kesuksesan bersama perayaan hari kemerdekaan kita. Atas perhatian dan kerja samanya kami ucapkan terima kasih.',
            }),
          ],
        },
      ],
    })

    const buffer = await Packer.toBuffer(doc)

    response.header('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
    response.header('Content-Disposition', 'attachment; filename="Proposal_17_Agustus.docx"')
    return response.send(buffer)
  }
}