import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { store } from '../lib/store'
import type { IdeaStatus } from '../types/idea'
import { TYPE_META, STATUS_META } from '../types/idea'
import Dock from '../components/Dock'

const STATUS_KEYS = Object.keys(STATUS_META) as IdeaStatus[]

function formatTime(iso: string): string {
  const d = new Date(iso)
  const m = `${d.getMonth() + 1}`.padStart(2, '0')
  const day = `${d.getDate()}`.padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day} ${`${d.getHours()}`.padStart(2, '0')}:${`${d.getMinutes()}`.padStart(2, '0')}`
}

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [idea, setIdea] = useState(() => store.get(id ?? ''))

  if (!idea) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 text-center text-sm text-sub">
        这条灵感不存在或已删除。
        <div className="mt-4">
          <Link to="/" className="text-ink underline">
            返回灵感流
          </Link>
        </div>
      </div>
    )
  }

  function patch(p: Partial<typeof idea>) {
    const updated = store.update(idea.id, p)
    if (updated) setIdea(updated)
  }

  return (
    <div className="page-enter mx-auto flex min-h-full max-w-md flex-col px-4 pb-28 pt-6">
      <header className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-sm text-sub">
          ← 返回
        </button>
        <h1 className="text-lg font-semibold text-ink">详情</h1>
        <span className="w-10" />
      </header>

      <div className="glass mt-5 flex items-center gap-2 rounded-3xl p-4 shadow-glass">
        <span className="inline-flex h-6 items-center rounded-full bg-white/10 px-2 text-xs text-sub">
          {TYPE_META[idea.type].label}
        </span>
        {idea.starred === 1 && <span className="text-xs text-sub">★ 收藏</span>}
        <span className="ml-auto text-xs text-sub">{formatTime(idea.updatedAt)}</span>
      </div>

      <p className="mt-4 whitespace-pre-wrap text-[16px] font-normal leading-[1.55] text-body">
        {idea.content}
      </p>

      {idea.url && (
        <a
          href={idea.url}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block break-all text-sm text-ink underline"
        >
          {idea.url}
        </a>
      )}

      {idea.note && (
        <div className="glass mt-4 rounded-2xl p-3 text-sm font-normal text-sub">
          {idea.note}
        </div>
      )}

      {idea.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {idea.tags.map((t) => (
            <span key={t} className="text-xs text-sub">
              #{t}
            </span>
          ))}
        </div>
      )}

      {idea.source && <p className="mt-3 text-xs text-sub">来源：{idea.source}</p>}

      <section className="mt-6">
        <label className="block text-xs text-sub">状态</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {STATUS_KEYS.map((s) => (
            <button
              key={s}
              onClick={() => patch({ status: s })}
              className={`pressable rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                idea.status === s ? 'border-black/25 text-ink' : 'border-line text-sub'
              }`}
            >
              {STATUS_META[s].label}
            </button>
          ))}
        </div>
      </section>

      <section className="glass mt-6 rounded-2xl border-dashed p-4 text-xs text-sub">
        AI 建议区（预留）：后续可在此展示方向建议、关联灵感与落地动作。
      </section>

      <p className="mt-6 text-xs text-sub">创建：{formatTime(idea.createdAt)}</p>

      <button
        onClick={() => {
          store.remove(idea.id)
          navigate('/')
        }}
        className="mt-6 text-sm text-sub underline"
      >
        删除这条灵感
      </button>

      <Dock />
    </div>
  )
}
