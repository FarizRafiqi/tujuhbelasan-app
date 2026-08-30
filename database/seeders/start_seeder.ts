import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

import User from '#models/user'
import CommitteeMember from '#models/committee_member'
import Task from '#models/task'
import Competition from '#models/competition'
import Budget from '#models/budget'
import TimelineEvent from '#models/timeline_event'
import SocialInspiration from '#models/social_inspiration'

export default class extends BaseSeeder {
  async run() {
    // Clean up existing records first in correct order (tasks first to prevent foreign key errors)
    await Task.query().delete()
    await CommitteeMember.query().delete()
    await User.query().delete()
    await Competition.query().delete()
    await Budget.query().delete()
    await TimelineEvent.query().delete()
    await SocialInspiration.query().delete()

    // 1. Seed default user admin
    await User.create({
      fullName: 'Admin Panitia',
      email: 'admin@tujuhbelasan.com',
      password: 'password',
    })

    // 2. Seed committee members
    await CommitteeMember.create({ name: 'Budi Santoso', role: 'Ketua', phone: '081234567890' })
    const siti = await CommitteeMember.create({ name: 'Siti Aminah', role: 'Sekretaris', phone: '081234567891' })
    const rian = await CommitteeMember.create({ name: 'Rian Hidayat', role: 'Bendahara', phone: '081234567892' })
    const agus = await CommitteeMember.create({ name: 'Agus Prayogo', role: 'Seksi Acara', phone: '081234567893' })
    const dedi = await CommitteeMember.create({ name: 'Dedi Kurniawan', role: 'Seksi Perlengkapan', phone: '081234567894' })
    const lani = await CommitteeMember.create({ name: 'Lani Wijaya', role: 'Seksi Konsumsi', phone: '081234567895' })

    // 3. Seed tasks
    await Task.createMany([
      { title: 'Menyusun proposal kegiatan', description: 'Menyusun proposal HUT RI untuk warga dan sponsor', status: 'in_progress', assignedTo: siti.id },
      { title: 'Membeli peralatan lomba', description: 'Membeli tali tambang, karung, kerupuk, dll.', status: 'todo', assignedTo: dedi.id },
      { title: 'Membuat rancangan anggaran (RAB)', description: 'Merangkum estimasi pemasukan dan pengeluaran', status: 'done', assignedTo: rian.id },
      { title: 'Menghubungi calon sponsor', description: 'Menyerahkan proposal ke sponsor-sponsor lokal', status: 'todo', assignedTo: siti.id },
      { title: 'Menyiapkan sound system & panggung', description: 'Menyewa panggung dan sound system RT', status: 'todo', assignedTo: dedi.id },
      { title: 'Memesan konsumsi hari H', description: 'Pemesanan nasi kotak untuk panitia dan snack anak-anak', status: 'todo', assignedTo: lani.id },
      { title: 'Membuat rundon acara detail', description: 'Menyusun jadwal per jam untuk hari H', status: 'done', assignedTo: agus.id }
    ])

    // 4. Seed competitions
    await Competition.createMany([
      { name: 'Tarik Tambang', description: 'Lomba kekuatan tim tarik tambang legendaris', maxParticipants: 8, categoryAge: 'Semua Umur', type: 'team', system: 'single_elimination', rules: '1. Setiap tim terdiri dari 5 orang\n2. Pertandingan menggunakan sistem gugur tunggal\n3. Kemenangan ditentukan dari 2 tarikan pertama.' },
      { name: 'Lari Karung', description: 'Lomba lari karung menggunakan helm demi keamanan', maxParticipants: 16, categoryAge: 'Anak-anak', type: 'individual', system: 'single_elimination', rules: '1. Peserta wajib mengenakan helm keselamatan\n2. Melompat di jalur masing-masing\n3. Siapa cepat menyentuh garis finish dinyatakan menang.' },
      { name: 'Makan Kerupuk', description: 'Lomba makan kerupuk gantung tanpa bantuan tangan', maxParticipants: 12, categoryAge: 'Anak-anak', type: 'individual', system: 'single_elimination', rules: '1. Tangan diposisikan di belakang punggung\n2. Dilarang memegang kerupuk atau tali kerupuk\n3. Kerupuk yang habis paling cepat dinyatakan menang.' },
      { name: 'Futsal Corong', description: 'Turnamen futsal lucu dengan wajah tertutup corong plastik', maxParticipants: 6, categoryAge: 'Dewasa', type: 'team', system: 'round_robin', rules: '1. Setiap tim terdiri dari 4 orang\n2. Semua pemain mengenakan corong plastik di wajah\n3. Pertandingan 2x5 menit dengan sistem klasemen poin.' },
      { name: 'Gaple / Domino', description: 'Turnamen domino warga untuk menjalin silaturahmi malam hari', maxParticipants: 32, categoryAge: 'Dewasa', type: 'individual', system: 'round_robin', rules: '1. Menggunakan kartu domino standar\n2. Sistem gugur dengan perhitungan poin akumulasi di grup\n3. Peserta wajib menjaga ketertiban.' }
    ])

    // 5. Seed budgets (RAB)
    await Budget.createMany([
      // Pemasukan (Income)
      { type: 'income', category: 'Donasi Warga', itemName: 'Iuran Warga (RT 01 - RT 05)', qty: 1, unit: 'Paket', price: 1500000, totalPrice: 1500000, realizedPrice: 1500000, status: 'realized' },
      { type: 'income', category: 'Sponsor', itemName: 'Sponsorship Toko Kelontong', qty: 1, unit: 'Paket', price: 500000, totalPrice: 500000, realizedPrice: 500000, status: 'realized' },
      { type: 'income', category: 'Sponsor', itemName: 'Sponsor Utama (Kopi Kapal Api)', qty: 1, unit: 'Paket', price: 2000000, totalPrice: 2000000, realizedPrice: 0, status: 'planned' },
      
      // Pengeluaran (Expense)
      { type: 'expense', category: 'Kesekretariatan', itemName: 'Kertas HVS & Jilid Proposal', qty: 2, unit: 'Pack', price: 50000, totalPrice: 100000, realizedPrice: 100000, status: 'realized' },
      { type: 'expense', category: 'Perlengkapan', itemName: 'Karung Goni Lomba', qty: 10, unit: 'Pcs', price: 15000, totalPrice: 150000, realizedPrice: 150000, status: 'realized' },
      { type: 'expense', category: 'Perlengkapan', itemName: 'Tali Tambang', qty: 1, unit: 'Roll', price: 100000, totalPrice: 100000, realizedPrice: 100000, status: 'realized' },
      { type: 'expense', category: 'Perlengkapan', itemName: 'Kerupuk & Tali rafia', qty: 1, unit: 'Paket', price: 50000, totalPrice: 50000, realizedPrice: 0, status: 'planned' },
      { type: 'expense', category: 'Konsumsi', itemName: 'Nasi Kotak Rapat Panitia', qty: 20, unit: 'Box', price: 20000, totalPrice: 400000, realizedPrice: 400000, status: 'realized' },
      { type: 'expense', category: 'Konsumsi', itemName: 'Nasi Kotak Panitia Hari H', qty: 30, unit: 'Box', price: 25000, totalPrice: 750000, realizedPrice: 0, status: 'planned' },
      { type: 'expense', category: 'Konsumsi', itemName: 'Snack Anak-anak', qty: 50, unit: 'Pack', price: 5000, totalPrice: 250000, realizedPrice: 0, status: 'planned' },
      { type: 'expense', category: 'Hadiah', itemName: 'Hadiah Utama Sepeda Anak (Lari Karung)', qty: 1, unit: 'Unit', price: 800000, totalPrice: 800000, realizedPrice: 0, status: 'planned' },
      { type: 'expense', category: 'Hadiah', itemName: 'Hadiah Paket Buku Tulis & Alat Tulis', qty: 10, unit: 'Pack', price: 25000, totalPrice: 250000, realizedPrice: 0, status: 'planned' }
    ])

    // 6. Seed timeline events
    await TimelineEvent.createMany([
      { eventName: 'Rapat Pertama Panitia', date: DateTime.fromISO('2026-07-01'), time: '19:30 - 21:30', location: 'Balai RW', description: 'Pembentukan panitia inti, penentuan tema perayaan, dan pembagian tugas awal' },
      { eventName: 'Technical Meeting Lomba', date: DateTime.fromISO('2026-08-10'), time: '15:00 - 17:00', location: 'Balai RW', description: 'Pemberitahuan aturan lomba kepada perwakilan warga dan pengundian bagan/bracket tanding' },
      { eventName: 'Perayaan Hari H Lomba', date: DateTime.fromISO('2026-08-17'), time: '08:00 - 16:30', location: 'Lapangan RT 03', description: 'Pelaksanaan seluruh kegiatan perlombaan kemerdekaan' },
      { eventName: 'Malam Puncak & Pentas Seni', date: DateTime.fromISO('2026-08-18'), time: '19:00 - 22:30', location: 'Panggung RW', description: 'Pembagian hadiah pemenang lomba, pentas seni anak-anak warga, potong tumpeng syukuran, dan hiburan musik rakyat' }
    ])

    // 7. Seed social inspirations
    await SocialInspiration.createMany([
      { title: 'Lomba 17an Unik Futsal Pakai Corong Plastik', platform: 'tiktok', url: 'https://www.tiktok.com/@officialrcti/video/7268800112233445566' },
      { title: 'Ide Lomba 17 Agustus Paling Kreatif, Lucu, dan Menghebohkan', platform: 'youtube', url: 'https://www.youtube.com/watch?v=9g0HszZ8Nrs' },
      { title: 'Lomba Estafet Tepung Wajah Putih Lucu', platform: 'instagram', url: 'https://www.instagram.com/p/Cv99_xMyABC/' }
    ])
  }
}