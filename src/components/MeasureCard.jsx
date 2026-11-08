import { formatarNumero } from '../utils/numeros'
import './MeasureCard.css'

/** Card com o valor de uma medida e sua unidade (ex.: "92,0" / "Busto (cm)"). */
export function MeasureCard({ rotulo, unidade, valor }) {
  return (
    <div className="medida-card">
      <span className="medida-card__valor">{formatarNumero(valor)}</span>
      <span className="medida-card__rotulo">
        {rotulo} ({unidade})
      </span>
    </div>
  )
}
