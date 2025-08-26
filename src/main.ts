import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useLoginStore } from './stores/login'
import { auth } from './plugins/auth'

const app = createApp(App)
app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(auth, { router, pinia })
const login = useLoginStore()
login.setLoginSuccess(() => {
  console.log('login success')
})
app.mount('#app')
