import { Logo } from './Logo'
import './AuthLayout.css'

function IconeCheck() {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" fill="rgba(255,255,255,0.16)" />
      <path d="M6 10.5l2.5 2.5L14 7.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Layout dividido de login e cadastro: painel com gradiente à esquerda
 * (vira cabeçalho compacto no celular) e formulário à direita.
 */
export function AuthLayout({ titulo, texto, beneficios, children }) {
  return (
    <div className="auth">
      <aside className="auth__painel">
        <Logo claro />
        <div className="auth__apresentacao">
          <p className="auth__titulo">{titulo}</p>
          <p className="auth__texto">{texto}</p>
          <ul className="auth__beneficios">
            {beneficios.map((beneficio) => (
              <li key={beneficio}>
                <IconeCheck />
                {beneficio}
              </li>
            ))}
          </ul>
        </div>
      </aside>
      <main className="auth__principal">
        <div className="auth__caixa">{children}</div>
      </main>
    </div>
  )
}
