import type { Location, To } from 'react-router'
import { z } from 'zod'
import { AUTH_DIALOG_MODES, AUTH_DIALOG_PARAM } from '@/constants/auth'
import { ROUTES } from '@/constants/routes'

/** An in-app path only: a `//host` value would turn the redirect into an open redirect. */
const returnStateSchema = z.object({ from: z.string().regex(/^\/(?!\/)/) })

/** Where to send the user after logging in: the page that sent them to the login dialog. */
export function readReturnPath(state: Location['state']): string | null {
  const parsed = returnStateSchema.safeParse(state)
  return parsed.success ? parsed.data.from : null
}

/** Home with the login dialog open: the target of every "please sign in" redirect. */
export function loginDialogTarget(): To {
  return {
    pathname: ROUTES.HOME,
    search: `?${AUTH_DIALOG_PARAM}=${AUTH_DIALOG_MODES.LOGIN}`,
  }
}
