import { useState } from 'react'
import { Link } from '@adonisjs/inertia/react'
import { Eye, Users, HelpCircle, Search } from 'lucide-react'

type Competition = {
  id: number
  name: string
  description: string | null
  categoryAge: string
  type: string
  system: string
}

type BracketIndexProps = {
  competitions: Competition[]
}

export default function BracketIndex({ competitions }: BracketIndexProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSystem, setSelectedSystem] = useState<string>('all')

  const getCompetitionEmoji = (name: string) => {
    const lower = name.toLowerCase()
    if (lower.includes('futsal') || lower.includes('bola')) return '⚽'
    if (lower.includes('badminton') || lower.includes('bulutangkis') || lower.includes('ganda')) return '🏸'
    if (lower.includes('catur')) return '♟️'
    if (lower.includes('meja') || lower.includes('pong')) return '🏓'
    if (lower.includes('esport') || lower.includes('game') || lower.includes('legends')) return '🎮'
    if (lower.includes('karaoke') || lower.includes('nyanyi') || lower.includes('sing')) return '🎤'
    if (lower.includes('karung')) return '🏃'
    return '🏆'
  }

  const filteredCompetitions = competitions.filter((comp) => {
    const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (comp.description && comp.description.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesSystem = selectedSystem === 'all' || comp.system === selectedSystem
    return matchesSearch && matchesSystem
  })

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Section */}
      <header className="text-center py-6">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3 block">
          HUT RI KE-79
        </span>
        <h1 className="font-serif font-bold text-4xl text-on-surface mb-4">Direktori Bagan Pertandingan</h1>
        <p className="text-secondary text-sm max-w-xl mx-auto leading-relaxed font-medium">
          Pantau jalannya kompetisi dan lihat siapa yang akan melaju ke babak final. Transparansi skor dan jadwal dalam genggaman.
        </p>
        <div className="mt-8 h-[1px] bg-gradient-to-r from-transparent via-[#e2bebb] to-transparent w-1/3 mx-auto"></div>
      </header>

      {/* Search & Filter Bar */}
      <section className="w-full">
        <div className="bg-white border border-[#e2e2e2] rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
            <input
              className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-[#e2e2e2] focus:border-primary focus:ring-1 focus:ring-primary/20 bg-surface outline-none transition-all text-xs font-semibold text-on-surface"
              placeholder="Cari cabang lomba..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="w-full md:w-auto">
            <select
              className="w-full md:w-48 bg-white border border-[#e2e2e2] rounded-lg px-4 py-2.5 text-xs font-bold text-secondary outline-none focus:border-primary transition-all"
              value={selectedSystem}
              onChange={(e) => setSelectedSystem(e.target.value)}
            >
              <option value="all">Semua Tipe</option>
              <option value="single_elimination">Single Elimination</option>
              <option value="round_robin">Round Robin</option>
            </select>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCompetitions.length === 0 ? (
            <div className="md:col-span-3 text-center py-16 bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] text-secondary">
              <HelpCircle className="w-12 h-12 mx-auto mb-3 text-secondary opacity-50" />
              <p className="font-bold text-sm">Tidak ada bagan pertandingan yang ditemukan.</p>
            </div>
          ) : (
            filteredCompetitions.map((comp) => (
              <div
                key={comp.id}
                className="group bg-white border border-[#e2e2e2] p-6 sm:p-8 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] hover:border-primary transition-all duration-300 flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center text-2xl group-hover:bg-primary-fixed transition-colors">
                    {getCompetitionEmoji(comp.name)}
                  </div>
                  <span className="bg-surface-container text-on-surface px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {comp.system === 'single_elimination' ? 'Single Elimination' : 'Round Robin'}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-lg text-on-surface mb-2">
                  Bagan: {comp.name}
                </h3>
                <p className="text-secondary text-xs font-medium leading-relaxed mb-6 flex-grow">
                  {comp.description || 'Lihat bagan tanding, status pertandingan, dan klasemen terupdate.'}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#e2e2e2]">
                  <div className="flex items-center gap-1.5 text-secondary text-xs font-semibold">
                    <Users className="w-4 h-4 text-secondary opacity-70" />
                    <span>{comp.type === 'team' ? 'Kelompok' : 'Individu'} &bull; {comp.categoryAge}</span>
                  </div>
                  <Link
                    route="bracket.show"
                    routeParams={{ id: comp.id }}
                    className="text-primary font-bold text-xs flex items-center gap-1 hover:underline"
                  >
                    Lihat Bagan <Eye className="w-4.5 h-4.5" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  )
}
