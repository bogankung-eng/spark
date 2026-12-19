import { createContext, useContext } from 'react'

export interface DraftState {
  save: (() => void) | null
  canSave: boolean
}

export interface DraftContextValue {
  draft: DraftState
  setDraft: (draft: DraftState) => void
}

export const DraftContext = createContext<DraftContextValue>({
  draft: { save: null, canSave: false },
  setDraft: () => {},
})

export function useDraft() {
  return useContext(DraftContext)
}
