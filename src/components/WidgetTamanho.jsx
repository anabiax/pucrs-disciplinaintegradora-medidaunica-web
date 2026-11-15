import { useId, useState } from 'react'
import { consultarMedidasPorCodigo } from '../api/medidas'
import { tratarErroApi } from '../utils/erros'
import { formatarNumero } from '../utils/numeros'
import { recomendarTamanho } from '../utils/tamanhos'
import { Alert } from './Alert'
import { Button } from './Button'
import { Logo } from './Logo'
import './WidgetTamanho.css'

const TEXTO_STATUS = { 200: 'OK', 400: 'Bad Request', 404: 'Not Found' }

const MENSAGENS_SEM_TAMANHO = {
  acima: 'Suas medidas ultrapassam a maior numeração disponível para esta peça.',
  incompleto: 'A resposta da API não trouxe todas as medidas necessárias para esta peça.',
}

/**
 * Widget que uma loja parceira embute na página do produto: o cliente informa o
 * código, a loja consulta a API pública e recomenda um tamanho. `aoRecomendar`
 * recebe o tamanho para a loja destacá-lo na grade de tamanhos.
 */
export function WidgetTamanho({ aoRecomendar }) {
  const idCampo = useId()
  const idErro = `${idCampo}-erro`
  const [codigo, setCodigo] = useState('')
  const [erroCampo, setErroCampo] = useState('')
  const [buscando, setBuscando] = useState(false)
  const [recomendacao, setRecomendacao] = useState(null)
  const [erro, setErro] = useState('')
  const [chamada, setChamada] = useState(null) // { caminho, status, corpo }

  async function buscar(evento) {
    evento.preventDefault()
    if (buscando) return

    const codigoLimpo = codigo.trim().toUpperCase()
    if (!codigoLimpo) {
      setErroCampo('Informe o código para buscar.')
      return
    }

    setErroCampo('')
    setCodigo(codigoLimpo)
    setBuscando(true)
    setErro('')
    setRecomendacao(null)
    const caminho = `/api/v1/medidas/${codigoLimpo}`

    try {
      const { status, dados } = await consultarMedidasPorCodigo(codigoLimpo)
      const resultado = recomendarTamanho(dados)
      setRecomendacao(resultado)
      setChamada({ caminho, status, corpo: JSON.stringify(dados) })
      if (resultado.tamanho) aoRecomendar?.(resultado.tamanho)
    } catch (falha) {
      const { mensagem, status } = tratarErroApi(falha)
      const dados = falha?.response?.data
      setErro(mensagem)
      setChamada({ caminho, status, corpo: dados ? JSON.stringify(dados) : '' })
    } finally {
      setBuscando(false)
    }
  }

  const statusOk = chamada && chamada.status >= 200 && chamada.status < 300
  const textoStatus = chamada ? (chamada.status ? `${chamada.status} ${TEXTO_STATUS[chamada.status] ?? ''}`.trim() : 'Sem resposta do servidor') : ''

  return (
    <>
      <section className="widget-medida" aria-label="MedidaÚnica">
        <Logo />
        <p className="widget-medida__texto">Já tem seu código? Descubra o tamanho ideal.</p>
        <form className="widget-medida__form" onSubmit={buscar} noValidate>
          <div className="widget-medida__campo">
            <label className="sr-only" htmlFor={idCampo}>
              Seu código MedidaÚnica
            </label>
            <input
              id={idCampo}
              className={`widget-medida__input${erroCampo ? ' widget-medida__input--erro' : ''}`}
              value={codigo}
              onChange={(evento) => setCodigo(evento.target.value)}
              placeholder="MU-XXXX-XXXX"
              maxLength={40}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              aria-invalid={erroCampo ? 'true' : 'false'}
              aria-describedby={erroCampo ? idErro : undefined}
            />
            {erroCampo && (
              <p id={idErro} className="widget-medida__erro-campo">
                {erroCampo}
              </p>
            )}
          </div>
          <Button type="submit" loading={buscando}>
            Buscar
          </Button>
        </form>
      </section>

      {erro && <Alert tipo="erro">{erro}</Alert>}

      {recomendacao?.tamanho && (
        <div className="widget-resultado" role="status">
          <p className="widget-resultado__titulo">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12l5 5 9-10" />
            </svg>
            Tamanho recomendado: {recomendacao.tamanho}
          </p>
          <ul className="widget-resultado__medidas">
            {recomendacao.usadas.map((item) => (
              <li key={item.rotulo}>
                {item.rotulo} {formatarNumero(item.valor)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {recomendacao && !recomendacao.tamanho && (
        <Alert tipo="info">{MENSAGENS_SEM_TAMANHO[recomendacao.motivo]}</Alert>
      )}

      {chamada && (
        <div className="widget-api" role="group" aria-label="Chamada à API">
          <p className="widget-api__linha">
            <span className="widget-api__metodo">GET</span> {chamada.caminho}
          </p>
          <p className="widget-api__linha">
            <span className={`widget-api__status${statusOk ? '' : ' widget-api__status--erro'}`}>{textoStatus}</span>{' '}
            {chamada.corpo}
          </p>
        </div>
      )}
    </>
  )
}
