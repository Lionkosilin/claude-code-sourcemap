import { validateForceLoginOrg } from '../utils/auth.js'

export async function validateNonInteractiveForceLoginOrg(): Promise<void> {
  const orgValidation = await validateForceLoginOrg()
  if (!orgValidation.valid) {
    process.stderr.write(orgValidation.message + '\n')
    process.exit(1)
  }
}
