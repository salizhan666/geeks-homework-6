import { Card } from 'mark-windows-7-ui'
import { useGetArticles } from '../shared/api/generated/postsAPI'
import { ArticleCard } from './ArticleCard'

export const ArticlesList = () => {
  const { data: response, isLoading, isError } = useGetArticles()

  if (isLoading) {
    return (
      <Card className="mx-auto" role="status">
        <p className="text-center">Загрузка...</p>
      </Card>
    )
  }

  if (isError || (response && response.status !== 200)) {
    return (
      <Card className="mx-auto" role="alert">
        <p className="text-center font-semibold text-red-800">Не удалось загрузить статьи</p>
      </Card>
    )
  }

  const articles = response?.data ?? []

  if (articles.length === 0) {
    return (
      <Card className="mx-auto">
        <p className="text-center">Статей пока нет</p>
      </Card>
    )
  }

  return (
    <div className="grid gap-4">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}
