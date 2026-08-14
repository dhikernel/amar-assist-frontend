import api from '../../shared/http/api'

export default {
  listar(filtros = {}, pagina = 1) {
    const params = { page: pagina, per_page: 10 }

    if (filtros.nome) {
      params['filter[nome]'] = filtros.nome
    }

    if (filtros.situacao) {
      params['filter[situacao]'] = filtros.situacao
    }

    if (filtros.cpfCnpj) {
      params['filter[cpf_cnpj]'] = filtros.cpfCnpj
    }

    return api.get('/clientes', { params }).then((resposta) => resposta.data)
  },

  verificarVinculos(id) {
    return api.get(`/clientes/${id}/check-delete`).then((resposta) => resposta.data)
  },

  desativar(id) {
    return api.patch(`/clientes/${id}/inactive`).then((resposta) => resposta.data)
  },

  ativar(id) {
    return api.patch(`/clientes/${id}/active`).then((resposta) => resposta.data)
  },
}
