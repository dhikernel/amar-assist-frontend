import { defineStore } from 'pinia'
import ClienteService from '../services/ClienteService'
import { mensagemDoErro } from '../../shared/http/api'

export const useClienteStore = defineStore('cliente', {
  state: () => ({
    clientes: [],
    paginacao: { current_page: 1, last_page: 1, total: 0 },
    filtros: { nome: '', situacao: '', cpfCnpj: '' },
    carregando: false,
    erro: null,
    aviso: null,
  }),

  actions: {
    async listar(pagina = 1) {
      this.carregando = true
      this.erro = null

      try {
        const dados = await ClienteService.listar(this.filtros, pagina)

        this.clientes = dados.data
        this.paginacao = {
          current_page: dados.current_page,
          last_page: dados.last_page,
          total: dados.total,
        }
      } catch (erro) {
        this.erro = mensagemDoErro(erro, 'Não foi possível carregar os clientes.')
        this.clientes = []
      } finally {
        this.carregando = false
      }
    },

    limparFiltros() {
      this.filtros = { nome: '', situacao: '', cpfCnpj: '' }

      return this.listar(1)
    },

    async alternarSituacao(cliente) {
      this.erro = null
      this.aviso = null

      const desativando = cliente.situacao === 'ativo'

      try {
        if (desativando) {
          await ClienteService.desativar(cliente.id)
        } else {
          await ClienteService.ativar(cliente.id)
        }

        await this.listar(this.paginacao.current_page)
      } catch (erro) {
        this.aviso = mensagemDoErro(erro, 'Não foi possível alterar a situação.')
      }
    },
  },
})
