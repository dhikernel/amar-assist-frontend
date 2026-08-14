import api from '../../shared/http/api'

export default {
  listar(filtros = {}, pagina = 1) {
    const params = { page: pagina, per_page: 10 }

    if (filtros.situacao) {
      params['filter[situacao]'] = filtros.situacao
    }

    if (filtros.tipo) {
      params['filter[tipo]'] = filtros.tipo
    }

    if (filtros.cliente) {
      params['filter[cliente]'] = filtros.cliente
    }

    if (filtros.emAtraso) {
      params['filter[em_atraso]'] = 1
    }

    return api.get('/cobrancas', { params }).then((resposta) => resposta.data)
  },

  resumo() {
    return api.get('/cobrancas/resumo').then((resposta) => resposta.data)
  },

  pagar(id) {
    return api.patch(`/cobrancas/${id}/pagar`).then((resposta) => resposta.data)
  },
}
