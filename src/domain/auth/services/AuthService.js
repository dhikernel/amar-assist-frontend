import api from '../../shared/http/api'

export default {
  login(credenciais) {
    return api.post('/login', credenciais).then((resposta) => resposta.data)
  },

  me() {
    return api.get('/me').then((resposta) => resposta.data)
  },

  logout() {
    return api.post('/logout').then((resposta) => resposta.data)
  },
}
