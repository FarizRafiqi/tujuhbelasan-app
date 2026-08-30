import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class SessionController {
  // Render Login Page
  async create({ inertia }: HttpContext) {
    return inertia.render('auth/login', {})
  }

  // Handle Login Action
  async store({ request, auth, response, session }: HttpContext) {
    const { email, password } = request.all()
    try {
      const user = await User.verifyCredentials(email, password)
      await auth.use('web').login(user)
      return response.redirect().toRoute('home')
    } catch (error) {
      session.flash('inputErrorsBag', {
        email: 'Alamat email atau password yang Anda masukkan salah.',
      })
      return response.redirect().back()
    }
  }

  // Handle Logout Action
  async destroy({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.redirect().toRoute('session.create')
  }
}
