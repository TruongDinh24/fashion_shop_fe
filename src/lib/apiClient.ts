import { z } from 'zod'
import {
  API_BASE_PATH,
  API_ERROR_CODES,
  HTTP_STATUS,
  type ApiErrorCode,
} from '@/constants/api'
import type { Language } from '@/constants/i18n'

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly status: number

  constructor(code: ApiErrorCode, status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

export type QueryValue = string | number | null | undefined
export type QueryParams = Record<string, QueryValue>

const errorEnvelopeSchema = z.object({
  success: z.literal(false),
  error: z.object({ code: z.string(), message: z.string() }),
})

const successEnvelopeSchema = z.object({
  success: z.literal(true),
  data: z.unknown(),
})

function buildUrl(path: string, lang: Language, query: QueryParams): string {
  const params = new URLSearchParams({ lang })
  for (const [key, value] of Object.entries(query)) {
    if (value !== null && value !== undefined && value !== '') {
      params.set(key, String(value))
    }
  }
  return `${API_BASE_PATH}${path}?${params.toString()}`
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

export async function apiGet<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  lang: Language,
  query: QueryParams = {},
  signal?: AbortSignal,
): Promise<z.infer<TSchema>> {
  let response: Response
  try {
    response = await fetch(buildUrl(path, lang, query), { signal })
  } catch (error: unknown) {
    if (isAbortError(error)) {
      throw error
    }
    throw new ApiError(API_ERROR_CODES.NETWORK_ERROR, 0, 'Network request failed')
  }

  const body = await readJson(response)

  const failure = errorEnvelopeSchema.safeParse(body)
  if (failure.success) {
    throw new ApiError(
      toKnownCode(failure.data.error.code, response.status),
      response.status,
      failure.data.error.message,
    )
  }

  const success = successEnvelopeSchema.safeParse(body)
  if (!response.ok || !success.success) {
    throw new ApiError(
      toKnownCode('', response.status),
      response.status,
      'Unexpected API response',
    )
  }

  const data = schema.safeParse(success.data.data)
  if (!data.success) {
    throw new ApiError(API_ERROR_CODES.INVALID_RESPONSE, response.status, data.error.message)
  }

  return data.data
}
