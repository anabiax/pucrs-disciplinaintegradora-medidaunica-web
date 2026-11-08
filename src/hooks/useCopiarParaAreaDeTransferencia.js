import { useCallback, useEffect, useRef, useState } from 'react'

const DURACAO_AVISO_MS = 3000

function copiarComFallback(texto) {
  const area = document.createElement('textarea')
  area.value = texto
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  try {
    return document.execCommand('copy')
  } finally {
    document.body.removeChild(area)
  }
}

/** Copia texto e mantém `copiado = true` por alguns segundos (aviso "Copiado!"). */
export function useCopiarParaAreaDeTransferencia() {
  const [copiado, setCopiado] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = useCallback(async (texto) => {
    let ok = false
    try {
      await navigator.clipboard.writeText(texto)
      ok = true
    } catch {
      ok = copiarComFallback(texto)
    }
    if (ok) {
      setCopiado(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopiado(false), DURACAO_AVISO_MS)
    }
    return ok
  }, [])

  return { copiado, copiar }
}
