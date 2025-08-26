import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /**
     * 路由是否需要认证
     */
    requiresAuth?: boolean
  }
}
