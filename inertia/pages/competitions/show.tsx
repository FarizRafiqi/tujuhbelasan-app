import { useState } from 'react'
import { Link, Form } from '@adonisjs/inertia/react'
import { ArrowLeft, Plus, Trash, HelpCircle, CheckCircle, Info } from 'lucide-react'

type TeamMember = {
  id: number
  name: string
}

type Participant = {
  id: number
  name: string
  phone: string
  address: string | null
  isApproved: boolean
  createdAt: any
  teamMembers?: TeamMember[]
}

type Competition = {
  id: number
  name: string
  description: string | null
  maxParticipants: number | null
  categoryAge: string
  type: string // 'individual' | 'team'
  rules: string | null
  system: string // 'single_elimination' | 'round_robin'
  participants: Participant[]
}

type CompetitionsShowProps = {
  competition: Competition
}

export default function CompetitionsShow({ competition }: CompetitionsShowProps) {
  const [teamMembers, setTeamMembers] = useState<string[]>(['', ''])

  const handleAddMember = () => {
    setTeamMembers([...teamMembers, ''])
  }

  const handleRemoveMember = (index: number) => {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter((_, i) => i !== index))
    }
  }

  const handleMemberChange = (index: number, value: string) => {
    const updated = [...teamMembers]
    updated[index] = value
    setTeamMembers(updated)
  }

  const registeredCount = competition.participants.length
  const isFull = competition.maxParticipants ? registeredCount >= competition.maxParticipants : false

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

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Back link */}
      <div>
        <Link
          route="competitions.index"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Katalog Lomba
        </Link>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Detail & Registration (Span 8) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Hero Banner Card */}
          <section className="bg-white border border-[#e2e2e2] rounded-xl overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
            <div className="relative h-64 md:h-80 w-full bg-surface-container">
              <img
                alt={competition.name}
                className="w-full h-full object-cover grayscale-[0.1]"
                src={getCompetitionImage(competition.name)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6 sm:p-8">
                <span className="inline-block bg-white/20 backdrop-blur-md text-white border border-white/10 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider w-fit mb-3">
                  Lomba Tradisional
                </span>
                <h1 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-white mb-2 leading-tight">
                  {competition.name}
                </h1>
                <p className="text-white/90 text-sm font-medium max-w-xl leading-relaxed">
                  {competition.description || 'Mari berpartisipasi merayakan kemerdekaan Indonesia.'}
                </p>
              </div>
            </div>

            {/* Quick Details Bar */}
            <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-[#e2e2e2]">
              <div>
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider block mb-1">
                  KATEGORI USIA
                </span>
                <p className="font-serif text-lg font-bold text-on-surface">{competition.categoryAge}</p>
                <p className="text-secondary text-[10px] font-medium">Batas Usia Cabang</p>
              </div>
              <div>
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider block mb-1">
                  SISTEM PERTANDINGAN
                </span>
                <p className="font-serif text-lg font-bold text-on-surface">
                  {competition.system === 'single_elimination' ? 'Sistem Gugur' : 'Round Robin'}
                </p>
                <p className="text-secondary text-[10px] font-medium">Aturan Format Bagan</p>
              </div>
              <div>
                <span className="text-primary text-[10px] font-bold uppercase tracking-wider block mb-1">
                  TIPE CABANG
                </span>
                <p className="font-serif text-lg font-bold text-on-surface">
                  {competition.type === 'team' ? 'Kelompok / Tim' : 'Individu'}
                </p>
                <p className="text-secondary text-[10px] font-medium">Sistem Registrasi</p>
              </div>
            </div>

            {/* Rules Text Content */}
            <div className="p-6 sm:p-8 space-y-4">
              <h2 className="font-serif font-bold text-xl text-on-surface">Peraturan Lomba</h2>
              {competition.rules ? (
                <div className="bg-surface-container-low p-5 rounded-lg border border-[#e2e2e2]">
                  <pre className="text-xs text-secondary font-sans leading-relaxed whitespace-pre-wrap font-semibold">
                    {competition.rules}
                  </pre>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-secondary text-sm font-medium py-2">
                  <Info className="w-4 h-4 text-primary" />
                  <span>Belum ada regulasi spesifik yang dirilis panitia.</span>
                </div>
              )}
            </div>
          </section>

          {/* Registration Form Card */}
          <section className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
            <div className="mb-6">
              <h2 className="font-serif font-bold text-xl text-on-surface mb-1">Formulir Pendaftaran Warga</h2>
              <p className="text-secondary text-xs font-semibold">
                Silakan isi data ketua perwakilan/peserta utama secara lengkap.
              </p>
            </div>

            {isFull ? (
              <div className="p-5 bg-red-50 text-red-700 rounded-lg border border-red-100 text-center space-y-1">
                <p className="font-bold text-sm">Pendaftaran Ditutup!</p>
                <p className="text-xs font-semibold">Kuota peserta untuk perlombaan ini telah penuh.</p>
              </div>
            ) : (
              <Form route="competitions.store_participant" routeParams={{ id: competition.id }} className="space-y-6">
                {({ errors, processing }) => (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                          {competition.type === 'team' ? 'Nama Ketua Tim' : 'Nama Lengkap Peserta'}
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          required
                          placeholder="Nama Lengkap"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                        />
                        {errors.name && <p className="text-xs text-red-600 font-medium mt-1.5">⚠️ {errors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                          Nomor WhatsApp / HP
                        </label>
                        <input
                          type="text"
                          name="phone"
                          id="phone"
                          required
                          placeholder="contoh: 0812XXXXXXXX"
                          className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                        />
                        {errors.phone && <p className="text-xs text-red-600 font-medium mt-1.5">⚠️ {errors.phone}</p>}
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                        Alamat / Blok Rumah (RT/RW)
                      </label>
                      <input
                        type="text"
                        name="address"
                        id="address"
                        placeholder="misal: RT 03 / RW 02 No. 12"
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                      />
                    </div>

                    {/* Dynamic Members Input (Team Competition only) */}
                    {competition.type === 'team' && (
                      <div className="space-y-4 pt-2 border-t border-[#e2e2e2]">
                        <div className="flex justify-between items-center">
                          <label className="block text-xs font-bold uppercase tracking-wider text-secondary">
                            Nama Anggota Kelompok
                          </label>
                          <button
                            type="button"
                            onClick={handleAddMember}
                            className="flex items-center gap-1 text-xs font-bold text-primary hover:opacity-85"
                          >
                            <Plus className="w-3.5 h-3.5" /> Tambah Anggota
                          </button>
                        </div>

                        <div className="space-y-3">
                          {teamMembers.map((member, index) => (
                            <div key={index} className="flex gap-2 items-center">
                              <input
                                type="text"
                                name={`members[]`}
                                value={member}
                                required
                                onChange={(e) => handleMemberChange(index, e.target.value)}
                                placeholder={`Nama Anggota ${index + 1}`}
                                className="flex-grow px-4 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-sm font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all text-on-surface"
                              />
                              {teamMembers.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveMember(index)}
                                  className="p-2.5 text-secondary hover:text-primary bg-surface-container hover:bg-surface-container-high rounded-lg transition-all"
                                >
                                  <Trash className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={processing}
                        className="w-full flex justify-center py-3.5 px-4 rounded-lg text-sm font-bold text-white bg-primary hover:opacity-95 shadow-sm hover:shadow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {processing ? 'Mendaftarkan...' : 'Kirim Pendaftaran'}
                      </button>
                    </div>
                  </>
                )}
              </Form>
            )}
          </section>
        </div>

        {/* Right Column: Registered Citizens Sidebar (Span 4) */}
        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] sticky top-24 space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-[#e2e2e2]">
              <h3 className="font-serif font-bold text-lg text-on-surface">Pendaftar</h3>
              <span className="bg-primary-fixed text-on-primary-fixed-variant px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {registeredCount} {competition.type === 'team' ? 'Tim' : 'Warga'}
              </span>
            </div>

            {competition.participants.length === 0 ? (
              <div className="text-center py-10 text-secondary">
                <HelpCircle className="w-10 h-10 mx-auto mb-2 text-secondary opacity-40" />
                <p className="text-xs font-bold">Belum ada warga terdaftar.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
                {competition.participants.map((part) => (
                  <div key={part.id} className="flex items-start gap-3 p-3 rounded-lg bg-surface-container-low border border-transparent hover:border-[#e2e2e2] transition-all group">
                    <div className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center font-bold text-xs text-primary shrink-0">
                      {part.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                        {part.name}
                      </p>
                      <p className="text-[10px] text-secondary font-bold">
                        📞 {part.phone} &bull; 📍 {part.address || '-'}
                      </p>
                      
                      {competition.type === 'team' && part.teamMembers && part.teamMembers.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {part.teamMembers.map((m) => (
                            <span key={m.id} className="px-1.5 py-0.5 text-[9px] font-bold bg-white text-secondary rounded border border-[#e2e2e2]">
                              {m.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    {part.isApproved ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="pt-6 border-t border-[#e2e2e2] space-y-3">
              <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Butuh Bantuan?</h4>
              <a
                href="#"
                className="flex items-center gap-2 text-xs font-bold text-secondary hover:text-primary transition-colors"
              >
                <HelpCircle className="w-4 h-4" /> Panduan Panitia Lomba
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
