import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../domain/auth/stores/authStore'
import LoginView from '../domain/auth/views/LoginView.vue'
import InicioView from '../domain/shared/views/InicioView.vue'
import ClienteListaView from '../domain/cliente/views/ClienteListaView.vue'
import CobrancaListaView from '../domain/cobranca/views/CobrancaListaView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', name: 'login', component: LoginView, meta: { publica: true } },
    { path: '/', name: 'inicio', component: InicioView },
    { path: '/clientes', name: 'clientes', component: ClienteListaView },
    { path: '/cobrancas', name: 'cobrancas', component: CobrancaListaView },
    { path: '/:pathMatch(.*)*', redirect: { name: 'inicio' } },
  ],
})

router.beforeEach(async (destino) => {
  const auth = useAuthStore()

  if (destino.meta.publica) {
    return auth.autenticado ? { name: 'inicio' } : true
  }

  if (!auth.autenticado) {
    return { name: 'login' }
  }

  await auth.restaurarSessao()

  return auth.autenticado ? true : { name: 'login' }
})

export default router
