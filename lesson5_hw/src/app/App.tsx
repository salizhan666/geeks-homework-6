import { ArticlesList } from '../features/ArticlesList'

export const App = () => {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-4 py-8 text-center sm:px-6 sm:py-12">
      <h1 className="mb-5 text-3xl font-semibold">Статьи</h1>
      <ArticlesList />
    </main>
  )
}
