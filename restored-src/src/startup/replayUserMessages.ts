import { feature } from 'bun:bundle'

export function prepareEffectiveReplayUserMessages({
  options,
  outputFormat,
}: {
  options: {
    replayUserMessages?: boolean
    messagingSocketPath?: string
  }
  outputFormat: string | undefined
}): boolean {
  // Replay user messages into stream-json only when the socket was
  // explicitly requested. The auto-generated socket is passive — it
  // lets tools inject if they want to, but turning it on by default
  // shouldn't reshape stream-json for SDK consumers who never touch it.
  // Callers who inject and also want those injections visible in the
  // stream pass --messaging-socket-path explicitly (or --replay-user-messages).
  let effectiveReplayUserMessages = !!options.replayUserMessages
  if (feature('UDS_INBOX')) {
    if (!effectiveReplayUserMessages && outputFormat === 'stream-json') {
      effectiveReplayUserMessages = !!options.messagingSocketPath
    }
  }
  return effectiveReplayUserMessages
}
