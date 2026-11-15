import { api } from './client'

/** 200 com as medidas; 404 quando o usuário ainda não cadastrou. */
export async function obterMedidas() {
  const { data } = await api.get('/me/medidas')
  return data
}

/** 201 com { medidas, codigo }. */
export async function salvarMedidas(medidas) {
  const { data } = await api.post('/me/medidas', medidas)
  return data
}

export async function excluirMedidas() {
  await api.delete('/me/medidas')
}

/** 200 com { codigo, criadoEm }. */
export async function obterCodigo() {
  const { data } = await api.get('/me/codigo')
  return data
}

/**
 * Consulta pública usada pelas lojas parceiras (sem token): GET /medidas/{codigo}.
 * 200 com as medidas; 400 (formato inválido) ou 404 (código inexistente ou medidas
 * excluídas). Devolve também o status para a loja de exemplo exibir a resposta.
 */
export async function consultarMedidasPorCodigo(codigo) {
  const resposta = await api.get(`/medidas/${encodeURIComponent(codigo)}`, { publica: true })
  return { status: resposta.status, dados: resposta.data }
}
