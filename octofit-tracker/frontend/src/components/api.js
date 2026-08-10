const rawCodespaceName = import.meta.env.VITE_CODESPACE_NAME
const codespaceName = typeof rawCodespaceName === 'string' ? rawCodespaceName.trim() : ''

export const isCodespaceConfigured = codespaceName.length > 0

const inferCodespaceName = () => {
  if (codespaceName.length > 0) {
    return codespaceName
  }

  if (typeof window === 'undefined') {
    return ''
  }

  const host = window.location.hostname || ''
  const match = host.match(/^(.*?)-(?:5173|8000)\.app\.github\.dev$/i)
  return match?.[1] || ''
}

const resolvedCodespaceName = inferCodespaceName()
const apiOrigin = resolvedCodespaceName
  ? `https://${resolvedCodespaceName}-8000.app.github.dev`
  : 'http://localhost:8000'

export const apiBaseUrl = `${apiOrigin}/api`

const DEFAULT_COLLECTION_KEYS = ['data', 'results', 'items', 'docs', 'rows']

const asObject = (value) => (value && typeof value === 'object' ? value : null)

const pickArray = (payload, preferredKeys = []) => {
  if (Array.isArray(payload)) {
    return payload
  }

  const source = asObject(payload)
  if (!source) {
    return []
  }

  const keys = [...preferredKeys, ...DEFAULT_COLLECTION_KEYS]
  for (const key of keys) {
    if (Array.isArray(source[key])) {
      return source[key]
    }
  }

  for (const value of Object.values(source)) {
    if (Array.isArray(value)) {
      return value
    }
  }

  return []
}

const pickMeta = (payload) => {
  const source = asObject(payload)
  if (!source) {
    return null
  }

  const meta = {}
  const keys = [
    'page',
    'pages',
    'totalPages',
    'total',
    'count',
    'limit',
    'perPage',
    'hasNextPage',
    'hasPrevPage',
    'nextPage',
    'prevPage',
  ]

  for (const key of keys) {
    if (source[key] !== undefined) {
      meta[key] = source[key]
    }
  }

  return Object.keys(meta).length > 0 ? meta : null
}

export const normalizeCollectionResponse = (payload, preferredKeys = []) => ({
  items: pickArray(payload, preferredKeys),
  meta: pickMeta(payload),
})

export const createComponentApiUrl = (componentName) => `${apiBaseUrl}/${componentName}/`

export const fetchCollection = async (componentName, preferredKeys = []) => {
  const endpoint = createComponentApiUrl(componentName)
  const response = await fetch(endpoint)

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${endpoint}`)
  }

  const payload = await response.json()
  return {
    endpoint,
    ...normalizeCollectionResponse(payload, preferredKeys),
  }
}