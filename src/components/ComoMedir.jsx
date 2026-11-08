import './ComoMedir.css'

const PASSOS = [
  ['Busto e tórax', 'passe a fita na parte mais larga, sem apertar.'],
  ['Cintura', 'meça a parte mais fina do tronco.'],
  ['Quadril e coxa', 'meça na parte mais larga, com a fita reta.'],
  ['Calçado', 'use a numeração brasileira (aceita meio número).'],
]

/** Guia curto de "como medir" exibido ao lado do formulário. */
export function ComoMedir() {
  return (
    <aside className="como-medir" aria-labelledby="como-medir-titulo">
      <h2 id="como-medir-titulo" className="como-medir__titulo">
        Como medir
      </h2>
      <ol className="como-medir__lista">
        {PASSOS.map(([destaque, texto]) => (
          <li key={destaque}>
            <span>
              <strong>{destaque}:</strong> {texto}
            </span>
          </li>
        ))}
      </ol>
    </aside>
  )
}
