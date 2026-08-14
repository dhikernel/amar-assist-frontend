import axios from 'axios'

export const CHAVE_TOKEN = 'amarassist_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://amar-assist.site/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((requisicao) => {
  const token = localStorage.getItem(CHAVE_TOKEN)

  if (token) {
    requisicao.headers.Authorization = `Bearer ${token}`
  }

  return requisicao
})

let aoExpirarSessao = () => {}

export function registrarExpiracaoDeSessao(callback) {
  aoExpirarSessao = callback
}

api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    if (erro.response?.status === 401) {
      localStorage.removeItem(CHAVE_TOKEN)
      aoExpirarSessao()
    }

    return Promise.reject(erro)
  },
)

export function mensagemDoErro(erro, padrao = 'Não foi possível concluir a operação.') {
  const dados = erro?.response?.data

  if (dados?.errors) {
    const primeiro = Object.values(dados.errors)[0]

    return Array.isArray(primeiro) ? primeiro[0] : String(primeiro)
  }

  return dados?.message ?? padrao
}

export default api
