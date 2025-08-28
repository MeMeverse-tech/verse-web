# 工具目录

### 网络工具 client.ts

##### 支持功能

- 支持请求拦截器
  ```typescript
  client.addInterceptor('request', 'login', async (request: any) => {})
  ```
- 支持响应拦截器

  ```typescript
  client.addInterceptor('response', 'login', async (response: any) => {})
  ```

- 组件绑定功能（在组件当中绑定请求，请求完成后自动解绑）

  ```typescript
  import { client } from './utils/client'
  const { request, unmount } = client.bindComponent('')

  onMounted(() => {
    request({
      url: '/api/meme',
      method: 'GET',
    })
  })

  onUnmounted(() => {
    unmount()
  })
  ```

  ### 其他工具待补充
