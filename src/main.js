import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { registrarExpiracaoDeSessao } from './domain/shared/http/api'
import './assets/base.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

registrarExpiracaoDeSessao(() => {
  if (router.currentRoute.value.name !== 'login') {
    router.push({ name: 'login' })
  }
})

app.mount('#app')
