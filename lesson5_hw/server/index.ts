import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import { createApi } from './api.ts'

const api = createApi(fileURLToPath(new URL('./articles.json', import.meta.url)))
const port = Number(process.env.PORT ?? 3000)

const server = createServer((req, res) => {
  const origin = req.headers.origin
  if (origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      res.writeHead(204).end()
      return
    }
  }
  return api(req, res)
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Posts API   http://127.0.0.1:${port}/v1/articles`)
})
