import { useState } from 'react'
import { Link, Form } from '@adonisjs/inertia/react'
import { GitPullRequest, Play, RotateCcw, Printer, Edit2, Info } from 'lucide-react'

type Player = {
  id: number
  name: string
}

type Match = {
  id: number
  roundNo: number
  matchNo: number
  playerRedId: number | null
  playerBlueId: number | null
  playerRedScore: number | null
  playerBlueScore: number | null
  status: string // 'scheduled' | 'played' | 'bye'
  playerRed?: Player | null
  playerBlue?: Player | null
  winner?: Player | null
  winnerId: number | null
}

type Round = {
  roundNo: number
  label: string
  matches: Match[]
}

type StandingEntry = {
  id: number
  name: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  points: number
}

type BracketShowProps = {
  competition: {
    id: number
    name: string
    description: string | null
    maxParticipants: number | null
    categoryAge: string
    type: string
    system: string
  }
  matches?: Match[]
  participants?: any[]
  rounds?: Round[]
  standings?: StandingEntry[]
  user?: {
    id: number
    fullName: string | null
    email: string
  }
}

export default function BracketShow({
  competition,
  rounds = [],
  standings = [],
  user,
}: BracketShowProps) {
  const [editingMatchId, setEditingMatchId] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'bracket' | 'standings'>('bracket')

  const handlePrint = () => {
    window.print()
  }

  const hasMatches = rounds.some((r) => r.matches.length > 0)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header & Navigation Breadcrumb */}
      <div className="space-y-4 no-print">
        <nav className="flex gap-2 text-[10px] font-bold text-secondary uppercase tracking-widest">
          <Link href="/bracket" className="hover:text-primary transition-colors">Turnamen</Link>
          <span>/</span>
          <span className="text-primary font-extrabold">{competition.name}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-50 text-red-600 rounded-xl">
              <GitPullRequest className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-2xl text-on-surface leading-tight">
                Bagan Pertandingan
              </h1>
              <p className="text-secondary text-xs font-semibold mt-1">
                Sistem: {competition.system === 'single_elimination' ? 'Single Elimination (Gugur)' : 'Round Robin (Klasemen)'} &bull; Kategori: {competition.categoryAge}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            {hasMatches && (
              <button
                onClick={handlePrint}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-white hover:bg-surface-container text-secondary font-bold text-xs shadow-sm transition-all"
              >
                <Printer className="w-4 h-4" /> Cetak Bagan
              </button>
            )}

            {user && (
              <>
                {!hasMatches ? (
                  <Form route="bracket.generate" routeParams={{ id: competition.id }}>
                    {({ processing }) => (
                      <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white bg-primary hover:opacity-95 font-bold text-xs shadow-md transition-all"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" /> Generate Bagan Tanding
                      </button>
                    )}
                  </Form>
                ) : (
                  <Form route="bracket.reset" routeParams={{ id: competition.id }}>
                    {({ processing }) => (
                      <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white bg-on-surface hover:opacity-90 font-bold text-xs shadow-md transition-all"
                        onClick={(e) => {
                          if (!confirm('Apakah Anda yakin ingin me-reset seluruh bagan? Skor yang sudah diisi akan terhapus!')) {
                            e.preventDefault()
                          }
                        }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reset Bagan Tanding
                      </button>
                    )}
                  </Form>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Switch Tabs (if applicable or always present for visual styling) */}
      {competition.system === 'round_robin' && hasMatches && (
        <div className="flex bg-surface-container-low p-1 rounded-xl border border-[#e2e2e2] w-fit no-print">
          <button
            onClick={() => setActiveTab('bracket')}
            className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${
              activeTab === 'bracket' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'
            }`}
          >
            Jadwal Pertandingan
          </button>
          <button
            onClick={() => setActiveTab('standings')}
            className={`px-6 py-2 rounded-lg font-bold text-xs transition-all ${
              activeTab === 'standings' ? 'bg-white shadow-sm text-primary' : 'text-secondary hover:text-primary'
            }`}
          >
            Klasemen Sementara
          </button>
        </div>
      )}

      {/* Main Bracket Content Area */}
      {!hasMatches ? (
        <div className="text-center py-20 bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] text-secondary no-print">
          <GitPullRequest className="w-16 h-16 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="font-serif font-bold text-xl text-on-surface">Bagan Belum Dibuat</h3>
          <p className="text-xs text-secondary font-medium max-w-sm mx-auto mt-2 leading-relaxed">
            {user
              ? 'Silakan klik tombol "Generate Bagan Tanding" di atas untuk membuat jadwal pertandingan secara otomatis.'
              : 'Panitia belum membuat bagan tanding untuk perlombaan ini.'}
          </p>
        </div>
      ) : (
        <div className="print-container">
          {competition.system === 'single_elimination' || activeTab === 'bracket' ? (
            /* =================== SINGLE ELIMINATION & JADWAL VIEW =================== */
            <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 md:p-10 shadow-[0_12px_24px_rgba(0,0,0,0.04)] overflow-x-auto custom-scrollbar">
              <div className="flex gap-8 min-w-[700px] items-stretch">
                {rounds.map((round) => (
                  <div key={round.roundNo} className="flex-1 flex flex-col min-w-[200px]">
                    {/* Round Header */}
                    <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-6 border-b border-[#e2e2e2] pb-2">
                      {round.label}
                    </div>

                    {/* Round Matches List */}
                    <div className="flex-1 flex flex-col justify-around gap-6 py-2">
                      {round.matches.map((match) => {
                        const isEditing = editingMatchId === match.id
                        const isBye = match.status === 'bye'

                        return (
                          <div
                            key={match.id}
                            className="bg-white rounded-xl border border-[#e2e2e2] shadow-sm overflow-hidden flex flex-col p-4 relative group transition-all hover:border-outline"
                          >
                            {/* Match Card Header */}
                            <div className="flex justify-between items-center text-[10px] text-secondary font-bold uppercase tracking-wider mb-3 pb-2 border-b border-surface-container">
                              <span>Match #{match.matchNo}</span>
                              {isBye && (
                                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 text-[9px] font-extrabold uppercase">
                                  BYE / Lolos
                                </span>
                              )}
                            </div>

                            {/* Match Scoring Form / Display */}
                            {isEditing ? (
                              <Form
                                route="bracket.update_match"
                                routeParams={{ matchId: match.id }}
                                onSuccess={() => setEditingMatchId(null)}
                                className="space-y-4"
                              >
                                {({ processing }) => (
                                  <div className="space-y-3">
                                    <div className="space-y-1">
                                      <label className="block text-[10px] font-bold text-secondary uppercase truncate">
                                        🔴 {match.playerRed?.name || 'Menunggu...'}
                                      </label>
                                      <input
                                        type="number"
                                        name="playerRedScore"
                                        defaultValue={match.playerRedScore ?? 0}
                                        required
                                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#e2e2e2] text-xs font-semibold bg-surface outline-none focus:bg-white text-on-surface"
                                      />
                                    </div>
                                    <div className="space-y-1">
                                      <label className="block text-[10px] font-bold text-secondary uppercase truncate">
                                        🔵 {match.playerBlue?.name || 'Menunggu...'}
                                      </label>
                                      <input
                                        type="number"
                                        name="playerBlueScore"
                                        defaultValue={match.playerBlueScore ?? 0}
                                        required
                                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#e2e2e2] text-xs font-semibold bg-surface outline-none focus:bg-white text-on-surface"
                                      />
                                    </div>
                                    <div className="flex gap-2 pt-1">
                                      <button
                                        type="button"
                                        onClick={() => setEditingMatchId(null)}
                                        className="flex-1 px-2.5 py-1.5 rounded-lg border border-[#e2e2e2] text-[10px] font-bold text-secondary hover:bg-surface-container transition-all"
                                      >
                                        Batal
                                      </button>
                                      <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex-1 px-2.5 py-1.5 rounded-lg text-white bg-primary hover:opacity-90 text-[10px] font-bold transition-all disabled:opacity-50"
                                      >
                                        Simpan
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </Form>
                            ) : (
                              <div className="space-y-2.5 font-semibold">
                                {/* Red Player Row */}
                                <div className={`flex justify-between items-center text-xs p-2 rounded-lg ${
                                  match.winnerId === match.playerRedId && match.playerRedId
                                    ? 'bg-red-50/50 text-primary font-bold border border-red-100/30'
                                    : 'text-on-surface'
                                }`}>
                                  <span className="truncate max-w-[130px]">
                                    🔴 {match.playerRed?.name || (isBye ? '-' : 'Menunggu...')}
                                  </span>
                                  <span className="font-mono text-xs">{match.playerRedScore ?? '-'}</span>
                                </div>

                                {/* Blue Player Row */}
                                <div className={`flex justify-between items-center text-xs p-2 rounded-lg ${
                                  match.winnerId === match.playerBlueId && match.playerBlueId
                                    ? 'bg-red-50/50 text-primary font-bold border border-red-100/30'
                                    : 'text-on-surface'
                                }`}>
                                  <span className="truncate max-w-[130px]">
                                    🔵 {match.playerBlue?.name || (isBye ? '-' : 'Menunggu...')}
                                  </span>
                                  <span className="font-mono text-xs">{match.playerBlueScore ?? '-'}</span>
                                </div>

                                {/* Update Score Button (Admin only) */}
                                {user && !isBye && match.playerRedId && match.playerBlueId && (
                                  <button
                                    onClick={() => setEditingMatchId(match.id)}
                                    className="w-full flex items-center justify-center gap-1.5 mt-2 py-1.5 bg-surface-container-low hover:bg-red-50 hover:text-primary text-[10px] text-secondary font-bold rounded-lg border border-[#e2e2e2] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 no-print"
                                  >
                                    <Edit2 className="w-3 h-3" /> Masukkan Skor
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* =================== ROUND ROBIN STANDINGS VIEW =================== */
            <div className="bg-white border border-[#e2e2e2] rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] overflow-hidden">
              <div className="p-6 border-b border-[#e2e2e2] bg-surface-container-low">
                <h3 className="font-serif font-bold text-lg text-on-surface">Klasemen Grup</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-[#e2e2e2] font-bold text-secondary uppercase tracking-wider">
                      <th className="px-6 py-4 w-16 text-center">POS</th>
                      <th className="px-6 py-4">TIM / PESERTA</th>
                      <th className="px-6 py-4 text-center w-16">M</th>
                      <th className="px-6 py-4 text-center w-16">S</th>
                      <th className="px-6 py-4 text-center w-16">K</th>
                      <th className="px-6 py-4 text-center w-24">GM-GK</th>
                      <th className="px-6 py-4 text-center w-24 bg-red-50/30 text-primary">PTS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e2e2e2] font-semibold text-on-surface">
                    {standings.map((entry, index) => (
                      <tr key={entry.id} className="hover:bg-primary/5 transition-colors">
                        <td className="px-6 py-4 text-center font-bold text-primary">{index + 1}</td>
                        <td className="px-6 py-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary font-bold text-xs">
                            {entry.name.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="font-semibold">{entry.name}</span>
                        </td>
                        <td className="px-6 py-4 text-center">{entry.played}</td>
                        <td className="px-6 py-4 text-center">{entry.drawn}</td>
                        <td className="px-6 py-4 text-center">{entry.lost}</td>
                        <td className="px-6 py-4 text-center font-mono">{entry.goalsFor} - {entry.goalsAgainst}</td>
                        <td className="px-6 py-4 text-center font-bold text-primary bg-primary-fixed/20">{entry.points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="p-6 bg-surface-container-low border-t border-[#e2e2e2] flex items-start gap-3 text-secondary text-xs">
                <Info className="w-4 h-4 text-primary shrink-0" />
                <p className="leading-relaxed">
                  Jika perolehan poin sama pada klasemen akhir, penentuan peringkat akan menggunakan Head-to-Head, kemudian Selisih Gol.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
