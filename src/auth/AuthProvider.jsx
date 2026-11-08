import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { lerSessao, limparSessao, salvarSessao } from './session'
import { lerEmailDoToken } from './jwt'
import { definirTratadorNaoAutorizado } from '../api/client'
import { login as loginApi, logout as logoutApi } from '../api/auth'

export const MENSAGEM_SESSAO_EXPIRADA = 'Sua sessão expirou. Faça login novamente.'

// setTimeout aceita no máximo ~24,8 dias; acima disso o timer dispararia na hora.
const LIMITE_TIMER_MS = 2 ** 31 - 1

/** Guarda a sessão (token + expiraEm) e expõe entrar/sair. É o único Context do app. */
export function AuthProvider({ children }) {
  // lerSessao já descarta a sessão se expiraEm tiver passado
  const [sessao, setSessao] = useState(lerSessao)
  const [aviso, setAviso] = useState('')

  const encerrar = useCallback((mensagem = '') => {
    limparSessao()
    setSessao(null)
    setAviso(mensagem)
  }, [])

  // 401 em rota autenticada: limpa a sessão; o ProtectedRoute leva ao /login.
  useEffect(() => {
    definirTratadorNaoAutorizado(() => encerrar(MENSAGEM_SESSAO_EXPIRADA))
    return () => definirTratadorNaoAutorizado(null)
  }, [encerrar])

  // Encerra a sessão automaticamente quando expiraEm for atingido.
  useEffect(() => {
    if (!sessao) return undefined
    const restante = Date.parse(sessao.expiraEm) - Date.now()
    const timer = setTimeout(
      () => encerrar(MENSAGEM_SESSAO_EXPIRADA),
      Math.min(Math.max(restante, 0), LIMITE_TIMER_MS),
    )
    return () => clearTimeout(timer)
  }, [sessao, encerrar])

  const entrar = useCallback(async (email, senha) => {
    const { token, expiraEm } = await loginApi({ email, senha })
    salvarSessao({ token, expiraEm })
    setSessao({ token, expiraEm })
    setAviso('')
  }, [])

  const sair = useCallback(async () => {
    try {
      await logoutApi()
    } catch {
      // independentemente do resultado, a sessão local é encerrada
    } finally {
      encerrar()
    }
  }, [encerrar])

  const valor = useMemo(
    () => ({
      autenticado: Boolean(sessao),
      email: sessao ? lerEmailDoToken(sessao.token) : '',
      aviso,
      entrar,
      sair,
    }),
    [sessao, aviso, entrar, sair],
  )

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}
