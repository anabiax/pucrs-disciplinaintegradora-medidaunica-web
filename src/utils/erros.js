export const MENSAGEM_GENERICA = 'Não foi possível falar com o servidor. Tente novamente.'

/** "Cintura" ou "NumeroCalcado" -> "cintura" / "numeroCalcado". */
function paraCamelCase(chave) {
  return chave.charAt(0).toLowerCase() + chave.slice(1)
}

/**
 * Converte um erro do Axios em { mensagem, errosPorCampo, status }.
 * - Erro de rede ou 5xx: mensagem genérica.
 * - 400 com `errors`: erros por campo (chave especial `corpo` vira mensagem geral).
 * - Demais casos (401, 404, 409...): usa `detail` do ProblemDetails.
 */
export function tratarErroApi(erro) {
  const resposta = erro?.response
  if (!resposta || resposta.status >= 500) {
    return { mensagem: MENSAGEM_GENERICA, errosPorCampo: {}, status: resposta?.status ?? 0 }
  }

  const { status, data } = resposta
  const detail = typeof data?.detail === 'string' ? data.detail : ''
  const errosPorCampo = {}
  let mensagem = detail || data?.title || MENSAGEM_GENERICA

  if (status === 400 && data?.errors && typeof data.errors === 'object') {
    for (const [chave, mensagens] of Object.entries(data.errors)) {
      const texto = [].concat(mensagens).join(' ')
      if (chave === 'corpo') mensagem = texto
      else errosPorCampo[paraCamelCase(chave)] = texto
    }
  }

  return { mensagem, errosPorCampo, status }
}
