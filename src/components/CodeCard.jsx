import { Button } from './Button'
import { useCopiarParaAreaDeTransferencia } from '../hooks/useCopiarParaAreaDeTransferencia'
import './CodeCard.css'

/** Cartão com o código de acesso em destaque e o botão "Copiar código". */
export function CodeCard({ codigo }) {
  const { copiado, copiar } = useCopiarParaAreaDeTransferencia()

  return (
    <section className="codigo" aria-labelledby="codigo-rotulo">
      <div className="codigo__info">
        <h2 id="codigo-rotulo" className="codigo__rotulo">
          Seu código
        </h2>
        <p className="codigo__valor">{codigo}</p>
        <p className="codigo__nota">Válido enquanto suas medidas estiverem cadastradas.</p>
      </div>
      <div className="codigo__acao">
        <Button variant="light" onClick={() => copiar(codigo)}>
          Copiar código
        </Button>
        <span className="codigo__copiado" role="status">
          {copiado ? 'Copiado!' : ''}
        </span>
      </div>
    </section>
  )
}
