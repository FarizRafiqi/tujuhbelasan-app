import { useState } from 'react'
import { Form } from '@adonisjs/inertia/react'
import { Download, Printer, Settings, Eye, FileText } from 'lucide-react'

type Member = {
  id: number
  name: string
  role: string
  phone: string | null
}

type Budget = {
  id: number
  type: string
  category: string
  itemName: string
  qty: number
  unit: string
  price: any
  totalPrice: any
}

type Competition = {
  id: number
  name: string
  categoryAge: string
  type: string
  rules: string | null
}

type TimelineEvent = {
  id: number
  eventName: string
  date: any
  time: string
  location: string
  description: string | null
}

type ProposalSettings = {
  title: string
  theme: string
  background: string
  target: string
}

type ProposalIndexProps = {
  settings: ProposalSettings
  members: Member[]
  income: Budget[]
  expense: Budget[]
  competitions: Competition[]
  timeline: TimelineEvent[]
  user?: any
}

export default function ProposalIndex({
  settings,
  members,
  income,
  expense,
  competitions,
  timeline,
  user,
}: ProposalIndexProps) {
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('preview')

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  }

  const handlePrint = () => {
    window.print()
  }

  // Calculate total budget summary
  const totalPlannedIncome = income.reduce((acc, curr) => acc + Number(curr.totalPrice), 0)
  const totalPlannedExpense = expense.reduce((acc, curr) => acc + Number(curr.totalPrice), 0)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white p-6 rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] no-print">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-50 text-red-600 rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-serif font-bold text-2xl text-on-surface leading-tight">
              Proposal Kegiatan
            </h1>
            <p className="text-secondary text-sm font-medium mt-1">
              Draf proposal otomatis. Unduh draf Word atau cetak ke PDF dengan format dokumen standar A4.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a
            href="/proposal/export/docx"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-white hover:bg-surface-container text-secondary font-bold text-xs shadow-sm transition-all"
          >
            <Download className="w-4 h-4" /> Unduh Word (.docx)
          </a>
          <button
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg text-white bg-primary hover:opacity-95 font-bold text-xs shadow-md transition-all"
          >
            <Printer className="w-4 h-4" /> Cetak PDF (A4)
          </button>
        </div>
      </header>

      {/* Tabs Menu */}
      <div className="flex bg-surface-container rounded-lg p-1 w-fit text-xs font-bold no-print">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-5 py-2 rounded-md transition-all ${
            activeTab === 'preview' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'
          }`}
        >
          <Eye className="w-3.5 h-3.5" /> Pratinjau Proposal
        </button>
        {user && (
          <button
            onClick={() => setActiveTab('editor')}
            className={`flex items-center gap-1.5 px-5 py-2 rounded-md transition-all ${
              activeTab === 'editor' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'
            }`}
          >
            <Settings className="w-3.5 h-3.5" /> Pengaturan Konten
          </button>
        )}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-8">
        {/* Editor Form Tab */}
        {user && activeTab === 'editor' && (
          <div className="bg-white rounded-xl border border-[#e2e2e2] p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-6 no-print">
            <h2 className="text-lg font-serif font-bold text-on-surface flex items-center gap-2">
              📝 Sesuaikan Konten Proposal
            </h2>

            <Form route="proposal.update" onSuccess={() => setActiveTab('preview')}>
              {({ processing }) => (
                <div className="space-y-5">
                  {/* Title */}
                  <div>
                    <label htmlFor="title" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                      Judul Proposal
                    </label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      required
                      defaultValue={settings.title}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                    />
                  </div>

                  {/* Theme */}
                  <div>
                    <label htmlFor="theme" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                      Tema Kegiatan
                    </label>
                    <input
                      type="text"
                      name="theme"
                      id="theme"
                      required
                      defaultValue={settings.theme}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                    />
                  </div>

                  {/* Background */}
                  <div>
                    <label htmlFor="background" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                      Latar Belakang
                    </label>
                    <textarea
                      name="background"
                      id="background"
                      rows={5}
                      required
                      defaultValue={settings.background}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface leading-relaxed"
                    ></textarea>
                  </div>

                  {/* Target */}
                  <div>
                    <label htmlFor="target" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                      Tujuan Kegiatan
                    </label>
                    <textarea
                      name="target"
                      id="target"
                      rows={3}
                      required
                      defaultValue={settings.target}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface leading-relaxed"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-2 pt-4 border-t border-[#e2e2e2]">
                    <button
                      type="submit"
                      disabled={processing}
                      className="px-6 py-2.5 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs transition-all disabled:opacity-55"
                    >
                      {processing ? 'Menyimpan...' : 'Simpan & Lihat Pratinjau'}
                    </button>
                  </div>
                </div>
              )}
            </Form>
          </div>
        )}

        {/* Live Preview Tab (A4 Document Canvas style) */}
        {activeTab === 'preview' && (
          <div className="bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] p-8 sm:p-12 md:p-16 max-w-4xl mx-auto space-y-12 text-on-surface print-container font-serif relative overflow-hidden">
            {/* Red accent ribbon at the top of the paper */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary"></div>
            
            {/* Cover Page Header */}
            <div className="text-center space-y-6 pt-6 pb-10 border-b-2 border-surface-container">
              <span className="text-2xl block">🇮🇩</span>
              <h1 className="text-3xl font-bold uppercase tracking-tight text-on-surface leading-snug">
                {settings.title}
              </h1>
              <p className="text-base font-bold text-secondary italic">
                Tema: "{settings.theme}"
              </p>
              <div className="pt-4 font-sans">
                <p className="text-[10px] uppercase font-bold tracking-widest text-secondary">Dibuat oleh:</p>
                <p className="text-xs font-bold text-on-surface">PANITIA HARI BESAR NASIONAL (PHBN) LINGKUNGAN RT/RW</p>
              </div>
            </div>

            {/* I. Pendahuluan */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                I. Pendahuluan
              </h2>
              <p className="text-sm leading-relaxed text-secondary text-justify indent-8">
                {settings.background}
              </p>
            </div>

            {/* II. Tujuan */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                II. Tujuan Kegiatan
              </h2>
              <p className="text-sm leading-relaxed text-secondary text-justify indent-8">
                {settings.target}
              </p>
            </div>

            {/* III. Rundown */}
            <div className="space-y-4 print-break-after">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                III. Rundown & Agenda Kegiatan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border border-[#e2e2e2] border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary">
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Nama Agenda</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Tanggal</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Waktu</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Lokasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e2e2] font-medium text-secondary">
                    {timeline.length > 0 ? (
                      timeline.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 border border-[#e2e2e2] text-on-surface font-bold">{t.eventName}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2]">{formatDate(t.date)}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2]">{t.time}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2]">{t.location}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-4 text-center text-secondary">Belum ada agenda terdaftar.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* IV. Daftar Lomba */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                IV. Rencana Perlombaan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border border-[#e2e2e2] border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary">
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Cabang Lomba</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Kategori Usia</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Tipe</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Regulasi Utama</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e2e2] font-medium text-secondary">
                    {competitions.length > 0 ? (
                      competitions.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 border border-[#e2e2e2] text-on-surface font-bold">{c.name}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2]">{c.categoryAge}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2] uppercase text-[10px] font-bold">{c.type === 'team' ? 'Kelompok' : 'Individu'}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2] text-secondary whitespace-pre-wrap">{c.rules || '-'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="py-4 text-center text-secondary">Belum ada lomba terdaftar.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* V. Susunan Panitia */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                V. Susunan Kepanitiaan
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border border-[#e2e2e2] border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary">
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Nama Panitia</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Jabatan / Seksi</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Kontak WhatsApp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e2e2] font-medium text-secondary">
                    {members.length > 0 ? (
                      members.map((m) => (
                        <tr key={m.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 border border-[#e2e2e2] text-on-surface font-bold">{m.name}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2]">{m.role}</td>
                          <td className="py-2.5 px-3 border border-[#e2e2e2] font-mono">{m.phone || '-'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="py-4 text-center text-secondary">Belum ada panitia terdaftar.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* VI. Rencana Anggaran (RAB) */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                VI. Rencana Anggaran Biaya (RAB)
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans border border-[#e2e2e2] border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary">
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Aliran Dana</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Kategori</th>
                      <th className="py-2.5 px-3 border border-[#e2e2e2]">Deskripsi Item</th>
                      <th className="py-2.5 px-2 text-center border border-[#e2e2e2]">Jumlah</th>
                      <th className="py-2.5 px-3 text-right border border-[#e2e2e2]">Total Biaya</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e2e2] font-medium text-secondary">
                    {/* Income */}
                    {income.map((inc) => (
                      <tr key={inc.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 border border-[#e2e2e2] text-emerald-700 bg-emerald-50/20 font-bold">Pemasukan</td>
                        <td className="py-2 px-3 border border-[#e2e2e2] font-bold">{inc.category}</td>
                        <td className="py-2 px-3 border border-[#e2e2e2]">{inc.itemName}</td>
                        <td className="py-2 px-2 text-center border border-[#e2e2e2]">{inc.qty} {inc.unit}</td>
                        <td className="py-2 px-3 text-right border border-[#e2e2e2] font-mono font-bold text-slate-900">{formatCurrency(inc.totalPrice)}</td>
                      </tr>
                    ))}
                    {/* Expense */}
                    {expense.map((exp) => (
                      <tr key={exp.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 border border-[#e2e2e2] text-rose-700 bg-red-50/20 font-bold">Pengeluaran</td>
                        <td className="py-2 px-3 border border-[#e2e2e2] font-bold">{exp.category}</td>
                        <td className="py-2 px-3 border border-[#e2e2e2]">{exp.itemName}</td>
                        <td className="py-2 px-2 text-center border border-[#e2e2e2]">{exp.qty} {exp.unit}</td>
                        <td className="py-2 px-3 text-right border border-[#e2e2e2] font-mono font-bold text-slate-900">{formatCurrency(exp.totalPrice)}</td>
                      </tr>
                    ))}
                    <tr className="bg-surface-container-low font-bold">
                      <td colSpan={4} className="py-3 px-3 text-right border border-[#e2e2e2] font-sans text-xs">Total Rencana Anggaran (Pemasukan):</td>
                      <td className="py-3 px-3 text-right border border-[#e2e2e2] font-mono text-emerald-600 font-bold">{formatCurrency(totalPlannedIncome)}</td>
                    </tr>
                    <tr className="bg-surface-container-low font-bold">
                      <td colSpan={4} className="py-3 px-3 text-right border border-[#e2e2e2] font-sans text-xs">Total Rencana Belanja (Pengeluaran):</td>
                      <td className="py-3 px-3 text-right border border-[#e2e2e2] font-mono text-primary font-bold">{formatCurrency(totalPlannedExpense)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* VII. Penutup */}
            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider font-sans text-primary border-l-4 border-primary pl-3">
                VII. Penutup
              </h2>
              <p className="text-sm leading-relaxed text-secondary text-justify indent-8">
                Demikian proposal perayaan Hari Ulang Tahun RI ini kami susun dengan matang. Kami sangat mengharapkan partisipasi aktif, moral, material, dan iuran sukarela dari seluruh warga RW/RT demi kesuksesan bersama seluruh perayaan kemerdekaan bangsa. Atas perhatian dan dukungan Bapak/Ibu, kami ucapkan terima kasih yang sebesar-besarnya.
              </p>
            </div>

            {/* Signature Section */}
            <div className="flex justify-between items-end mt-16 pt-8 border-t border-surface-container font-sans text-xs">
              <div className="text-center">
                <p className="mb-14 text-secondary font-bold">Sekretaris Panitia,</p>
                <p className="font-bold text-on-surface underline">Bpk. Adityaswara</p>
              </div>
              <div className="text-center">
                <p className="mb-14 text-secondary font-bold">Ketua Panitia,</p>
                <p className="font-bold text-on-surface underline">Ibu Ratnasari</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
