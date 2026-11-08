import { CAMPOS_MEDIDAS } from './medidas'
import { contarCasasDecimais, converterNumeroPtBr } from './numeros'

// Mensagens no mesmo estilo das do back-end. Cada validador devolve
// a mensagem de erro ou '' quando o valor é válido.

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validarNome(valor) {
  const nome = valor.trim()
  if (!nome) return 'O campo nome é obrigatório.'
  if (nome.length > 120) return 'O campo nome deve ter no máximo 120 caracteres.'
  return ''
}

export function validarEmail(valor) {
  const email = valor.trim()
  if (!email) return 'O campo e-mail é obrigatório.'
  if (email.length > 160) return 'O campo e-mail deve ter no máximo 160 caracteres.'
  if (!REGEX_EMAIL.test(email)) return 'O campo e-mail deve ser um endereço válido.'
  return ''
}

export function validarSenhaCadastro(valor) {
  if (!valor) return 'O campo senha é obrigatório.'
  if (valor.length < 8 || valor.length > 72) {
    return 'O campo senha deve ter entre 8 e 72 caracteres.'
  }
  return ''
}

export function validarConfirmacao(senha, confirmacao) {
  if (!confirmacao) return 'Confirme a senha.'
  if (senha !== confirmacao) return 'As senhas não conferem.'
  return ''
}

/** Remove chaves sem erro, deixando só os campos inválidos. */
function apenasErros(erros) {
  return Object.fromEntries(Object.entries(erros).filter(([, msg]) => msg))
}

export function validarLogin({ email, senha }) {
  return apenasErros({
    email: email.trim() ? '' : 'O campo e-mail é obrigatório.',
    senha: senha ? '' : 'O campo senha é obrigatório.',
  })
}

export function validarCadastro({ nome, email, senha, confirmarSenha }) {
  return apenasErros({
    nome: validarNome(nome),
    email: validarEmail(email),
    senha: validarSenhaCadastro(senha),
    confirmarSenha: validarConfirmacao(senha, confirmarSenha),
  })
}

export function validarCampoMedida(campo, valor) {
  const texto = String(valor ?? '').trim()
  if (!texto) return `O campo ${campo.rotulo} é obrigatório.`

  const numero = converterNumeroPtBr(texto)
  if (Number.isNaN(numero)) return `O campo ${campo.rotulo} deve ser numérico.`

  if (numero < campo.min || numero > campo.max) {
    return `O campo ${campo.rotulo} deve estar entre ${campo.min} e ${campo.max}.`
  }

  if (campo.passo) {
    const multiplo = numero / campo.passo
    if (Math.abs(multiplo - Math.round(multiplo)) > 1e-9) {
      return `O campo ${campo.rotulo} deve ser múltiplo de 0,5 (ex.: 37 ou 37,5).`
    }
  } else if (contarCasasDecimais(texto) > 1) {
    return `O campo ${campo.rotulo} deve ter no máximo 1 casa decimal.`
  }
  return ''
}

export function validarMedidas(valores) {
  return apenasErros(
    Object.fromEntries(
      CAMPOS_MEDIDAS.map((campo) => [campo.name, validarCampoMedida(campo, valores[campo.name])]),
    ),
  )
}
