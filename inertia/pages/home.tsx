import { useEffect, useState } from 'react'
import { Link, usePage } from '@inertiajs/react'
import {
  Users,
  Wallet,
  Calendar,
  Sparkles,
  TrendingUp,
  CheckCircle,
  Clock,
  Flag,
  FileText,
  GitPullRequest,
  ChevronRight
} from 'lucide-react'


type TimelineItem = {
  id: number
  eventName: string
  date: any
  time: string
  location: string
  description: string | null
}

type BudgetStats = {
  plannedIncome: number
  realizedIncome: number
  plannedExpense: number
  realizedExpense: number
  balance: number
}

type HomeProps = {
  competitionsCount: number
  participantsCount: number
  timeline: TimelineItem[]
  budgetStats: BudgetStats
}

export default function Home({
  competitionsCount,
  participantsCount,
  timeline,
  budgetStats,
}: HomeProps) {
  const { props } = usePage<any>()
  const user = props.user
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
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  }

  // Calculate some simple helper stats
  const targetDonationPercent = budgetStats.plannedIncome > 0 
    ? Math.round((budgetStats.realizedIncome / budgetStats.plannedIncome) * 100)
    : 0

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Welcome Header */}
      <section className="mb-6">
        <h3 className="font-serif font-bold text-3xl mb-2 text-on-surface">
          Selamat Pagi, {user?.fullName || 'Panitia'} 👋
        </h3>
        <p className="text-secondary text-sm max-w-2xl font-medium leading-relaxed">
          Persiapan HUT RI ke-79 di lingkungan RT 05 terus berjalan. Mari selesaikan beberapa tugas administratif hari ini.
          <span className="block mt-2 text-xs font-semibold text-primary">
            ⏱️ Hitung Mundur Menuju 17 Agustus: {timeLeft.days} Hari {timeLeft.hours} Jam {timeLeft.minutes} Menit {timeLeft.seconds} Detik
          </span>
        </p>
      </section>


      {/* Summary Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sisa Saldo */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] border border-[#e2e2e2] flex flex-col justify-between min-h-[160px]">
          <div>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] mb-3">Sisa Saldo</p>
            <h4 className="font-serif text-2xl font-bold text-on-surface">
              {formatCurrency(budgetStats.balance)}
            </h4>
          </div>
          <div className="mt-4 flex items-center text-emerald-600 gap-1.5 text-xs font-semibold">
            <TrendingUp className="w-4 h-4" />
            <span>{targetDonationPercent}% dari target donasi</span>
          </div>
        </div>

        {/* Peserta Lomba */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] border border-[#e2e2e2] flex flex-col justify-between min-h-[160px]">
          <div>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] mb-3">Peserta Lomba</p>
            <h4 className="font-serif text-2xl font-bold text-primary">
              {participantsCount} Warga
            </h4>
          </div>
          <div className="mt-4 flex items-center text-secondary gap-1.5 text-xs font-medium">
            <Users className="w-4 h-4 text-secondary opacity-70" />
            <span>Warga terdaftar di perlombaan</span>
          </div>
        </div>

        {/* Total Lomba */}
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] border border-[#e2e2e2] flex flex-col justify-between min-h-[160px]">
          <div>
            <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] mb-3">Total Lomba</p>
            <h4 className="font-serif text-2xl font-bold text-on-surface">
              {competitionsCount} Cabang
            </h4>
          </div>
          <div className="mt-4 flex items-center text-secondary gap-1.5 text-xs font-medium">
            <CheckCircle className="w-4 h-4 text-secondary opacity-70" />
            <span>Cabang perlombaan aktif</span>
          </div>
        </div>
      </section>

      {/* Main Grid: Timeline and Sidebar Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Event Timeline (Vertical Alternating or Simple Left aligned) */}
        <section className="lg:col-span-8">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-serif font-bold text-2xl text-on-surface">Timeline Persiapan</h4>
            <span className="text-xs font-bold text-primary bg-primary-fixed px-3 py-1 rounded-full uppercase tracking-wider">
              HUT RI 79
            </span>
          </div>

          <div className="relative border-l-2 border-[#e2e2e2] pl-6 ml-4 space-y-8">
            {timeline.length > 0 ? (
              timeline.map((event, index) => {
                const nameLower = event.eventName.toLowerCase()
                const isDone = index === 0 // Mark the first item as done for visual style, others pending/upcoming
                const isHariH = nameLower.includes('hari h') || nameLower.includes('puncak')

                return (
                  <div key={event.id} className="relative group">
                    {/* Timeline Dot Icon */}
                    <span className={`absolute -left-[35px] top-0.5 flex items-center justify-center w-6 h-6 rounded-full border border-white shadow-sm z-10 ${
                      isHariH 
                        ? 'bg-primary text-white' 
                        : isDone 
                          ? 'bg-primary text-white' 
                          : 'bg-surface-container-highest text-secondary'
                    }`}>
                      {isHariH ? (
                        <Flag className="w-3.5 h-3.5" />
                      ) : isDone ? (
                        <CheckCircle className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                    </span>

                    <div className="bg-white p-5 sm:p-6 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.04)] border border-[#e2e2e2] border-l-4 border-l-primary/80">
                      <div className="flex items-center justify-between gap-4 mb-2 flex-wrap">
                        <div className="font-bold text-on-surface text-base">{event.eventName}</div>
                        <time className="text-xs font-bold text-secondary bg-surface-container px-2.5 py-1 rounded">
                          {event.time}
                        </time>
                      </div>
                      
                      <div className="text-secondary text-xs font-bold mb-2 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{formatDate(event.date)} &bull; 📍 {event.location}</span>
                      </div>

                      {event.description && (
                        <p className="text-secondary text-sm leading-relaxed mt-2 font-medium">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-8 text-secondary font-medium">
                Belum ada agenda persiapan yang dibuat.
              </div>
            )}
          </div>
        </section>

        {/* Quick Links & AI Assist Sidebar */}
        <section className="lg:col-span-4 space-y-8">
          <div>
            <h4 className="font-serif font-bold text-xl mb-6 text-on-surface">Akses Cepat</h4>
            <div className="space-y-4">
              {/* Buat Proposal */}
              <Link
                href="/proposal"
                className="w-full flex items-center justify-between p-5 bg-white border border-[#e2e2e2] rounded-xl hover:border-primary transition-all group shadow-[0_12px_24px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-on-surface">Buat Proposal</p>
                    <p className="text-xs text-secondary font-medium">Generate draft otomatis</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>

              {/* Cek Anggaran */}
              <Link
                href="/budget"
                className="w-full flex items-center justify-between p-5 bg-white border border-[#e2e2e2] rounded-xl hover:border-primary transition-all group shadow-[0_12px_24px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-on-surface">Cek Anggaran</p>
                    <p className="text-xs text-secondary font-medium">Laporan real-time</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>

              {/* Update Bagan */}
              <Link
                href="/bracket"
                className="w-full flex items-center justify-between p-5 bg-white border border-[#e2e2e2] rounded-xl hover:border-primary transition-all group shadow-[0_12px_24px_rgba(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <GitPullRequest className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm text-on-surface">Update Bagan</p>
                    <p className="text-xs text-secondary font-medium">Atur bracket lomba</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          </div>

          {/* AI Info Card */}
          <div className="p-8 bg-surface-container rounded-xl border border-outline-variant relative overflow-hidden shadow-[0_12px_24px_rgba(0,0,0,0.04)]">
            <div className="relative z-10">
              <h5 className="font-serif font-bold text-lg text-primary mb-3">Butuh Bantuan AI?</h5>
              <p className="text-secondary text-sm mb-6 leading-relaxed font-medium">
                Gunakan asisten cerdas kami untuk menyusun jadwal lomba yang efisien atau merancang poster dalam hitungan detik.
              </p>
              <Link
                href="/ai"
                className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded font-bold text-xs hover:bg-opacity-90 transition-all shadow-sm"
              >
                Tanya AI Sekarang <Sparkles className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-5 rotate-12">
              <Sparkles className="w-32 h-32 text-primary" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

