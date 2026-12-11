import { z } from 'zod'
import {
  API_BASE_PATH,
  API_ERROR_CODES,
  AUTH_HEADER,
  HTTP_METHODS,
  HTTP_STATUS,
  JSON_CONTENT_TYPE,
  type ApiErrorCode,
  type HttpMethod,
} from '@/constants/api'
import { AUTH_DIALOG_MODES, AUTH_DIALOG_PARAM } from '@/constants/auth'
import { DEFAULT_LANGUAGE } from '@/constants/i18n'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/stores/authStore'

const errorDetailSchema = z.object({
  path: z.string(),
  message: z.string(),
  code: z.string().optional(),
  /** Machine-readable facts about the detail (e.g. `{ requested, available }` for stock). */
  context: z.record(z.string(), z.json()).optional(),
})

export type ApiErrorDetail = z.infer<typeof errorDetailSchema>

interface ApiErrorOptions {
  requestId?: string
  details?: readonly ApiErrorDetail[] | null
}

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly status: number
  readonly requestId: string | null
  readonly details: readonly ApiErrorDetail[]

  constructor(code: ApiErrorCode, status: number, message: string, options: ApiErrorOptions = {}) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
    this.requestId = options.requestId ?? null
    this.details = options.details ?? []
  }
}

export type QueryValue = string | number | null | undefined
export type QueryParams = Record<string, QueryValue>

export interface ApiRequestOptions {
  query?: QueryParams
  /** Sent as JSON. Mutually exclusive with `formData`. */
  body?: object
  /** Sent as multipart. The browser sets Content-Type (with the boundary) itself. */
  formData?: FormData
  /** Attach the Bearer token; a missing or rejected token ends the session. */
  auth?: boolean
  /** Adds the `lang` query param (always the default language). Only endpoints that accept it should set this. */
  localized?: boolean
  signal?: AbortSignal
}

const errorEnvelopeSchema = z.object({
  success: z.literal(false),
  error: z.object({
    code: z.string(),
    message: z.string(),
    requestId: z.string().optional(),
    details: z.array(errorDetailSchema).nullable().optional(),
  }),
})

const successEnvelopeSchema = z.object({
  success: z.literal(true),
  data: z.unknown(),
})

function buildUrl(path: string, query: QueryParams, localized?: boolean): string {
  const params = new URLSearchParams()
  if (localized) {
    params.set('lang', DEFAULT_LANGUAGE)
  }
  for (const [key, value] of Object.entries(query)) {
    if (value !== null && value !== undefined && value !== '') {
      params.set(key, String(value))
    }
  }
  const search = params.toString()
  return search ? `${API_BASE_PATH}${path}?${search}` : `${API_BASE_PATH}${path}`
}

function toKnownCode(code: string, status: number): ApiErrorCode {
  const known = Object.values(API_ERROR_CODES).find((candidate) => candidate === code)
  if (known) {
    return known
  }
  return status === HTTP_STATUS.TOO_MANY_REQUESTS
    ? API_ERROR_CODES.RATE_LIMITED
    : API_ERROR_CODES.UNKNOWN
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError'
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json()
  } catch (error: unknown) {
    // An abort while the body streams must stay an abort, not turn into a generic API error.
    if (isAbortError(error)) {
      throw error
    }
    return null
  }
}

function endSession(): void {
  useAuthStore.getState().clearSession()
  const target = `${ROUTES.HOME}?${AUTH_DIALOG_PARAM}=${AUTH_DIALOG_MODES.LOGIN}`
  if (`${window.location.pathname}${window.location.search}` !== target) {
    window.location.assign(target)
  }
}

function unauthorizedError(): ApiError {
  return new ApiError(API_ERROR_CODES.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED, 'Unauthorized')
}

function buildInit(method: HttpMethod, options: ApiRequestOptions): RequestInit {
  const headers = new Headers()
  if (options.auth) {
    headers.set(AUTH_HEADER.NAME, `${AUTH_HEADER.SCHEME} ${useAuthStore.getState().accessToken}`)
  }

  let body: BodyInit | undefined
  if (options.formData) {
    body = options.formData
  } else if (options.body !== undefined) {
    headers.set('Content-Type', JSON_CONTENT_TYPE)
    body = JSON.stringify(options.body)
  }

  return { method, headers, body, signal: options.signal }
}

/** Sends the request and returns the response; failures become ApiError. */
async function send(
  method: HttpMethod,
  path: string,
  options: ApiRequestOptions,
): Promise<Response> {
  if (options.auth && !useAuthStore.getState().accessToken) {
    endSession()
    throw unauthorizedError()
  }

  let response: Response
  try {
    response = await fetch(
      buildUrl(path, options.query ?? {}, options.localized),
      buildInit(method, options),
    )
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error
    }
    throw new ApiError(API_ERROR_CODES.NETWORK_ERROR, 0, 'Network request failed')
  }

  if (options.auth && response.status === HTTP_STATUS.UNAUTHORIZED) {
    endSession()
  }
  if (options.auth && response.status === HTTP_STATUS.FORBIDDEN) {
    // Demoted admin: RequireAdmin reacts to the store change and redirects to the forbidden page.
    useAuthStore.getState().revokeAdminRole()
  }
  return response
}

function failureFrom(body: unknown, status: number): ApiError | null {
  const failure = errorEnvelopeSchema.safeParse(body)
  if (!failure.success) {
    return null
  }
  const { code, message, requestId, details } = failure.data.error
  return new ApiError(toKnownCode(code, status), status, message, { requestId, details })
}

export async function apiRequest<TSchema extends z.ZodType>(
  method: HttpMethod,
  path: string,
  schema: TSchema,
  options: ApiRequestOptions = {},
): Promise<z.infer<TSchema>> {
  const response = await send(method, path, options)
  const body = await readJson(response)

  const failure = failureFrom(body, response.status)
  if (failure) {
    throw failure
  }

  const success = successEnvelopeSchema.safeParse(body)
  if (!response.ok || !success.success) {
    throw new ApiError(toKnownCode('', response.status), response.status, 'Unexpected API response')
  }

  const data = schema.safeParse(success.data.data)
  if (!data.success) {
    throw new ApiError(API_ERROR_CODES.INVALID_RESPONSE, response.status, data.error.message)
  }

  return data.data
}

/** For endpoints answering `204` with no body (attribute DELETE). */
export async function apiRequestNoContent(
  method: HttpMethod,
  path: string,
  options: ApiRequestOptions = {},
): Promise<void> {
  const response = await send(method, path, options)
  if (response.status === HTTP_STATUS.NO_CONTENT) {
    return
  }

  const failure = failureFrom(await readJson(response), response.status)
  if (failure) {
    throw failure
  }
  if (!response.ok) {
    throw new ApiError(toKnownCode('', response.status), response.status, 'Unexpected API response')
  }
}

/** For endpoints answering with a binary file (xlsx template). Failures are still JSON envelopes. */
export async function apiRequestBlob(
  method: HttpMethod,
  path: string,
  options: ApiRequestOptions = {},
): Promise<Blob> {
  const response = await send(method, path, options)
  if (response.ok) {
    return response.blob()
  }
  const failure = failureFrom(await readJson(response), response.status)
  throw failure ?? new ApiError(toKnownCode('', response.status), response.status, 'Unexpected API response')
}

export function apiGet<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  query: QueryParams = {},
  signal?: AbortSignal,
): Promise<z.infer<TSchema>> {
  return apiRequest(HTTP_METHODS.GET, path, schema, { query, localized: true, signal })
}
