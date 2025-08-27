/// <reference types="vite/client" />

import 'vue-router'

interface ImportMetaEnv {
  // API基础路径
  readonly VITE_API_BASE: string
  /**
   * 默认钱包链
   */
  readonly VITE_DEFAULT_WALLET_CHAIN: string
  /**
   * Reown 项目ID
   */
  readonly VITE_REOWN_PROJECTID: string
  /**
   * Reown 应用名称
   */
  readonly VITE_REOWN_NAME: string
  /**
   * Reown 应用描述
   */
  readonly VITE_REOWN_DESCRIPTION: string
  /**
   * Reown 应用URL
   */
  readonly VITE_REOWN_URL: string
  /**
   * Reown 应用图标
   */
  readonly VITE_REOWN_ICON: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module 'vue-router' {
  interface RouteMeta {
    /**
     * 路由是否需要认证
     */
    requiresAuth?: boolean
  }
}
