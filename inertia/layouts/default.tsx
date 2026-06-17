import { type Data } from '@generated/data'
import { toast, Toaster } from 'sonner'
import { usePage } from '@inertiajs/react'
import { type ReactElement, useEffect, useState } from 'react'
import { Form, Link } from '@adonisjs/inertia/react'
import {
  LayoutDashboard,
  Trophy,
  GitPullRequest,
  Users,
  Wallet,
  FileText,
  Sparkles,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Bell,
  Settings
} from 'lucide-react'
 
export default function Layout({ children }: { children: ReactElement<Data.SharedProps> }) {
  const { url } = usePage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
 
  useEffect(() => {
    toast.dismiss()
    setMobileMenuOpen(false)
  }, [url])
 
  useEffect(() => {
    if (children.props.flash?.error) {
      toast.error(children.props.flash.error)
    }
    if (children.props.flash?.success) {
      toast.success(children.props.flash.success)
    }
  }, [children.props.flash])
 
  const navLinks = children.props.user
    ? [
        { name: 'Dashboard', route: 'home', icon: LayoutDashboard },
        { name: 'Lomba', route: 'competitions.index', icon: Trophy },
        { name: 'Bagan', route: 'bracket.index', icon: GitPullRequest },
        { name: 'Panitia', route: 'committee.index', icon: Users },
        { name: 'Keuangan', route: 'budget.index', icon: Wallet },
        { name: 'Proposal', route: 'proposal.index', icon: FileText },
        { name: 'AI', route: 'ai.index', icon: Sparkles },
      ]
    : [
        { name: 'Halaman Utama', route: 'landing', icon: LayoutDashboard },
        { name: 'Lomba', route: 'competitions.index', icon: Trophy },
        { name: 'Bagan', route: 'bracket.index', icon: GitPullRequest },
      ]
 
  const isActive = (routePattern: string) => {
    if (routePattern === 'home') return url === '/dashboard'
    if (routePattern === 'landing') return url === '/'
    return url.startsWith('/' + routePattern.split('.')[0])
  }
 
  const getPageTitle = () => {
    if (url.startsWith('/dashboard')) return 'Dashboard'
    if (url.startsWith('/competitions')) return 'Lomba'
    if (url.startsWith('/bracket')) return 'Bagan'
    if (url.startsWith('/committee')) return 'Panitia'
    if (url.startsWith('/budget')) return 'Keuangan'
    if (url.startsWith('/proposal')) return 'Proposal'
    if (url.startsWith('/ai')) return 'AI'
    return 'Panitia Hub'
  }
 
  // Sidebar component to reuse
  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-surface text-on-surface border-r border-outline-variant shadow-sm py-6">
      {/* Brand Header */}
      <div className="px-6 mb-8 relative flex items-center gap-3">
        <img src="/favicon.png" alt="Logo" className="w-8 h-8 object-contain rounded shadow-sm" />
        <div>
          <h1 className="font-serif font-extrabold text-lg text-primary leading-tight">Panitia Hub</h1>
          <p className="text-[10px] text-secondary font-bold uppercase tracking-widest opacity-70">HUT RI 79</p>
        </div>
      </div>
 
      {/* Nav Links */}
      <nav className="flex-1 space-y-1">
        {navLinks.map((link) => {
          const active = isActive(link.route)
          const Icon = link.icon
          return (
            <Link
              key={link.name}
              route={link.route as any}
              className={`flex items-center px-4 py-3 mx-2 rounded-lg font-label-md transition-transform active:scale-[0.98] text-sm ${
                active
                  ? 'bg-primary-fixed text-on-primary-fixed-variant font-bold shadow-sm'
                  : 'text-secondary hover:bg-surface-container-high transition-colors'
              }`}
            >
              <Icon className="w-5 h-5 mr-3 shrink-0" />
              {link.name}
            </Link>
          )
        })}
      </nav>
 
      {/* Profile Section */}
      <div className="px-4 mt-auto pt-6 border-t border-outline-variant">
        {children.props.user ? (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant text-on-surface font-bold text-sm shrink-0">
                {children.props.user.initials}
              </div>
              <div className="flex flex-col min-w-0">
                <p className="font-semibold text-sm text-on-surface truncate leading-tight">
                  {children.props.user.fullName || children.props.user.email}
                </p>
                <p className="text-[10px] text-secondary uppercase tracking-widest font-bold">Panitia</p>
              </div>
            </div>
            <Form route="session.destroy">
              <button
                type="submit"
                className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-container transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </Form>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Link
              route="session.create"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold text-secondary border border-outline-variant hover:bg-surface-container transition-all duration-200"
            >
              <LogIn className="w-4 h-4" />
              Masuk
            </Link>
            <Link
              route="new_account.create"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold text-on-primary bg-primary hover:opacity-90 shadow-sm transition-all duration-200"
            >
              <UserPlus className="w-4 h-4" />
              Daftar Akun
            </Link>
          </div>
        )}
      </div>
    </div>
  )
 
  const isLandingOrAuth = url === '/' || url.startsWith('/login') || url.startsWith('/signup') || !children.props.user
 
  if (isLandingOrAuth) {
    return (
      <div className="min-h-screen bg-background flex flex-col text-on-surface font-sans antialiased">
        {/* Public Header */}
        <header className="bg-surface/90 backdrop-blur-md border-b border-outline-variant py-4 px-6 sticky top-0 z-50 shadow-sm no-print">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link route="landing" className="flex items-center gap-2.5">
              <img src="/favicon.png" alt="Logo" className="w-6 h-6 object-contain rounded shadow-sm" />
              <span className="font-serif italic font-extrabold text-xl tracking-wide text-primary">
                TujuhbelasanHub
              </span>
            </Link>
 
            {/* Public Header Right Actions */}
            <div className="flex items-center gap-4">
              {children.props.user ? (
                <div className="flex items-center gap-4">
                  <Link
                    route="home"
                    className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-[4px] hover:opacity-90 transition-all active:scale-[0.98] shadow-sm text-sm font-semibold"
                  >
                    Dashboard Portal
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    route="session.create"
                    className="text-secondary font-label-md text-label-md hover:text-primary transition-colors duration-200 px-4 py-2 text-sm font-semibold"
                  >
                    Masuk
                  </Link>
                  <Link
                    route="new_account.create"
                    className="bg-primary text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-[4px] hover:opacity-90 transition-all active:scale-[0.98] shadow-sm text-sm font-semibold"
                  >
                    Daftar
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>
 
        {/* Main Content (Centered or Full-Width) */}
        <main className="flex-grow">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {children}
          </div>
        </main>
 
        {/* Footer */}
        <footer className="bg-surface-container border-t border-outline-variant py-10 text-center no-print mt-12">
          <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-secondary font-medium">
            <p>&copy; {new Date().getFullYear()} TujuhbelasanHub. Mempersatukan warga lewat gotong royong.</p>
            <div className="flex items-center gap-1.5 font-bold text-primary">
              <span>Merdeka! 🇮🇩</span>
            </div>
          </div>
        </footer>
 
        {/* Global Toaster Alerts */}
        <Toaster position="top-center" richColors />
      </div>
    )
  }
 
  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row text-on-surface font-sans antialiased">
      {/* Mobile Header (Sticky) */}
      <header className="lg:hidden sticky top-0 z-40 bg-surface border-b border-outline-variant px-4 py-3 flex items-center justify-between shadow-sm no-print">
        <Link route="home" className="flex items-center gap-2.5">
          <span className="font-serif font-extrabold text-lg tracking-tight text-primary">
            Panitia Hub
          </span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-surface-container focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>
 
      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-inverse-surface/60 backdrop-blur-sm transition-opacity duration-300 no-print"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
 
      {/* Mobile Drawer (Left Slide out) */}
      <div
        className={`lg:hidden fixed top-0 bottom-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out no-print ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SidebarContent />
      </div>
 
      {/* Desktop Sidebar (Fixed) */}
      <aside className="hidden lg:block w-64 h-screen sticky top-0 flex-shrink-0 no-print">
        <SidebarContent />
      </aside>
 
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0 min-h-screen">
        {/* Top Header bar inside dashboard */}
        <header className="hidden lg:flex justify-between items-center w-full px-8 py-4 sticky top-0 z-40 bg-surface/85 backdrop-blur-md border-b border-outline-variant no-print">
          <h2 className="font-serif font-bold text-xl text-primary">{getPageTitle()}</h2>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-surface-container rounded-full transition-colors relative">
              <Bell className="w-5 h-5 text-secondary" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-surface-container rounded-full transition-colors">
              <Settings className="w-5 h-5 text-secondary" />
            </button>
          </div>
        </header>
 
        <main className="flex-grow p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto min-h-[calc(100vh-10rem)]">
            {children}
          </div>
        </main>
 
        {/* Footer */}
        <footer className="bg-surface-container border-t border-outline-variant py-6 text-center no-print">
          <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-secondary">
            <p>&copy; {new Date().getFullYear()} TujuhbelasanHub. Mempersatukan warga lewat gotong royong.</p>
            <div className="flex items-center gap-1.5 font-bold text-primary">
              <span>Merdeka! 🇮🇩</span>
            </div>
          </div>
        </footer>
      </div>
 
      {/* Global Toaster Alerts */}
      <Toaster position="top-center" richColors />
    </div>
  )
}
