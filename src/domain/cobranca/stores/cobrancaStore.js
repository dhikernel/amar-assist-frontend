import { defineStore } from 'pinia'
import CobrancaService from '../services/CobrancaService'
import { mensagemDoErro } from '../../shared/http/api'

export const useCobrancaStore = defineStore('cobranca', {
  state: () => ({
    cobrancas: [],
    resumo: null,
    paginacao: { current_page: 1, last_page: 1, total: 0 },
    filtros: { situacao: '', tipo: '', cliente: '', emAtraso: false },
    carregando: false,
    erro: null,
    aviso: null,
  }),

  actions: {
    async listar(pagina = 1) {
      this.carregando = true
      this.erro = null

      try {
        const dados = await CobrancaService.listar(this.filtros, pagina)

        this.cobrancas = dados.data
        this.paginacao = {
          current_page: dados.current_page,
          last_page: dados.last_page,
          total: dados.total,
        }
      } catch (erro) {
        this.erro = mensagemDoErro(erro, 'Não foi possível carregar as cobranças.')
        this.cobrancas = []
      } finally {
        this.carregando = false
      }
    },

    async carregarResumo() {
      try {
        this.resumo = await CobrancaService.resumo()
      } catch {
        this.resumo = null
      }
    },

    limparFiltros() {
      this.filtros = { situacao: '', tipo: '', cliente: '', emAtraso: false }

      return this.listar(1)
    },

    async pagar(cobranca) {
      this.aviso = null

      try {
        await CobrancaService.pagar(cobranca.id)
        await Promise.all([this.listar(this.paginacao.current_page), this.carregarResumo()])
      } catch (erro) {
        this.aviso = mensagemDoErro(erro, 'Não foi possível registrar o pagamento.')
      }
    },
  },
})
