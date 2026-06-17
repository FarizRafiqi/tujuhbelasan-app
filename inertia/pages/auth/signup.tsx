import { Form, Link } from '@adonisjs/inertia/react'
 
export default function Signup() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-14rem)] py-12 px-4 sm:px-6 lg:px-8 font-sans bg-background">
      <div className="max-w-md w-full space-y-8 bg-surface-container-lowest p-8 sm:p-10 rounded-lg shadow-md border border-surface-variant relative overflow-hidden">
        {/* Decorative Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-container opacity-50"></div>
 
        <div className="text-center">
          <h2 className="text-3xl font-serif font-bold text-on-surface mb-2">Daftar Panitia</h2>
          <p className="text-sm text-secondary font-medium">
            Daftarkan akun panitia untuk mengelola persiapan 17-an
          </p>
        </div>
 
        <Form route="new_account.store" className="mt-8 space-y-5">
          {({ errors, processing }) => (
            <>
              <div className="space-y-4">
                <div className="space-y-2 text-left">
                  <label htmlFor="fullName" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    placeholder="Nama Lengkap Anda"
                    required
                    className={`w-full px-4 py-3 bg-surface-container-lowest border rounded text-sm font-medium transition-colors outline-none focus:border-primary focus:ring-0 ${
                      errors.fullName
                        ? 'border-error text-error placeholder-red-300'
                        : 'border-surface-variant text-on-surface'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-error font-medium flex items-center gap-1">
                      ⚠️ {errors.fullName}
                    </p>
                  )}
                </div>
 
                <div className="space-y-2 text-left">
                  <label htmlFor="email" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    Alamat Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    autoComplete="email"
                    placeholder="email@example.com"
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
                  <label htmlFor="password" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    autoComplete="new-password"
                    placeholder="Minimal 8 karakter"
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
 
                <div className="space-y-2 text-left">
                  <label htmlFor="passwordConfirmation" className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                    Konfirmasi Password
                  </label>
                  <input
                    type="password"
                    name="passwordConfirmation"
                    id="passwordConfirmation"
                    autoComplete="new-password"
                    placeholder="Ulangi password"
                    required
                    className={`w-full px-4 py-3 bg-surface-container-lowest border rounded text-sm font-medium transition-colors outline-none focus:border-primary focus:ring-0 ${
                      errors.passwordConfirmation
                        ? 'border-error text-error'
                        : 'border-surface-variant text-on-surface'
                    }`}
                  />
                  {errors.passwordConfirmation && (
                    <p className="mt-1.5 text-xs text-error font-medium flex items-center gap-1">
                      ⚠️ {errors.passwordConfirmation}
                    </p>
                  )}
                </div>
              </div>
 
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={processing}
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded text-sm font-bold text-on-primary bg-primary hover:opacity-90 shadow-sm transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Daftar Sekarang
                </button>
              </div>
 
              <div className="text-center text-sm pt-4 border-t border-surface-variant">
                <span className="text-secondary font-medium">Sudah memiliki akun? </span>
                <Link
                  route="session.create"
                  className="font-bold text-primary hover:underline decoration-primary/30 underline-offset-4 transition-all"
                >
                  Masuk di sini
                </Link>
              </div>
            </>
          )}
        </Form>
      </div>
    </div>
  )
}
