import './Logo.css'

/** Logotipo "MedidaÚnica" (o "Única" em âmbar). `claro` = versão para fundo escuro. */
export function Logo({ claro = false }) {
  return (
    <span className={`logo${claro ? ' logo--claro' : ''}`}>
      <span className="logo__icone" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2.5" y="5" width="15" height="10" rx="2.5" />
        </svg>
      </span>
      <span className="logo__texto">
        Medida<span className="logo__destaque">Única</span>
      </span>
    </span>
  )
}
