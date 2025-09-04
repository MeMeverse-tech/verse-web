import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { auth } from './plugins/auth'
import { autoSwitch } from './plugins/autoSwitch'
import '@/assets/styles/index.scss' 
import 'virtual:svg-icons-register';


const app = createApp(App)

app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(auth, { router, pinia })
app.use(autoSwitch, { pinia })

app.mount('#app')
