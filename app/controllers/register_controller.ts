import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class RegisterController {
  // Render Register/Signup Page
  async create({ inertia }: HttpContext) {
    return inertia.render('auth/signup', {})
  }

  // Handle Register/Signup Action
  async store({ request, response, auth }: HttpContext) {
    const payload = await request.validateUsing(signupValidator)
    const user = await User.create({ ...payload })

    await auth.use('web').login(user)
    return response.redirect().toRoute('home')
  }
}
