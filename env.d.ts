/// <reference types="vite/client" />
interface ImportMetaEnv {
  // 项目ID
  readonly VITE_REOWN_PROJECTID: string
  // API_BASE
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface RouteMeta {
  readonly requiresAuth: boolean
}
