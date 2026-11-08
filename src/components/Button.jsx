import './Button.css'

/**
 * Botão com variantes (primary, secondary, danger, light) e estado de carregamento.
 * Fica desabilitado enquanto `loading` para evitar envio duplo.
 */
export function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  type = 'button',
  full = false,
  children,
  ...resto
}) {
  const classes = ['btn', `btn--${variant}`, full && 'btn--full'].filter(Boolean).join(' ')
  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...resto}
    >
      {loading && <span className="btn__spinner" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
