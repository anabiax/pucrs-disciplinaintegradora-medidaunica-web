import { useState } from 'react'
import { Alert } from './Alert'
import { Button } from './Button'
import { Input } from './Input'
import { salvarMedidas } from '../api/medidas'
import { CAMPOS_MEDIDAS } from '../utils/medidas'
import { converterNumeroPtBr } from '../utils/numeros'
import { tratarErroApi } from '../utils/erros'
import { validarCampoMedida, validarMedidas } from '../utils/validacao'
import './MedidasForm.css'

const VAZIO = Object.fromEntries(CAMPOS_MEDIDAS.map((campo) => [campo.name, '']))

/**
 * Formulário das 6 medidas. Valida ao sair do campo e ao enviar, converte
 * vírgula/ponto para número e mescla os erros por campo devolvidos pela API.
 * `aoSalvar` recebe a resposta 201 ({ medidas, codigo }); `aoConflito` é chamado em 409.
 */
export function MedidasForm({ aoSalvar, aoConflito }) {
  const [valores, setValores] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  function alterar(evento) {
    const { name, value } = evento.target
    setValores((atual) => ({ ...atual, [name]: value }))
    // se o campo já mostra erro, revalida enquanto o usuário corrige
    if (erros[name]) {
      const campo = CAMPOS_MEDIDAS.find((c) => c.name === name)
      setErros((atual) => ({ ...atual, [name]: validarCampoMedida(campo, value) }))
    }
  }

  function aoSair(evento) {
    const { name, value } = evento.target
    const campo = CAMPOS_MEDIDAS.find((c) => c.name === name)
    setErros((atual) => ({ ...atual, [name]: validarCampoMedida(campo, value) }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando) return
    setErroGeral('')

    const encontrados = validarMedidas(valores)
    setErros(encontrados)
    const primeiroInvalido = Object.keys(encontrados)[0]
    if (primeiroInvalido) {
      evento.target.elements[primeiroInvalido]?.focus()
      return
    }

    const corpo = Object.fromEntries(
      CAMPOS_MEDIDAS.map((campo) => [campo.name, converterNumeroPtBr(valores[campo.name])]),
    )

    setEnviando(true)
    try {
      const resposta = await salvarMedidas(corpo)
      aoSalvar(resposta)
    } catch (erro) {
      const { mensagem, errosPorCampo, status } = tratarErroApi(erro)
      setEnviando(false)
      if (status === 409) {
        aoConflito?.(mensagem)
        return
      }
      setErros((atual) => ({ ...atual, ...errosPorCampo }))
      if (Object.keys(errosPorCampo).length === 0) setErroGeral(mensagem)
      else setErroGeral('Corrija os campos destacados e tente novamente.')
    }
  }

  return (
    <form className="medidas-form" onSubmit={enviar} noValidate aria-labelledby="form-titulo">
      <h2 id="form-titulo" className="sr-only">
        Formulário de medidas
      </h2>
      {erroGeral && (
        <div className="medidas-form__alerta">
          <Alert tipo="erro">{erroGeral}</Alert>
        </div>
      )}
      <div className="medidas-form__grade">
        {CAMPOS_MEDIDAS.map((campo) => (
          <Input
            key={campo.name}
            label={campo.label}
            name={campo.name}
            suffix={campo.unidade}
            inputMode="decimal"
            autoComplete="off"
            value={valores[campo.name]}
            onChange={alterar}
            onBlur={aoSair}
            error={erros[campo.name]}
            required
          />
        ))}
      </div>
      <div className="medidas-form__acoes">
        <Button type="submit" loading={enviando}>
          {enviando ? 'Salvando…' : 'Salvar medidas'}
        </Button>
      </div>
    </form>
  )
}
