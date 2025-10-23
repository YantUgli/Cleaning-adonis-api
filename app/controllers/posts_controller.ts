import type { HttpContext } from '@adonisjs/core/http'

export default class PostsController {
  async index() {
    return {
      title: 'Post 1',
    }
  }

  async store({ request }: HttpContext) {
    return {
      body: request.body(),
    }
  }
}
