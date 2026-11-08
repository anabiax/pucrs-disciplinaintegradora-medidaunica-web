/**
 * Converte texto em número aceitando vírgula ou ponto como separador decimal
 * (pt-BR). Retorna NaN se o texto não for um número simples.
 * Separador de milhar não é aceito de propósito ("1.234,5" é inválido).
 */
export function converterNumeroPtBr(texto) {
  const limpo = String(texto ?? '').trim()
  if (!/^-?\d+([.,]\d+)?$/.test(limpo)) return NaN
  return Number(limpo.replace(',', '.'))
}

/** Quantidade de casas decimais digitadas no texto. */
export function contarCasasDecimais(texto) {
  const partes = String(texto ?? '').trim().split(/[.,]/)
  return partes[1] ? partes[1].length : 0
}

/** Formata com 1 casa decimal no padrão pt-BR (ex.: 92 -> "92,0"). */
export function formatarNumero(valor) {
  return Number(valor).toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}
