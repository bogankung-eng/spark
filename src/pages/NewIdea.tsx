import { useCallback, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { store } from '../lib/store'
import type { IdeaStatus, IdeaType } from '../types/idea'
import { TYPE_META } from '../types/idea'
import { DraftContext } from '../lib/draft'

const TYPE_KEYS = Object.keys(TYPE_META) as IdeaType[]

const fieldClass =
  'glass w-full rounded-2xl px-3.5 py-2.5 text-base text-body outline-none placeholder:text-faint focus:border-black/15'

export default function NewIdea() {
  const navigate = useNavigate()
  const { setDraft } = useContext(DraftContext)
  const [type, setType] = useState<IdeaType>('note')
  const [content, setContent] = useState('')
  const [url, setUrl] = useState('')
  const [note, setNote] = useState('')
  const [tagsText, setTagsText] = useState('')
  const [source, setSource] = useState('')
  const [starred, setStarred] = useState(0)
  const [status, setStatus] = useState<IdeaStatus>('inbox')

  const canSave = content.trim().length > 0

  const save = useCallback(() => {
    if (!canSave) return
    const tags = tagsText
      .split(/[,，\s]+/)
      .map((t) => t.trim())
      .filter(Boolean)
    store.create({
      type,
      content: content.trim(),
      url: url.trim() || null,
      note: note.trim() || null,
      tags,
      status,
      starred,
      source: source.trim() || null,
    })
    navigate('/')
  }, [canSave, type, content, url, note, tagsText, source, starred, status, navigate])

  useEffect(() => {
    setDraft({ save, canSave })
    return () => setDraft({ save: null, canSave: false })
  }, [save, canSave, setDraft])

  return (
    <div className="page-enter mx-auto flex min-h-full max-w-md flex-col px-4 pb-28 pt-6">
      <header className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-sm text-sub">
          ← 返回
        </button>
        <h1 className="text-lg font-semibold text-ink">新灵感</h1>
        <span className="w-10" />
      </header>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {TYPE_KEYS.map((k) => (
          <button
            key={k}
            onClick={() => setType(k)}
            className={`pressable rounded-2xl px-2 py-3 text-sm transition-colors ${
              type === k ? 'glass text-ink shadow-glass' : 'glass text-sub'
            }`}
          >
            {TYPE_META[k].label}
          </button>
        ))}
      </div>

      <label className="mt-5 block text-xs font-normal text-sub">正文（必填）</label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={5}
        placeholder="一句话、一件事、一条想法…"
        className={`${fieldClass} mt-2 resize-none`}
      />

      <label className="mt-4 block text-xs font-normal text-sub">链接（选填）</label>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://…"
        className={`${fieldClass} mt-2`}
      />

      <label className="mt-4 block text-xs font-normal text-sub">备注（选填）</label>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        className={`${fieldClass} mt-2 resize-none`}
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-normal text-sub">标签（逗号分隔）</label>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            placeholder="写作, 设计"
            className={`${fieldClass} mt-2`}
          />
        </div>
        <div>
          <label className="block text-xs font-normal text-sub">来源（选填）</label>
          <input
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="书名 / 平台"
            className={`${fieldClass} mt-2`}
          />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <label className="text-sm text-sub">收藏</label>
        <button
          onClick={() => setStarred((v) => (v === 1 ? 0 : 1))}
          className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
            starred === 1 ? 'border-black/25 text-ink' : 'border-line text-sub'
          }`}
        >
          {starred === 1 ? '★ 已收藏' : '☆ 未收藏'}
        </button>
      </div>

      <div className="mt-4">
        <label className="block text-xs font-normal text-sub">初始状态</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as IdeaStatus)}
          className={`${fieldClass} mt-2`}
        >
          <option value="inbox" className="bg-white text-body">待处理</option>
          <option value="reviewed" className="bg-white text-body">已评估</option>
          <option value="active" className="bg-white text-body">进行中</option>
          <option value="done" className="bg-white text-body">已落地</option>
          <option value="parked" className="bg-white text-body">搁置</option>
        </select>
      </div>

    </div>
  )
}
