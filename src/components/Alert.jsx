import './Alert.css'

const PAPEL = { erro: 'alert', sucesso: 'status', info: 'status' }

/** Mensagem de feedback. Erros usam role="alert"; sucesso e info usam role="status" (aria-live). */
export function Alert({ tipo = 'info', children }) {
  return (
    <div className={`alerta alerta--${tipo}`} role={PAPEL[tipo]}>
      {children}
    </div>
  )
}
