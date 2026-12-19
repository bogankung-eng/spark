import { Link, useLocation } from 'react-router-dom'
import { useDraft } from '../lib/draft'

function FeedIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3.5" width="16" height="5" rx="2" />
      <rect x="4" y="10" width="16" height="5" rx="2" />
      <rect x="4" y="16.5" width="10" height="4" rx="2" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5l2.35 4.9 5.35.75-3.87 3.73.94 5.33L12 15.77l-4.77 2.44.94-5.33L4.3 9.15l5.35-.75L12 3.5z" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  )
}

export default function Dock() {
  const { pathname } = useLocation()
  const { draft } = useDraft()
  const { save, canSave } = draft
  const isHome = pathname === '/'
  const isStar = pathname.startsWith('/starred')
  const isNew = pathname === '/new'

  return (
    <nav className="dock-nav fixed left-1/2 z-20 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2">
      <div className="glass flex h-16 items-center justify-around gap-2 rounded-[28px] shadow-dock">
        <Link
          to="/"
          aria-label="灵感流"
          className={`dock-item flex h-full flex-1 items-center justify-center ${
            isHome ? 'active text-ink' : 'text-sub'
          }`}
        >
          <span className="dock-pill" />
          <span className="dock-icon">
            <FeedIcon />
          </span>
        </Link>

        {isNew ? (
          <button
            type="button"
            aria-label="保存灵感"
            disabled={!canSave}
            onClick={save ?? undefined}
            className="pressable flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-white shadow-dock disabled:cursor-not-allowed disabled:opacity-30"
          >
            <CheckIcon />
          </button>
        ) : (
          <Link
            to="/new"
            aria-label="新增灵感"
            className="pressable flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-white shadow-dock"
          >
            <PlusIcon />
          </Link>
        )}

        <Link
          to="/starred"
          aria-label="收藏"
          className={`dock-item flex h-full flex-1 items-center justify-center ${
            isStar ? 'active text-ink' : 'text-sub'
          }`}
        >
          <span className="dock-pill" />
          <span className="dock-icon">
            <StarIcon />
          </span>
        </Link>
      </div>
    </nav>
  )
}
