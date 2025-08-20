/// <reference types="vite/client" />
interface ImportMetaEnv {
  // 项目ID
  readonly VITE_REOWN_PROJECTID: string
  // API_BASE
  readonly VITE_API_BASE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
