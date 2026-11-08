/** Formata uma data ISO como dd/mm/aaaa (pt-BR). Retorna "" se inválida. */
export function formatarData(iso) {
  const data = new Date(iso)
  if (Number.isNaN(data.getTime())) return ''
  return data.toLocaleDateString('pt-BR')
}
