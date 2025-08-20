import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useLoginStore } from './stores/login'

const app = createApp(App)
app.use(router)
const pinia = createPinia()
app.use(pinia)
useLoginStore()
app.mount('#app')
