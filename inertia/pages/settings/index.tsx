import { ShieldAlert, Palette, Check } from 'lucide-react'
import { toast } from 'sonner'
import { useSidebarTheme } from '../../hooks/use_sidebar_theme'

export default function SettingsPage() {
  const { theme, changeTheme } = useSidebarTheme()

  const handleThemeChange = (newTheme: 'red' | 'ivory') => {
    changeTheme(newTheme)
    toast.success(`Tema sidebar berhasil diubah ke ${newTheme === 'red' ? 'Merah Kemerdekaan' : 'Ivory Klasik'}!`)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header Bar */}
      <header className="pb-4 border-b border-[#e2e2e2]">
        <div>
          <span className="text-xs font-bold text-primary uppercase tracking-[0.15em] mb-2 block">
            Pengaturan Aplikasi
          </span>
          <h1 className="font-serif font-bold text-4xl text-on-surface">Pengaturan</h1>
          <p className="text-secondary text-sm font-medium mt-1">
            Sesuaikan preferensi tampilan dan konfigurasi portal kepanitiaan Anda.
          </p>
        </div>
      </header>

      {/* Main Settings Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Settings Form Container */}
        <div className="lg:col-span-2 bg-white border border-[#e2e2e2] rounded-xl p-6 sm:p-8 shadow-[0_12px_24px_rgba(0,0,0,0.04)] space-y-8">
          <div>
            <h3 className="text-base font-serif font-bold text-on-surface flex items-center gap-2 mb-2">
              <Palette className="w-5 h-5 text-primary" />
              Tema & Tampilan Sidebar
            </h3>
            <p className="text-secondary text-xs font-medium">
              Pilih warna latar belakang sidebar untuk dashboard manajemen panitia Anda.
            </p>
          </div>

          {/* Theme Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Merah Theme Card */}
            <button
              onClick={() => handleThemeChange('red')}
              className={`text-left p-5 rounded-xl border transition-all duration-300 relative flex flex-col justify-between h-40 ${
                theme === 'red'
                  ? 'border-primary ring-2 ring-primary/10 bg-surface-container-low'
                  : 'border-[#e2e2e2] hover:border-secondary bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)]'
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white border border-primary-container font-bold text-xs">
                  RI
                </span>
                {theme === 'red' && (
                  <span className="bg-primary text-white p-1 rounded-full">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-on-surface mb-1">Merah Kemerdekaan</h4>
                <p className="text-secondary text-[11px] font-medium leading-relaxed">
                  Sidebar berwarna merah menyala yang berani dengan teks putih bersih.
                </p>
              </div>
            </button>

            {/* Ivory Theme Card */}
            <button
              onClick={() => handleThemeChange('ivory')}
              className={`text-left p-5 rounded-xl border transition-all duration-300 relative flex flex-col justify-between h-40 ${
                theme === 'ivory'
                  ? 'border-primary ring-2 ring-primary/10 bg-surface-container-low'
                  : 'border-[#e2e2e2] hover:border-secondary bg-white shadow-[0_4px_12px_rgba(0,0,0,0.02)]'
              }`}
            >
              <div className="flex justify-between items-start w-full">
                <span className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center text-primary font-bold text-xs">
                  RI
                </span>
                {theme === 'ivory' && (
                  <span className="bg-primary text-white p-1 rounded-full">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-on-surface mb-1">Ivory Klasik</h4>
                <p className="text-secondary text-[11px] font-medium leading-relaxed">
                  Sidebar bernuansa krem ivory lembut editorial dengan aksen teks abu gelap.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Sidebar Info Banner */}
        <div className="bg-surface-container-low border border-[#e2e2e2] rounded-xl p-6 space-y-4">
          <h4 className="font-serif font-bold text-on-surface text-sm flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-primary" />
            Informasi Tampilan
          </h4>
          <p className="text-secondary text-xs leading-relaxed font-medium">
            Perubahan tema ini bersifat instan dan disimpan secara lokal pada browser Anda. Seluruh halaman dashboard panitia akan langsung menyesuaikan dengan preferensi yang Anda pilih.
          </p>
        </div>
      </div>
    </div>
  )
}
