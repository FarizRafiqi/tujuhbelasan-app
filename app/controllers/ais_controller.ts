import type { HttpContext } from '@adonisjs/core/http'
import env from '#start/env'
import SocialInspiration from '#models/social_inspiration'

export default class AisController {
  async index({ inertia }: HttpContext) {
    const inspirations = await SocialInspiration.query().orderBy('createdAt', 'desc')
    return inertia.render('ai/index', { inspirations })
  }

  async recommendGames({ request, response }: HttpContext) {
    const { categoryAge, budget, location } = request.only(['categoryAge', 'budget', 'location'])

    if (!categoryAge || !budget || !location) {
      return response.status(400).send({ error: 'Kategori, budget, dan lokasi wajib diisi!' })
    }

    const apiKey = env.get('GEMINI_API_KEY', '')
    if (!apiKey) {
      return response.status(400).send({
        error: 'Gemini API Key tidak terkonfigurasi! Harap isi GEMINI_API_KEY di file .env terlebih dahulu.',
      })
    }

    const prompt = `
      Kamu adalah asisten panitia 17 Agustus yang kreatif.
      Berikan rincian 3 ide lomba 17 Agustus yang unik, seru, dan kreatif.
      
      Spesifikasi:
      - Kategori Usia Peserta: ${categoryAge}
      - Perkiraan Anggaran: ${budget} (misal: Hemat, Sedang, Mewah)
      - Lokasi Kegiatan: ${location} (misal: Lapangan, Gang Sempit, Indoor)
      
      Berikan respon dalam format HTML terstruktur (gunakan tag seperti <h3 class="text-lg font-bold mt-4">, <p>, <ul>, <li>) agar mudah ditampilkan di UI web. 
      Rincian setiap lomba harus memuat:
      1. Nama Lomba
      2. Peralatan yang dibutuhkan
      3. Aturan main singkat
      4. Alasan kenapa lomba ini seru dan unik.
    `

    try {
      const apiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: prompt,
                  },
                ],
              },
            ],
          }),
        }
      )

      if (!apiResponse.ok) {
        const errText = await apiResponse.text()
        return response.status(500).send({ error: `Gagal memanggil Gemini API: ${errText}` })
      }

      const result = (await apiResponse.json()) as any
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || 'Tidak ada rekomendasi yang didapatkan.'
      return response.send({ text })
    } catch (error: any) {
      return response.status(500).send({ error: `Error: ${error.message}` })
    }
  }

  async recommendDecor({ request, response }: HttpContext) {
    const { theme, budget } = request.only(['theme', 'budget'])

    if (!theme || !budget) {
      return response.status(400).send({ error: 'Tema dan budget wajib diisi!' })
    }

    const apiKey = env.get('GEMINI_API_KEY', '')
    if (!apiKey) {
      return response.status(400).send({
        error: 'Gemini API Key tidak terkonfigurasi! Harap isi GEMINI_API_KEY di file .env terlebih dahulu.',
      })
    }

    const prompt = `
      Kamu adalah desainer dekorasi panggung profesional.
      Berikan saran dekorasi panggung perayaan 17 Agustus yang kreatif, meriah, dan gotong royong.
      
      Spesifikasi:
      - Tema Perayaan: ${theme}
      - Tingkat Anggaran: ${budget} (misal: Hemat, Sedang, Mewah)
      
      Berikan respon dalam format HTML terstruktur (gunakan tag seperti <h3 class="text-lg font-bold mt-4">, <p>, <ul>, <li>). 
      Rekomendasi dekorasi harus memuat:
      1. Konsep Desain Utama (nuansa warna dan gaya)
      2. Bahan Dekorasi yang Direkomendasikan (utamakan bahan ramah lingkungan/daur ulang jika budget hemat)
      3. Penataan Pencahayaan (Lighting)
      4. Tips penataan panggung gotong royong agar panitia bisa merangkai sendiri.
    `

    try {
      const apiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: prompt,
                  },
                ],
              },
            ],
          }),
        }
      )

      if (!apiResponse.ok) {
        const errText = await apiResponse.text()
        return response.status(500).send({ error: `Gagal memanggil Gemini API: ${errText}` })
      }

      const result = (await apiResponse.json()) as any
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || 'Tidak ada rekomendasi yang didapatkan.'
      return response.send({ text })
    } catch (error: any) {
      return response.status(500).send({ error: `Error: ${error.message}` })
    }
  }

  async storeInspiration({ request, response, session }: HttpContext) {
    const { title, url } = request.only(['title', 'url'])

    if (!title || !url) {
      session.flash('error', 'Judul dan URL inspirasi wajib diisi!')
      return response.redirect().back()
    }

    let platform = 'tiktok'
    const lowerUrl = url.toLowerCase()
    if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) {
      platform = 'youtube'
    } else if (lowerUrl.includes('instagram.com')) {
      platform = 'instagram'
    }

    await SocialInspiration.create({
      title,
      url,
      platform,
    })

    session.flash('success', 'Inspirasi media sosial berhasil ditambahkan ke papan!')
    return response.redirect().back()
  }
}