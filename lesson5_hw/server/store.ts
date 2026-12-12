import { readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'

export type Article = {
  id: number
  title: string
  content: string
  tags: string[]
}

export function listArticles(file: string): Article[] {
  return JSON.parse(readFileSync(file, 'utf8'))
}

export function createArticle(file: string, title: string, content: string): Article {
  const articles = listArticles(file)
  const maxId = articles.reduce((max, article) => Math.max(max, article.id), 0)
  const article: Article = { id: maxId + 1, title, content, tags: [] }
  articles.unshift(article)

  // Заменяем базу только после успешной записи всех постов.
  const tempFile = `${file}.${process.pid}.tmp`
  try {
    writeFileSync(tempFile, JSON.stringify(articles, null, 2) + '\n')
    renameSync(tempFile, file)
  } finally {
    rmSync(tempFile, { force: true })
  }

  return article
}
