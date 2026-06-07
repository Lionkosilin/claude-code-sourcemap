// biome-ignore-all assist/source/organizeImports: ANT-ONLY import markers must not be reordered
import { feature } from 'bun:bundle'
import memoize from 'lodash-es/memoize.js'
import type { Command } from '../../types/command.js'
import { isUsing3PServices } from '../../utils/auth.js'
import addDir from '../add-dir/index.js'
import advisor from '../advisor.js'
import agents from '../agents/index.js'
import autofixPr from '../autofix-pr/index.js'
import backfillSessions from '../backfill-sessions/index.js'
import branch from '../branch/index.js'
import btw from '../btw/index.js'
import bughunter from '../bughunter/index.js'
import clear from '../clear/index.js'
import color from '../color/index.js'
import commit from '../commit.js'
import compact from '../compact/index.js'
import config from '../config/index.js'
import { context, contextNonInteractive } from '../context/index.js'
import copy from '../copy/index.js'
import cost from '../cost/index.js'
import diff from '../diff/index.js'
import ctx_viz from '../ctx_viz/index.js'
import desktop from '../desktop/index.js'
import doctor from '../doctor/index.js'
import effort from '../effort/index.js'
import env from '../env/index.js'
import exit from '../exit/index.js'
import exportCommand from '../export/index.js'
import fast from '../fast/index.js'
import feedback from '../feedback/index.js'
import files from '../files/index.js'
import goodClaude from '../good-claude/index.js'
import heapDump from '../heapdump/index.js'
import help from '../help/index.js'
import hooks from '../hooks/index.js'
import ide from '../ide/index.js'
import init from '../init.js'
import initVerifiers from '../init-verifiers.js'
import installGitHubApp from '../install-github-app/index.js'
import installSlackApp from '../install-slack-app/index.js'
import issue from '../issue/index.js'
import keybindings from '../keybindings/index.js'
import login from '../login/index.js'
import logout from '../logout/index.js'
import mcp from '../mcp/index.js'
import memory from '../memory/index.js'
import mobile from '../mobile/index.js'
import model from '../model/index.js'
import mockLimits from '../mock-limits/index.js'
import oauthRefresh from '../oauth-refresh/index.js'
import onboarding from '../onboarding/index.js'
import outputStyle from '../output-style/index.js'
import passes from '../passes/index.js'
import permissions from '../permissions/index.js'
import plan from '../plan/index.js'
import plugin from '../plugin/index.js'
import pr_comments from '../pr_comments/index.js'
import privacySettings from '../privacy-settings/index.js'
import rateLimitOptions from '../rate-limit-options/index.js'
import releaseNotes from '../release-notes/index.js'
import reloadPlugins from '../reload-plugins/index.js'
import remoteEnv from '../remote-env/index.js'
import rename from '../rename/index.js'
import resume from '../resume/index.js'
import review, { ultrareview } from '../review.js'
import rewind from '../rewind/index.js'
import securityReview from '../security-review.js'
import session from '../session/index.js'
import share from '../share/index.js'
import skills from '../skills/index.js'
import stats from '../stats/index.js'
import status from '../status/index.js'
import statusline from '../statusline.js'
import stickers from '../stickers/index.js'
import summary from '../summary/index.js'
import tag from '../tag/index.js'
import tasks from '../tasks/index.js'
import teleport from '../teleport/index.js'
import terminalSetup from '../terminalSetup/index.js'
import theme from '../theme/index.js'
import thinkback from '../thinkback/index.js'
import thinkbackPlay from '../thinkback-play/index.js'
import upgrade from '../upgrade/index.js'
import usage from '../usage/index.js'
import vim from '../vim/index.js'
import { resetLimits, resetLimitsNonInteractive } from '../reset-limits/index.js'
import { extraUsage, extraUsageNonInteractive } from '../extra-usage/index.js'
import breakCache from '../break-cache/index.js'
import commitPushPr from '../commit-push-pr.js'
import bridgeKick from '../bridge-kick.js'
import version from '../version.js'
import antTrace from '../ant-trace/index.js'
import perfIssue from '../perf-issue/index.js'
import sandboxToggle from '../sandbox-toggle/index.js'
import chrome from '../chrome/index.js'
import debugToolCall from '../debug-tool-call/index.js'

/* eslint-disable @typescript-eslint/no-require-imports */
const agentsPlatform =
  process.env.USER_TYPE === 'ant'
    ? require('../agents-platform/index.js').default
    : null
/* eslint-enable @typescript-eslint/no-require-imports */

// Dead code elimination: conditional imports
/* eslint-disable @typescript-eslint/no-require-imports */
const proactive =
  feature('PROACTIVE') || feature('KAIROS')
    ? require('../proactive.js').default
    : null
const briefCommand =
  feature('KAIROS') || feature('KAIROS_BRIEF')
    ? require('../brief.js').default
    : null
const assistantCommand = feature('KAIROS')
  ? require('../assistant/index.js').default
  : null
const bridge = feature('BRIDGE_MODE') ? require('../bridge/index.js').default : null
const remoteControlServerCommand =
  feature('DAEMON') && feature('BRIDGE_MODE')
    ? require('../remoteControlServer/index.js').default
    : null
