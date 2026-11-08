/**
 * Decodifica o payload de um JWT (Base64URL -> JSON), sem biblioteca.
 * Não verifica assinatura: serve só para exibir dados (nenhum segredo é usado).
 */
export function decodificarPayload(token) {
  try {
    const parte = token.split('.')[1]
    const base64 = parte.replace(/-/g, '+').replace(/_/g, '/')
    const preenchido = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    const binario = atob(preenchido)
    const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return null
  }
}

const CLAIM_EMAIL_MICROSOFT = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'

export function lerEmailDoToken(token) {
  const payload = decodificarPayload(token)
  return payload?.email ?? payload?.[CLAIM_EMAIL_MICROSOFT] ?? ''
}
