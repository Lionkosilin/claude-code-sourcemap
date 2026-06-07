import { getSystemContext, getUserContext } from '../context.js'
import { applyConfigEnvironmentVariables } from '../utils/managedEnv.js'
import { ensureModelStringsInitialized } from '../utils/model/modelStrings.js'

export function startNonInteractivePrefetches(
  isNonInteractiveSession: boolean,
): void {
  if (!isNonInteractiveSession) {
    return
  }

  // Apply full merged settings env now (including project-scoped
  // .claude/settings.json PATH/GIT_DIR/GIT_WORK_TREE) so gitExe() and
  // the git spawn below see it. Trust is implicit in -p mode; the
  // docstring at managedEnv.ts:96-97 says this applies "potentially
  // dangerous environment variables such as LD_PRELOAD, PATH" from all
  // sources. The later call in the isNonInteractiveSession block below
  // is idempotent (Object.assign, configureGlobalAgents ejects prior
  // interceptor) and picks up any plugin-contributed env after plugin
  // init. Project settings are already loaded here:
  // applySafeConfigEnvironmentVariables in init() called
  // getSettings_DEPRECATED at managedEnv.ts:86 which merges all enabled
  // sources including projectSettings/localSettings.
  applyConfigEnvironmentVariables()

  // Spawn git status/log/branch now so the subprocess execution overlaps
  // with the getCommands await below and startDeferredPrefetches. After
  // setup() so cwd is final (setup.ts:254 may process.chdir(worktreePath)
  // for --worktree) and after the applyConfigEnvironmentVariables above
  // so PATH/GIT_DIR/GIT_WORK_TREE from all sources (trusted + project)
  // are applied. getSystemContext is memoized; the
  // prefetchSystemContextIfSafe call in startDeferredPrefetches becomes
  // a cache hit. The microtask from await getIsGit() drains at the
  // getCommands Promise.all await below. Trust is implicit in -p mode
  // (same gate as prefetchSystemContextIfSafe).
  void getSystemContext()
  // Kick getUserContext now too — its first await (fs.readFile in
  // getMemoryFiles) yields naturally, so the CLAUDE.md directory walk
  // runs during the ~280ms overlap window before the context
  // Promise.all join in print.ts. The void getUserContext() in
  // startDeferredPrefetches becomes a memoize cache-hit.
  void getUserContext()
  // Kick ensureModelStringsInitialized now — for Bedrock this triggers
  // a 100-200ms profile fetch that was awaited serially at
  // print.ts:739. updateBedrockModelStrings is sequential()-wrapped so
  // the await joins the in-flight fetch. Non-Bedrock is a sync
  // early-return (zero-cost).
  void ensureModelStringsInitialized()
}
