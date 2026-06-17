import { useState } from 'react'
import { Form } from '@adonisjs/inertia/react'
import { Sparkles, Video, AlertCircle, Copy, Check, Plus } from 'lucide-react'

type Inspiration = {
  id: number
  title: string
  url: string
  platform: string // 'tiktok' | 'youtube' | 'instagram'
}

type AiIndexProps = {
  inspirations: Inspiration[]
  user?: any
}

export default function AiIndex({ inspirations, user }: AiIndexProps) {
  const [activeTab, setActiveTab] = useState<'games' | 'decor' | 'social'>('games')
  
  // Game Rec state
  const [gameLoading, setGameLoading] = useState(false)
  const [gameResult, setGameResult] = useState<string | null>(null)
  const [gameError, setGameError] = useState<string | null>(null)
  const [copiedGame, setCopiedGame] = useState(false)

  // Decor Rec state
  const [decorLoading, setDecorLoading] = useState(false)
  const [decorResult, setDecorResult] = useState<string | null>(null)
  const [decorError, setDecorError] = useState<string | null>(null)
  const [copiedDecor, setCopiedDecor] = useState(false)

  const handleGameSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setGameLoading(true)
    setGameResult(null)
    setGameError(null)

    const formData = new FormData(e.currentTarget)
    const categoryAge = formData.get('categoryAge')
    const budget = formData.get('budget')
    const location = formData.get('location')

    try {
      const response = await fetch('/ai/recommend-games', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ categoryAge, budget, location }),
      })
      const data = await response.json()
      if (response.ok) {
        setGameResult(data.text)
      } else {
        setGameError(data.error || 'Terjadi kesalahan sistem.')
      }
    } catch {
      setGameError('Gagal menghubungi server.')
    } finally {
      setGameLoading(false)
    }
  }

  const handleDecorSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setDecorLoading(true)
    setDecorResult(null)
    setDecorError(null)

    const formData = new FormData(e.currentTarget)
    const theme = formData.get('theme')
    const budget = formData.get('budget')

    try {
      const response = await fetch('/ai/recommend-decor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme, budget }),
      })
      const data = await response.json()
      if (response.ok) {
        setDecorResult(data.text)
      } else {
        setDecorError(data.error || 'Terjadi kesalahan sistem.')
      }
    } catch {
      setDecorError('Gagal menghubungi server.')
    } finally {
      setDecorLoading(false)
    }
  }

  const handleCopy = (text: string, setCopied: (v: boolean) => void) => {
    const cleanText = text.replace(/<[^>]*>/g, '')
    navigator.clipboard.writeText(cleanText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Gallery image cycler based on index
  const galleryImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCbHRvDUC6haE_bS6Lw0nj3q1fo2xo3hfzyhKSOItrZV1BH32c6NoI_gUf0wyOJmtXP9p6hjIT70LnJRDpeimu-hinBZIWybDFWK4gKIFK9QIwSsjsyHibcgyyMFLroNeHBSeaNxCAWt3s0MFrULgqf_fE0dhkHETFiEZln--SIGEdoNIEVdhDiSQnXqQ1S-lUhQifQjqPbUAdwFj1FwDyVGdns7esIBuaKmcr39Sj16mTnLIJRxSAY_1g58tZi4EYgmHKzMw13kyWH',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCahNPk_KhAFPbiG8mUOPyovGg9YhBQS6bMT3g7dSpXpC_3ykr387fWxR5XuXRnt3Vd7FeyfoA6DPzbOjBar_3Drcy470oMFiXH1KG6a552EI-hADIOLZ7W7iEToY0NfCkAbdFG_6Cq2wGze1HXEdaTUAJBxNDOay4jBE0kCb83q1VlCazHkLdAOv_AiGfYAJ4YF8LUVGmG7pa8UTuaoi5E1kPxnh-q7lQ5FDGYRCdbjcnngoVRlMLR_yoNKoU9xynwc4CP2e2D4RO2',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB5b-vw4RtblnQ3oN391PopZKZaY6vijds0leQBlt5YDslzqgvoZf2JSIapuAvvrEkjjtm6IDbvQZCF8zbQ_f7kSG3uYIL2-erWRo_u92DIOJbsZw7-SsKbxZEmy6ne2Xt89ygZ3O__d1LOL_rR4KKWp61Y9JMCIBK8ekbxHqZMs5TRoigCP7VPJniMToRXoJ1V1s8wysJOmkiIGtInqMJcGWIBnR0qHzHUsoWomeZimSwp2ej0zOhyrATSFnRlOcULW27hjgbpdgXI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA2Z8M1_4CSNmef5NG1ILBNA2qupMikC8w3yTIKYnuJad9rOpSnr0dVWpLiEgpf8sfQA9tlv_lIiVvG9NpwLWpJM99JjKQY5MovF97Wi9RIwEEGKL5s0ZPgy-vQLm0lwFbybFuZRELtuEbGITjmA4rCpgVkYN1TrtXey_Nxhucn5pzMmX_5V96PDsCQJf1p2DnSTO0Bzv7J5HEc4BBFERt9j9TD6mjrGsT0WZ4-TO8W6mAeiOUiSk_31vqAkMdP7Wa5migpp5Ix3ksq'
  ]

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <header className="pb-4 border-b border-[#e2e2e2]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-primary uppercase tracking-[0.15em] mb-2 block">
              Asisten Gotong Royong
            </span>
            <h1 className="font-serif font-bold text-4xl text-on-surface flex items-center gap-2">
              Inspirasi AI & Media Sosial <Sparkles className="w-5 h-5 text-primary animate-pulse shrink-0" />
            </h1>
            <p className="text-secondary text-sm font-medium mt-1">
              Rancang ide lomba kreatif, dekorasi panggung, serta simpan video referensi media sosial dalam satu papan inspirasi.
            </p>
          </div>
        </div>
      </header>

      {/* Tab Selector */}
      <div className="flex bg-surface-container rounded-lg p-1 w-fit text-xs font-bold">
        <button
          onClick={() => setActiveTab('games')}
          className={`px-4 py-1.5 rounded-md transition-all ${
            activeTab === 'games' 
              ? 'bg-white shadow-sm text-on-surface' 
              : 'text-secondary hover:text-on-surface'
          }`}
        >
          🏆 Rekomendasi Lomba AI
        </button>
        <button
          onClick={() => setActiveTab('decor')}
          className={`px-4 py-1.5 rounded-md transition-all ${
            activeTab === 'decor' 
              ? 'bg-white shadow-sm text-on-surface' 
              : 'text-secondary hover:text-on-surface'
          }`}
        >
          🎪 Rekomendasi Dekorasi AI
        </button>
        <button
          onClick={() => setActiveTab('social')}
          className={`px-4 py-1.5 rounded-md transition-all ${
            activeTab === 'social' 
              ? 'bg-white shadow-sm text-on-surface' 
              : 'text-secondary hover:text-on-surface'
          }`}
        >
          📱 Papan Inspirasi Medsos
        </button>
      </div>

      {/* Content Area */}
      <div className="w-full">
        {/* TAB 1: AI GAME RECOMMENDATIONS */}
        {activeTab === 'games' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-[#e2e2e2] p-6 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden space-y-6">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
              <h2 className="text-base font-serif font-bold text-on-surface flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary" /> Gemini Ide Lomba
              </h2>
              
              <form onSubmit={handleGameSubmit} className="space-y-4">
                <div>
                  <label htmlFor="categoryAge" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Kategori Usia Peserta
                  </label>
                  <select
                    name="categoryAge"
                    id="categoryAge"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="Anak-anak">Anak-anak (5 - 12 tahun)</option>
                    <option value="Remaja">Remaja (13 - 18 tahun)</option>
                    <option value="Dewasa">Dewasa / Ibu-ibu & Bapak-bapak</option>
                    <option value="Semua Umur / Warga Umum">Keluarga / Semua Umur</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Tingkat Anggaran Dana
                  </label>
                  <select
                    name="budget"
                    id="budget"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="Sangat Hemat (Bahan Daur Ulang / Gratis)">Hemat (Tanpa/Minim Dana)</option>
                    <option value="Sedang (Hadiah Menarik & Peralatan Umum)">Sedang (Dana Terstandar)</option>
                    <option value="Mewah / Anggaran Besar">Mewah (Dana Berlebih / Sponsor Kuat)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Lokasi Perlombaan
                  </label>
                  <select
                    name="location"
                    id="location"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="Lapangan Terbuka">Lapangan Terbuka (Outdoor)</option>
                    <option value="Jalan Pemukiman / Gang Sempit RT">Jalanan RT / Gang Sempit</option>
                    <option value="Indoor (Balai Warga / Gedung Serbaguna)">Indoor (Balai Warga)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={gameLoading}
                  className="w-full flex justify-center items-center gap-1.5 py-3 px-4 rounded-lg text-xs font-bold text-white bg-primary hover:opacity-95 shadow-sm transition-all disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" /> {gameLoading ? 'Menganalisis...' : 'Generate Ide Baru'}
                </button>
              </form>
            </div>

            {/* Response Column */}
            <div className="lg:col-span-8 bg-white rounded-xl border border-[#e2e2e2] p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center border-b border-surface-container pb-3 mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-secondary">
                    💡 Rekomendasi Lomba Unik
                  </h3>
                  {gameResult && (
                    <button
                      onClick={() => handleCopy(gameResult, setCopiedGame)}
                      className="flex items-center gap-1 text-[10px] font-bold text-secondary hover:text-primary transition-colors border border-[#e2e2e2] px-2 py-1 rounded"
                    >
                      {copiedGame ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedGame ? 'Tersalin' : 'Salin Rekomendasi'}</span>
                    </button>
                  )}
                </div>

                {gameLoading && (
                  <div className="py-20 text-center text-secondary space-y-3">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs font-bold">Kecerdasan Buatan sedang merancang ide lomba kreatif...</p>
                  </div>
                )}

                {gameError && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-primary flex items-start gap-2.5 text-xs font-semibold">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{gameError}</p>
                  </div>
                )}

                {gameResult ? (
                  <div
                    className="prose prose-slate text-sm font-semibold max-w-none text-secondary leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: gameResult }}
                  ></div>
                ) : (
                  !gameLoading && !gameError && (
                    <div className="text-center py-20 text-secondary">
                      <Sparkles className="w-10 h-10 mx-auto mb-2 text-secondary opacity-30" />
                      <p className="text-xs font-bold">Isi spesifikasi form di sebelah kiri untuk menghasilkan saran.</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI DECOR RECOMMENDATIONS */}
        {activeTab === 'decor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-[#e2e2e2] p-6 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden space-y-6">
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
              <h2 className="text-base font-serif font-bold text-on-surface flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary" /> Gemini Ide Dekorasi
              </h2>
              
              <form onSubmit={handleDecorSubmit} className="space-y-4">
                <div>
                  <label htmlFor="theme" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Tema Perayaan HUT RI
                  </label>
                  <input
                    type="text"
                    name="theme"
                    id="theme"
                    required
                    placeholder="misal: Nusantara Baru, Gotong Royong"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  />
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                    Tingkat Anggaran Dana
                  </label>
                  <select
                    name="budget"
                    id="budget"
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                  >
                    <option value="Ekonomis / Sangat Hemat (Bahan alam bambu & bendera kertas rakyat)">Hemat / Swadaya Warga</option>
                    <option value="Sedang (Dekorasi balon merah-putih, kain draperi & lighting sorot)">Sedang / Umum</option>
                    <option value="Mewah (Sewa Backdrop profesional & panggung rigging besar)">Mewah / Anggaran Besar</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={decorLoading}
                  className="w-full flex justify-center items-center gap-1.5 py-3 px-4 rounded-lg text-xs font-bold text-white bg-primary hover:opacity-95 shadow-sm transition-all disabled:opacity-55"
                >
                  <Sparkles className="w-4 h-4" /> {decorLoading ? 'Menganalisis...' : 'Generate Ide Dekor'}
                </button>
              </form>
            </div>

            {/* Response Column */}
            <div className="lg:col-span-8 bg-white rounded-xl border border-[#e2e2e2] p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center border-b border-surface-container pb-3 mb-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-secondary">
                    💡 Konsep Dekorasi Panggung
                  </h3>
                  {decorResult && (
                    <button
                      onClick={() => handleCopy(decorResult, setCopiedDecor)}
                      className="flex items-center gap-1 text-[10px] font-bold text-secondary hover:text-primary transition-colors border border-[#e2e2e2] px-2 py-1 rounded"
                    >
                      {copiedDecor ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedDecor ? 'Tersalin' : 'Salin Rekomendasi'}</span>
                    </button>
                  )}
                </div>

                {decorLoading && (
                  <div className="py-20 text-center text-secondary space-y-3">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-xs font-bold">Desainer AI sedang memetakan konsep tata cahaya & dekorasi...</p>
                  </div>
                )}

                {decorError && (
                  <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-primary flex items-start gap-2.5 text-xs font-semibold">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{decorError}</p>
                  </div>
                )}

                {decorResult ? (
                  <div
                    className="prose prose-slate text-sm font-semibold max-w-none text-secondary leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: decorResult }}
                  ></div>
                ) : (
                  !decorLoading && !decorError && (
                    <div className="text-center py-20 text-secondary">
                      <Sparkles className="w-10 h-10 mx-auto mb-2 text-secondary opacity-30" />
                      <p className="text-xs font-bold">Isi detail tema panggung di sebelah kiri untuk menghasilkan saran.</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SOCIAL MEDIA BOARD */}
        {activeTab === 'social' && (
          <div className="space-y-8 animate-fade-in">
            {/* Add Social Form (Panitia only) */}
            {user && (
              <div className="bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-primary"></div>
                <h2 className="text-base font-serif font-bold text-on-surface mb-6 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-primary" /> Tambahkan Video Inspirasi ke Papan
                </h2>

                <Form route="ai.store_inspiration">
                  {({ processing }) => (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
                      <div>
                        <label htmlFor="title" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                          Judul Inspirasi
                        </label>
                        <input
                          type="text"
                          name="title"
                          id="title"
                          required
                          placeholder="misal: Lomba Estafet Tepung Warga RW"
                          className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                        />
                      </div>

                      <div>
                        <label htmlFor="url" className="block text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                          Tautan URL Video (TikTok, YouTube, Instagram)
                        </label>
                        <input
                          type="url"
                          name="url"
                          id="url"
                          required
                          placeholder="Tautan URL video dari medsos"
                          className="w-full px-3 py-2.5 rounded-lg border border-[#e2e2e2] bg-surface-container-low text-xs font-semibold outline-none focus:bg-white focus:ring-1 focus:ring-primary text-on-surface"
                        />
                      </div>

                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          disabled={processing}
                          className="px-6 py-2.5 rounded-lg text-white bg-primary hover:opacity-90 font-bold text-xs transition-all disabled:opacity-55"
                        >
                          {processing ? 'Menyimpan...' : 'Tambahkan ke Papan'}
                        </button>
                      </div>
                    </div>
                  )}
                </Form>
              </div>
            )}

            {/* Inspiration Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {inspirations.length === 0 ? (
                <div className="md:col-span-4 text-center py-16 bg-white rounded-xl border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] text-secondary">
                  <Video className="w-12 h-12 mx-auto mb-3 text-secondary opacity-50" />
                  <p className="font-bold text-sm">Papan inspirasi video masih kosong.</p>
                </div>
              ) : (
                inspirations.map((ins, idx) => (
                  <div
                    key={ins.id}
                    className="group bg-white rounded-xl overflow-hidden border border-[#e2e2e2] shadow-[0_12px_24px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:border-outline transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="relative aspect-video w-full bg-surface-container overflow-hidden">
                      <img
                        className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500"
                        alt={ins.title}
                        src={galleryImages[idx % galleryImages.length]}
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-black/50 backdrop-blur-md text-white text-[9px] uppercase font-bold px-2 py-0.5 rounded shadow-sm">
                          Referensi
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex-grow flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-1.5 mb-2">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider border ${
                            ins.platform === 'youtube'
                              ? 'bg-red-50 text-red-600 border-red-100'
                              : ins.platform === 'instagram'
                              ? 'bg-pink-50 text-pink-600 border-pink-100'
                              : 'bg-slate-900 text-white border-slate-800'
                          }`}>
                            {ins.platform === 'youtube' ? 'YouTube' : ins.platform === 'instagram' ? 'Instagram' : 'TikTok'}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-on-surface tracking-tight leading-snug line-clamp-2">
                          {ins.title}
                        </h4>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-surface-container">
                        <span className="text-[9px] text-secondary font-bold truncate max-w-[90px]">
                          {ins.url}
                        </span>
                        <a
                          href={ins.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-on-surface hover:bg-primary text-white text-[9px] font-bold transition-all shadow-sm"
                        >
                          <Video className="w-3 h-3" /> Tonton Video
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
