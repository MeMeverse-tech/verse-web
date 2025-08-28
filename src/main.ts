import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import router from './router'
import { auth } from './plugins/auth'
import { autoSwitch } from './plugins/autoSwitch'

// import ElementPlus from 'element-plus'
// import en from 'element-plus/es/locale/lang/en'

const app = createApp(App)

app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(auth, { router, pinia })
app.use(autoSwitch, { pinia })
const head = createHead()
app.use(head as any)
// app.use(ElementPlus, {
//   size: 'small',
//   locale: en,
// })
app.mount('#app')
