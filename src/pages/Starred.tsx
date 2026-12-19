import { useMemo, useState } from 'react'
import { store } from '../lib/store'
import IdeaCard from '../components/IdeaCard'
import Dock from '../components/Dock'

export default function Starred() {
  const [ideas, setIdeas] = useState(() => store.list())
  const starred = useMemo(() => ideas.filter((i) => i.starred === 1), [ideas])

  return (
    <div className="page-enter mx-auto flex min-h-full max-w-md flex-col px-4 pb-28 pt-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-ink">收藏</h1>
        <span className="text-xs text-sub">{starred.length} 条</span>
      </header>

      <div className="mt-4 flex flex-col gap-3">
        {starred.length === 0 ? (
          <div className="card-enter mt-16 text-center text-sm text-sub">还没有收藏的灵感。</div>
        ) : (
          starred.map((idea, i) => <IdeaCard key={idea.id} idea={idea} index={i} />)
        )}
      </div>

      <Dock />
    </div>
  )
}
