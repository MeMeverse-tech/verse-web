import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from 'axios'

let componentId = 0
function useId(prefix = 'uid-'): string {
  componentId++
  return `${prefix}${componentId}`
}

// 定义token获取函数类型
type TokenProvider = () => Promise<string | null>

// 请求配置接口
interface RequestConfig extends AxiosRequestConfig {
  requireToken?: boolean // 是否需要token
}

// 响应数据接口
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// 网络库类
class Client {
  private axios: AxiosInstance
  private token: string | null = null
  private tokenProvider: TokenProvider | null = null
  private pendingQueue = new Map<string, AbortController>()
  private tokenObservers = new Map<string, Set<() => void>>()
  private interceptors = {
    request: new Map<string, (config: AxiosRequestConfig) => AxiosRequestConfig>(),
    response: new Map<string, (response: AxiosResponse) => AxiosResponse>(),
    error: new Map<string, (error: AxiosError) => Promise<AxiosResponse>>(),
  }

  constructor() {
    this.axios = axios.create({
      timeout: 60000,
      baseURL: (import.meta.env.VITE_API_BASE || '') + '/api',
    })
    this.setupDefaultInterceptors()
  }

  /**
   * 设置token获取方法
   */
  public setTokenProvider(provider: TokenProvider) {
    this.tokenProvider = provider
  }

  /**
   * 设置token
   */
  public setToken(token: string | null) {
    this.token = token
    this.notifyTokenObservers()
  }

  /**
   * 清除token
   */
  public clearToken() {
    this.token = null
  }

  /**
   * 添加动态拦截器
   */
  public addInterceptor(type: 'request' | 'response' | 'error', name: string, handler: any) {
    this.interceptors[type].set(name, handler)
    return () => this.removeInterceptor(type, name)
  }

  /**
   * 移除拦截器
   */
  public removeInterceptor(type: 'request' | 'response' | 'error', name: string) {
    this.interceptors[type].delete(name)
  }

  /**
   * 与组件生命周期绑定
   */
  public bindComponent() {
    const componentId = useId()
    const controller = new AbortController()
    this.pendingQueue.set(componentId, controller)

    return {
      /**
       * 发送请求
       */
      request: async <T = any>(config: RequestConfig): Promise<ApiResponse<T>> => {
        const { requireToken = true } = config

        if (requireToken && !this.token) {
          await this.waitForToken(componentId)
        }

        const response = await this.request<T>({
          ...config,
          signal: controller.signal,
        })
        return response
      },

      /**
       * GET请求
       */
      get: async <T = any>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> => {
        return this.request<T>({ ...config, method: 'GET', url })
      },

      /**
       * POST请求
       */
      post: async <T = any>(
        url: string,
        data?: any,
        config?: RequestConfig,
      ): Promise<ApiResponse<T>> => {
        return this.request<T>({ ...config, method: 'POST', url, data })
      },

      /**
       * 组件卸载时调用
       */
      unmount: () => {
        controller.abort()
        this.pendingQueue.delete(componentId)
        this.tokenObservers.delete(componentId)
      },
    }
  }

  /**
   * 基础请求方法
   */
  private async request<T = any>(config: RequestConfig): Promise<ApiResponse<T>> {
    const { requireToken = true } = config

    // 如果需要token但token不存在，等待token
    if (requireToken && !this.token && this.tokenProvider) {
      const newToken = await this.tokenProvider()
      this.setToken(newToken)
    }

    // 添加token到请求头
    if (requireToken && this.token) {
      config.headers = {
        ...config.headers,
        token: `${this.token}`,
      }
    }

    try {
      const response = await this.axios.request(config)
      return response.data
    } catch (error) {
      throw this.handleError(error as AxiosError)
    }
  }

  /**
   * 等待token获取
   */
  private async waitForToken(componentId: string): Promise<void> {
    if (this.token) return

    return new Promise((resolve) => {
      const observer = () => {
        resolve()
        this.tokenObservers.get(componentId)?.delete(observer)
      }

      if (!this.tokenObservers.has(componentId)) {
        this.tokenObservers.set(componentId, new Set())
      }
      this.tokenObservers.get(componentId)?.add(observer)
    })
  }

  /**
   * 通知所有等待token的观察者
   */
  private notifyTokenObservers() {
    this.tokenObservers.forEach((observers) => {
      observers.forEach((observer) => observer())
    })
  }

  /**
   * 设置默认拦截器
   */
  private setupDefaultInterceptors() {
    // 请求拦截器
    this.axios.interceptors.request.use(
      (config) => {
        return config
      },
      (error) => Promise.reject(error),
    )

    // 响应拦截器
    this.axios.interceptors.response.use(
      (response) => {
        // 应用动态响应拦截器
        this.interceptors.response.forEach((handler) => {
          response = handler(response)
        })
        return response
      },
      async (error: AxiosError) => {
        // 应用动态错误拦截器
        for (const [name, handler] of this.interceptors.error) {
          try {
            const result = await handler(error)
            return result
          } catch (handlerError) {
            continue
          }
        }
        throw error
      },
    )
  }

  /**
   * 错误处理
   */
  private handleError(error: AxiosError) {
    if (error.response?.status === 401) {
      this.clearToken()
    }
    return error
  }

  /**
   * 便捷的静态方法
   */
  public get = async <T = any>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> => {
    return this.request<T>({ ...config, method: 'GET', url })
  }

  public post = async <T = any>(
    url: string,
    data?: any,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> => {
    return this.request<T>({ ...config, method: 'POST', url, data })
  }

  public put = async <T = any>(
    url: string,
    data?: any,
    config?: RequestConfig,
  ): Promise<ApiResponse<T>> => {
    return this.request<T>({ ...config, method: 'PUT', url, data })
  }

  public delete = async <T = any>(url: string, config?: RequestConfig): Promise<ApiResponse<T>> => {
    return this.request<T>({ ...config, method: 'DELETE', url })
  }
}
export function checkResult(response: ApiResponse): boolean {
  return response.code === 200
}
// 创建单例实例
export const client = new Client()
export type { AxiosRequestConfig } from 'axios'
