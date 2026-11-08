const CHAVE = 'medidaunica.sessao'

/** Lê e valida a sessão salva. Descarta (e apaga) se estiver expirada ou corrompida. */
export function lerSessao() {
  try {
    const bruto = localStorage.getItem(CHAVE)
    if (!bruto) return null
    const { token, expiraEm } = JSON.parse(bruto)
    if (!token || !(Date.parse(expiraEm) > Date.now())) {
      limparSessao()
      return null
    }
    return { token, expiraEm }
  } catch {
    limparSessao()
    return null
  }
}

export function salvarSessao({ token, expiraEm }) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ token, expiraEm }))
  } catch {
    // armazenamento indisponível: a sessão vale só enquanto a aba estiver aberta
  }
}

export function limparSessao() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    // nada a fazer
  }
}

export function lerToken() {
  return lerSessao()?.token ?? null
}
