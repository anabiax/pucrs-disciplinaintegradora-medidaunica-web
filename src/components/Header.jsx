import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from './Logo'
import { useAuth } from '../auth/useAuth'
import './Header.css'

/** Cabeçalho da área logada: logotipo, aba, e-mail do usuário e botão "Sair". */
export function Header() {
  const { email, sair } = useAuth()
  const navigate = useNavigate()
  const [saindo, setSaindo] = useState(false)

  async function aoSair() {
    if (saindo) return
    setSaindo(true)
    await sair() // limpa a sessão local mesmo que a API falhe
    navigate('/login', { replace: true })
  }

  const inicial = email ? email.charAt(0).toUpperCase() : '?'

  return (
    <header className="cabecalho">
      <div className="cabecalho__conteudo">
        <Logo />
        <nav className="cabecalho__nav" aria-label="Principal">
          <span className="cabecalho__aba" aria-current="page">
            Minhas medidas
          </span>
        </nav>
        <div className="cabecalho__usuario">
          <span className="cabecalho__avatar" aria-hidden="true">
            {inicial}
          </span>
          <span className="cabecalho__email" title={email}>
            {email}
          </span>
          <button type="button" className="cabecalho__sair" onClick={aoSair} disabled={saindo}>
            {saindo ? 'Saindo…' : 'Sair'}
          </button>
        </div>
      </div>
    </header>
  )
}
