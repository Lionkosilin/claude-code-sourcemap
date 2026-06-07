import type { Root } from '../ink.js'
import { exitWithError } from '../interactiveHelpers.js'
import { validateForceLoginOrg } from '../utils/auth.js'

export async function validateInteractiveForceLoginOrg(root: Root): Promise<void> {
  const orgValidation = await validateForceLoginOrg()
  if (!orgValidation.valid) {
    await exitWithError(root, orgValidation.message)
  }
}
