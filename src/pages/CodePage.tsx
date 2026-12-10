import CategoryLayout from '../components/CategoryLayout'
import CodeProjects from '../components/CodeProjects'
import { categories } from '../data/navigation'
import NotFoundPage from './NotFoundPage'

function CodePage() {
  const category = categories.find((item) => item.slug === 'codigo')

  if (!category) return <NotFoundPage />

  return (
    <CategoryLayout category={category}>
      <CodeProjects />
    </CategoryLayout>
  )
}

export default CodePage