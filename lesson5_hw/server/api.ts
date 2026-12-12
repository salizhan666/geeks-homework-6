import type { IncomingMessage, ServerResponse } from 'node:http'
import { createArticle, listArticles } from './store.ts'

const maxBodySize = 64 * 1024

function send(res: ServerResponse, status: number, data: unknown) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}

async function addArticle(req: IncomingMessage, res: ServerResponse, file: string) {
  const type = req.headers['content-type']?.split(';')[0].trim().toLowerCase()
  if (type !== 'application/json') {
    return send(res, 415, { error: 'Укажите Content-Type: application/json' })
  }

  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > maxBodySize) {
      req.resume()
      return send(res, 413, { error: 'Размер запроса превышает 64 КБ' })
    }
    chunks.push(chunk)
  }

  let body
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return send(res, 400, { error: 'Некорректный JSON' })
  }

  const { title, content } = body ?? {}
  if (typeof title !== 'string' || !title.trim() ||
      typeof content !== 'string' || !content.trim()) {
    return send(res, 400, { error: 'title и content должны быть непустыми строками' })
  }

  const article = createArticle(file, title.trim(), content.trim())
  res.setHeader('Location', `/v1/articles/${article.id}`)
  send(res, 201, article)
}

export function createApi(file: string) {
  return async (req: IncomingMessage, res: ServerResponse) => {
    const path = req.url?.split('?')[0].replace(/\/$/, '') ?? ''
    const articleId = path.match(/^\/v1\/articles\/(\d+)$/)?.[1]
    const isList = path === '/v1/articles'
    if (!isList && !articleId && path !== '/v1/test') {
      return send(res, 404, { error: 'Маршрут не найден' })
    }

    try {
      if (isList && req.method === 'POST') {
        await addArticle(req, res, file)
        return
      }
      if (req.method !== 'GET') {
        res.setHeader('Allow', isList ? 'GET, POST' : 'GET')
        return send(res, 405, { error: 'Метод не поддерживается' })
      }
      if (path === '/v1/test') return send(res, 200, { status: 'ok' })

      const articles = listArticles(file)
      if (isList) return send(res, 200, articles)

      const article = articles.find(item => item.id === Number(articleId))
      if (!article) return send(res, 404, { error: 'Пост не найден' })
      send(res, 200, article)
    } catch (error) {
      console.error(error)
      send(res, 500, { error: 'Внутренняя ошибка сервера' })
    }
  }
}
