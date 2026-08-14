<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const senha = ref('')

async function entrar() {
  const autenticou = await auth.login({ email: email.value, password: senha.value })

  if (autenticou) {
    router.push({ name: 'inicio' })
  }
}
</script>

<template>
  <div class="tela-login">
    <form class="cartao" @submit.prevent="entrar">
      <header>
        <h1>Amar Assist</h1>
        <p>Sistema de Cobrança</p>
      </header>

      <label>
        <span>E-mail</span>
        <input
          v-model="email"
          type="email"
          autocomplete="username"
          required
          placeholder="admin@amarassist.com.br"
        />
      </label>

      <label>
        <span>Senha</span>
        <input
          v-model="senha"
          type="password"
          autocomplete="current-password"
          required
          placeholder="••••••••"
        />
      </label>

      <p v-if="auth.erro" class="erro" role="alert">{{ auth.erro }}</p>

      <button type="submit" :disabled="auth.carregando">
        {{ auth.carregando ? 'Entrando…' : 'Entrar' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.tela-login {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: linear-gradient(160deg, #0f172a, #1e3a5f);
}

.cartao {
  width: min(100%, 25rem);
  background: #fff;
  border-radius: 0.9rem;
  padding: 2.25rem;
  display: grid;
  gap: 1.15rem;
  box-shadow: 0 1.5rem 3rem rgba(0, 0, 0, 0.28);
}

header {
  text-align: center;
  margin-bottom: 0.4rem;
}

h1 {
  margin: 0;
  font-size: 1.6rem;
  color: #0f172a;
}

header p {
  margin: 0.3rem 0 0;
  color: #64748b;
  font-size: 0.9rem;
}

label {
  display: grid;
  gap: 0.4rem;
  font-size: 0.85rem;
  color: #334155;
  font-weight: 600;
}

input {
  padding: 0.7rem 0.85rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 0.95rem;
  font-family: inherit;
}

input:focus {
  outline: 2px solid #2563eb;
  outline-offset: 1px;
  border-color: transparent;
}

button {
  margin-top: 0.3rem;
  padding: 0.75rem;
  border: 0;
  border-radius: 0.5rem;
  background: #2563eb;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
}

button:hover:not(:disabled) {
  background: #1d4ed8;
}

button:disabled {
  opacity: 0.65;
  cursor: progress;
}

.erro {
  margin: 0;
  padding: 0.65rem 0.8rem;
  border-radius: 0.45rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.85rem;
}
</style>
