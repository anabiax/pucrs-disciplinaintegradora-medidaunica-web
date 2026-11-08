import axios from 'axios'
import { lerToken } from '../auth/session'

const urlBase = (import.meta.env.VITE_API_URL || 'http://localhost:5080').replace(/\/+$/, '')

/** Instância única do Axios usada por toda a aplicação. */
export const api = axios.create({
  baseURL: `${urlBase}/api/v1`,
  timeout: 15000,
})

// O AuthProvider registra aqui o que fazer quando a API responde 401
// em uma rota autenticada (limpar a sessão e avisar o usuário).
let tratadorNaoAutorizado = null
export function definirTratadorNaoAutorizado(funcao) {
  tratadorNaoAutorizado = funcao
}

// Requisição: acrescenta o JWT, exceto nas rotas públicas (login e cadastro).
api.interceptors.request.use((config) => {
  if (!config.publica) {
    const token = lerToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Resposta: 401 em rota autenticada encerra a sessão.
// O 401 do login (config.publica) é tratado pela própria tela.
api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    if (erro.response?.status === 401 && !erro.config?.publica && tratadorNaoAutorizado) {
      tratadorNaoAutorizado()
    }
    return Promise.reject(erro)
  },
)
