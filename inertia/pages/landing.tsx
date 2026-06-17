import { useEffect, useState } from 'react'
import { Link } from '@adonisjs/inertia/react'
import { Trophy, GitPullRequest, Sparkles, ArrowRight, Users, Wallet, FileText } from 'lucide-react'

type LandingProps = {
  competitionsCount: number
  participantsCount: number
}

export default function Landing({ competitionsCount, participantsCount }: LandingProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date()
      let targetYear = now.getFullYear()
      let targetDate = new Date(`August 17, ${targetYear} 08:00:00`)

      if (now.getTime() > targetDate.getTime()) {
        targetYear += 1
        targetDate = new Date(`August 17, ${targetYear} 08:00:00`)
      }

      const difference = targetDate.getTime() - now.getTime()
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="font-sans text-on-surface antialiased bg-background">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10 space-y-6 text-left">
            <span className="font-semibold text-xs text-primary uppercase tracking-[0.2em] block">
              Kemerdekaan Indonesia ke-79
            </span>
            <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-on-surface leading-tight">
              Satu Wadah Gotong Royong Perayaan 17 Agustus
            </h1>
            <p className="text-lg text-secondary max-w-lg leading-relaxed">
              Modernisasi koordinasi panitia HUT RI. Dari manajemen lomba hingga transparansi dana, semua dalam satu platform yang elegan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                route="new_account.create"
                className="bg-primary text-on-primary font-bold text-sm px-8 py-4 rounded-[4px] shadow-md hover:opacity-90 active:scale-[0.98] transition-all text-center"
              >
                Daftar Akun Baru
              </Link>
              <a
                href="#features"
                className="bg-transparent border border-outline text-on-surface font-bold text-sm px-8 py-4 rounded-[4px] hover:bg-surface-container transition-all text-center"
              >
                Pelajari Fitur
              </a>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <div className="w-full aspect-square bg-surface-container rounded-xl overflow-hidden shadow-md border border-outline-variant">
              <img
                className="w-full h-full object-cover opacity-90 mix-blend-multiply"
                alt="Indonesian Flag waving in Jakarta"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_HzMewS1Ku2mTDJByTtAos1l0Nx9LgXxo1PZL3NMd3vzyoXb4Ob8isEYAot03ADoGEHTw7oBwIv_b5hlkw9Hk1xphvJQng9WvWL9NeeJ3b_hoCbxbJrrHnbFIQ0aOtRlnjVbzIDF0ysaXvyuZ3uP-nRBn6rWVU152iN7hmui0s6ghpIyw2y0JW8Y6V2QW3h4HDiZfUnaHOrh8198sHGLBxxvITK030kKkd-8__7FEQlYplA0pw39u7xO5YQTmyqdHE76BHoxXl1NE"
              />
            </div>
            {/* Abstract decoration */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>
 
      {/* Live Countdown */}
      <section className="py-16 bg-surface-container-low border-y border-outline-variant rounded-3xl my-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10 space-y-2">
            <h2 className="font-serif font-bold text-3xl text-on-surface">Menuju Hari Kemerdekaan</h2>
            <p className="text-sm text-secondary">Persiapkan perayaan terbaik di lingkungan Anda</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-3xl mx-auto">
            {[
              { label: 'Hari', val: timeLeft.days },
              { label: 'Jam', val: timeLeft.hours },
              { label: 'Menit', val: timeLeft.minutes },
              { label: 'Detik', val: timeLeft.seconds },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm border border-outline-variant text-center space-y-1">
                <div className="font-serif font-bold text-3xl md:text-4xl text-primary font-mono">
                  {String(item.val).padStart(2, '0')}
                </div>
                <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* Statistics */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white border border-outline-variant rounded-lg shadow-sm flex flex-col items-center text-center">
              <Trophy className="w-8 h-8 text-primary mb-4" />
              <div className="font-serif font-bold text-3xl text-on-surface mb-2">{competitionsCount}+</div>
              <div className="text-xs font-bold text-secondary uppercase tracking-wider">Lomba Aktif</div>
            </div>
            <div className="p-8 bg-white border border-outline-variant rounded-lg shadow-sm flex flex-col items-center text-center">
              <Users className="w-8 h-8 text-primary mb-4" />
              <div className="font-serif font-bold text-3xl text-on-surface mb-2">{participantsCount}</div>
              <div className="text-xs font-bold text-secondary uppercase tracking-wider">Warga Terdaftar</div>
            </div>
            <div className="p-8 bg-white border border-outline-variant rounded-lg shadow-sm flex flex-col items-center text-center">
              <Wallet className="w-8 h-8 text-primary mb-4" />
              <div className="font-serif font-bold text-3xl text-on-surface mb-2">Rp4.2M</div>
              <div className="text-xs font-bold text-secondary uppercase tracking-wider">Sponsor Terkumpul</div>
            </div>
          </div>
        </div>
      </section>
 
      {/* Features Grid */}
      <section id="features" className="py-20">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-outline-variant pb-6">
            <div className="max-w-xl text-left space-y-2">
              <span className="font-bold text-xs text-primary uppercase tracking-widest block">Ekosistem Digital</span>
              <h2 className="font-serif font-bold text-3xl text-on-surface">Segala Kebutuhan Panitia dalam Satu Genggaman</h2>
            </div>
            <a href="#warga-hub" className="text-xs font-bold text-secondary underline decoration-primary underline-offset-8 hover:text-primary transition-colors">
              Lihat Portal Warga
            </a>
          </div>
 
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Manajemen Lomba',
                desc: 'Pendaftaran peserta, pemilihan juri, hingga penentuan pemenang dengan sistem poin yang akurat dan transparan.',
                icon: Trophy,
              },
              {
                title: 'Bagan Pertandingan',
                desc: 'Generate bagan turnamen secara otomatis. Mendukung sistem gugur, round robin, hingga sistem grup kompetisi.',
                icon: GitPullRequest,
              },
              {
                title: 'Kolaborasi Kanban',
                desc: 'Pantau progress persiapan panitia secara real-time. Bagi tugas dengan mudah antar divisi karang taruna.',
                icon: Users,
              },
              {
                title: 'Manajemen RAB',
                desc: 'Kelola anggaran belanja dan pemasukan iuran warga secara akuntabel. Laporan keuangan terbit dalam satu klik.',
                icon: Wallet,
              },
              {
                title: 'Proposal Generator',
                desc: 'Gunakan template proposal profesional untuk menarik sponsor perusahaan dan dukungan instansi pemerintah.',
                icon: FileText,
              },
              {
                title: 'Asisten AI Panitia',
                desc: 'Rekomendasi ide lomba unik dan script sambutan ketua panitia yang menyentuh hati menggunakan kecerdasan buatan.',
                icon: Sparkles,
              },
            ].map((feat, idx) => {
              const Icon = feat.icon
              return (
                <div key={idx} className="group bg-white p-8 rounded-lg border border-outline-variant shadow-sm hover:border-primary transition-all duration-300 space-y-4 text-left">
                  <div className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-on-surface">{feat.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{feat.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
 
      {/* Warga Portal Hub / Public Shortcuts */}
      <section id="warga-hub" className="py-12 border-t border-outline-variant">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center text-left">
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-2xl text-on-surface">Hubungan & Portal Warga</h3>
            <p className="text-sm text-secondary leading-relaxed max-w-md">
              Halaman publik ini dapat diakses oleh seluruh warga umum untuk melihat daftar perlombaan atau bagan tanding terkini:
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <Link
              route="competitions.index"
              className="flex items-center justify-between p-5 bg-white border border-outline-variant rounded-xl hover:border-primary transition-all group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-on-surface">Lihat & Daftar Lomba Warga</p>
                  <p className="text-xs text-secondary">Akses katalog pendaftaran warga</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link
              route="bracket.index"
              className="flex items-center justify-between p-5 bg-white border border-outline-variant rounded-xl hover:border-primary transition-all group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <GitPullRequest className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-on-surface">Papan Bagan Tanding / Klasemen</p>
                  <p className="text-xs text-secondary">Pantau jadwal dan hasil tanding</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </section>
 
      {/* CTA Section */}
      <section className="py-16">
        <div className="bg-primary p-12 md:p-20 rounded-xl relative overflow-hidden flex flex-col items-center text-center text-white">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')] pointer-events-none"></div>
          <h2 className="font-serif font-bold text-3xl sm:text-4xl mb-4 relative z-10">Siap Meriahkan Lingkungan Anda?</h2>
          <p className="text-white/80 max-w-xl mb-8 relative z-10 text-sm md:text-base">
            Bergabunglah dengan ribuan rukun tetangga dan organisasi pemuda lainnya dalam menciptakan momen kemerdekaan yang tak terlupakan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full sm:w-auto">
            <Link
              route="new_account.create"
              className="bg-white text-primary font-bold text-sm px-10 py-4 rounded-[4px] shadow-md hover:bg-surface-container transition-all text-center"
            >
              Daftarkan Panitia Sekarang
            </Link>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="bg-transparent border border-white/30 text-white font-bold text-sm px-10 py-4 rounded-[4px] hover:bg-white/10 transition-all text-center"
            >
              Hubungi Bantuan
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
