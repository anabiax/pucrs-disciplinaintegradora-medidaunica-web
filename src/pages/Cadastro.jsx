import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { cadastrar } from '../api/auth'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { tratarErroApi } from '../utils/erros'
import { validarCadastro } from '../utils/validacao'

const VAZIO = { nome: '', email: '', senha: '', confirmarSenha: '' }

export default function Cadastro() {
  useTituloPagina('Criar conta')
  const navigate = useNavigate()
  const [valores, setValores] = useState(VAZIO)
  const [erros, setErros] = useState({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  function alterar(evento) {
    const { name, value } = evento.target
    setValores((atual) => ({ ...atual, [name]: value }))
    if (erros[name]) setErros((atual) => ({ ...atual, [name]: '' }))
  }

  function aoSair(evento) {
    const { name } = evento.target
    const erro = validarCadastro(valores)[name] ?? ''
    setErros((atual) => ({ ...atual, [name]: erro }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando) return
    setErroGeral('')
    const encontrados = validarCadastro(valores)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) {
      evento.target.elements[Object.keys(encontrados)[0]]?.focus()
      return
    }

    setEnviando(true)
    try {
      await cadastrar({
        nome: valores.nome.trim(),
        email: valores.email.trim(),
        senha: valores.senha,
      })
      navigate('/login', {
        replace: true,
        state: { aviso: 'Conta criada com sucesso. Faça login para continuar.', email: valores.email.trim() },
      })
    } catch (erro) {
      const { mensagem, errosPorCampo, status } = tratarErroApi(erro)
      if (status === 409) {
        // e-mail já cadastrado: mostra junto ao campo
        setErros((atual) => ({ ...atual, email: mensagem }))
      } else {
        setErros((atual) => ({ ...atual, ...errosPorCampo }))
        if (Object.keys(errosPorCampo).length === 0) setErroGeral(mensagem)
      }
      setEnviando(false)
    }
  }

  return (
    <AuthLayout
      titulo={
        <>
          Crie sua conta em <span className="auth__destaque">menos de 1 minuto.</span>
        </>
      }
      texto="Depois é só registrar seis medidas e receber o seu código de acesso."
      beneficios={[
        'Senha protegida com criptografia',
        'Dados usados só para suas compras',
        'Código de acesso sempre à mão',
      ]}
    >
      <div className="auth__cabecalho">
        <h1>Criar conta</h1>
        <p>Preencha seus dados para começar.</p>
      </div>

      {erroGeral && (
        <div className="auth__aviso">
          <Alert tipo="erro">{erroGeral}</Alert>
        </div>
      )}

      <form className="auth__formulario" onSubmit={enviar} noValidate>
        <Input
          label="Nome completo"
          name="nome"
          autoComplete="name"
          maxLength={120}
          value={valores.nome}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.nome}
          required
        />
        <Input
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          value={valores.email}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.email}
          required
        />
        <Input
          label="Senha"
          name="senha"
          type="password"
          autoComplete="new-password"
          hint="Mínimo de 8 caracteres."
          value={valores.senha}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.senha}
          required
        />
        <Input
          label="Confirmar senha"
          name="confirmarSenha"
          type="password"
          autoComplete="new-password"
          placeholder="Repita a senha"
          value={valores.confirmarSenha}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.confirmarSenha}
          required
        />
        <Button type="submit" full loading={enviando}>
          {enviando ? 'Criando conta…' : 'Criar conta'}
        </Button>
      </form>

      <p className="auth__rodape">
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </AuthLayout>
  )
}
