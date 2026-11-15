import { useState } from 'react'
import { WidgetTamanho } from '../components/WidgetTamanho'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { TAMANHOS } from '../utils/tamanhos'
import './LojaExemplo.css'

const CATEGORIAS = ['Feminino', 'Masculino', 'Calçados', 'Sale']

/**
 * Loja fictícia que demonstra a integração (Tela 6, US10): o widget do MedidaÚnica
 * consulta a API pública pelo código do cliente e recomenda o tamanho da peça.
 * Rota pública: não usa a sessão do consumidor.
 */
export default function LojaExemplo() {
  useTituloPagina('Loja Exemplo')
  const [tamanho, setTamanho] = useState('M')

  return (
    <div className="loja">
      <header className="loja__cabecalho">
        <div className="loja__cabecalho-conteudo">
          <p className="loja__logo">LOJA EXEMPLO</p>
          <nav className="loja__nav" aria-label="Categorias">
            {CATEGORIAS.map((categoria) => (
              <span key={categoria}>{categoria}</span>
            ))}
          </nav>
          <p className="loja__carrinho">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 4h2.5l2 10h9.5l2-7H6.2" />
              <circle cx="9" cy="19" r="1.5" />
              <circle cx="17" cy="19" r="1.5" />
            </svg>
            Carrinho (1)
          </p>
        </div>
      </header>

      <main className="loja__produto">
        <div className="loja__imagem" role="img" aria-label="Ilustração do Vestido Midi Linho">
          <svg viewBox="0 0 200 520" width="180" height="470" aria-hidden="true">
            <path d="M72 0h56l6 120 30 400H36l30-400z" fill="#b58b67" />
          </svg>
        </div>

        <div className="loja__info">
          <p className="loja__trilha">Feminino › Vestidos</p>
          <h1 className="loja__titulo">Vestido Midi Linho</h1>
          <p className="loja__preco">R$ 289,90</p>

          <div className="loja__tamanhos">
            <p id="rotulo-tamanho" className="loja__rotulo">
              Tamanho
            </p>
            <div className="loja__tamanhos-lista" role="group" aria-labelledby="rotulo-tamanho">
              {TAMANHOS.map((opcao) => (
                <button
                  key={opcao}
                  type="button"
                  className={`loja__tamanho${opcao === tamanho ? ' loja__tamanho--ativo' : ''}`}
                  aria-pressed={opcao === tamanho}
                  onClick={() => setTamanho(opcao)}
                >
                  {opcao}
                </button>
              ))}
            </div>
          </div>

          <WidgetTamanho aoRecomendar={setTamanho} />
        </div>
      </main>
    </div>
  )
}
