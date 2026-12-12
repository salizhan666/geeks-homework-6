import { Badge, Card } from 'mark-windows-7-ui'
import type { Article } from '../shared/api/model'

interface ArticleCardProps {
  article: Article
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  const { title, content, tags } = article

  return (
    <article>
      <Card
        className="mx-auto [&_.aero-card__title]:mx-auto"
        title={<h2 className="text-center text-base font-semibold wrap-anywhere">{title}</h2>}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap wrap-anywhere">{content}</p>
        {tags.length > 0 && (
          <ul aria-label="Теги" className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <li key={`${tag}-${index}`} className="min-w-0 wrap-anywhere">
                <Badge>{tag}</Badge>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </article>
  )
}
