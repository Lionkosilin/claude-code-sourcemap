# SDK SendUserMessage Opt-In Index

## Purpose
Index the SDK SendUserMessage opt-in helper extracted from `restored-src/src/main.tsx` into `restored-src/src/startup/sdkSendUserMessageOptIn.ts`.

## Source Facts
- `restored-src/src/main.tsx` calls `prepareSdkSendUserMessageOptIn(baseTools)` at line 961 after channel flag parsing.
- `restored-src/src/startup/sdkSendUserMessageOptIn.ts` imports `feature`, `setUserMsgOptIn`, and `parseToolListFromCLI`.
- `restored-src/src/startup/sdkSendUserMessageOptIn.ts` lazy-requires BriefTool prompt names and entitlement APIs behind the feature gate.
- `restored-src/src/main.tsx` still calls `initializeToolPermissionContext(...)` after this helper.

## Function Index
| Line | Function | Purpose |
| ---: | --- | --- |
| 5 | `prepareSdkSendUserMessageOptIn` | Parses CLI base tools and enables SendUserMessage/Brief opt-in when explicitly requested and entitled. |

## Behavior Index
| Line | Behavior | Runtime effect |
| ---: | --- | --- |
| 12 | feature and input gate | Runs only for `KAIROS`/`KAIROS_BRIEF` builds with non-empty `baseTools`. |
| 14 | prompt-name require | Lazy-loads BriefTool tool names without eager external-build string exposure. |
| 18 | entitlement require | Lazy-loads BriefTool entitlement logic. |
| 22 | `parseToolListFromCLI` | Parses CLI base tool patterns before checking tool names. |
| 23 | explicit opt-in check | Requires either `SendUserMessage` or legacy `Brief` plus entitlement. |
| 24 | `setUserMsgOptIn` | Enables user-message-only output mode before permission context initialization. |

## Refactor Notes
- Keep this helper before `initializeToolPermissionContext(...)`.
- Keep later interactive/default-view Brief opt-in code separate because it uses settings and interactive session state.

## Open Questions
- Whether later Brief/default-view opt-in logic should become its own helper remains unconfirmed.
