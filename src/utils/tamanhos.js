/**
 * Tabela de tamanhos do "Vestido Midi Linho" da loja de exemplo (Tela 6).
 *
 * Cada medida tem o limite superior (exclusivo, em cm) de cada tamanho, na ordem
 * de TAMANHOS: ex.: busto abaixo de 88 = P, de 88 a 95,9 = M, e assim por diante.
 * Os valores são ilustrativos: uma loja real usa a própria tabela.
 */
export const TAMANHOS = ['P', 'M', 'G', 'GG']

const TABELA = [
  { name: 'busto', rotulo: 'Busto', limites: [88, 96, 104, 112] },
  { name: 'cintura', rotulo: 'Cintura', limites: [70, 78, 86, 94] },
  { name: 'quadril', rotulo: 'Quadril', limites: [96, 104, 112, 120] },
]

/**
 * Recomenda um tamanho a partir das medidas devolvidas pela API.
 * Regra: vale o maior tamanho exigido por busto, cintura ou quadril.
 *
 * Retorna { tamanho, usadas } ou, quando não há tamanho possível,
 * { tamanho: null, motivo: 'incompleto' | 'acima', usadas }.
 */
export function recomendarTamanho(medidas) {
  const usadas = []
  let indice = 0

  for (const item of TABELA) {
    const bruto = medidas?.[item.name]
    const valor = bruto === null || bruto === undefined || bruto === '' ? Number.NaN : Number(bruto)
    if (!Number.isFinite(valor)) return { tamanho: null, motivo: 'incompleto', usadas }

    usadas.push({ rotulo: item.rotulo, valor })
    const posicao = item.limites.findIndex((limite) => valor < limite)
    if (posicao === -1) return { tamanho: null, motivo: 'acima', usadas }
    indice = Math.max(indice, posicao)
  }

  return { tamanho: TAMANHOS[indice], usadas }
}