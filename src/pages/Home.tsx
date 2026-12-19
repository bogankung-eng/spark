import { useMemo, useState } from 'react'
import { store } from '../lib/store'
import type { IdeaStatus, IdeaType } from '../types/idea'
import { TYPE_META, STATUS_META } from '../types/idea'
import IdeaCard from '../components/IdeaCard'
import Dock from '../components/Dock'

const TYPE_OPTIONS: Array<{ value: IdeaType | 'all'; label: string }> = [
  { value: 'all', label: '全部' },
  ...(Object.keys(TYPE_META) as IdeaType[]).map((k) => ({
    value: k as IdeaType,
    label: TYPE_META[k].label,
  })),
]

const STATUS_OPTIONS: Array<{ value: IdeaStatus | 'all'; label: string }> = [
  { value: 'all', label: '全部状态' },
  ...(Object.keys(STATUS_META) as IdeaStatus[]).map((k) => ({
    value: k,
    label: STATUS_META[k].label,
  })),
]

export default function Home() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState<IdeaType | 'all'>('all')
  const [status, setStatus] = useState<IdeaStatus | 'all'>('all')
  const [onlyStar, setOnlyStar] = useState(false)
  const [ideas, setIdeas] = useState(() => store.list())

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ideas.filter((i) => {
      if (type !== 'all' && i.type !== type) return false
      if (status !== 'all' && i.status !== status) return false
      if (onlyStar && i.starred !== 1) return false
      if (q) {
        const hay = [i.content, i.note ?? '', i.url ?? '', i.source ?? '', ...i.tags]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [ideas, query, type, status, onlyStar])

  return (
    <div className="page-enter mx-auto flex min-h-full max-w-md flex-col px-4 pb-28 pt-6">
      <header className="flex items-baseline justify-between">
        <h1 className="text-xl font-semibold tracking-tight text-ink">Spark</h1>
        <span className="text-xs font-normal text-sub">{ideas.length} 条灵感</span>
      </header>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索内容、链接、标签…"
        className="glass mt-4 w-full rounded-2xl px-3.5 py-2.5 text-base text-body outline-none placeholder:text-faint focus:border-black/15"
      />

      <div className="glass mt-3 flex flex-wrap gap-2 rounded-2xl p-2">
        <select
          value={type}
          onChange={(e) => setType(e.target.value as IdeaType | 'all')}
          className="rounded-lg bg-transparent px-2 py-1.5 text-xs text-sub outline-none"
        >
          {TYPE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} className="bg-white text-body">
              {o.label}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as IdeaStatus | 'all')}
          className="rounded-lg bg-transparent px-2 py-1.5 text-xs text-sub outline-none"
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} className="bg-white text-body">
              {o.label}
            </option>
          ))}
        </select>
        <button
          onClick={() => setOnlyStar((v) => !v)}
          className={`rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
            onlyStar ? 'border-black/25 text-ink' : 'border-line text-sub'
          }`}
        >
          ★ 收藏
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-3">
        {filtered.length === 0 ? (
          <div className="card-enter mt-16 text-center text-sm text-sub">
            这里还没有灵感，点中间按钮记下第一条。
          </div>
        ) : (
          filtered.map((idea, i) => <IdeaCard key={idea.id} idea={idea} index={i} />)
        )}
      </div>

      <Dock />
    </div>
  )
}
