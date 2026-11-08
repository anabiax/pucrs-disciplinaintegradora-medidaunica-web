import { useEffect } from 'react'

/** Define document.title para a rota atual. */
export function useTituloPagina(titulo) {
  useEffect(() => {
    document.title = `${titulo} | MedidaÚnica`
  }, [titulo])
}
