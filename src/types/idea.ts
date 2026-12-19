export type IdeaType = 'quote' | 'link' | 'repo' | 'note' | 'music'

export type IdeaStatus = 'inbox' | 'reviewed' | 'active' | 'done' | 'parked'

export interface Idea {
  id: string
  type: IdeaType
  content: string
  url: string | null
  note: string | null
  tags: string[]
  status: IdeaStatus
  starred: number
  source: string | null
  createdAt: string
  updatedAt: string
  // reserved for later AI layer
  aiSummary: string | null
  aiSuggestion: string | null
  relatedIds: string[]
}

export const TYPE_META: Record<IdeaType, { label: string; short: string }> = {
  quote: { label: '语录', short: '句' },
  link: { label: '网站', short: '网' },
  repo: { label: '仓库', short: '仓' },
  note: { label: '想法', short: '想' },
  music: { label: '片段', short: '乐' },
}

export const STATUS_META: Record<IdeaStatus, { label: string }> = {
  inbox: { label: '待处理' },
  reviewed: { label: '已评估' },
  active: { label: '进行中' },
  done: { label: '已落地' },
  parked: { label: '搁置' },
}
