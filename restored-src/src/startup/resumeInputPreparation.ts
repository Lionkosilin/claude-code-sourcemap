import type { LogOption } from '../types/logs.js'
import {
  getSessionIdFromLog,
  searchSessionsByCustomTitle,
} from '../utils/sessionStorage.js'
import { validateUuid } from '../utils/uuid.js'

export async function prepareResumeInputs({
  resume,
  fromPr,
}: {
  resume: unknown
  fromPr: boolean | string | undefined
}): Promise<{
  maybeSessionId: ReturnType<typeof validateUuid>
  searchTerm: string | undefined
  matchedLog: LogOption | null
  filterByPr: boolean | number | string | undefined
}> {
  // Clear stale caches before resuming to ensure fresh file/skill discovery.
  const { clearSessionCaches } = await import('../commands/clear/caches.js')
  clearSessionCaches()

  let maybeSessionId = validateUuid(resume)
  let searchTerm: string | undefined = undefined
  // Store full LogOption when found by custom title (for cross-worktree resume).
  let matchedLog: LogOption | null = null
  // PR filter for --from-pr flag.
  let filterByPr: boolean | number | string | undefined = undefined

  // Handle --from-pr flag.
  if (fromPr) {
    if (fromPr === true) {
      // Show all sessions with linked PRs.
      filterByPr = true
    } else if (typeof fromPr === 'string') {
      // Could be a PR number or URL.
      filterByPr = fromPr
    }
  }

  // If resume value is not a UUID, try exact match by custom title first.
  if (resume && typeof resume === 'string' && !maybeSessionId) {
    const trimmedValue = resume.trim()
    if (trimmedValue) {
      const matches = await searchSessionsByCustomTitle(trimmedValue, {
        exact: true,
      })
      if (matches.length === 1) {
        // Exact match found - store full LogOption for cross-worktree resume.
        matchedLog = matches[0]!
        maybeSessionId = getSessionIdFromLog(matchedLog) ?? null
      } else {
        // No match or multiple matches - use as search term for picker.
        searchTerm = trimmedValue
      }
    }
  }

  return {
    maybeSessionId,
    searchTerm,
    matchedLog,
    filterByPr,
  }
}
