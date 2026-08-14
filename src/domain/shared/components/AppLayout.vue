<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../auth/stores/authStore'

const router = useRouter()
const auth = useAuthStore()

async function sair() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="layout">
    <header class="barra">
      <strong>Amar Assist</strong>

      <nav>
        <RouterLink :to="{ name: 'inicio' }">Início</RouterLink>
        <RouterLink :to="{ name: 'clientes' }">Clientes</RouterLink>
        <RouterLink :to="{ name: 'cobrancas' }">Cobrança</RouterLink>
      </nav>

      <div class="usuario">
        <span v-if="auth.usuario">{{ auth.usuario.nome }}</span>
        <button type="button" @click="sair">Sair</button>
      </div>
    </header>

    <main>
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: #f1f5f9;
}

.barra {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.85rem 1.5rem;
  background: #0f172a;
  color: #fff;
  flex-wrap: wrap;
}

nav {
  display: flex;
  gap: 0.4rem;
  margin-right: auto;
}

nav a {
  color: #cbd5e1;
  text-decoration: none;
  padding: 0.4rem 0.75rem;
  border-radius: 0.4rem;
  font-size: 0.9rem;
}

nav a:hover {
  background: #1e293b;
  color: #fff;
}

nav a.router-link-active {
  background: #2563eb;
  color: #fff;
}

.usuario {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: #cbd5e1;
}

.usuario button {
  background: transparent;
  border: 1px solid #475569;
  color: #e2e8f0;
  padding: 0.35rem 0.7rem;
  border-radius: 0.4rem;
  cursor: pointer;
  font-size: 0.8rem;
  font-family: inherit;
}

.usuario button:hover {
  background: #1e293b;
}

main {
  padding: 1.5rem;
  max-width: 75rem;
  margin: 0 auto;
}
</style>
