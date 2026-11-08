import { useId } from 'react'
import './Input.css'

/**
 * Campo de formulário acessível: label associado, texto de ajuda opcional,
 * unidade (suffix) e mensagem de erro ligada por aria-describedby.
 */
export function Input({ label, error, hint, suffix, className = '', ...resto }) {
  const id = useId()
  const idErro = `${id}-erro`
  const idAjuda = `${id}-ajuda`
  const descricao = [error && idErro, hint && idAjuda].filter(Boolean).join(' ') || undefined

  return (
    <div className={`campo ${className}`.trim()}>
      <label className="campo__label" htmlFor={id}>
        {label}
      </label>
      <div className={`campo__controle${error ? ' campo__controle--erro' : ''}`}>
        <input
          id={id}
          className="campo__input"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={descricao}
          {...resto}
        />
        {suffix && (
          <span className="campo__sufixo" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <p id={idAjuda} className="campo__ajuda">
          {hint}
        </p>
      )}
      <div aria-live="polite">
        {error && (
          <p id={idErro} className="campo__erro">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
