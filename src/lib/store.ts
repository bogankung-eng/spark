import type { Idea, IdeaStatus, IdeaType } from '../types/idea'

const KEY = 'spark.ideas.v1'

function load(): Idea[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seed()
    return JSON.parse(raw) as Idea[]
  } catch {
    return seed()
  }
}

function persist(list: Idea[]) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

function now(): string {
  return new Date().toISOString()
}

function uid(): string {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 10)
  )
}

function seed(): Idea[] {
  const samples: Idea[] = [
    {
      id: uid(),
      type: 'note',
      content: '把日常闪过的念头先记下来，再判断值不值得做成项目。',
      url: null,
      note: '首期灵感库的核心动机',
      tags: ['产品', '灵感'],
      status: 'inbox',
      starred: 1,
      source: null,
      createdAt: now(),
      updatedAt: now(),
      aiSummary: null,
      aiSuggestion: null,
      relatedIds: [],
    },
    {
      id: uid(),
      type: 'link',
      content: 'Land-book：按行业、颜色、风格筛同类站点，做设计参考。',
      url: 'https://land-book.com/',
      note: '设计灵感来源',
      tags: ['设计', '参考'],
      status: 'reviewed',
      starred: 0,
      source: null,
      createdAt: now(),
      updatedAt: now(),
      aiSummary: null,
      aiSuggestion: null,
      relatedIds: [],
    },
    {
      id: uid(),
      type: 'quote',
      content: '寒冷的日子总是意味着寒冷的正在过去。',
      url: null,
      note: '李娟，电台文案可用',
      tags: ['写作', '治愈'],
      status: 'inbox',
      starred: 0,
      source: '李娟',
      createdAt: now(),
      updatedAt: now(),
      aiSummary: null,
      aiSuggestion: null,
      relatedIds: [],
    },
  ]
  persist(samples)
  return samples
}

export interface IdeaDraft {
  type: IdeaType
  content: string
  url: string | null
  note: string | null
  tags: string[]
  status: IdeaStatus
  starred: number
  source: string | null
}

export const store = {
  list(): Idea[] {
    return load().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  },
  get(id: string): Idea | undefined {
    return load().find((i) => i.id === id)
  },
  create(draft: IdeaDraft): Idea {
    const list = load()
    const ts = now()
    const idea: Idea = {
      id: uid(),
      ...draft,
      createdAt: ts,
      updatedAt: ts,
      aiSummary: null,
      aiSuggestion: null,
      relatedIds: [],
    }
    list.push(idea)
    persist(list)
    return idea
  },
  update(id: string, patch: Partial<Idea>): Idea | undefined {
    const list = load()
    const idx = list.findIndex((i) => i.id === id)
    if (idx < 0) return undefined
    list[idx] = { ...list[idx], ...patch, updatedAt: now() }
    persist(list)
    return list[idx]
  },
  remove(id: string) {
    persist(load().filter((i) => i.id !== id))
  },
}
