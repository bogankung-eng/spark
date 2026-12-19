import { Link } from 'react-router-dom'
import type { Idea } from '../types/idea'
import { TYPE_META, STATUS_META } from '../types/idea'

function formatTime(iso: string): string {
  const d = new Date(iso)
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

export default function IdeaCard({ idea, index = 0 }: { idea: Idea; index?: number }) {
  const meta = TYPE_META[idea.type]
  return (
    <Link
      to={`/idea/${idea.id}`}
      className="glass pressable card-enter block rounded-3xl p-4 shadow-glass"
      style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}
    >
      <div className="flex items-center gap-2 text-xs font-normal">
        <span className="inline-flex h-6 items-center rounded-full bg-black/5 px-2 text-sub">
          {meta.label}
        </span>
        <span className="text-sub">{STATUS_META[idea.status].label}</span>
        {idea.starred === 1 && <span className="text-sub">★</span>}
        <span className="ml-auto text-sub">{formatTime(idea.updatedAt)}</span>
      </div>
      <p className="mt-2.5 line-clamp-3 text-[15px] font-normal leading-[1.55] text-body">
        {idea.content}
      </p>
      {idea.url && (
        <p className="mt-1 truncate text-xs text-sub">{idea.url}</p>
      )}
      {idea.tags.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {idea.tags.map((t) => (
            <span key={t} className="text-xs text-sub">
              #{t}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
