import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Modal acessível: fundo escurecido, foco preso, fecha com Esc,
 * foco inicial em `focoInicialRef` e devolução do foco ao fechar.
 */
export function Modal({ titulo, descricao, aoFechar, focoInicialRef, children }) {
  const caixa = useRef(null)
  // guarda o callback mais recente sem reabrir o efeito a cada render
  const aoFecharRef = useRef(aoFechar)
  useEffect(() => {
    aoFecharRef.current = aoFechar
  })

  useEffect(() => {
    const anterior = document.activeElement
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ;(focoInicialRef?.current ?? caixa.current).focus()

    function aoTeclar(evento) {
      if (evento.key === 'Escape') {
        evento.stopPropagation()
        aoFecharRef.current()
        return
      }
      if (evento.key !== 'Tab') return
      const itens = caixa.current.querySelectorAll(FOCAVEIS)
      if (itens.length === 0) {
        evento.preventDefault()
        return
      }
      const primeiro = itens[0]
      const ultimo = itens[itens.length - 1]
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primeiro.focus()
      }
    }

    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = overflowAnterior
      anterior?.focus?.()
    }
  }, [focoInicialRef])

  return createPortal(
    <div
      className="modal__fundo"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar()
      }}
    >
      <div
        ref={caixa}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        aria-describedby="modal-descricao"
        tabIndex={-1}
      >
        <div className="modal__icone" aria-hidden="true">
          !
        </div>
        <h2 id="modal-titulo" className="modal__titulo">
          {titulo}
        </h2>
        <p id="modal-descricao" className="modal__descricao">
          {descricao}
        </p>
        {children}
      </div>
    </div>,
    document.body,
  )
}
