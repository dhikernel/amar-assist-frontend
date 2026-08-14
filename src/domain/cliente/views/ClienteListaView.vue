<script setup>
import { onMounted } from 'vue'
import AppLayout from '../../shared/components/AppLayout.vue'
import { useClienteStore } from '../stores/clienteStore'
import { aplicarMascaraDocumento } from '../../shared/utils/formatadores'

const store = useClienteStore()

onMounted(() => store.listar())

function mascararBusca(evento) {
  store.filtros.cpfCnpj = aplicarMascaraDocumento(evento.target.value)
}
</script>

<template>
  <AppLayout>
    <h1>Clientes</h1>

    <form class="filtros" @submit.prevent="store.listar(1)">
      <label>
        <span>Nome</span>
        <input v-model="store.filtros.nome" type="search" placeholder="Buscar por nome" />
      </label>

      <label>
        <span>Situação</span>
        <select v-model="store.filtros.situacao">
          <option value="">Todas</option>
          <option value="ativo">Ativo</option>
          <option value="inativo">Inativo</option>
        </select>
      </label>

      <label>
        <span>CPF / CNPJ</span>
        <input
          :value="store.filtros.cpfCnpj"
          type="search"
          placeholder="000.000.000-00"
          @input="mascararBusca"
        />
      </label>

      <div class="acoes">
        <button type="submit">Consultar</button>
        <button type="button" class="secundario" @click="store.limparFiltros()">Limpar</button>
      </div>
    </form>

    <p v-if="store.aviso" class="aviso" role="alert">{{ store.aviso }}</p>
    <p v-if="store.erro" class="erro" role="alert">{{ store.erro }}</p>

    <div class="tabela-area">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>CPF / CNPJ</th>
            <th>Cidade</th>
            <th>Contato</th>
            <th>Situação</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="store.carregando">
            <td colspan="7" class="vazio">Carregando…</td>
          </tr>

          <tr v-else-if="!store.clientes.length">
            <td colspan="7" class="vazio">Nenhum cliente encontrado.</td>
          </tr>

          <tr v-for="cliente in store.clientes" v-else :key="cliente.id">
            <td>{{ cliente.nome }}</td>
            <td>{{ cliente.tipo_pessoa }}</td>
            <td>{{ cliente.cpf_cnpj_formatado }}</td>
            <td>{{ cliente.endereco.cidade }}/{{ cliente.endereco.uf }}</td>
            <td>{{ cliente.contato.telefone_formatado }}</td>
            <td>
              <span class="etiqueta" :class="cliente.situacao">
                {{ cliente.situacao_rotulo }}
              </span>
            </td>
            <td class="alinhar-direita">
              <button type="button" class="secundario" @click="store.alternarSituacao(cliente)">
                {{ cliente.situacao === 'ativo' ? 'Desativar' : 'Reativar' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer v-if="store.paginacao.last_page > 1" class="paginacao">
      <button
        type="button"
        :disabled="store.paginacao.current_page === 1"
        @click="store.listar(store.paginacao.current_page - 1)"
      >
        Anterior
      </button>

      <span>
        Página {{ store.paginacao.current_page }} de {{ store.paginacao.last_page }}
        — {{ store.paginacao.total }} cliente(s)
      </span>

      <button
        type="button"
        :disabled="store.paginacao.current_page === store.paginacao.last_page"
        @click="store.listar(store.paginacao.current_page + 1)"
      >
        Próxima
      </button>
    </footer>
  </AppLayout>
</template>

<style scoped>
h1 {
  margin: 0 0 1.25rem;
  font-size: 1.4rem;
  color: #0f172a;
}

.filtros {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: flex-end;
  background: #fff;
  padding: 1.15rem;
  border-radius: 0.7rem;
  margin-bottom: 1.15rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}

label {
  display: grid;
  gap: 0.35rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: #475569;
  flex: 1 1 12rem;
}

input,
select {
  padding: 0.55rem 0.7rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.45rem;
  font-size: 0.9rem;
  font-family: inherit;
  width: 100%;
}

.acoes {
  display: flex;
  gap: 0.5rem;
}

button {
  padding: 0.55rem 1rem;
  border: 0;
  border-radius: 0.45rem;
  background: #2563eb;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  white-space: nowrap;
}

button:hover:not(:disabled) {
  background: #1d4ed8;
}

button.secundario {
  background: #e2e8f0;
  color: #334155;
}

button.secundario:hover:not(:disabled) {
  background: #cbd5e1;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.tabela-area {
  background: #fff;
  border-radius: 0.7rem;
  overflow-x: auto;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

th,
td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}

th {
  background: #f8fafc;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #64748b;
}

tbody tr:last-child td {
  border-bottom: 0;
}

.alinhar-direita {
  text-align: right;
}

.vazio {
  text-align: center;
  color: #94a3b8;
  padding: 2rem;
}

.etiqueta {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.etiqueta.ativo {
  background: #dcfce7;
  color: #15803d;
}

.etiqueta.inativo {
  background: #fee2e2;
  color: #b91c1c;
}

.paginacao {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.15rem;
  font-size: 0.85rem;
  color: #475569;
}

.erro,
.aviso {
  margin: 0 0 1rem;
  padding: 0.7rem 0.9rem;
  border-radius: 0.45rem;
  font-size: 0.85rem;
}

.erro {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
}

.aviso {
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #b45309;
}
</style>
