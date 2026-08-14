import { defineStore } from 'pinia'
import AuthService from '../services/AuthService'
import { CHAVE_TOKEN, mensagemDoErro } from '../../shared/http/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    usuario: null,
    token: localStorage.getItem(CHAVE_TOKEN),
    carregando: false,
    erro: null,
  }),

  getters: {
    autenticado: (state) => Boolean(state.token),
  },

  actions: {
    async login(credenciais) {
      this.carregando = true
      this.erro = null

      try {
        const dados = await AuthService.login(credenciais)

        this.token = dados.token
        this.usuario = dados.usuario
        localStorage.setItem(CHAVE_TOKEN, dados.token)

        return true
      } catch (erro) {
        this.erro = mensagemDoErro(erro, 'Não foi possível entrar.')

        return false
      } finally {
        this.carregando = false
      }
    },

    async restaurarSessao() {
      if (!this.token || this.usuario) {
        return
      }

      try {
        this.usuario = await AuthService.me()
      } catch {
        this.encerrarSessao()
      }
    },

    async logout() {
      try {
        await AuthService.logout()
      } finally {
        this.encerrarSessao()
      }
    },

    encerrarSessao() {
      this.usuario = null
      this.token = null
      localStorage.removeItem(CHAVE_TOKEN)
    },
  },
})
