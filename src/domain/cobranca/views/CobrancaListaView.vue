<script setup>
import { onMounted } from 'vue'
import AppLayout from '../../shared/components/AppLayout.vue'
import { useCobrancaStore } from '../stores/cobrancaStore'
import { formatarCompetencia, formatarData, formatarMoeda } from '../../shared/utils/formatadores'

const store = useCobrancaStore()

onMounted(() => {
  store.listar()
  store.carregarResumo()
})
</script>

<template>
  <AppLayout>
    <h1>Cobrança</h1>

    <section v-if="store.resumo" class="indicadores">
      <article>
        <span>Em aberto</span>
        <strong>{{ store.resumo.total_em_aberto }}</strong>
        <small>{{ formatarMoeda(store.resumo.valor_em_aberto) }}</small>
      </article>

      <article class="destaque">
        <span>Em atraso</span>
        <strong>{{ store.resumo.total_em_atraso }}</strong>
        <small>acréscimo de 1% ao dia</small>
      </article>

      <article>
        <span>Pagas</span>
        <strong>{{ store.resumo.total_pagas }}</strong>
        <small>{{ formatarMoeda(store.resumo.valor_recebido) }}</small>
      </article>
    </section>

    <form class="filtros" @submit.prevent="store.listar(1)">
      <label>
        <span>Cliente</span>
        <input v-model="store.filtros.cliente" type="search" placeholder="Buscar por nome" />
      </label>

      <label>
        <span>Situação</span>
        <select v-model="store.filtros.situacao">
          <option value="">Todas</option>
          <option value="aberta">Aberta</option>
          <option value="paga">Paga</option>
        </select>
      </label>

      <label>
        <span>Forma</span>
        <select v-model="store.filtros.tipo">
          <option value="">Todas</option>
          <option value="boleto">Boleto</option>
          <option value="cartao">Cartão</option>
          <option value="pix">Pix</option>
        </select>
      </label>

      <label class="alternador">
        <input v-model="store.filtros.emAtraso" type="checkbox" />
        <span>Somente em atraso</span>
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
            <th>Competência</th>
            <th>Cliente</th>
            <th>Forma</th>
            <th>Vencimento</th>
            <th>Atraso</th>
            <th class="numero">Original</th>
            <th class="numero">Multa</th>
            <th class="numero">Juros</th>
            <th class="numero">Total</th>
            <th>Situação</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="store.carregando">
            <td colspan="11" class="vazio">Carregando…</td>
          </tr>

          <tr v-else-if="!store.cobrancas.length">
            <td colspan="11" class="vazio">Nenhuma cobrança encontrada.</td>
          </tr>

          <tr
            v-for="cobranca in store.cobrancas"
            v-else
            :key="cobranca.id"
            :class="{ atrasada: cobranca.em_atraso }"
          >
            <td>{{ formatarCompetencia(cobranca.competencia) }}</td>
            <td class="cliente">{{ cobranca.contrato.cliente.nome }}</td>
            <td>{{ cobranca.tipo_rotulo }}</td>
            <td>{{ formatarData(cobranca.data_vencimento) }}</td>
            <td>
              <span v-if="cobranca.em_atraso" class="dias">
                {{ cobranca.dias_atraso }} dia(s)
              </span>
              <span v-else>—</span>
            </td>
            <td class="numero">{{ formatarMoeda(cobranca.valor_original) }}</td>
            <td class="numero">{{ formatarMoeda(cobranca.valor_multa) }}</td>
            <td class="numero">{{ formatarMoeda(cobranca.valor_juros) }}</td>
            <td class="numero total">{{ formatarMoeda(cobranca.valor_total) }}</td>
            <td>
              <span class="etiqueta" :class="cobranca.situacao">
                {{ cobranca.situacao_rotulo }}
              </span>
            </td>
            <td class="alinhar-direita">
              <button
                v-if="cobranca.situacao === 'aberta'"
                type="button"
                class="secundario"
                @click="store.pagar(cobranca)"
              >
                Pagar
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
        — {{ store.paginacao.total }} cobrança(s)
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

.indicadores {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 1rem;
  margin-bottom: 1.15rem;
}

.indicadores article {
  background: #fff;
  border-radius: 0.7rem;
  padding: 1rem 1.15rem;
  display: grid;
  gap: 0.2rem;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  border-left: 4px solid #cbd5e1;
}

.indicadores article.destaque {
  border-left-color: #dc2626;
}

.indicadores span {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #64748b;
  font-weight: 600;
}

.indicadores strong {
  font-size: 1.6rem;
  color: #0f172a;
}

.indicadores small {
  color: #64748b;
  font-size: 0.78rem;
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
  flex: 1 1 10rem;
}

label.alternador {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex: 0 0 auto;
  padding-bottom: 0.55rem;
}

label.alternador input {
  width: auto;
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
  font-size: 0.86rem;
}

th,
td {
  padding: 0.7rem 0.8rem;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}

td.cliente {
  white-space: normal;
  min-width: 12rem;
}

th {
  background: #f8fafc;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #64748b;
}

th.numero,
td.numero {
  text-align: right;
}

td.total {
  font-weight: 700;
}

tbody tr.atrasada {
  background: #fef2f2;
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

.dias {
  color: #b91c1c;
  font-weight: 700;
}

.etiqueta {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.etiqueta.aberta {
  background: #fef3c7;
  color: #b45309;
}

.etiqueta.paga {
  background: #dcfce7;
  color: #15803d;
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
