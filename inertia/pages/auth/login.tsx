import { Form, Link } from '@adonisjs/inertia/react'

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-14rem)] py-12 px-4 sm:px-6 lg:px-8 font-sans bg-background">
      <div className="max-w-md w-full space-y-8 bg-surface-container-lowest p-8 sm:p-10 rounded-lg shadow-md border border-surface-variant relative overflow-hidden">
        {/* Decorative Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-container opacity-50"></div>
 
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-on-surface mb-2">Selamat Datang Kembali</h2>
          <p className="text-sm text-secondary font-medium">
            Silakan masuk untuk mengelola perayaan kemerdekaan Anda.
          </p>
        </div>
 
        <Form route="session.store" className="mt-8 space-y-6">
          {({ errors, processing }) => (
            <>
              <div className="space-y-4">
                <div className="space-y-2 text-left">
                  <label htmlFor="email" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="username"
                    placeholder="nama@email.com"
                    required
                    className={`w-full px-4 py-3 bg-surface-container-lowest border rounded text-sm font-medium transition-colors outline-none focus:border-primary focus:ring-0 ${
                      errors.email
                        ? 'border-error text-error placeholder-red-300'
                        : 'border-surface-variant text-on-surface'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-error font-medium flex items-center gap-1">
                      ⚠️ {errors.email}
                    </p>
                  )}
                </div>
 
                <div className="space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <label htmlFor="password" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                      Password
                    </label>
                  </div>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    required
                    className={`w-full px-4 py-3 bg-surface-container-lowest border rounded text-sm font-medium transition-colors outline-none focus:border-primary focus:ring-0 ${
                      errors.password
                        ? 'border-error text-error'
                        : 'border-surface-variant text-on-surface'
                    }`}
                  />
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-error font-medium flex items-center gap-1">
                      ⚠️ {errors.password}
                    </p>
                  )}
                </div>
              </div>
 
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                  className="w-4 h-4 text-primary border-surface-variant rounded focus:ring-primary/20"
                />
                <label htmlFor="remember" className="text-sm text-secondary font-medium select-none">
                  Ingat saya di perangkat ini
                </label>
              </div>
 
              <div>
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded text-sm font-bold text-on-primary bg-primary hover:opacity-90 shadow-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {processing ? 'Menghubungkan...' : 'Masuk ke Portal'}
                </button>
              </div>
 
              <div className="text-center text-sm pt-4 border-t border-surface-variant">
                <span className="text-secondary font-medium">Belum punya akun? </span>
                <Link
                  route="new_account.create"
                  className="font-bold text-primary hover:underline decoration-primary/30 underline-offset-4 transition-all"
                >
                  Daftar
                </Link>
              </div>
            </>
          )}
        </Form>
      </div>
    </div>
  )
}
