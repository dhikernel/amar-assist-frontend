<script setup>
import AppLayout from '../components/AppLayout.vue'
import { useAuthStore } from '../../auth/stores/authStore'

const auth = useAuthStore()
</script>

<template>
  <AppLayout>
    <section class="boas-vindas">
      <h1>Bem-vindo, {{ auth.usuario?.nome }}</h1>
      <p>Sistema de cobrança da Amar Assist.</p>
    </section>
  </AppLayout>
</template>

<style scoped>
.boas-vindas {
  background: #fff;
  border-radius: 0.7rem;
  padding: 2rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}

h1 {
  margin: 0;
  font-size: 1.4rem;
  color: #0f172a;
}

p {
  margin: 0.4rem 0 0;
  color: #64748b;
  font-size: 0.9rem;
}
</style>