const voiceCommand = feature('VOICE_MODE')
  ? require('../voice/index.js').default
  : null
const forceSnip = feature('HISTORY_SNIP')
  ? require('../force-snip.js').default
  : null
const workflowsCmd = feature('WORKFLOW_SCRIPTS')
  ? (
      require('../workflows/index.js') as typeof import('../workflows/index.js')
    ).default
  : null
const webCmd = feature('CCR_REMOTE_SETUP')
  ? (
      require('../remote-setup/index.js') as typeof import('../remote-setup/index.js')
    ).default
  : null
const subscribePr = feature('KAIROS_GITHUB_WEBHOOKS')
  ? require('../subscribe-pr.js').default
  : null
const ultraplan = feature('ULTRAPLAN')
  ? require('../ultraplan.js').default
  : null
const torch = feature('TORCH') ? require('../torch.js').default : null
const peersCmd = feature('UDS_INBOX')
  ? (require('../peers/index.js') as typeof import('../peers/index.js')).default
  : null
const forkCmd = feature('FORK_SUBAGENT')
  ? (require('../fork/index.js') as typeof import('../fork/index.js')).default
  : null
const buddy = feature('BUDDY')
  ? (require('../buddy/index.js') as typeof import('../buddy/index.js')).default
  : null
/* eslint-enable @typescript-eslint/no-require-imports */

// insights.ts is 113KB (3200 lines, includes diffLines/html rendering). Lazy
// shim defers the heavy module until /insights is actually invoked.
const usageReport: Command = {
  type: 'prompt',
  name: 'insights',
  description: 'Generate a report analyzing your Claude Code sessions',
  contentLength: 0,
  progressMessage: 'analyzing your sessions',
  source: 'builtin',
  async getPromptForCommand(args, context) {
    const real = (await import('../insights.js')).default
    if (real.type !== 'prompt') throw new Error('unreachable')
    return real.getPromptForCommand(args, context)
  },
}

// Commands that get eliminated from the external build
export const INTERNAL_ONLY_COMMANDS = [
  backfillSessions,
  breakCache,
  bughunter,
  commit,
  commitPushPr,
  ctx_viz,
  goodClaude,
  issue,
  initVerifiers,
  ...(forceSnip ? [forceSnip] : []),
  mockLimits,
  bridgeKick,
  version,
  ...(ultraplan ? [ultraplan] : []),
  ...(subscribePr ? [subscribePr] : []),
  resetLimits,
  resetLimitsNonInteractive,
  onboarding,
  share,
  summary,
  teleport,
  antTrace,
  perfIssue,
  env,
  oauthRefresh,
  debugToolCall,
  agentsPlatform,
  autofixPr,
].filter(Boolean)

// Declared as a function so that we don't run this until getCommands is called,
// since underlying functions read from config, which can't be read at module initialization time
export const COMMANDS = memoize((): Command[] => [
  addDir,
  advisor,
  agents,
  branch,
  btw,
  chrome,
  clear,
  color,
  compact,
  config,
  copy,
  desktop,
  context,
  contextNonInteractive,
  cost,
  diff,
  doctor,
  effort,
  exit,
  fast,
  files,
  heapDump,
  help,
  ide,
  init,
  keybindings,
  installGitHubApp,
  installSlackApp,
  mcp,
  memory,
  mobile,
  model,
  outputStyle,
  remoteEnv,
  plugin,
  pr_comments,
  releaseNotes,
  reloadPlugins,
  rename,
  resume,
  session,
  skills,
  stats,
  status,
  statusline,
  stickers,
  tag,
  theme,
  feedback,
  review,
  ultrareview,
  rewind,
  securityReview,
  terminalSetup,
  upgrade,
  extraUsage,
  extraUsageNonInteractive,
  rateLimitOptions,
  usage,
  usageReport,
  vim,
  ...(webCmd ? [webCmd] : []),
  ...(forkCmd ? [forkCmd] : []),
  ...(buddy ? [buddy] : []),
  ...(proactive ? [proactive] : []),
  ...(briefCommand ? [briefCommand] : []),
  ...(assistantCommand ? [assistantCommand] : []),
  ...(bridge ? [bridge] : []),
  ...(remoteControlServerCommand ? [remoteControlServerCommand] : []),
  ...(voiceCommand ? [voiceCommand] : []),
  thinkback,
  thinkbackPlay,
  permissions,
  plan,
  privacySettings,
  hooks,
  exportCommand,
  sandboxToggle,
  ...(!isUsing3PServices() ? [logout, login()] : []),
  passes,
  ...(peersCmd ? [peersCmd] : []),
  tasks,
  ...(workflowsCmd ? [workflowsCmd] : []),
  ...(torch ? [torch] : []),
  ...(process.env.USER_TYPE === 'ant' && !process.env.IS_DEMO
    ? INTERNAL_ONLY_COMMANDS
    : []),
])

export const builtInCommandNames = memoize(
  (): Set<string> =>
    new Set(COMMANDS().flatMap(_ => [_.name, ...(_.aliases ?? [])])),
)
