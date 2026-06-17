import { useState } from 'react'
import { Link, Form } from '@adonisjs/inertia/react'
import { Plus, Users, Trash2, HelpCircle, Search } from 'lucide-react'

type Competition = {
  id: number
  name: string
  description: string | null
  maxParticipants: number | null
  categoryAge: string
  type: string // 'individual' | 'team'
  rules: string | null
  system: string // 'single_elimination' | 'round_robin'
}

type CompetitionsIndexProps = {
  competitions: Competition[]
  user?: {
    id: number
    fullName: string | null
    email: string
  }
}

export default function CompetitionsIndex({ competitions, user }: CompetitionsIndexProps) {
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | 'individual' | 'team'>('all')

  // Image Mapping based on competition name
  const getCompetitionImage = (name: string) => {
    const lowerName = name.toLowerCase()
    if (lowerName.includes('karung')) {
      return 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2vRudAp0pI2GMeMHR1SYI18Gm3jwjverh4_iTcAvDDcKwyWOXsYkVbIovF5Qw9umgH78IbAxBivpOjPXTrsR4YIYHcPIz4BSfeVLirWAox50VZnM0bAxOq5HENQ42M0rAj4gEF061Kb47GBl8KuJ71liGfZsqC-0CYdcqs3j5UoaQJQibHdKsZzjP1ajsQFln5th_WU_glV-nD5JfvCF0YMW_kQMio-qzRcTg3v9ve-F9g0q5L9d6A3-bzI-uASPM8FHmAmvUokC7'
    }
    if (lowerName.includes('pinang')) {
      return 'https://lh3.googleusercontent.com/aida-public/AB6AXu_J_8zBDSQwaSC3inYA-TtT2WCUXzUMwOob1fUTDX9R4R9dz52uPnI0Zd-lqz62_4HZl-yYKHULgfcRpScqKHpxs-nnZkCKPABOxIrOjAGBTlaXzyMJrBf2N3gy5rwhUeZB065KCEfpkjjTs7MM8OK6-5aXluXBEmWirqSIy0iXvfbHHTRNOf188peeM_EGHQflBAJiGD0Vi2XpLdaq4tb_Dx4020Tyk1WYOEO1KDnDUCNUt7N33YaPjIstSihz5Ymn5SLVR2ulCUU'
    }
    // Fallback Indonesian flag
    return 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_HzMewS1Ku2mTDJByTtAos1l0Nx9LgXxo1PZL3NMd3vzyoXb4Ob8isEYAot03ADoGEHTw7oBwIv_b5hlkw9Hk1xphvJQng9WvWL9NeeJ3b_hoCbxbJrrHnbFIQ0aOtRlnjVbzIDF0ysaXvyuZ3uP-nRBn6rWVU152iN7hmui0s6ghpIyw2y0JW8Y6V2QW3h4HDiZfUnaHOrh8198sHGLBxxvITK030kKkd-8__7FEQlYplA0pw39u7xO5YQTmyqdHE76BHoxXl1NE'
  }

  // Filter Competitions based on Search & Type
  const filteredCompetitions = competitions.filter((comp) => {
    const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (comp.description && comp.description.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesType = selectedType === 'all' || comp.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <header className="pb-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.15em] mb-2 block">
              Katalog Perayaan
            </span>
            <h1 className="font-serif font-bold text-4xl text-on-surface">Daftar Lomba 17-an</h1>
            <p className="text-secondary mt-2 max-w-2xl text-sm font-medium">
              Rayakan semangat kemerdekaan dengan berpartisipasi dalam berbagai lomba tradisional yang dikelola secara profesional.
            </p>
          </div>
          {user && (
            <button
              onClick={() => setIsAddOpen(!isAddOpen)}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white bg-primary hover:opacity-90 font-bold text-sm shadow-md transition-all shrink-0"
            >
              <Plus className="w-4 h-4" /> Tambah Lomba
            </button>
          )}
        </div>
      </header>

      {/* Add Competition Form (Panitia only) */}
      {user && isAddOpen && (
        <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden transition-all duration-300">
          <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
          <h2 className="text-lg font-serif font-bold text-on-surface mb-6 flex items-center gap-2">
            🏆 Form Tambah Lomba Baru
          </h2>

          <Form route="competitions.store" onSuccess={() => setIsAddOpen(false)}>
            {({ errors, processing }) => (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Nama Lomba
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    placeholder="misal: Tarik Tambang"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  />
                  {errors.name && <p className="text-xs text-red-600 font-medium mt-1.5">⚠️ {errors.name}</p>}
                </div>

                {/* Category Age */}
                <div>
                  <label htmlFor="categoryAge" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Kategori Usia
                  </label>
                  <input
                    type="text"
                    name="categoryAge"
                    id="categoryAge"
                    required
                    placeholder="misal: Anak-anak, Dewasa, Umum"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  />
                  {errors.categoryAge && <p className="text-xs text-red-600 font-medium mt-1.5">⚠️ {errors.categoryAge}</p>}
                </div>

                {/* Type Lomba */}
                <div>
                  <label htmlFor="type" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Tipe Perlombaan
                  </label>
                  <select
                    name="type"
                    id="type"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  >
                    <option value="individual">Individu (Tunggal)</option>
                    <option value="team">Kelompok (Tim)</option>
                  </select>
                </div>

                {/* System Lomba */}
                <div>
                  <label htmlFor="system" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Sistem Pertandingan
                  </label>
                  <select
                    name="system"
                    id="system"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  >
                    <option value="single_elimination">Sistem Gugur (Single Elimination)</option>
                    <option value="round_robin">Setengah Kompetisi (Round Robin / Klasemen)</option>
                  </select>
                </div>

                {/* Max Participants */}
                <div>
                  <label htmlFor="maxParticipants" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Maksimal Peserta (Opsional)
                  </label>
                  <input
                    type="number"
                    name="maxParticipants"
                    id="maxParticipants"
                    placeholder="Batas kuota peserta, misal: 16"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  />
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Deskripsi Singkat
                  </label>
                  <input
                    type="text"
                    name="description"
                    id="description"
                    placeholder="Deskripsi singkat mengenai perlombaan"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  />
                </div>

                {/* Rules */}
                <div className="md:col-span-2">
                  <label htmlFor="rules" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Aturan & Regulasi Lomba
                  </label>
                  <textarea
                    name="rules"
                    id="rules"
                    rows={3}
                    placeholder="1. Setiap perwakilan membawa alat sendiri&#10;2. Keputusan juri mutlak..."
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                  ></textarea>
                </div>

                <div className="md:col-span-2 flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAddOpen(false)}
                    className="px-5 py-2.5 rounded-lg border border-[#e2e2e2] text-secondary hover:bg-surface-container font-bold text-sm transition-all"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={processing}
                    className="px-6 py-2.5 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-sm transition-all disabled:opacity-55"
                  >
                    {processing ? 'Menyimpan...' : 'Simpan Lomba'}
                  </button>
                </div>
              </div>
            )}
          </Form>
        </div>
      )}

      {/* Filter Bar */}
      <section className="w-full">
        <div className="bg-white border border-[#e2e2e2] p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-[0_12px_24px_rgba(0,0,0,0.04)] rounded-xl">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
            <input
              className="w-full pl-9 pr-4 py-2 bg-transparent border border-[#e2e2e2] focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-lg outline-none transition-all text-xs font-semibold text-on-surface"
              placeholder="Cari nama lomba..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider shrink-0">Kategori:</span>
            <div className="flex bg-surface-container rounded-lg p-1 text-xs font-bold">
              <button
                onClick={() => setSelectedType('all')}
                className={`px-4 py-1.5 rounded-md transition-all ${
                  selectedType === 'all' 
                    ? 'bg-white shadow-sm text-on-surface' 
                    : 'text-secondary hover:text-on-surface'
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setSelectedType('individual')}
                className={`px-4 py-1.5 rounded-md transition-all ${
                  selectedType === 'individual' 
                    ? 'bg-white shadow-sm text-on-surface' 
                    : 'text-secondary hover:text-on-surface'
                }`}
              >
                Perorangan
              </button>
              <button
                onClick={() => setSelectedType('team')}
                className={`px-4 py-1.5 rounded-md transition-all ${
                  selectedType === 'team' 
                    ? 'bg-white shadow-sm text-on-surface' 
                    : 'text-secondary hover:text-on-surface'
                }`}
              >
                Tim
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Competitions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompetitions.length === 0 ? (
          <div className="md:col-span-3 text-center py-16 bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] text-secondary">
            <HelpCircle className="w-12 h-12 mx-auto mb-3 text-secondary opacity-50" />
            <p className="font-bold text-sm">Tidak ada perlombaan yang cocok.</p>
          </div>
        ) : (
          filteredCompetitions.map((comp) => (
            <div
              key={comp.id}
              className="bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] hover:border-outline transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
            >
              {/* Card Header & Content */}
              <div className="p-6 flex-grow flex flex-col">
                <div className="relative h-44 w-full mb-5 overflow-hidden rounded bg-surface-container border border-[#e2e2e2]">
                  <img
                    alt={comp.name}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                    src={getCompetitionImage(comp.name)}
                  />
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <span className="bg-primary text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                      Aktif
                    </span>
                  </div>
                  {user && (
                    <Form
                      route="competitions.destroy"
                      routeParams={{ id: comp.id }}
                      className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <button
                        type="submit"
                        className="p-2 rounded-lg bg-white/95 hover:bg-white text-secondary hover:text-primary border border-[#e2e2e2] shadow-sm transition-colors"
                        title="Hapus Lomba"
                        onClick={(e) => {
                          if (!confirm('Apakah Anda yakin ingin menghapus lomba ini?')) {
                            e.preventDefault()
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Form>
                  )}
                </div>

                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                    {comp.type === 'team' ? 'Kelompok' : 'Perorangan'}
                  </span>
                  <div className="flex items-center gap-1 text-secondary text-xs font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    <span>{comp.maxParticipants ? `Max ${comp.maxParticipants}` : 'Kuota Bebas'}</span>
                  </div>
                </div>

                <h3 className="font-serif font-bold text-xl text-on-surface mb-2 leading-tight">
                  {comp.name}
                </h3>
                <p className="text-secondary text-sm font-medium leading-relaxed line-clamp-3 mb-6 flex-grow">
                  {comp.description || 'Tidak ada deskripsi perlombaan.'}
                </p>

                {/* Metadata Badges */}
                <div className="flex flex-wrap gap-1.5 mb-2 pt-2 border-t border-[#e2e2e2]">
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container text-[10px] font-bold text-secondary uppercase tracking-wider">
                    👶 Kategori: {comp.categoryAge}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded bg-surface-container text-[10px] font-bold text-secondary uppercase tracking-wider">
                    🎯 {comp.system === 'single_elimination' ? 'Sistem Gugur' : 'Round Robin'}
                  </span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="px-6 py-4 bg-surface-container-low border-t border-[#e2e2e2] flex items-center justify-between">
                <span className="text-xs font-bold text-primary">
                  Rp 0 (Gratis)
                </span>
                <Link
                  href={`/competitions/${comp.id}`}
                  className="bg-on-surface text-white hover:bg-primary px-5 py-2 rounded-lg font-bold text-xs transition-colors shadow-sm"
                >
                  Detail & Daftar
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
